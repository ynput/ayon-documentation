---
title: Set up your own AYON server
sidebar_label: Your own server
description: "Running the AYON server on the studio's own machines with Docker: the host machine and prerequisites, the default deployment, HTTPS, email, and an FAQ on backups, migration, logs, monitoring and database access."
verified: 2026-12-31
sources:
  - https://community.ynput.io/t/recommended-self-hosted-server-specifications/1098
  - https://github.com/ynput/ayon-docker
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/config/ayonconfig.py
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/background/log_collector.py
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up your own AYON server

To run the AYON server on a machine of the studio, or on a virtual machine at a cloud provider:

1. [Check the host machine of the AYON server](#check-the-host-machine-of-the-ayon-server): Docker, Git and enough resources.
2. [Deploy the AYON server with Docker](#deploy-the-ayon-server-with-docker), and change the default password.
3. [Serve AYON over HTTPS](#serve-ayon-over-https). Some features, such as the Review addon, need it.
4. [Set up email for the AYON server](#set-up-email-for-the-ayon-server), for password resets and guest invitations.
5. [Back up the AYON server](#back-up-the-ayon-server) regularly. The studio updates, backs up and monitors it.
6. [Set up the AYON Service Host](service-host.md), if you use addons with services. It isn't part of the default deployment.

The deployment uses the official repository [ayon-docker](https://github.com/ynput/ayon-docker), as it is or as a reference for a setup of your own. A self-hosted server can be connected to a subscription on [Ynput Cloud](../../../reference/ynput-cloud/index.md).

## Check the host machine of the AYON server

| Use | vCPU | RAM | Storage |
|---|---|---|---|
| Starting point for a studio | 4 | 16 GB | 100 GB or more, scalable |
| Basic testing with one or two users | 1 | 2 GB | up to 50 GB |

The storage needed depends on the number and size of the projects. Docker only uses the resources the server needs, so the resource use of a running instance can be read from Docker's runtime metrics and the machine adjusted.

The machine needs Docker and Git, plus Make on Linux and macOS, or PowerShell on Windows.

:::tip

The commands on this page use `docker compose`. The older standalone `docker-compose` (with a hyphen) is deprecated and can fail to update the server with recent Docker versions, so it is replaced with the `docker compose` plugin, see [Migrate to Compose V2](https://docs.docker.com/compose/releases/migrate/).
:::

:::info Host machine operating system notes

When deploying the AYON server on:
- Windows: Docker Desktop with WSL 2 is needed to run the server's Linux containers.
- macOS: Port 5000 is often taken by the AirPlay Receiver. Either set `AYON_STACK_SERVER_PORT=5001` or turn the AirPlay Receiver off in the system settings.
:::

## Deploy the AYON server with Docker

The `docker compose` command starts the `server` container along with the `postgres` and `redis` containers. The optional `setup` command then creates the admin `admin` with the password `admin`, and the service user `service` with the API key `veryinsecurapikey`. See [Helper commands](../../../reference/server/configuration.md#helper-commands).

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
git clone https://github.com/ynput/ayon-docker.git
cd ayon-docker
docker compose up -d
./manage.ps1 setup
```

</TabItem>
<TabItem value="unix" label="Linux/Mac">

```bash
git clone https://github.com/ynput/ayon-docker.git
cd ayon-docker
docker compose up -d
make setup
```

</TabItem>
</Tabs>

The server answers on `http://localhost:5000/`. Without the `setup` command, the first visit asks to create an admin user. After the first sign-in, the [first-run setup](../../../reference/web-ui/dialogs/first-run-setup.md) offers to install the latest pipeline release.

:::caution Change the default accounts

The password of `admin` and the API key of `service` are the same in every deployment. Change both before others can reach the server.

:::

A studio that uses AYON only as a production tracker can skip the first-run setup.

## Serve AYON over HTTPS

AYON can be served over HTTPS by placing a reverse proxy such as [Caddy](https://caddyserver.com/), [NGINX](https://nginx.org/) or [Traefik](https://traefik.io/traefik) in front of the `server` container.

Running AYON server over HTTPS unlocks features that are restricted by web browsers when serving over plain HTTP, such as clipboard copy and paste and features used by addons like AYON Review.

The `ayon-docker` repository does not provide an official HTTPS setup, as each studio can set it up in its own way. An example setup with Caddy is on the community forum: [Running a self-hosted AYON server with HTTPS](https://community.ynput.io/t/running-a-self-hosted-ayon-server-with-https/3289).

With a certificate signed by the studio's own certificate authority, the workstations need the CA certificate too, see [Give the workstation access to the AYON server](workstations.md#give-the-workstation-access-to-the-ayon-server). With more than one proxy in front of the server, set `AYON_TRUSTED_PROXY_HOPS`, see [Server configuration](../../../reference/server/configuration.md#environment-variables).

## Configure the AYON server

The port, the version of the server, the password rules, sessions and logs are set with environment variables. The main ones, and where to write them, are in [Server configuration](../../../reference/server/configuration.md#environment-variables).

## Set up email for the AYON server

To send emails, such as the ones for a forgotten password, the server needs an SMTP server, unless it's connected to an active Ynput Cloud subscription. The variables are in [Email](../../../reference/server/configuration.md#email).

## Update the AYON server

[Update the server](../update-the-server.md) goes through it: back up, update, check, and go back if something is wrong.

## Back up the AYON server

A server is backed up with a database dump and a copy of the files it holds. A project is backed up the same way, for the project only.

| Scope | Back up | Restore |
|---|---|---|
| One project | `make dump projectname=<name>` (Windows: `./manage.ps1 dump <name>`) writes `dump.<name>.sql`. `storage/server/projects/<name>` is copied. | `make restore projectname=<name>` (Windows: `./manage.ps1 restore <name>`) applies the dump, and the project folder is copied back. |
| Whole server | `docker compose exec postgres pg_dump -U ayon > <file>.sql`. The `storage/` and `addons/` directories are copied. | The two directories are copied back, then `docker compose exec -T postgres psql -U ayon ayon < <file>.sql` and `docker compose up -d`. |

A project dump contains the project's settings overrides. The published files and workfiles of a project are on the studio storage and are backed up with it.

### Back up the AYON settings

There is no dedicated tool for backing up settings. They can be read through the REST API: the list of addons and versions ([`get all settings`](/api#tag/Addons/operation/get_all_settings)), the studio overrides of each addon ([`get_raw_addon_studio_overrides`](/api#tag/Addons/operation/get_raw_addon_studio_overrides)) and the project overrides of each addon and project ([`get_raw_addon_project_overrides`](/api#tag/Addons/operation/get_raw_addon_project_overrides)), or the equivalent functions of the AYON Python API. Saving and versioning the result is up to the studio.

### Move projects between AYON servers

A project moves to another AYON server by restoring a project backup or a full server backup there. For a server hosted on Ynput Cloud, the migration is done by AYON support.

## View the logs of the AYON server

In the web app, on the [Event Viewer](../../../reference/web-ui/event-viewer.md) page.

For troubleshooting, the Docker log of the `server` container has more detail, such as debug messages and API requests:

```bash
docker compose logs -t -n 1000 server
```

The levels shown in each are set by `AYON_LOG_LEVEL_DB` (Event Viewer) and `AYON_LOG_LEVEL` (Docker log), see [Configuration](../../../reference/server/configuration.md#environment-variables).

## Monitor the resources of the AYON server

`docker stats` shows the CPU, memory, network and disk use of the three containers. It is the way to see how much a running server uses and whether the machine needs to change.

## See the release information of the AYON server

The release information of a running server is in the `RELEASE` file of the server image:

```bash
docker compose exec server cat RELEASE
```

## Connect to the AYON database

:::caution

Direct access gives full control over the AYON database: data can be read, added and removed. A wrong change can break the production server, so direct access is best kept for reading.
:::

The `dbshell` target opens a Postgres shell. A graphical client such as pgAdmin needs the Postgres port published: the `postgres` service in `docker-compose.yml` gets `ports: - 5432:5432`, and the containers are rebuilt. The user name, password and database are the ones in `AYON_POSTGRES_URL`. A step-by-step guide for pgAdmin is on the community forum: [How to connect to AYON database via pgAdmin](https://community.ynput.io/t/how-to-connect-to-ayon-database-via-pgadmin/3288).

## Learn more

- [Server configuration](../../../reference/server/configuration.md): variables, commands and folders
- [AYON Service Host](service-host.md)
- [Artist workstations](workstations.md)
- [Ynput Cloud hosting](cloud.md)
- [Bundles](../../../reference/web-ui/studio/bundles.md), for installing addons and dependency packages in the web app
