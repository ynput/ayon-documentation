---
title: Server configuration
description: "Reference of a self-hosted AYON server: the environment variables of the Compose file and the server, email, the helper commands of ayon-docker, the command-line tools, and the folders where the server keeps addons, installers, thumbnails and reviewables."
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-docker
  - https://github.com/ynput/ayon-backend/blob/1.18.3/ayon_server/config/ayonconfig.py
  - https://github.com/ynput/ayon-backend/blob/1.18.3/start.sh
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/background/log_collector.py
---

# Server configuration

The configuration, commands and folders of a server the studio hosts itself. How to install one is in [Your own server](../../guides/admin/set-up-ayon/on-premise.md); a server on [Ynput Cloud](../../guides/admin/set-up-ayon/cloud.md) is configured by Ynput.

## Environment variables

Configuration is set with environment variables, in two places:

- The `AYON_STACK_*` variables configure the Compose file itself. They go in a `.env` file in the `ayon-docker` directory, which Docker Compose reads automatically.
- The server variables (`AYON_*`) are passed to the `server` container, with an `environment` section under `server` in `docker-compose.yml`. Adding `env_file: .env` to the `server` service instead passes the whole `.env` file to the container.

After a change, `docker compose up -d` recreates the containers whose settings changed.

The `AYON_STACK_*` variables:

