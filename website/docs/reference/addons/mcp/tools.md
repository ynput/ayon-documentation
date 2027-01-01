---
title: MCP tools
sidebar_label: MCP tools
description: "The tools the MCP server addon gives AI assistants: curated tools for projects, entities, events, attributes and settings, the AYON REST API as tools, tools declared by other addons, the discovery tool surface with its confirmation for changes, and the guardrails and read-only mode."
addon: mcp
addon_repo: ayon-mcp
addon_version: 0.5.0
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-mcp/tree/0.5.0/services/mcp
---

# MCP tools

<AddonInfo />

The `mcp` service of the [MCP server addon](index.md) offers AI assistants three kinds of tools: curated tools written for assistants, REST tools built from the AYON REST API, and tools that other addons declare. Each tool either only reads, writes, or is destructive, and every call runs with the AYON permissions of the person the assistant acts as.

## Tool surface

| Mode | `AYON_MCP_TOOL_EXPOSURE` | What the assistant sees |
|---|---|---|
| Discovery (default) | unset, or any value other than `direct` | Five tools: `list_ayon_tools`, `search_ayon_tools`, `get_ayon_tool_schema`, `get_ayon_tool_schemas` and `call_ayon_tool`. The assistant finds a tool, reads its schema and runs it with `call_ayon_tool`. This keeps the initial schema small. `list_ayon_tools` returns the tools in pages and says how many are left. |
| Direct | `direct` | Every curated and REST tool is registered as an MCP tool. The guard chain, the `confirm_mutation` check and the addon tools of discovery mode do not apply. Read-only mode still does. |

In discovery mode, a tool that changes data runs only when `call_ayon_tool` receives `confirm_mutation=true` (a top-level argument, next to `tool_name` and `arguments`). The server instructions tell the assistant to set it only after the user explicitly authorized the change. The assistant sets the flag, so it is a prompt to the model and not an authorization by the user.

## Curated tools

### Projects

| Tool | Access | What it does |
|---|---|---|
| `list_projects` | Read | Lists projects with name, code and flags, optionally including inactive projects. |
| `get_project` | Read | Returns the full detail of one project: attributes, statuses, tags, folder types and task types. |
| `get_server_info` | Read | Returns the server URL and version and the identity of the connected user (name, admin and service flags). |

### Entities, read

The `list_*` tools return a page of items with `count` and a `truncated` flag. `limit` defaults to 50 and is capped at 500. The `include_attrib` option adds the attributes of the entities.

| Tool | Access | What it does |
|---|---|---|
| `get_folder_hierarchy` | Read | Returns the nested folder tree of a project (id, name, folder type, status, task names), optionally filtered by a search string and folder types. |
| `list_folders` | Read | Lists and filters folders, for example by path regex, folder type or parent. |
| `list_tasks` | Read | Lists and filters the tasks of a project. |
| `list_products` | Read | Lists and filters products. |
| `list_versions` | Read | Lists the versions of a project or of one product. |
| `list_representations` | Read | Lists the representations of a project or of one version. |
| `get_entity` | Read | Returns one folder, task, product, version or representation with all attributes and data. |
| `query_graphql` | Read | Runs a raw GraphQL query against the AYON server, for what the dedicated tools do not express. |

### Entities, write

The write tools use the AYON operations endpoint, so server-side validation, permissions and events apply. The writable entity types are `folder`, `task`, `product` and `version`.

| Tool | Access | What it does |
|---|---|---|
| `create_entity` | Write | Creates a folder, task, product or version from a data dictionary. |
| `update_entity` | Write | Updates fields of an entity. Attribute updates are merged, other fields are replaced. `{"active": false}` archives the entity. |
| `delete_entity` | Destructive | Permanently deletes an entity. Deleting a folder also deletes its child folders and tasks; the server refuses a folder that has products. |
| `add_comment` | Write | Posts a Markdown comment on the activity feed of an entity. |

### Attributes

| Tool | Access | What it does |
|---|---|---|
| `set_attribute_description` | Write | Saves the description of an attribute, such as `bidDays`, so people and assistants know what it means in reports, metrics and filters. Descriptions are studio-wide. Needs admin rights. |

An existing description is not replaced unless the call passes `overwrite=true`; the tool returns the current text instead. A title is set only when the attribute has none. The server instructions tell the assistant to ask the user what an attribute means rather than guess it from its name, and to overwrite only after the user agreed.

### Events

| Tool | Access | What it does |
|---|---|---|
| `list_events` | Read | Lists events, newest first, filtered by topic, project, status, user and time range. |
| `get_event` | Read | Returns one event with summary and payload. |
| `dispatch_event` | Write | Creates an event on the AYON event stream, finished or pending. A pending event can be picked up by another service. |

### Addons and settings

| Tool | Access | What it does |
|---|---|---|
| `list_addons` | Read | Lists installed addons with their versions. |
| `list_bundles` | Read | Lists bundles with their production, staging and dev flags and addon versions. |
| `get_addon_settings` | Read | Returns the resolved settings of an addon version, at studio or project level, for the `production` or `staging` variant. |
| `set_addon_settings` | Write | Saves settings overrides of an addon version. The given object replaces all existing overrides at that level. |

