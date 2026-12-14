---
title: Developer
sidebar_label: Introduction
description: "The starting point for developers who build, extend or contribute to AYON: what the Developer section covers, with examples (setting up, building addons, integrating an application, extending the web app, working on the server and the launcher, testing and contributing), where the API references are, and other resources such as the DeepWikis and the Docker images."
---

# Developer

This section is for developers who build, extend or contribute to AYON. It explains how the parts of AYON are put together and how to work on them; the API references themselves are under **API** in the sidebar on the left.

## What's in this section

<Cards>
<Card icon="build" title="Set up for development" href="/docs/developer/requirements">
The tools for a local server, the live frontend, the launcher and addons, and dev bundles that load addon code from a local folder.
</Card>
<Card icon="deployed_code" title="Build an addon" href="/docs/developer/addon-development/overview">
An addon's parts and <code>package.py</code>, its settings and endpoints, client code, files and services.
</Card>
<Card icon="extension" title="Integrate an application" href="/docs/developer/addon-development/host-integration">
A host addon for a DCC: workfiles, launch hooks, and the creators, publish plugins and loaders of its pipeline.
</Card>
<Card icon="web" title="Extend the web app" href="/docs/developer/addon-development/frontend">
An addon page in the studio, project or dashboard, and slots that add to the header, the details panel and other places.
</Card>
<Card icon="dns" title="Work on the server" href="/docs/developer/server/introduction">
The backend and frontend code bases, the event system, the frontend API layer, the theme and the end-to-end tests.
</Card>
<Card icon="rocket_launch" title="Build the AYON launcher" href="/docs/developer/launcher/">
Its command line, running it from sources, and the builds for Windows, macOS and Linux.
</Card>
<Card icon="account_tree" title="Script workflows" href="/docs/developer/addons/workflow-scripting">
Workflows in Python with the Workflow addon, custom nodes and event-triggered workflows.
</Card>
<Card icon="fact_check" title="Test and contribute" href="/docs/developer/pipeline-testing">
Unit and integration tests of the pipeline code, and the branch, pull request and commit conventions for contributing.
</Card>
</Cards>

## API references

The references are under **API** in the sidebar on the left.

<Cards variant="compact">
<Card icon="package_2" title="Addon API" href="/api/addons">
The API reference of each addon, generated from its code.
</Card>
<Card icon="library_books" title="Libraries" href="/api/libraries">
Libraries maintained by Ynput that addons use, such as LabLib.
</Card>
<Card icon="api" title="REST API" href="/api">
Every endpoint of the AYON server.
</Card>
<Card icon="hub" title="GraphQL API" href="/graphql">
The schema of the AYON server's GraphQL API.
</Card>
<Card icon="code" title="Python API" href="/api/python">
ayon-python-api, shown live.
</Card>
<Card icon="memory" title="C++ API" href="/api/cpp">
ayon-cpp-api, shown live.
</Card>
<Card icon="link" title="USD resolver" href="/api/usd-resolver">
The AYON USD resolver, shown live.
</Card>
<Card icon="widgets" title="React components" href="/api/react-components">
The component library of the web app, shown live.
</Card>
</Cards>

## Other resources

<Cards variant="compact">
<Card icon="rocket_launch" title="AYON launcher API" href="https://docs.ayon.dev/ayon-launcher/latest/">
ayon-launcher API reference.
</Card>
<Card icon="dns" title="Backend DeepWiki" href="https://deepwiki.com/ynput/ayon-backend">
AI-written wiki of ayon-backend.
</Card>
<Card icon="web" title="Frontend DeepWiki" href="https://deepwiki.com/ynput/ayon-frontend">
AI-written wiki of ayon-frontend.
</Card>
<Card icon="deployed_code" title="Docker Hub" href="https://hub.docker.com/u/ynput">
The images Ynput publishes: the AYON server, the AYON Service Host and the addon services.
</Card>
</Cards>