| Variable | Default | Description |
|---|---|---|
| `AYON_STACK_SERVER_TAG` | `latest` | Version of the server image. `latest` is the most recent release and `dev` the version in active development. All tags are on [Docker Hub](https://hub.docker.com/r/ynput/ayon/tags). |
| `AYON_STACK_SERVER_PORT` | `5000` | Port the server is published on. |
| `AYON_STACK_POSTGRES_TAG` | `17` | Version of the Postgres image. |

The server itself reads variables with the `AYON_` prefix. The name of each is the upper-cased setting name in [`ayonconfig.py`](https://github.com/ynput/ayon-backend/blob/develop/ayon_server/config/ayonconfig.py), which has the full list. The main ones:

| Variable | Default | Description |
|---|---|---|
| `AYON_POSTGRES_URL` | `postgres://ayon:ayon@postgres/ayon` | Postgres connection string. |
| `AYON_POSTGRES_POOL_SIZE`, `AYON_POSTGRES_POOL_TIMEOUT` | `64`, `20` | Size and timeout of the Postgres connection pool. |
| `AYON_REDIS_URL` | `redis://redis/` | Redis connection string. |
| `AYON_ADDONS_DIR` | `/addons` | Directory with the addons. |
| `AYON_AUTH_PASS_PEPPER` | `supersecretpasswordpepper` | Secret string used to salt password hashes. It should be changed for a server that is reachable from outside. |
| `AYON_AUTH_PASS_MIN_LENGTH`, `AYON_AUTH_PASS_COMPLEX` | `8`, `True` | Minimum password length and complexity requirement. |
| `AYON_SESSION_TTL` | `259200` (72 hours) | Session lifetime in seconds. |
| `AYON_DISABLE_CHECK_SESSION_IP` | `False` | `True` keeps a session valid when the public IP address of its client changes. It is the default of **Check Session IP** in the [Global settings](../web-ui/studio/global.md): a value saved there wins. |
| `AYON_SESSION_IP_ALLOWED_RANGES` | none | IP ranges, separated by commas, for example `198.51.100.0/24,2001:db8::/32`. A session stays valid when the IP address changes within one of them. The default of **Allowed Session IP Ranges** in the Global settings: a value saved there wins. |
| `AYON_TRUSTED_PROXY_HOPS` | `1` | Number of reverse proxies in front of the server, used to read the IP address of the client. `0` when the server is reached directly. |
| `AYON_MAX_FAILED_LOGIN_ATTEMPTS`, `AYON_FAILED_LOGIN_BAN_TIME` | `10`, `600` | Failed logins allowed before an IP address is banned, and the ban in seconds. |
| `AYON_MOTD`, `AYON_MOTD_PATH` | none, `/storage/motd.md` | Message shown on the login page, as text or as a file, while **Login Page Message** in the Global settings is empty. |
| `AYON_LOG_LEVEL` | `DEBUG` | Console log level: `TRACE`, `DEBUG`, `INFO`, `WARNING`, `ERROR` or `CRITICAL`. |
| `AYON_LOG_LEVEL_DB` | `INFO` | Lowest level of the log messages stored as events and shown in the [Event Viewer](../web-ui/event-viewer.md). |
| `AYON_LOG_RETENTION_DAYS` | `7` | Days the log messages are kept in the Event Viewer. |
| `AYON_EVENT_RETENTION_DAYS` | none | Days events are kept. Empty keeps them. |
| `AYON_USE_GIT_SUFFIX_FOR_ADDONS` | `True` | Adds `+git` to the version of an addon directory that contains a `.git` folder. |
| `AYON_DEFAULT_PROJECT_STORAGE_TYPE` | `local` | Where the server stores project files such as thumbnails: `local` or `s3`. |
| `AYON_DEFAULT_PROJECT_STORAGE_ROOT` | `/storage/server/projects` | Directory of project files for the `local` type. |
| `AYON_OFFLINE_MODE` | `False` | Stops the server from reaching external services. |
| `AYON_RUN_MAINTENANCE` | `True` | Runs the maintenance procedure in the background. It is set to `false` when the server is scaled to several instances. |

## Email

Servers with an active Ynput Cloud subscription send email through Ynput servers, so no configuration is needed. A self-hosted server needs an SMTP server for emails such as password recovery:

| Variable | Description |
|---|---|
| `AYON_EMAIL_FROM` | Sender address. Default `noreply@ynput.cloud`. |
| `AYON_EMAIL_SMTP_HOST`, `AYON_EMAIL_SMTP_PORT` | SMTP host and port. |
| `AYON_EMAIL_SMTP_TLS` | Use SSL for the connection. Default `False`. |
| `AYON_EMAIL_SMTP_USER`, `AYON_EMAIL_SMTP_PASS` | SMTP credentials. |

Once SMTP is set and the server is restarted, a **Reset password** link appears on the login page. It can be used to test that emails are sent: the password only changes when the link in the email is followed.

## Helper commands

The `ayon-docker` repository has helper commands, run from its folder: `make <target>` on Linux and macOS, `./manage.ps1 <target>` on Windows. On Windows, the execution policy may need to be set with `Set-ExecutionPolicy RemoteSigned` in PowerShell.

| Target | What it does |
|---|---|
| `setup` | Applies `settings/template.json`: server settings, and users such as a service account with a fixed API key. |
| `dbshell` | Opens a Postgres shell (`docker compose exec postgres psql -U ayon ayon`). |
| `reload` | Reloads the running server. |
| `dump projectname=<name>`, on Windows `dump <name>` | Writes the database of a project to `dump.<name>.sql`. |
| `restore projectname=<name>`, on Windows `restore <name>` | Restores a project from `dump.<name>.sql`. |
| `update` | Pulls the server image and rebuilds the `server` container. |

:::danger Default API key on a server reachable from the internet

The example API key in [`settings/template.json`](https://github.com/ynput/ayon-docker/blob/main/settings/template.json) is not secret. A server reachable from the internet needs its own key, set in the file or created as a service user on the Users page.
:::

## Command-line tools

Since AYON server `1.11.0`, the server image contains command-line tools, run as `docker compose exec server ay <tool name>`. `docker compose exec server ay --help` lists them.

## Directory layout

Two folders of the `ayon-docker` directory are mounted into the `server` container and hold its files:

| Folder | Holds |
|---|---|
| `./addons` | The installed addons, as `addons/<addon name>/<addon version>/`. See [Addons directory](#addons-directory). |
| `./storage` | Files the server stores itself, such as launcher installers, dependency packages, thumbnails and reviewables. See [Storage directory](#storage-directory). |

:::note

The `./storage` folder is not the studio storage. The published products and workfiles of a project are on the studio storage, not in this folder.
:::

### Addons directory

This is where the server keeps the installed addons, as `addons/<addon name>/<addon version>/`.

- Removing an addon version from this directory removes it from the server. Removing it on the [Addons](../web-ui/studio/addons.md) page of the web UI is safer, because the web UI does not remove a version that a bundle uses.
- Adding an addon version requires the contents of the **addon's release `.zip` package, not the repository,** in a folder named after the version.
- A clone of an addon repository in this directory is used for development, see [Developer mode](../../developer/developer-mode.md#addon-code-inside-the-server).

### Storage directory

```text
storage/
  ├── addons
  │     └── <addon name>           files uploaded to an addon, e.g. Slater templates, registered workflows
  ├── desktop
  │     ├── dependency_packages
  │     └── installers             AYON launcher installers
  ├── server
  │     ├── avatars
  │     └── projects
  │           └── <project name>
  │                 ├── filmstrips
  │                 ├── thumbnails
  │                 └── uploads    reviewables, comment attachments
  └── static
```
This is where the server keeps files uploaded to addons, which every version of the addon uses, uploaded launcher installers, dependency packages, and project thumbnails and reviewables.

- The server manages this folder. Manual changes here can break the server.
- Files in `server` are only copied, for backup and restore. Everything else goes through the web app or the API.

:::note

The reviewables in `uploads` are the files the web app plays, processed by the server. They are separate from the review files the pipeline publishes to the studio storage.
:::

## Related

- [Your own server](../../guides/admin/set-up-ayon/on-premise.md)
- [Storage](storage.md)
- [Global settings](../web-ui/studio/global.md)
