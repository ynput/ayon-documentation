---
title: Custom ftrack actions
sidebar_label: ftrack
description: "Adding ftrack actions and event handlers from another addon: user actions run by the AYON tray, listed with get_ftrack_event_handler_paths on the client addon, and server actions run by the processor service, downloaded from an archive the server addon points to with get_custom_ftrack_handlers_endpoint, with its manifest.json."
verified: 2026-12-14
sources:
  - https://github.com/ynput/ayon-ftrack/blob/develop/client/ayon_ftrack/ftrack_addon.py
  - https://github.com/ynput/ayon-ftrack/blob/develop/server/__init__.py
  - https://github.com/ynput/ayon-ftrack/blob/develop/services/processor/processor/server.py
  - https://github.com/ynput/ayon-ftrack/blob/develop/services/processor/processor/download_utils.py
  - https://github.com/ynput/ayon-hibob/blob/develop/server/addon.py
  - https://github.com/ynput/ayon-hibob/blob/develop/ftrack_event_handlers/manifest.json
---

# Custom ftrack actions

Custom ftrack actions are shipped in an addon of their own, which the ftrack addon picks up. The [HiBob addon](../../addons/integrations/hibob/index.md) adds its server action this way. There are two kinds of [ftrack actions](../../addons/third-party-trackers/ftrack/index.md#ftrack-actions), and for both, changing the ftrack addon itself does not work as well:

- **User actions** are run by the AYON tray of the user who clicks them. The tray loads them from the client code of the ftrack addon, so a changed package would work, but it is a fork to merge again with every ftrack release.
- **Server actions** are run by the `processor` service, from its Docker image, which holds its own handlers. A changed ftrack package uploaded to the server does not change them; that would need a custom image of the service.

## Handler files

A handler is a Python file with a `register(session)` function that creates the handler and registers it. The base classes are in `ftrack_common.event_handlers`, which is `ayon_ftrack.common` in the tray: `LocalAction` or `BaseAction` for user actions, `ServerAction` for server actions, and `BaseEventHandler` for handlers of ftrack events.

```python
from ftrack_common.event_handlers import ServerAction


class MyAction(ServerAction):
    identifier = "my.addon.action"
    label = "My Action"

    def discover(self, session, entities, event):
        return len(entities) > 0

    def launch(self, session, entities, event):
        ...
        return True


def register(session):
    MyAction(session).register()
```

## User actions

The client addon lists folders of handler files with `get_ftrack_event_handler_paths`. The ftrack addon calls it on every enabled addon when the tray starts, and loads the files of the `user` folders in the action server of the tray:

```python
class MyAddon(AYONAddon):
    name = "my_addon"

    def get_ftrack_event_handler_paths(self):
        return {"user": [os.path.join(MY_ADDON_DIR, "ftrack_handlers")]}
```

The value can be one path or a list. The method also accepts a `server` key, but the tray does not load it: server actions come from the server addon, as described below.

## Server actions

The `processor` runs on a server, without the client code of the addons, so it downloads the handlers when it starts:

1. It asks the ftrack server addon for the custom handlers of the bundle of its variant (`GET /customProcessorHandlers`).
2. The ftrack server addon asks each addon of that bundle for `get_custom_ftrack_handlers_endpoint()`, a path on the AYON server to an archive of handlers.
3. The `processor` downloads each archive, extracts it, reads its `manifest.json`, and loads the handler folders it lists.

The server addon returns the path of the archive, usually a file in the `private` folder of the addon package, which only signed-in clients can download:

```python
class MyAddon(BaseServerAddon):
    def get_custom_ftrack_handlers_endpoint(self) -> str:
        return f"addons/{self.name}/{self.version}/private/my_ftrack_handlers.tar.gz"
```

The archive is a `.zip` or a `.tar` archive, with a `manifest.json` at its root:

```json
{
    "version": "1.0.0",
    "handler_subfolders": ["event_handlers"],
    "python_path_subfolders": ["lib"]
}
```

- `handler_subfolders`: the folders of handler files.
- `python_path_subfolders`: folders added to `sys.path`, for the code the handlers import.

The addon's `create_package.py` builds the archive into the `private` folder, see the [HiBob addon](https://github.com/ynput/ayon-hibob) for an example. The `processor` downloads the handlers only when it starts, so restart it after changing the addon version in the bundle.

## Related

- [ftrack addon](../../addons/third-party-trackers/ftrack/index.md)
- [Client code](../addon-development/client.md)
- [Server code](../addon-development/server.md)
