---
title: Review generation
description: "How the AYON pipeline makes review media while publishing: the frames or movie of a host turned into review movies with color conversion, burnins and slates by the Core addon, uploaded to the AYON server as reviewables that play in the web app, and where the outputs are set."
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/extract_color_transcode.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/extract_oiio_postprocess.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/extract_review.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/extract_burnin.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/extract_thumbnail.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/plugins/publish/integrate_review.py
---

# Review generation

Review media is made while publishing: artists don't export and upload previews by hand. The Core addon turns the frames or movie a host produced (a playblast, a flipbook, a render, a plate) into review media that plays in the browser and in review tools, with consistent color and burnins, and uploads it to the AYON server as the reviewable of the new version.

## How a review is made

The steps are Pyblish plugins of the [publish](publishing.md) that run on the representations of an instance:

1. **Media from the host.** The host writes an image sequence or a movie, such as a playblast or a render.
2. **Transcode color spaces** (`ExtractOIIOTranscode`) converts the colorspace with OpenImageIO, for example from scene linear to a display colorspace. It is redundant when the host already writes display-referred output with OCIO, and essential for output that is not color managed.
3. **OIIO Post Process** (`ExtractOIIOPostProcess`) runs further `oiiotool` operations, such as resizing or cropping, for matching profiles.
4. **Extract Review** (`ExtractReview`) encodes the review outputs with FFmpeg, for example an H.264 `mp4`, as new representations.
5. **Extract Burnin** (`ExtractBurnin`) overlays text such as the frame number, the shot name or the date onto the review movie with FFmpeg.

Other addons can add steps. The [Slater](../addons/slater/index.md) addon, for example, puts a slate in front of the encoded review. The thumbnail of the version is made from the same media by **Extract Thumbnail**.

FFmpeg and OpenImageIO come from the [3rd party binaries](../addons/3rd-party-binaries/index.md) addon.

## Color of the review

Review output is meant to be display-referred. The transform is applied before encoding in one of three ways: a colorspace transcode with the `review` tag, a host that bakes the display transform itself (for example Nuke's baking streams), or an FFmpeg 2.2 gamma approximation added to the output definition, which doesn't use the OCIO config. The default output definitions don't convert colors. Extract Review doesn't record color changes of its own, so convert colors with Transcode color spaces before it. The details are in [Color management in publishing](color-management-in-publishing.md#review-media).

## From the studio storage to the web app

The review representations are published to the studio storage like any other representation. A representation tagged `webreview` is also uploaded to the AYON server by **Integrate AYON Review**, which makes it a [reviewable](../web-ui/details-panel.md#version-files-tab) that plays in the [web viewer](../web-ui/web-viewer.md) and in review sessions. The default `h264` and `png` outputs of Extract Review carry this tag.

:::note
A reviewable on disk is not always on the server. When a version has review files but the web app shows no reviewable, the representation was published without the `webreview` tag, or the upload failed.
:::

A version can also get a reviewable without the pipeline, by [uploading a file](../web-ui/dialogs/upload-version.md) in the web app. Such an upload is used as it is: no transcoding, color conversion or burnins are applied.

## Where it is set

The outputs, tags, burnins and profiles are set in the [Core addon settings](../addons/core/settings.md#extract-review). A profile is matched by host name, product base type and task type, and each of its output definitions that passes its filters makes one review representation.

## Related

- [Publishing](publishing.md)
- [Color management in publishing](color-management-in-publishing.md)
- [Editorial publishing](editorial-publishing.md): review media from an edit
- [Farm](farm.md)
- [Review and approve](../../guides/production/review-and-approve.md) (production tracking)
