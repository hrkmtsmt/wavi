# The window that opens with Wavi.dmg: the app on the left, Applications on the right, and an arrow from one to the other (https://dmgbuild.readthedocs.io/en/latest/settings/). make-dmg.sh passes the paths; `defines` comes from dmgbuild.
app = defines["app"]  # noqa: F821

# Apple asks for UDZO when a third-party tool makes the disk image.
format = "UDZO"
files = [app]
symlinks = {"Applications": "/Applications"}
# No hide_extensions: it writes Finder info onto Wavi.app, which breaks its signature (codesign --verify --strict). Finder hides ".app" by itself.
icon = f"{app}/Contents/Resources/AppIcon.icns"

# The arrow in background.swift is drawn between these two positions, in a window of this size, title bar included.
background = defines["background"]  # noqa: F821
window_rect = ((200, 200), (600, 400))
icon_locations = {"Wavi.app": (160, 170), "Applications": (440, 170)}
default_view = "icon-view"
icon_size = 128
text_size = 13
