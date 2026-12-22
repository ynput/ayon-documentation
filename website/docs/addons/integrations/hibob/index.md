---
title: HiBob addon
icon: hibob
sidebar_label: Overview
description: "The AYON HiBob addon: it synchronizes time off from the HiBob HR system into the AYON Planner addon with the ayon_sync service, and into ftrack calendars with an ftrack action; its requirements, setup and settings."
addon: hibob
addon_repo: ayon-hibob
addon_version: 1.1.3
addon_surfaces: [services, settings]
addon_compatible: {ftrack: ">1.1.4", planner: ">1.0.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-hibob/tree/1.1.3
  - https://github.com/ynput/ayon-hibob/releases
---

# HiBob addon

<AddonInfo />

The HiBob addon connects the HR system [HiBob](https://www.hibob.com/) to AYON, for studios that plan with the [Planner addon](../../production-tracking/planner/index.md) and manage time off in HiBob. It writes the time off of the employees (holidays and other absences) into Planner as absences, so availability in planning matches the HR data; for studios that use ftrack, an ftrack action does the same for ftrack calendars. HiBob is the source of truth: entries created by the addon are updated or removed when HiBob changes.

## Requirements

- The [Planner addon](../../production-tracking/planner/index.md) in the bundle of the service's settings variant, as the target of the synchronization.
- A HiBob service user and its API token, stored as AYON [secrets](../../../ayon/web-ui/studio/secrets.md).
- The [ftrack addon](../../third-party-trackers/ftrack/index.md), optional: needed only for the [ftrack action](#ftrack-action).

## Features

- **Time off in Planner**: HiBob time off becomes absences on the Planner resources of the matching users, every 10 minutes, see [Services](#services).
- **Time off in ftrack**: the **Sync HiBob Holidays** action writes HiBob time off as ftrack leave events, see [ftrack action](#ftrack-action).
- **Ignored policy types**: HiBob policy types left out of the synchronization, see [Sync Configuration](settings.md#sync-configuration).

## Setting up

1. Install the addon from the [Market](../../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Store the HiBob service user id and API token as [secrets](../../../ayon/web-ui/studio/secrets.md), and select them in the [Service Credentials](settings.md#service-credentials) settings.
3. Make sure the AYON users have the same email address as their HiBob employee, and that their Planner resources are linked to them.
4. Start the `ayon_sync` service, see [Services](#services).
5. For ftrack, enable the [Sync HiBob Holidays](settings.md#sync-hibob-holidays) action and set its roles.

## Services

### `ayon_sync`

Started on the [Services](../../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **HiBob** and service **ayon_sync** (image `ynput/ayon-hibob-sync`). The service reads the Planner addon version from the bundle of its settings variant (the production or staging bundle, otherwise the bundle named like the variant) and the studio settings of the HiBob addon. A sync fails with a logged error when that bundle has no `planner` addon or when the credentials are not set.

The `ayon_sync` service starts a sync every 10 minutes. Each run covers the period from 7 days in the past to 365 days in the future, and:

- reads the employees and their time off from the HiBob REST API (`people/search` and `timeoff/whosout`); hourly time off is not requested;
- matches people by email address: the HiBob employee email against the email attribute of the AYON user. Employees without a matching user are skipped, and only Planner resources of type person that are linked to an AYON user are written;
- writes absence events (event type `absence`) on the Planner resource of each user, each with the HiBob request id in its data.

| Case | Result in Planner |
|---|---|
| HiBob time off with the same start and end as an existing synced event | The event is kept, and its label is updated when the policy name changed. |
| HiBob time off that overlaps no synced event | A new absence event is created, labeled with the policy display name (or `Holiday` when HiBob gives none). |
| HiBob time off that overlaps one synced event | The event is updated to the HiBob dates and label. |
| Synced event that matches no HiBob time off | The event is removed. This applies to users that have at least one time-off entry in HiBob in the period. |

Only events that carry a HiBob request id are considered, so absences entered by hand in Planner are not touched. The end date from HiBob is treated as inclusive: the event ends at the end of that day.

### ftrack action

The HiBob addon ships ftrack event handlers, which the server hands to the services of the [ftrack addon](../../third-party-trackers/ftrack/index.md). They register the server action **Sync HiBob Holidays** (identifier `sync.hibob.holidays.server`), which runs in those services, not in a service of the HiBob addon.

The **Sync HiBob Holidays** action creates, updates and removes ftrack leave events (`CalendarEvent` with `leave` set) named `<policy name> (HiBob)`, with the ftrack user found by email as the resource. Only events whose name ends with `(HiBob)` are managed, so other ftrack calendar events stay unchanged. The action is shown to users who have one of the configured roles, only when it is enabled in the settings, and reports an error when the service user or API key is not set.

## Settings

<SettingLocation uri="ayon+settings://hibob" scope="studio project" />

The HiBob settings name the secrets of the HiBob service user, list the policy types to leave out, and enable the ftrack action. The credentials are studio settings; the `ayon_sync` service reads only the studio values, while the ftrack action reads the settings of the project it runs on. See the [settings page](settings.md).

## Related

- [Planner addon](../../production-tracking/planner/index.md)
- [Addon services](../../../ayon/how-ayon-works/services.md)
- [Secrets](../../../ayon/web-ui/studio/secrets.md)
