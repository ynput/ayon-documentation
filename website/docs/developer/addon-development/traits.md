---
title: Representation traits
sidebar_label: Traits
description: "Trait-based representations of ayon-core for addon developers: what a trait is, the Representation class, the traits shipped with ayon-core by namespace, trait ids and versions, persistent and transient representations, publishing them with add_trait_representations and the Integrate Traits plugin, storage on the server, reading them in loaders, and traits defined by addons through ITraits."
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/pipeline/traits/README.md
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/pipeline/traits/representation.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/pipeline/traits/trait.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/pipeline/publish/lib.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/integrate_traits.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/integrate_hero_version.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/addon/interfaces.py
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/entities/models/representation.py
  - https://github.com/ynput/ayon-shotgrid/blob/develop/client/ayon_shotgrid/addon.py
---

# Representation traits

A representation is the lowest entity of a publish: one form of a version, such as its `.exr` frames or its `.mov`. The classic representation that publish plugins add to `instance.data["representations"]` is a free-form dictionary (`name`, `ext`, `files`, `stagingDir`, tags and any other keys), see [Host integration](host-integration.md). Trait-based representations describe the same thing with typed data: a representation is a set of **traits**, each a small data class that states one fact about the content, for example that it is an image with a resolution, a frame range, or geometry with an up axis and units.

Traits are meant for what can't be read cheaply from the file or from the AYON context, such as the units and axis of an Alembic file, for content made of several files that must stay together, and for data that plugins can check and rely on. Some of them follow [OpenAssetIO MediaCreation](https://github.com/OpenAssetIO/OpenAssetIO-MediaCreation), so that they can be converted between the two.

Traits come with ayon-core 1.4.0 and newer. The server stores them on the representation from AYON server 1.17.0. Classic and trait-based representations work side by side: the classic integrator still handles most publishes, and few integrations publish traits so far, for example the point caches of [Marvelous Designer](../../reference/addons/marvelous-designer/pipeline.md).

## Representation and traits

`Representation` from `ayon_core.pipeline.traits` holds a name, an id (a new one unless given) and its traits, keyed by trait id. Traits are added, read and removed by class or by id, and the class also works like a dictionary:

```python
from ayon_core.pipeline.traits import Image, PixelBased, Representation, Tagged

rep = Representation(name="reference", traits=[Image()])
rep.add_trait(Tagged(tags=["review"]))
rep[PixelBased.id] = PixelBased(
    display_window_width=1920,
    display_window_height=1080,
    pixel_aspect_ratio=1.0,
)

width = rep.get_trait(PixelBased).display_window_width
```

| Method | Purpose |
|---|---|
| `add_trait`, `add_traits` | Add traits; `exists_ok=True` replaces a trait that is already there |
| `get_trait`, `get_trait_by_id`, `get_traits`, `get_traits_by_ids` | Read traits; a missing trait raises `MissingTraitError` |
| `contains_trait`, `contains_traits` and their `_by_id` forms | Test for traits without the exception |
| `remove_trait`, `remove_traits` and their `_by_id` forms | Remove traits |
| `traits_as_dict()` | The traits as a dictionary of trait id and values, as stored on the server |
| `Representation.from_dict(name, representation_id, trait_data)` | Rebuild a representation from such a dictionary |
| `validate()` | Runs the validation of every trait; raises `TraitValidationError` |

Two representations are equal when their names, ids, traits and trait values are the same.

### Traits

A trait derives from `TraitBase` and has an `id`, a `name`, a `description` and a `persistent` flag. The id is namespaced and ends with a version, for example `ayon.2d.Image.v1`, so that a trait can change without breaking stored data. A trait can override `validate_trait(representation)` to check itself against the other traits of the representation. Traits are plain Python data classes rather than Pydantic models, because they run inside the Python of every application.

The traits shipped with ayon-core, by module:

