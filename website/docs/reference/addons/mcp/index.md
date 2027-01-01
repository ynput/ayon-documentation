---
title: MCP server addon
sidebar_label: Overview
description: "The MCP server addon (mcp): what it gives AI assistants through the Model Context Protocol, its requirements, connecting an assistant with an API key, the mcp service with its transports and configuration, and the MCP endpoint and tunnel it adds to the server."
addon: mcp
addon_repo: ayon-mcp
addon_category: production-tracking
addon_version: 0.5.0
addon_surfaces: [services, server]
addon_requires: {server: ">=1.17.8,<2.0.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-mcp/tree/0.5.0
---

# MCP server addon

<AddonInfo />

:::danger Not recommended for production use

- An AI assistant can call the wrong tool, or call the right tool with wrong arguments.
- Write tools go through the AYON operations endpoint with the real permissions of the user the assistant acts as. A mistake can change or delete production data.
- Use a restricted API key (or a user with a read-only access group) and prefer a non-production AYON server until the behavior is validated for the studio's workflow.
- The [guardrails](tools.md#guardrails) are defense in depth. They are not a substitute for these precautions.
:::

The MCP server addon (addon name `mcp`) exposes an AYON server to AI assistants such as Claude through the [Model Context Protocol](https://modelcontextprotocol.io) (MCP). An assistant can browse projects, folder hierarchies, tasks, products, versions, representations, events and addon settings, and, when allowed, change them. The addon serves data of the whole AYON server, production tracking and pipeline alike, for anyone who works with AYON through an assistant.

## Requirements

- A service host on the AYON server, such as the AYON Service Host, to run the `mcp` service (image `ynput/ayon-mcp:<addon version>`).
- The API key of the service belongs to an AYON service user.
- Redis, which the server addon uses to route tunnel traffic between server workers.
- An API key for each person who connects, see [API keys](../../../guides/admin/addons/mcp-server.md#create-an-ayon-api-key-for-each-person).

## Features

- **MCP endpoint on the AYON server**: assistants connect to `https://<ayon-server>/api/mcp` with their own API key and act with their own permissions, see [Server](#server).
- **Curated tools**: tools for projects, entities, events, attributes, addons and settings, see [MCP tools](tools.md#curated-tools).
- **AYON REST API as tools**: every operation of the server's REST API, built from its OpenAPI specification, see [REST tools](tools.md#rest-tools).
- **Tools of other addons**: tools that addons such as [Reports](../reports/index.md) declare themselves, see [Addon tools](tools.md#addon-tools).
- **Discovery and guardrails**: a small set of discovery tools, a confirmation for changes, a guard chain and a read-only mode, see [Tool surface](tools.md#tool-surface) and [Guardrails](tools.md#guardrails).
- **Tunnel transport**: the service connects out to the server and opens no port, see [Transports](#transports).

## Services

### `mcp`

The `mcp` service implements the MCP tools, applies the [guardrails](tools.md#guardrails) and calls the AYON API on behalf of the caller. It is started on the [Services](../../web-ui/services.md) page, see [Connect an AI assistant](../../../guides/admin/addons/mcp-server.md#start-the-mcp-server-of-ayon). The tools it offers are described on [MCP tools](tools.md).

When it starts, the service fetches the OpenAPI specification of the AYON server to build its [REST tools](tools.md#rest-tools), so it is restarted after an AYON server upgrade. In the background, it then asks the addons of the bundle for their [addon tools](tools.md#addon-tools).

#### Transports

The service can reach assistants in three ways.

| Transport | How it runs | Authentication |
|---|---|---|
| Tunnel (default for a service run by the AYON Service Host) | The service connects out to the WebSocket of the addon and opens no port. Assistants use the URL of the AYON server. | The AYON server authenticates the caller (`x-api-key` or `Authorization` header). The service calls AYON with its own service key and `x-as-user: <caller>`, so the permissions of the caller apply. |
| HTTP (streamable HTTP) | The service listens on port `8088` (`AYON_MCP_PORT`) at `/mcp`. Used for a standalone container or a service with `AYON_MCP_TRANSPORT=http`. | Each request must carry an `x-api-key` header. The key is validated against the AYON server and the call acts as the user of that key. |
| Local (stdio) | The assistant starts the service as a local process (`python -m ayon_mcp.cli`, or the `scripts/start_local` scripts of the repository). | One API key from `AYON_API_KEY` or `--api-key`, used for all calls. |

The transport of a containerized service is chosen by `AYON_MCP_TRANSPORT` (`http` or `tunnel`), which a service created on the Services page has set to `tunnel`. When it is not set, a service run by the AYON Service Host (which sets `AYON_ADDON_NAME` and `AYON_SERVICE_NAME`) uses `tunnel` and anything else uses `http`.

#### Tunnel mode

- The tunnel forwards plain HTTP and streams responses back chunk by chunk, so server-sent events are not buffered. Responses are flow controlled per request.
- Only a service user can open the tunnel. A service with a non-service or wrong API key is rejected, logs why and retries about every 30 seconds.
- The service and the addon check a tunnel protocol version when connecting, so the service is kept at the same version as the addon.
- The credentials of the caller are not forwarded to the service. The service receives only the authenticated user name.
- The MCP application runs stateless, so several service replicas can connect at once. A request is handled by a server worker holding a tunnel, or routed through Redis to the worker that holds one.
- Each addon version has its own tunnels, so production and staging services don't mix. A service resolves its tunnel URL from `AYON_MCP_TUNNEL_URL`, then from `AYON_ADDON_NAME` and `AYON_ADDON_VERSION`, then from the `mcp` addon version in the production bundle.

#### Configuration

The service is configured by environment variables, set on the service on the AYON Services page.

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

The server addon publishes the MCP endpoint on the AYON server. It authenticates every MCP request as a normal AYON request and forwards it to the `mcp` service through the tunnel; while no service is connected, the endpoint answers with HTTP 503. An administrator who [acts as another user](../../web-ui/studio/users.md#act-as-a-user) can't use MCP in that session. The addon has no settings and stores no data.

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
- [Personal API keys](../../web-ui/account/profile.md#personal-api-keys)
- [Services](../../web-ui/services.md)
- [Reports addon](../reports/index.md)
- [Power Pack addon](../power-pack/index.md)
