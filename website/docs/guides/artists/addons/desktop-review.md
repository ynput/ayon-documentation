---
title: "Reviewing on the desktop"
sidebar_label: "Desktop Review"
description: "How to play and compare AYON review sessions in OpenRV with Desktop Review: what has to be installed, and opening a review from the Lists page."
icon: review
help_article: 8506818
---

# Reviewing on the desktop

## Overview

The AYON Desktop Review addon integrates AYON’s review management with desktop playback applications. It is designed to work seamlessly with the **Review Sessions** addon, allowing users to create version lists on the server and launch them for high-performance desktop review.

#### Key Features

- **OpenRV Integration:** Uses OpenRV as the primary engine for high-fidelity playback and comparison.
- **Integrated Activity Panel:** Provides a native activity panel within OpenRV that mirrors the [details panel](../../../ayon/web-ui/details-panel.md) on AYON server. This allows users to view previous feedback and submit new comments/annotations without leaving the review environment.

## Installation and Requirements

To use Desktop Review, add the addon to your **Production Bundle** and ensure the following dependencies are also included:

- **Applications Addon** (Recent version)
- **Review Sessions Addon**
- **OpenRV Addon**
- **UI Qt Addon**

#### Software Requirements

- **OpenRV:** Must be installed on the user's local machine.
- **Configuration:** The executable path for OpenRV must be correctly configured in the **Applications Addon** settings.

## Quick Start

1. Navigate to the **Lists** page on the AYON server.
2. Select an existing **Version List** (or create a new one).
3. Open the **List Actions** menu and select **"Open session on a desktop app."**

   ![Quick Start](assets/desktop-review/desktop-review-01.webp)
4. In the resulting dialog, choose the preferred **Representation** (e.g., `review`) to be loaded for each version.

   ![Quick Start](assets/desktop-review/desktop-review-02.webp)
5. The addon will launch OpenRV and automatically load the selected media for review.

<video controls width="100%" src={require('./assets/desktop-review/video.mp4').default}></video>

## Learn more

- [Desktop Review addon](../../../addons/review-desktop/index.md): what the addon adds and how it is set up.
