---
title: "Connect an AI assistant"
sidebar_label: "MCP server"
description: "How to connect an AI assistant such as Claude to AYON: the MCP server addon and its service, an API key for each person, and the configuration of the assistant."
icon: ayon
guide_for: mcp
---

# Connect an AI assistant

With the MCP server, an AI assistant such as Claude can read and change data in AYON, with the permissions of the person who connects it. To set it up:

1. [Start the MCP server of AYON](#start-the-mcp-server-of-ayon).
2. [Create an AYON API key for each person](#create-an-ayon-api-key-for-each-person) who connects.
3. [Configure the AI assistant for AYON](#configure-the-ai-assistant-for-ayon) with the address and the key.

:::danger Try it on a test server first

The addon is not recommended for production use yet. An assistant can make mistakes, and it works with the **real permissions** of the person who connects it. Begin with a user who can only read.

:::

## Start the MCP server of AYON

1. Add the **MCP Server** addon to the production bundle. It runs on the server only, so its version can be set there directly, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon).
2. On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create the service `mcp` of the **MCP Server** addon, with the same version. It runs on an [AYON Service Host](../set-up-ayon/service-host.md).

Restart the service after an update of the AYON server, since it reads the API of the server when it starts. After an update of the addon, create it again with the new version: the service and the addon have to have the same version.

## Create an AYON API key for each person

Each person connects with their own AYON credentials, so the assistant acts with that person's permissions:

| | How a person connects |
|---|---|
| Free | With an API key created through the REST API (`POST /api/users/<user>/apikeys`, AYON server 1.17.3 or newer). Each person manages their own key by hand, see [Creating a key through the REST API](#create-a-key-through-the-rest-api). |
| With a subscription | With an API key created on the Profile page, in [Personal API keys](../../../reference/web-ui/account/profile.md#personal-api-keys), part of the [Power Pack](../../../reference/addons/power-pack/index.md). A new key comes with ready-made configurations for Claude Code, VS Code and Claude Desktop, filled in with the key and this server's address. Later also by approving the assistant in AYON through OAuth, without creating a key, which suits larger studios. OAuth is not released yet, see below. |

A restricted key, such as one of a user with a read-only access group, limits what the assistant can change; see the caution on the [addon page](../../../reference/addons/mcp/index.md).

:::note In development
Signing in through OAuth comes with a separate AYON OAuth addon, an authorization server for applications that connect to AYON, which is being developed. It is not released yet. Until then, assistants that can only sign in with OAuth and cannot send an API key cannot connect.
:::

### Create a key through the REST API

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

## Configure the AI assistant for AYON

The assistant needs the address, `https://<ayon-server>/api/mcp`, and the API key, sent in the `x-api-key` header.

| Assistant | Configuration |
|---|---|
| Claude Code | `claude mcp add --transport http ayon https://<ayon-server>/api/mcp --header "x-api-key: <key>"` |
| VS Code and editors based on it | An `http` server in `mcp.json`, with the address as `url` and `x-api-key` in `headers`. |
| Claude Desktop | Configured in `claude_desktop_config.json` with a local (stdio) server: the assistant starts the MCP server from a copy of the repository on the workstation (`scripts/start_local.ps1`, or `scripts/start_local.sh` on Linux and macOS), with the API key and the AYON server address. |

The exact configuration files for each assistant, and running the server locally, are described in the README of the [ayon-mcp repository](https://github.com/ynput/ayon-mcp).

## Learn more

- [MCP server addon](../../../reference/addons/mcp/index.md): the service and its options.
- [MCP tools](../../../reference/addons/mcp/tools.md): what an assistant can do, and the guardrails.
