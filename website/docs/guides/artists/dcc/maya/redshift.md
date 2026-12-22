---
title: "Working with Redshift in Maya"
sidebar_label: "Redshift"
description: "Working with Redshift in Maya, for artists: Creating Redshift Proxy, Publishing Redshift Proxies, Loading Redshift Proxies."
icon: maya
help_article: 0021176
---

# Working with Redshift in Maya

## Introduction

AYON supports working with Redshift Proxy files. You can create Redshift Proxy from almost any hierarchy in Maya and it will be included there. Redshift can export animation proxy file per frame.

## Creating Redshift Proxy

To mark data to publish as Redshift Proxy, select them in Maya and - **AYON → Create ...** and then select **Redshift Proxy**. You can name your product and hit **Create** button.

You can enable animation in Attribute Editor:

![Maya - Yeti Rig Setup](assets/redshift-01.webp)

## Publishing Redshift Proxies

Once data are marked as Redshift Proxy instance, they can be published - **AYON → Publish ...**

## Loading Redshift Proxies

Published proxy files can be loaded with AYON Loader. It will create mesh and attach Redshift Proxy parameters to it - Redshift will then represent proxy with bounding box.

## Learn more

- [Maya addon](../../../../addons/3d-applications/maya/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../addons/3d-applications/maya/pipeline.md): the menus, products, loaders and publish checks.
