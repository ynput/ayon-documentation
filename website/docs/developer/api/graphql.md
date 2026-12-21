---
title: AYON GraphQL API
sidebar_label: GraphQL API
description: "The GraphQL API of the AYON server: what it is for, that it is read-only, the GraphQL Explorer of the web app (where it is and who can use it), a first query, and the explorer's panes, toolbar, query builder and keyboard shortcuts."
toc_max_heading_level: 5
verified: 2026-12-17
sources:
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/graphql/__init__.py
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/ExplorerPage.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/containers/AppRoutes.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/components/Menu/Menus/HelpMenu.jsx
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/api/server.py
  - https://github.com/ynput/ayon-backend/blob/develop/static/graphiql/index.html
---

GraphQL is a query language for APIs: a request names exactly the fields it needs, and can follow related data, such as a project with its folders, tasks and versions, in one call.

The GraphQL API of the AYON server is read-only: it has queries only, no mutations. Changes go through the [REST API](rest.md). GraphQL suits reading related data in one request; the REST API suits changes and single resources.

## Reference

<Cards variant="compact">
<Card icon="hub" title="GraphQL API reference" href="/graphql/">
Every query, type, field and argument, also under GraphQL API in the top bar.
</Card>
<Card icon="description" title="schema.graphql" href="https://playground.ayon.app/schema.graphql">
The whole schema in one file, for tools and AI assistants.
</Card>
</Cards>

<Columns widths="65 35">
<Column>

<!--
  No live embed of the GraphQL explorer on this page, on purpose. The explorer (/graphiql on an AYON
  server) needs a signed-in user and reads its access token from the local storage of the server's
  own site, and the playground sign-in goes through the ynput.cloud login page, which cannot be shown
  in a frame. An embed would need a guest mode on the playground.
-->

Every AYON server also has a GraphQL editor built on GraphiQL, the GraphQL Explorer, to try out queries, look up which fields and arguments an entity has, and copy working queries into scripts and tools.

- **Where:** **GraphQL Explorer** in the Help menu of the web app, which opens it in a new tab at `/explorer`. The server also serves it full screen at `/graphiql`, without the App header, for a browser that is signed in to the server.
- **Who:** every signed-in user can open it; the Help menu entry is hidden for guests. Queries run with the user's own session, access level and access groups, so the results contain exactly what that user may see in the rest of the web app.

The [GraphQL Explorer of the AYON playground](https://playground.ayon.app/explorer) runs queries against a demo server; log in to the playground to try it. Its controls are described in [GraphQL Explorer](#graphql-explorer).

</Column>
<Column>

![The GraphQL Explorer with a query for the tasks of two shots of wing_it in the editor, the projectName variable below it, and the result with each task's name, type, status and assignees on the right](assets/graphql-explorer/page.webp)

</Column>
</Columns>

## Your first query

This query lists the names of the projects and whether they are active:

```graphql
query MyQuery {
  projects {
    edges {
      node {
        name
        active
      }
    }
  }
}
```

![The GraphQL Explorer with the Explorer panel open, the query in the editor and the list of projects in the result](../assets/apis_and_resources/graphql_example.png)

Lists such as `projects` follow the connection pattern: the items are in `edges`, each with a `node`, and `first`, `after` and the other arguments page through them.

## GraphQL Explorer

The controls of the explorer, in the web app and at `/graphiql` alike.

### Panes

| Pane | What it holds |
|---|---|
| Query editor (left) | The GraphQL query. When empty, it shows a welcome text with the keyboard shortcuts. Typing suggests the fields of the schema, and errors are underlined. |
| **Query Variables** (below the editor) | JSON values for the variables of the query, for example `{"projectName": "wing_it"}`. Clicking its title bar opens or closes it. |
| Result (right) | The JSON response of the server, including errors. |

### Toolbar

| Control | What it does |
|---|---|
| Run (play button) | Runs the query. With several named operations in the editor, it asks which one to run. |
| **Prettify** | Reformats the query. |
| **History** | Shows the queries run before. The history and the last query are kept in the browser. |
| **Explorer** | Opens the query builder, see [Build a query by ticking fields](#build-a-query-by-ticking-fields). |
| **Docs** | Opens the **Documentation Explorer**: every type, field and argument of the schema with its description, and **Search Schema...**. |

### Build a query by ticking fields

![The Explorer query builder on the left with project, folders and the pathEx argument ticked, the query in the middle, and the Documentation Explorer on the right](assets/graphql-explorer/explorer-docs.webp)

**Explorer** opens the schema as a tree on the left. Ticking a field or an argument writes it into the query, and the query and the tree stay in sync. It is the quickest way to find the arguments of a field, such as the filters of `folders` (`pathEx`, `names`, `statuses`, `tags` and more), without reading the schema.

### Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+Enter` | Run the query |
| `Shift+Ctrl+P` | Prettify the query |
| `Shift+Ctrl+M` | Merge fragments into the query |
| `Ctrl+Space` | Show suggestions |
