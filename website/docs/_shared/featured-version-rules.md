<!-- Shared snippet: the rules that pick a product's featured version, also the version filter values.
     Used by: reference/web-ui/production-tracking/products.md, reference/pipeline/loader.md -->

| Rule | Value in URIs and the API | The version it picks |
|---|---|---|
| **Latest** | `latest` | The version with the highest version number. The hero version is not counted. |
| **Latest Done** | `latestDone` | The version with the highest version number whose status has the **Done** [state](../reference/web-ui/project/anatomy.md#status-state), such as Approved. A product without such a version has none. |
| **Hero** | `hero` | The version the [hero version](../reference/server/glossary.md) was copied from, marked with a star. A product without a hero version has none. |
