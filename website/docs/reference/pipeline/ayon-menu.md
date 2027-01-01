---
title: AYON menu
description: "The AYON menu that the application integrations add inside the host application: its typical groups (context, AYON tools, workfile actions, workfile builder, experimental tools), the entries most integrations share, and a matrix of what each integration has."
verified: 2026-12-31
ui_purpose: "Opens the AYON tools in the task context and matches the open file to the project, from inside the host application."
ui_location: "Inside the host application: a menu named AYON, or an AYON panel or tools window"
---

# AYON menu

<PageInfo />

Every application integration adds an **AYON** menu inside the host application. It is where an artist opens the AYON tools for the task they launched in, and, in many integrations, applies the project's frame range, resolution or colorspace to the open file. Some applications show the same entries as a docked panel or a small tools window instead of a menu; the [matrix](#per-integration) below says which.

The menus are built by each integration, so their entries, labels and order differ. This page describes the typical layout and the entries most integrations share. Each addon page lists the entries of its own integration.

## Typical layout

<div className="theme-image--dark">

![A mock of the open AYON menu with its five groups: the context line, the AYON tools from Version Up Workfile to Manage, the workfile actions Set Frame Range, Set Resolution and Set Colorspace marked as varying per integration, Build Workfile and Template Builder, and Experimental tools](assets/ayon-menu/typical-layout-dark.svg)

</div>
<div className="theme-image--light">

![A mock of the open AYON menu with its five groups: the context line, the AYON tools from Version Up Workfile to Manage, the workfile actions Set Frame Range, Set Resolution and Set Colorspace marked as varying per integration, Build Workfile and Template Builder, and Experimental tools](assets/ayon-menu/typical-layout-light.svg)

</div>

From top to bottom, a menu typically has these groups:

