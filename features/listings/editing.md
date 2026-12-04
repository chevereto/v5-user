# Editing

Requires [Sign in](../../account/login.md).

You can edit content directly from a listing, without opening each item. Select several items to act on all of them at once, or use the options menu of a single item. What you can do depends on the listing and on your role. See [Actions](actions.md) for every action and its keyboard shortcut.

<ScreenVideo src="../../src/manual/settings/user/actions/actions.webm" />

## Where you can edit

| Listing                                                    | Who can edit                                |
| ---------------------------------------------------------- | ------------------------------------------- |
| Your files, your albums, files in your albums, sub albums  | You and content managers                    |
| Your liked                                                 | You (embed codes only) and content managers |
| Explore, search, categories, tags and other users' content | Content managers                            |

When a listing can be edited, **All** and **Actions** are shown at the top of it.

## Selecting items

| To                         | Do                                                                                |
| -------------------------- | --------------------------------------------------------------------------------- |
| Select or unselect an item | Click its checkbox, or <kbd>Ctrl</kbd> + click it (<kbd>⌘</kbd> + click on macOS) |
| Select or unselect an item | Right-click it, or long press it on touch devices                                 |
| Select several items       | Drag a box around them with the mouse                                             |
| Select all items           | Click **All** or press <kbd>.</kbd>                                               |
| Clear the selection        | Click **Clear**, **Actions** > **Clear selection**, or press <kbd>Z</kbd>         |

* The **Actions** button shows how many items are selected
* When all items are selected, **All** changes to **Clear**
* **Select all** selects only the items loaded on the page. In listings with a **Load more** button, load more items first to include them
* Drag selection is available on desktop only

## Multiple editing

Select items, then click **Actions** to apply an action to all of them. You can also press the action's key while items are selected.

| Action          | Key            | Available in                                             |
| --------------- | -------------- | -------------------------------------------------------- |
| Get embed codes | <kbd>K</kbd>   | Media listings                                           |
| Create album    | <kbd>A</kbd>   | Your profile and your albums                             |
| Move to album   | <kbd>M</kbd>   | Your profile and your albums                             |
| Assign category | <kbd>C</kbd>   | Media listings, when the website has categories          |
| Flag as safe    | <kbd>V</kbd>   | Media listings, when the selection includes unsafe media |
| Flag as unsafe  | <kbd>F</kbd>   | Media listings, when the selection includes safe media   |
| Approve         | <kbd>O</kbd>   | Moderation queue (content managers)                      |
| Delete          | <kbd>Del</kbd> | Where deleting is allowed                                |

* **Create album** creates a new album and moves the selected items into it
* **Flag as safe**, **Flag as unsafe**, **Approve** and **Delete** ask for confirmation

## Individual editing

Items you can edit have an options menu (**⋮**) on their thumbnail.

### Media

Shown in your files and in your albums.

| Option                        | What it does                                                          |
| ----------------------------- | --------------------------------------------------------------------- |
| Edit                          | Change the title, tags, album, category, unsafe flag and description  |
| Move to album                 | Move the media to an existing album or to a new one                   |
| Create album                  | Create a new album with the media in it                               |
| Set as cover                  | Use the media as the album cover. Shows **Cover** if it already is    |
| Flag as unsafe / Flag as safe | Switch the unsafe content flag. Applies at once, without confirmation |
| Delete                        | Delete the media, after confirmation                                  |

* **Set as cover** is shown only if the media belongs to an album
* **Album** is shown in the edit form only if you have albums, and **Category** only if the website has categories

### Albums

Shown in your albums and in sub albums.

| Option        | What it does                                             |
| ------------- | -------------------------------------------------------- |
| Edit          | Change the name, description, privacy and password       |
| Move to album | Move the album into another album, making it a sub album |
| Delete        | Delete the album, after confirmation                     |

:::warning
Deleting an album also deletes its sub albums and all the files in them. This can't be undone.
:::

### Content managers

In Explore, search, categories, tags and liked listings, content managers have these options on each media item:

* **Approve** (moderation queue only)
* **Flag as unsafe** / **Flag as safe**
* **Delete**

Albums in these listings have only **Delete**.

## Availability

Some options depend on the website settings:

* **Delete** is available to users only if the website administrator allows users to delete their content. Content managers can always delete
* Flagging media as safe or unsafe can be locked by the website administrator. Content managers can always flag

See [File](../content/file.md#editing) and [Album](../content/album.md#editing-an-album) for editing from the content page.
