---
title: AYON MCP server addon
sidebar_label: Overview
description: "The AYON MCP server addon (mcp), not released yet: what it gives AI assistants through the Model Context Protocol, its requirements, connecting an assistant with an API key, the mcp service with its transports and configuration, and the MCP endpoint and tunnel it adds to the server."
addon: mcp
addon_repo: ayon-mcp
addon_version: 0.3.0
addon_surfaces: [services, server]
addon_requires: {server: ">=1.17.0,<2.0.0"}
addon_flags: [alpha, unreleased]
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-mcp/tree/v0.3.0
---

# AYON MCP server addon

<AddonInfo />

:::danger Experimental
The AYON MCP server addon is experimental (alpha) and is **not recommended for production use**.

- An AI assistant can call the wrong tool, or call the right tool with wrong arguments.
- Write tools go through the AYON operations endpoint with the real permissions of the user the assistant acts as. A mistake can change or delete production data.
- Use a restricted API key (or a user with a read-only access group) and prefer a non-production AYON server until the behavior is validated for the studio's workflow.
- The [guardrails](tools.md#guardrails) are defense in depth. They are not a substitute for these precautions.
:::

The AYON MCP server addon (addon name `mcp`) exposes an AYON server to AI assistants such as Claude through the [Model Context Protocol](https://modelcontextprotocol.io) (MCP). An assistant can browse projects, folder hierarchies, tasks, products, versions, representations, events and addon settings, and, when allowed, change them. The addon serves data of the whole AYON server, production tracking and pipeline alike, for anyone who works with AYON through an assistant.

## Requirements

- A service host on the AYON server, such as the AYON Service Host, to run the `mcp` service (image `ynput/ayon-mcp:<addon version>`).
- The API key of the service belongs to an AYON service user.
- Redis, which the server addon uses to route tunnel traffic between server workers.
- An API key for each person who connects, see [API keys](#api-keys).

## Features

- **MCP endpoint on the AYON server**: assistants connect to `https://<ayon-server>/api/mcp` with their own API key and act with their own permissions, see [Server](#server).
- **Curated tools**: tools for projects, entities, events, attributes, addons and settings, see [MCP tools](tools.md#curated-tools).
- **AYON REST API as tools**: every operation of the server's REST API, built from its OpenAPI specification, see [REST tools](tools.md#rest-tools).
- **Tools of other addons**: tools that addons such as [Reports](../reports/index.md) declare themselves, see [Addon tools](tools.md#addon-tools).
- **Discovery and guardrails**: a small set of discovery tools, a confirmation for changes, a guard chain and a read-only mode, see [Tool surface](tools.md#tool-surface) and [Guardrails](tools.md#guardrails).
- **Tunnel transport**: the service connects out to the server and opens no port, see [Transports](#transports).

## Setting up

1. Install the addon and add it to the production bundle. Its version can be set directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. On the [Services](../../../ayon/web-ui/services.md) page, add a service: the AYON Service Host, the **AYON MCP server** addon, its version and the service `mcp`. A service run by the Service Host uses [tunnel mode](#tunnel-mode).
3. Each person who connects gets an API key, see [API keys](#api-keys).
4. Each person adds the server address `https://<ayon-server>/api/mcp` and their key to their assistant, see [Assistant configuration](#assistant-configuration).

### API keys

Each person connects with their own AYON credentials, so the assistant acts with that person's permissions. How a person gets them depends on the [plan](../../../ayon/plans.md):

| Plan | How a person connects |
|---|---|
| Community | With an API key created through the REST API (`POST /api/users/<user>/apikeys`, AYON server 1.17.3 or newer). Each person manages their own key by hand, see [Creating a key through the REST API](#creating-a-key-through-the-rest-api). |
| AYON Pro | With an API key created on the Profile page, in [Personal API keys](../../../ayon/web-ui/account/profile.md#personal-api-keys), part of the [Power Pack](../power-pack/index.md). A new key comes with ready-made configurations for Claude Code, VS Code and Claude Desktop, filled in with the key and this server's address. |
| AYON Studio | With a personal API key, as in AYON Pro, which Studio includes. Later also by approving the assistant in AYON through OAuth, without creating a key, which suits larger studios. OAuth is not released yet, see below. |

A restricted key, such as one of a user with a read-only access group, limits what the assistant can change; see the caution at the top of this page.

:::note In development
Signing in through OAuth comes with a separate AYON OAuth addon, an authorization server for applications that connect to AYON, which is being developed for AYON Studio. It is not released yet. Until then, assistants that can only sign in with OAuth and cannot send an API key cannot connect.
:::

#### Creating a key through the REST API

Without the Power Pack, a person creates a key of their own with two requests: signing in returns a session token, the same kind the launcher gets when it signs in, and that token, sent as `Authorization: Bearer`, creates the key. The key is chosen by the person (here a random hex string) and is then what the assistant sends as `x-api-key`; the session token is not used by the assistant. It needs AYON server 1.17.3 or newer, and `curl`, `jq` and `openssl` on the machine. Replace the server address, the user name and the password:

```bash
AYON=https://ayon.example.com
TOKEN=$(curl -s -X POST "$AYON/api/auth/login" -H 'content-type: application/json' \
  -d '{"name": "<username>", "password": "<password>"}' | jq -r .token)
KEY=$(openssl rand -hex 16)
curl -X POST "$AYON/api/users/<username>/apikeys" \
  -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -d "{\"label\": \"mcp-laptop\", \"key\": \"$KEY\", \"expires\": $(( $(date +%s) + 90 * 86400 ))}"
echo "$KEY"
```

The key expires after the time set in `expires`, here 90 days. It is shown only by the last command, because AYON stores only its hash. To revoke it, `DELETE $AYON/api/users/<username>/apikeys/<id>`, with the id listed by `GET $AYON/api/users/<username>/apikeys`. The same steps are in the README of the [ayon-mcp repository](https://github.com/ynput/ayon-mcp#getting-your-api-key).

### Assistant configuration

The assistant needs the address and the API key, sent in the `x-api-key` header.

| Assistant | Configuration |
|---|---|
| Claude Code | `claude mcp add --transport http ayon https://<ayon-server>/api/mcp --header "x-api-key: <key>"` |
| VS Code and editors based on it | An `http` server in `mcp.json`, with the address as `url` and `x-api-key` in `headers`. |
| Claude Desktop | Configured in `claude_desktop_config.json` with a local (stdio) server: the assistant starts the MCP server from a copy of the repository on the workstation (`scripts/start_local.ps1`, or `scripts/start_local.sh` on Linux and macOS), with the API key and the AYON server address. |

The exact configuration files for each assistant, and running the server locally, are described in the README of the [ayon-mcp repository](https://github.com/ynput/ayon-mcp).

## Services

### `mcp`

The `mcp` service implements the MCP tools, applies the [guardrails](tools.md#guardrails) and calls the AYON API on behalf of the caller. It is started on the [Services](../../../ayon/web-ui/services.md) page, see [Setting up](#setting-up). The tools it offers are described on [MCP tools](tools.md).

When it starts, the service fetches the OpenAPI specification of the AYON server to build its [REST tools](tools.md#rest-tools), so it is restarted after an AYON server upgrade. In the background, it then asks the addons of the bundle for their [addon tools](tools.md#addon-tools).

#### Transports

The service can reach assistants in three ways.

| Transport | How it runs | Authentication |
|---|---|---|
| Tunnel (default for a service run by the AYON Service Host) | The service connects out to the WebSocket of the addon and opens no port. Assistants use the URL of the AYON server. | The AYON server authenticates the caller (`x-api-key` or `Authorization` header). The service calls AYON with its own service key and `x-as-user: <caller>`, so the permissions of the caller apply. |
| HTTP (streamable HTTP) | The service listens on port `8088` (`AYON_MCP_PORT`) at `/mcp`. Used for a standalone container or a service with `AYON_MCP_TRANSPORT=http`. | Each request must carry an `x-api-key` header. The key is validated against the AYON server and the call acts as the user of that key. |
| Local (stdio) | The assistant starts the service as a local process (`python -m ayon_mcp.cli`, or the `scripts/start_local` scripts of the repository). | One API key from `AYON_API_KEY` or `--api-key`, used for all calls. |

The transport of a containerized service is chosen by `AYON_MCP_TRANSPORT` (`http` or `tunnel`). When it is not set, a service run by the AYON Service Host (which sets `AYON_ADDON_NAME` and `AYON_SERVICE_NAME`) uses `tunnel` and anything else uses `http`.

#### Tunnel mode

- The tunnel forwards plain HTTP and streams responses back chunk by chunk, so server-sent events are not buffered. Responses are flow controlled per request.
- Only a service user can open the tunnel. A service with a non-service or wrong API key is rejected, logs why and retries about every 30 seconds.
- The service and the addon check a tunnel protocol version when connecting, so the service must be of the same version as the addon.
- The credentials of the caller are not forwarded to the service. The service receives only the authenticated user name.
- The MCP application runs stateless, so several service replicas can connect at once. A request is handled by a server worker holding a tunnel, or routed through Redis to the worker that holds one.
- Each addon version has its own tunnels, so production and staging services don't mix. A service resolves its tunnel URL from `AYON_MCP_TUNNEL_URL`, then from `AYON_ADDON_NAME` and `AYON_ADDON_VERSION`, then from the `mcp` addon version in the production bundle.

#### Configuration

The service is configured by environment variables, set on the service on the AYON Services page. The package ignores environment values other than the image.

| Variable | Meaning |
|---|---|
| `AYON_SERVER_URL`, `AYON_API_KEY` | AYON server and key of the service. Required. In tunnel mode the key must belong to a service user. |
| `AYON_MCP_TRANSPORT` | `http` or `tunnel`, see [Transports](#transports). |
| `AYON_MCP_PORT` | Listening port in HTTP mode (default `8088`). |
| `AYON_MCP_TUNNEL_URL` | Explicit WebSocket URL of the tunnel. |
| `AYON_MCP_TOOL_EXPOSURE` | `direct` registers every tool as an MCP tool, see [Tool surface](tools.md#tool-surface). |
| `AYON_MCP_GUARDS`, `AYON_MCP_READ_ONLY`, `AYON_MCP_ADMIN_TOOLS` | The guard chain, read-only mode and admin tools, see [Guardrails](tools.md#guardrails). |
| `AYON_MCP_ENABLE_OPENAPI_TOOLS` | `false` (also `0`, `no`, `off`) turns off the [REST tools](tools.md#rest-tools); only the curated tools remain. Default `true`. |
| `AYON_MCP_ENABLE_ADDON_TOOLS` | `false` turns off the [addon tools](tools.md#addon-tools). Default `true`. |
| `AYON_MCP_ADDON_VARIANT` | The bundle whose addons are asked for tools: `production` (default, or `AYON_DEFAULT_SETTINGS_VARIANT` when set), `staging`, or the name of a dev bundle. |
| `AYON_MCP_ADDON_REFRESH_SECONDS` | How often, at most, the service checks the bundle for changed addon versions (default `60`; `0` turns the periodic check off). |
| `AYON_MCP_OTEL_ENABLED` | `true` exports OpenTelemetry traces, metrics and logs to the endpoints in `OTEL_EXPORTER_OTLP_ENDPOINT` and `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT`. Default `false`. |

## Server

### MCP endpoint and tunnel

The server addon publishes the MCP endpoint on the AYON server. It authenticates every MCP request as a normal AYON request and forwards it to the `mcp` service through the tunnel; while no service is connected, the endpoint answers with HTTP 503. The addon has no settings and stores no data.

Assistants use the stable address `https://<ayon-server>/api/mcp`. The AYON server redirects it (HTTP 307) to the MCP endpoint of the addon version in the production bundle, so the client configuration survives addon updates; `?variant=staging` redirects to the staging bundle instead.

### Endpoints

Under `/api/addons/mcp/<version>`:

| Endpoint | What it does |
|---|---|
| `GET`, `POST`, `DELETE /mcp` | The MCP endpoint (streamable HTTP), answered by the `mcp` service. |
| `/ws` (WebSocket) | The tunnel the `mcp` service connects to. |

The MCP endpoint needs a signed-in user; the WebSocket accepts only service users. The addon emits no events.

## Related

- [MCP tools](tools.md)
- [Personal API keys](../../../ayon/web-ui/account/profile.md#personal-api-keys)
- [Services](../../../ayon/web-ui/services.md)
- [Reports addon](../reports/index.md)
- [Power Pack addon](../power-pack/index.md)