## REST tools

Besides the curated tools, every operation of the AYON REST API is available as a tool. When the service starts, it fetches the OpenAPI specification of the server (`/openapi.json`) and builds the tools from it; they are rebuilt only on the next start, so the service is restarted after an AYON server upgrade. When the specification can't be fetched, the service uses the copy bundled with the addon, whose endpoints may differ from the server's, and when that fails too it starts with the curated tools only.

- **Names**: a tool is named after the operation id of the endpoint. When a curated tool already has that name, the REST tool gets the `openapi_` prefix, for example `openapi_get_project`.
- **Arguments**: path and query parameters and the fields of the request body are the arguments of the tool, with the types of the specification.
- **Classification**: by HTTP method: `GET`, `HEAD` and `OPTIONS` read; `POST`, `PUT` and `PATCH` write; `DELETE` is destructive. A reviewed table overrides the method where it misleads: for example `POST /api/query` is a read and `POST /api/system/restart` is destructive. The batch operations endpoints of a project are destructive because a batch can contain deletions.
- **Admin endpoints**: not registered unless `AYON_MCP_ADMIN_TOOLS` is enabled: secrets, authentication and sessions, changes to the profile, user, API key and access management, `/api/system/`, services, the enrollment of event jobs, the first-run setup, addon removal and migration, and uploads of addons, installers and dependency packages. Reads of these endpoints are hidden too.
- **Headers**: only the caller's credentials and the headers an operation declares are sent to AYON; other headers of the MCP client are dropped.

`AYON_MCP_ENABLE_OPENAPI_TOOLS=false` turns the REST tools off.

## Addon tools

Addons can offer their own tools to assistants. The [Reports addon](../reports/index.md), for example, offers its production metrics this way. In the background after it starts, the service asks every addon of the bundle for `GET /api/addons/<addon>/<version>/mcp/tools` and adds the tools it returns to the discovery catalog as `<namespace>_<name>`.

- **Which addons**: the addons of the production bundle, or of the bundle set by `AYON_MCP_ADDON_VARIANT`. The service checks the bundle for changed addon versions at most every 60 seconds (`AYON_MCP_ADDON_REFRESH_SECONDS`) and reads the tools again when a version changed.
- **Classification**: an addon declares whether a tool reads, writes or is destructive; without that, the HTTP method decides, as for the REST tools. `PUT`, `PATCH` and `DELETE` tools are never treated as reads. Write and destructive addon tools need `confirm_mutation`, pass the guard chain and are hidden in read-only mode.
- **Limits**: an addon tool can only call endpoints of its own addon. At most 50 tools are taken per addon.
- **Permissions**: calls run as the caller, and the addon applies its own access checks. The service's own key lists the tools, so it needs read access to `/api/addons` and to the `/mcp/tools` endpoints.
- **Discovery only**: addon tools are offered in discovery mode only. A built-in tool always wins over an addon tool of the same name.

`AYON_MCP_ENABLE_ADDON_TOOLS=false` turns the addon tools off.

## Guardrails

The guard chain applies to calls made through discovery mode. It is built from the `chuk-tool-processor` guard package.

| Guard | What it does |
|---|---|
| Schema | Checks the arguments against the schema of the tool; unknown arguments are rejected. |
| Side effect | Blocks tools by classification (read, write, destructive) according to the active mode. |
| Sensitive data | Warns when arguments or results look like secrets. It does not block or redact, because addon settings can legitimately contain such values. |
| Output size | Checks the size of a result against a ceiling of 2,000,000 bytes. |
| Retry safety | `strict` profile only: blocks an identical call (same tool and arguments, per caller) after 3 failures. |

| Variable | Default | Meaning |
|---|---|---|
| `AYON_MCP_GUARDS` | `default` | `default`: the chain above. `strict`: also blocks destructive tools regardless of `confirm_mutation`, and adds retry safety. `off` (also `false`, `0`, `no`): no guard chain. Other truthy values mean `default`; an unknown value falls back to `default` with a warning. |
| `AYON_MCP_READ_ONLY` | `false` | When truthy, write and destructive tools are not registered at all, in both exposure modes, and a call to one is refused. This is enforced even with `AYON_MCP_GUARDS=off`. The server instructions then tell the assistant that the server is read-only. |
| `AYON_MCP_ADMIN_TOOLS` | `false` | When truthy, registers the admin REST tools, see [REST tools](#rest-tools). |

What the guardrails do not cover:

- The AYON permissions of the user (or of the API key) remain the real authority. Per-tool or per-project access policies are not implemented in this version.
- In direct exposure mode only read-only mode applies.
- `delete_entity` and the destructive REST tools are blocked only in `strict` mode or read-only mode.

## Related

- [MCP server addon](index.md)
- [Reports addon](../reports/index.md)
