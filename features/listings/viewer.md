# Viewer

The viewer opens media full-screen on top of a listing, so you can browse without leaving the page. When you close it, you return to the same place in the listing.

<ScreenVideo src="../../src/manual/explorer/explorer/explore.webm" />

:::tip Availability
The viewer is available when the website administrator has enabled the **Listing viewer** setting. When it is disabled, clicking a media thumbnail opens the media page instead.
:::

## Opening the viewer

Click any media thumbnail in a listing to open it in the viewer. The viewer works with media only. Clicking an album opens the album page.

* Images open at display size first, and the original file replaces them once it has loaded.
* Videos play automatically, on a loop, with playback controls.
* To select a thumbnail without opening the viewer, hold <kbd>Ctrl</kbd> (<kbd>⌘</kbd> on macOS) and click it while selection is available.

## What the viewer shows

| Area         | Content                                                                  |
| ------------ | ------------------------------------------------------------------------ |
| Top          | The media title, which opens the full media page in a new tab            |
| Top left     | A lock icon if the media is private                                      |
| Top right    | Close button, and the options menu and select toggle if you can use them |
| Sides        | Previous and next arrows (on larger screens)                             |
| Bottom left  | The owner's avatar, which links to their profile                         |
| Bottom       | A link to the album the media belongs to                                 |
| Bottom right | **Share** and **Like** buttons, if the website has them enabled          |

The controls hide automatically after a few seconds without mouse movement. Move the mouse to show them again.

Hover over a button to see its keyboard shortcut in the tooltip.

## Navigation

| Action         | Key / Control                                                 |
| -------------- | ------------------------------------------------------------- |
| Next media     | <kbd>→</kbd> (Right arrow), the next arrow, or swipe left     |
| Previous media | <kbd>←</kbd> (Left arrow), the previous arrow, or swipe right |
| Toggle zoom    | <kbd>W</kbd> or right-click                                   |
| Close viewer   | <kbd>Esc</kbd> or the close button                            |

Navigation continues across pages:

* In listings with a **Load more** button, more media loads automatically as you get near the end.
* In listings with page links, moving past the first or last item opens the previous or next page, and the viewer stays open.

### Zoom

By default, media scales to fill the screen. Press <kbd>W</kbd> or right-click the media to switch to its natural size, which never exceeds the screen. Press again to switch back.

## Actions in the viewer

You can act on the media without closing the viewer. The available actions depend on your permissions and the website settings. Shortcuts that aren't available do nothing.

| Action        | Key            | Available to                            |
| ------------- | -------------- | --------------------------------------- |
| Like          | <kbd>L</kbd>   | Everyone, if likes are enabled          |
| Share         | <kbd>S</kbd>   | Everyone, if social sharing is enabled  |
| Toggle select | <kbd>.</kbd>   | Everyone, where selection is available  |
| Edit          | <kbd>E</kbd>   | Owner                                   |
| Move to album | <kbd>M</kbd>   | Owner                                   |
| Create album  | <kbd>A</kbd>   | Owner                                   |
| Toggle flag   | <kbd>F</kbd>   | Owner and administrators, if allowed    |
| Delete        | <kbd>Del</kbd> | Owner and administrators, if allowed    |
| Approve       | <kbd>O</kbd>   | Administrators, in the moderation queue |

<kbd>F</kbd> switches the media between safe and unsafe. In regular listings, flagging uses separate keys. See [Actions](actions.md) for listing shortcuts.

Deleting media from the viewer closes the viewer and removes the item from the listing.