| Module (id prefix) | Traits |
|---|---|
| `color` (`ayon.color`) | `ColorManaged`: color management information |
| `content` (`ayon.content`) | `MimeType`, `LocatableContent` (a file or URI), `FileLocation` (path, size and hash), `FileLocations` (a list of them), `RootlessLocation` (path with the root as a template key), `Compressed`, `Bundle` (inseparable sub-representations), `Fragment` (part of a larger group), `OriginalFilename` |
| `cryptography` (`ayon.cryptography`) | `DigitallySigned`, `PGPSigned` |
| `lifecycle` (`ayon.lifecycle`) | `Persistent` (to be stored), `Transient` (only used during the publish) |
| `meta` (`ayon.meta`) | `Tagged`, `TemplatePath`, `Variant` (for example the same `.mp4` in H.264 and H.265), `KeepOriginalLocation`, `KeepOriginalName`, `SourceApplication`, `IntendedUse` |
| `three_dimensional` (`ayon.3d`) | `Spatial` (up axis, units and handedness), `Geometry`, `Shader`, `Lighting`, `IESProfile` |
| `temporal` (`ayon.time`) | `FrameRanged`, `Handles`, `Sequence`, `SMPTETimecode`, `Static` (not time-dependent) |
| `two_dimensional` (`ayon.2d`) | `Image`, `PixelBased` (resolution and pixel aspect), `Planar`, `Deep`, `Overscan`, `UDIM` |

## Publishing

An extractor builds the representation and adds it to the instance with the helpers of `ayon_core.pipeline.publish`: `add_trait_representations`, `get_trait_representations`, `has_trait_representations` and `set_trait_representations`. They keep trait-based representations under their own key of the instance data, apart from `instance.data["representations"]`; use them instead of reading the key directly.

```python
import os
from pathlib import Path

from ayon_core.pipeline.publish import add_trait_representations
from ayon_core.pipeline.traits import (
    FileLocation, FrameRanged, Geometry, MimeType, Persistent, Representation, Spatial,
)

representation = Representation(
    name="alembic",
    traits=[
        FileLocation(file_path=Path(path), file_size=os.path.getsize(path)),
        MimeType(mime_type="application/abc"),
        Geometry(),
        Spatial(up_axis="Y", meters_per_unit=0.01, handedness="right"),
        FrameRanged(frame_start=1001, frame_end=1100, frames_per_second="24"),
        Persistent(),
    ],
)
add_trait_representations(instance, [representation])
```

The **Integrate Traits of an Asset** plugin of ayon-core integrates them, next to the classic integrator. It skips instances that go to the farm or have `integrate` set to `False`, and instances without trait-based representations. It keeps only the representations with the `Persistent` trait, creates or reuses the product and the version, copies the files to the publish template, and creates the representation entities with their files and their traits. Later plugins find the published representations in `instance.data["publishedRepresentationsWithTraits"]`. **Integrate Hero Version** also makes hero versions of trait-based publishes, and stops the publish with an error when an instance has both classic and trait-based representations.

## Reading traits

On the server the traits are stored in the `traits` field of the representation, as returned by `traits_as_dict()`. A loader can rebuild the representation from it in `is_compatible_loader` and check for the traits it needs:

```python
import json

from ayon_core.pipeline.traits import FileLocation, Representation, Spatial


class AlembicTraitLoader(MyHostLoader):
    @classmethod
    def is_compatible_loader(cls, context):
        repre_entity = context["representation"]
        traits = repre_entity.get("traits")
        if not traits:
            return False
        if isinstance(traits, str):
            traits = json.loads(traits)
        representation = Representation.from_dict(
            name=repre_entity["name"],
            representation_id=repre_entity["id"],
            trait_data=traits,
        )
        return representation.contains_traits([FileLocation, Spatial])
```

## Addon traits

An addon adds its own traits by implementing `ITraits` on its addon class and returning the trait classes from `get_addon_traits`, see [Client](client.md). Use the addon name as the id prefix. The [Flow addon](../../reference/addons/flow-shotgrid/index.md) registers `shotgrid.moviepath.v1`, which marks the representation whose path is sent to Flow:

```python
from ayon_core.addon import AYONAddon, ITraits
from ayon_core.pipeline.traits import TraitBase


class MoviePathTrait(TraitBase):
    id = "shotgrid.moviepath.v1"
    name = "Use as sg_path_to_movie"
    description = "Marks the representation whose path is used in sg_path_to_movie"
    persistent = True


class ShotgridAddon(AYONAddon, ITraits):
    name = "shotgrid"

    def get_addon_traits(self):
        return [MoviePathTrait]
```

## Related

- [Host integration and plugins](host-integration.md): creators, publish plugins and loaders with classic representations
- [Entities](../../reference/server/entities.md): the representation entity
- The [traits README](https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/pipeline/traits/README.md) in ayon-core
