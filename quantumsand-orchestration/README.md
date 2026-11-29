# Quantum Sand Orchestration

A RubyGem for defining both the 2d and 3d layout of Quantum Sand.

Quantum Sand orchestration directs the layout and contents of the 2d UI and 3d Qml scene within the Qt app.

This is based on the context of the current playing media.

This RubyGem will generate a JSON payload describing the 2d UI and the 3d Qml scene description.

Regarding the 3d Qml scene;

The JSON parser within `quantumsand-qt` will create a `View3D` and then create only known, whitelisted Qt Quick 3D types from the payload.

This RubyGem will provide the JSON payload to the scene builder within `quantumsand-qt`.

The JSON parser within `quantumsand-qt` will be initially implemented in JavaScript but should eventually be replaced with C++ and expose a `SceneBuilder` QObject to Qml.
