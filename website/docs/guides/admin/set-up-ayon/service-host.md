---
title: Set up the AYON Service Host
sidebar_label: "2. Service host"
description: "Running the AYON Service Host (ASH) on premise: what it needs, running it in a separate stack or in the same Docker stack as the AYON server, its configuration, and stopping orphaned service containers."
verified: 2026-12-31
sources:
  - https://community.ynput.io/t/setting-up-ayon-service-host-ash/1535
  - https://github.com/ynput/ash
  - https://github.com/ynput/ash/blob/main/ash/config.py
  - https://github.com/ynput/ayon-docker/blob/main/docker-compose.worker.yml
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up the AYON Service Host

The AYON Service Host (ASH) runs the services of addons as Docker containers. The AYON server decides which services should run, and ASH starts and stops them. To set it up:

1. [Check what the AYON Service Host needs](#check-what-the-ayon-service-host-needs): Docker, and the API key of a service user.
2. Run the AYON Service Host, [in the same stack as the server](#run-the-ayon-service-host-in-the-same-stack-as-the-server) or [in a separate stack](#run-the-ayon-service-host-in-a-separate-stack), also on another machine.
3. [Create the services in AYON](#create-the-services-in-ayon).

A server on Ynput Cloud already has one ASH in the cloud. Run one in the studio too when a service has to reach the studio storage or the farm, for example the Web Publisher.

How it works is described in [Addon services](../../../reference/server/services.md).

## Check what the AYON Service Host needs

- An **API key of a service user**. ASH only accepts service accounts. A service user is created on the Users page of the web app, or with `settings/template.json` of `ayon-docker`. ASH passes the key on to the services it starts.
- The Docker socket, `/var/run/docker.sock`, mounted into the ASH container, so that ASH can start and stop containers.
- A URL to the AYON server that is reachable from the worker.
- Access to the Docker images of the services. In an air-gapped studio, the images have to be in the worker's local Docker image cache beforehand, for example with `docker load`, or available from a local registry mirror. When ASH cannot pull an image, it uses the one in the local cache.

ASH is the Docker image [`ynput/ayon-ash`](https://hub.docker.com/r/ynput/ayon-ash/tags). The API keys and server addresses in the examples below have to be replaced with your own.

## Run the AYON Service Host in the same stack as the server

The `ayon-docker` repository comes with an ASH worker, `docker-compose.worker.yml`, that runs in the same stack as the server. It is added to the stack in the `.env` file of the `ayon-docker` folder:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bash
COMPOSE_FILE=docker-compose.yml;docker-compose.worker.yml
AYON_API_KEY=veryinsecurapikey
```

</TabItem>
<TabItem value="unix" label="Linux/Mac">

```bash
COMPOSE_FILE=docker-compose.yml:docker-compose.worker.yml
AYON_API_KEY=veryinsecurapikey
```

</TabItem>
</Tabs>

`AYON_API_KEY` is the API key of a service user, created by the `setup` command or on the Users page. Then the stack is started:

```bash
docker compose up -d
```

## Run the AYON Service Host in a separate stack

On the machine chosen for ASH, a folder such as `ayon-ash` holds a `docker-compose.yml`:

```yaml
services:
  worker:
    image: ynput/ayon-ash:latest
    hostname: worker-01
    restart: unless-stopped
    volumes:
      - "/var/run/docker.sock:/var/run/docker.sock"
    environment:
      - "AYON_API_KEY=veryinsecurapikey"
      - "AYON_SERVER_URL=https://ayon.example.com"
```

- `hostname` is the name of the worker on the Services page.
- `AYON_API_KEY` is the API key of a service user.
- `AYON_SERVER_URL` is the URL of the AYON server, including the scheme. It has to be reachable from inside the container, so it is the full address of the server, for example `http://192.168.1.10:5000` or `https://ayon.example.com`, not `localhost`.

With `restart: unless-stopped`, the worker starts again whenever Docker starts, for example after a reboot. The worker is started from that folder:

```bash
docker compose up -d
```

## Create the services in AYON

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service**. The worker is offered as **Host**. If it isn't, see [When the AYON Service Host doesn't appear](#when-the-ayon-service-host-doesnt-appear). Which services an addon has is in its [setup guide](../addons/index.md).

## Configure the AYON Service Host

ASH has further optional settings, set as environment variables with the `AYON_` prefix. Each is added as a line in the `environment` section of the `worker` service, for example `- "AYON_LOG_LEVEL=INFO"`:

| Variable | Default | Description |
|---|---|---|
| `AYON_HOSTNAME` | the container hostname | Name of the worker on the Services page. The name has to stay the same, so either this variable or the container hostname (`hostname` in Compose) is set; otherwise Docker gives every new container a random hostname. |
| `AYON_NETWORK`, `AYON_NETWORK_MODE` | the network of the ASH container | Docker network or network mode for the services ASH starts. |
| `AYON_LOG_LEVEL` | `DEBUG` | Console log level: `TRACE`, `DEBUG`, `INFO`, `WARNING`, `ERROR` or `CRITICAL`. |
| `AYON_LOG_MODE` | `text` | Log format, `text` or `json`. |
| `AYON_LOG_CONTEXT` | `False` | Print the log context along with the message. |

## When the AYON Service Host doesn't appear

The worker's log gives the cause. It is shown from the folder of the worker's compose file:

```bash
docker compose logs -f worker
```

In both setups on this page, `worker` is the name of the ASH service in the compose file.

Example error messages:

- `Unable to connect to the server... Retrying`: `AYON_SERVER_URL` is not reachable from inside the container, see [Run the AYON Service Host in a separate stack](#run-the-ayon-service-host-in-a-separate-stack).
- `Unable to login. Error: 401`: `AYON_API_KEY` is wrong. Another error code means that `AYON_SERVER_URL` points to something other than the AYON server.
- `Heartbeat: No response`, repeated: `AYON_API_KEY` belongs to a regular user. It has to be the API key of a service user.

## Stop orphaned containers of the AYON Service Host

ASH runs each service as a container named `aysvc_<service name>` and stops it when the service should no longer run. If a container fails to stop, for example because its ASH worker is no longer running, it keeps running and is stopped by hand on the worker's machine:

```bash
docker ps | grep aysvc
docker stop <container_id>
```

The container is removed when it stops.

## Learn more

- [Addon services](../../../reference/server/services.md)
- [Services](../../../reference/web-ui/services.md)
- [Your own server](on-premise.md)
- Discussions about ASH are tagged `ash` on the [Ynput forums](https://community.ynput.io/tag/ash).