1. **Context**: the folder and task the application was launched in, as a disabled entry. Not every integration shows it.
2. **AYON tools**: the [pipeline tools](pipeline-tools.md) opened in the task context:
   - **Work Files...**: the [Workfiles](workfiles.md) tool. Some integrations place it first, others last in this group, and its label varies (**Workfiles...**, **Workfile...**).
   - **Version Up Workfile**: saves the open file as the next version. Only shown when [Version Up Workfile](../addons/core/settings.md#tools-version-up-workfile) is on in the core settings; it sits next to **Work Files...**.
   - **Create...** and **Publish...**: the [Publisher](publisher.md) on its create or publish tab. Integrations without **Create...** create from the Publisher.
   - **Load...**: the [Loader](loader.md).
   - **Manage...**: the [Scene Inventory](scene-inventory.md).
3. **Workfile actions**: entries that match the open file to the project and task, such as **Set Frame Range**, **Set Resolution** and **Set Colorspace**. Which ones an integration has, and their names, differ the most; many integrations have none.
4. **Workfile builder**: **Build Workfile** and the [template builder](template-builder.md) entries, such as **Build Workfile from template**, **Open template** and the placeholder entries. Only some integrations have them.
5. **Experimental tools...**: the [Experimental tools](experimental-tools.md) window.

### What changes per integration

- **The context line**: shown only by integrations whose application allows it; some show the folder or the project only.
- **The workfile actions**: each integration has its own set, named after what it applies, for example **Set Unit Scale** in 3ds Max and Blender, **Reset Render Settings** in Cinema4D, **Update Houdini Vars** in Houdini or **Apply Colorspace Clips** in Hiero. Many integrations have none.
- **The workfile builder**: only the integrations that support [templated workfiles](template-builder.md) have it.
- **Create...** and **Experimental tools...**: not in every integration.
- **Their own entries**: see below.

Integrations add their own entries to these groups, such as **Look assigner...** in Maya or **Push to Project** in Nuke; the addon pages describe them. A few integrations also take shortcuts for the menu entries from their settings, such as [Nuke](../addons/nuke/settings.md#general).

## Per integration

| Integration | Kind | Context | Workfile actions | Workfile builder | Experimental |
|---|---|---|---|---|---|
| [3DEqualizer](../addons/3dequalizer/index.md) | Menu | – | – | – | – |
| [3ds Max](../addons/3dsmax/index.md) | Menu | Yes | Set Resolution, Set Frame Range, Set Colorspace, Set Unit Scale | Template Builder | – |
| [After Effects](../addons/after-effects/index.md) | Panel | – | Set Resolution, Set Frame Range, Apply All Settings | Template entries | Yes |
| [Blender](../addons/blender/index.md) | Menu | Yes | Set Frame Range, Set Resolution, Set Unit Scale | Templated Workfile | – |
| [Cinema4D](../addons/cinema4d/index.md) | Menu | Yes | Reset Frame Range, Reset Scene Resolution, Reset Colorspace, Reset Render Settings | – | Yes |
| [ComfyUI](../addons/comfyui/index.md) | Sidebar panel | – | – | – | – |
| [Flame](../addons/flame/index.md) | Menus in several places | Project only | – | – | – |
| [Fusion](../addons/fusion/index.md) | Tools window | Folder only | Set Frame Range, Set Resolution | – | – |
| [Harmony](../addons/harmony/index.md) | Menu | – | Set Scene Settings | – | Yes |
| [Hiero](../addons/hiero/index.md) | Menu | Yes | Apply Colorspace Project, Apply Colorspace Clips | – | Yes |
| [Houdini](../addons/houdini/index.md) | Menu | Yes | Set Frame Range, Update Houdini Vars | Template Builder | Yes |
| [Marvelous Designer](../addons/marvelous-designer/index.md) | Tools window | – | – | – | – |
| [Maya](../addons/maya/index.md) | Menu | Yes | Set workfile attributes: Colorspace, Frame Range, Render Settings, Resolution | Build Workfile (Legacy), Build Workfile (Templates) | Yes |
| [Mocha Pro](../addons/mocha-pro/index.md) | Menu | Yes | Reset Frame Range and FPS | – | Yes |
| [MotionBuilder](../addons/motionbuilder/index.md) | Menu | – | – | – | – |
| [Nuke](../addons/nuke/index.md) | Menu | Yes | Set Resolution, Set Frame Range, Set Colorspace, Apply All Settings | Build Workfile, Template Builder | Yes |
| [Open RV](../addons/open-rv/index.md) | Menu | – | – | – | – |
| [Photoshop](../addons/photoshop/index.md) | Panel | – | – | – | Yes |
| [Premiere Pro](../addons/premiere-pro/index.md) | Panel | – | – | – | Yes |
| [PureRef](../addons/pureref/index.md) | Tools window | – | – | – | – |
| [Resolve](../addons/resolve/index.md) | Tools window | – | – | – | – |
| [Silhouette](../addons/silhouette/index.md) | Menu | Yes | Set Frame Range, Set Resolution | Template Builder | Yes |
| [SpeedTree](../addons/speedtree/index.md) | Tools window | – | – | – | – |
| [Substance Designer](../addons/substance-designer/index.md) | Menu | – | – | – | – |
| [Substance Painter](../addons/substance-painter/index.md) | Menu | – | – | – | – |
| [TVPaint](../addons/tvpaint/index.md) | Tools window | – | – | – | Yes |
| [Unreal](../addons/unreal/index.md) | Tools window | Button that opens the context dialog | – | – | Yes |
| [ZBrush](../addons/zbrush/index.md) | Palette | – | – | – | – |

:::info Integrations without an AYON menu
[CelAction](../addons/celaction/index.md) and [Wrap](../addons/wrap/index.md) have no AYON menu: CelAction submits from its own dialog, which doesn't publish by default in the addon 0.2.5, and Wrap opens the Scene Inventory when it starts.
:::

## Related

- [Pipeline tools](pipeline-tools.md)
- [Workfiles](workfiles.md), [Loader](loader.md), [Publisher](publisher.md), [Scene Inventory](scene-inventory.md)
- [Template builder](template-builder.md)
