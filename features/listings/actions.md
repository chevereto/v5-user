# Actions

Requires [Sign in](../../account/login.md).

Actions let you manage content from a listing or from the page of a media or album. Most of them have a keyboard shortcut.

## Actions menu

The **Actions** menu is at the top right of a listing, next to **All**. It's enabled once you select items, and shows how many items are selected. See [Editing](editing.md) for how to select items.

<img class="media-screen" src="../../src/manual/settings/user/actions/action-edit-album.png" width="800"/>

The menu only shows the actions that apply to the listing, to the selected items and to your role.

## Options menu

The page of a media or album has an **Options** menu (**⋮**) next to the **Like** button. It holds the actions for that media or album, such as **Edit**, **Share** and **Delete**, each with its shortcut key. The shortcuts work without opening the menu.

## Listing shortcuts

These shortcuts act on the items selected in a listing.

| Action          | Key                                   |
| --------------- | ------------------------------------- |
| Select all      | <kbd>.</kbd>                          |
| Clear selection | <kbd>Z</kbd>                          |
| Create album    | <kbd>A</kbd>                          |
| Move to album   | <kbd>M</kbd>                          |
| Delete          | <kbd>Del</kbd> / <kbd>Backspace</kbd> |

* **Create album** and **Move to album** are available in profiles and albums
* **Delete** is available to content managers, and to users if the website allows them to delete their content

### Media listings

| Action          | Key          |
| --------------- | ------------ |
| Get embed codes | <kbd>K</kbd> |
| Assign category | <kbd>C</kbd> |
| Flag as safe    | <kbd>V</kbd> |
| Flag as unsafe  | <kbd>F</kbd> |
| Approve         | <kbd>O</kbd> |

* **Assign category** is available when the website has categories
* **Flag as safe** shows when the selection includes unsafe media, and **Flag as unsafe** when it includes safe media
* Flagging can be locked for users by the website administrator. Content managers can always flag
* **Approve** is available to content managers in the moderation queue

### Explore, search and other listings

In **Explore**, the home page listing, **Following**, **search results**, **categories** and **tags**, only content managers can select items. They can use **Select all**, **Clear selection**, **Delete** and the [media listing](#media-listings) actions.

## Content page shortcuts

These shortcuts act on the page you are viewing.

| Action          | Key            | Available on                                                                   |
| --------------- | -------------- | ------------------------------------------------------------------------------ |
| Edit            | <kbd>E</kbd>   | Media and album pages, for owners and content managers                         |
| Like            | <kbd>L</kbd>   | Media and album pages, if likes are enabled                                    |
| Share           | <kbd>S</kbd>   | Media and album pages, if sharing is enabled                                   |
| Set as cover    | <kbd>H</kbd>   | Media pages, for media in an album, for owners and content managers            |
| Sub album       | <kbd>J</kbd>   | Album pages, for owners and content managers                                   |
| Upload to album | <kbd>P</kbd>   | Album pages, for owners                                                        |
| Delete          | <kbd>Del</kbd> | Media and album pages, for owners and content managers, if deleting is allowed |

On a category page, administrators can use <kbd>E</kbd> to edit the category and <kbd>Del</kbd> to delete it. On a tag page, content managers can do the same for the tag.

The [Viewer](viewer.md) has its own shortcuts.

Shortcuts don't work while you are typing in a field, or when combined with <kbd>Ctrl</kbd>, <kbd>⌘</kbd> or <kbd>Alt</kbd>.

## Select all (.)

* Click **All** or press <kbd>.</kbd> to select all the items loaded in the listing

<img class="media-screen" src="../../src/manual/settings/user/actions/sel-album.png" width="800"/>

* To clear the selection, click **Clear** or press <kbd>Z</kbd>

## Create album (A)

* In your profile, click **Create album** or press <kbd>A</kbd> to create an empty album.

<img class="media-screen" src="../../src/manual/settings/user/actions/create-album.png" width="400"/>

* To create an album with existing content, select the items and press <kbd>A</kbd>, or use **Actions** > **Create album**. The selected items are moved into the new album.

<img class="media-screen" src="../../src/manual/settings/user/actions/bt-move.png" width="400"/>

## Edit album (E)

* Open the album and press <kbd>E</kbd>, or use **Options** > **Edit**.

<img class="media-screen" src="../../src/manual/settings/user/actions/edit.png" width="500"/>

You can change the name, description and privacy of the album.

## Album privacy

Select the privacy type for your album:

* Public
* Private (just me)
* Private (anyone with the link)
* Private (password protected)

<img class="media-screen" src="../../src/manual/settings/user/actions/privacy.png" width="500"/>

:::tip Private media
Media is private when it is in a private album or sub album. Media on its own can't be private.
:::

See [Album](../content/album.md) for full details on album privacy, sub albums, sharing, likes and embed codes.

## Delete album (Del)

* In your albums, select one or more albums.
* Press <kbd>Del</kbd> (or <kbd>Backspace</kbd>), or use **Actions** > **Delete**, and confirm.

<img class="media-screen" src="../../src/manual/settings/user/actions/delete-album.png" width="500"/>

To delete the album you are viewing, press <kbd>Del</kbd> or use **Options** > **Delete**.

:::warning
Deleting an album also deletes its sub albums and all the files in them. This can't be undone.
:::

## Move to album (M)

* Select the media or albums.
* Press <kbd>M</kbd>, or use **Actions** > **Move to album**, and submit.

You can move to an existing album or create a new album. All the selected items are moved to the album you choose. Moving an album into another album makes it a sub album.

<img class="media-screen" src="../../src/manual/settings/user/actions/move-album.png" width="500"/>

## Upload to album (P)

* Open the album and press <kbd>P</kbd>, or use **Options** > **Upload to album**.

The uploader opens with the album already selected. If the website uses a dedicated upload page, **Upload to album** takes you to that page instead, and <kbd>P</kbd> isn't available.

## Share (S)

* Open the media or album and press <kbd>S</kbd>, or use **Options** > **Share**.

A box opens with the URL and the social networks to share it on.

<img class="media-screen" src="../../src/manual/settings/user/actions/share-album.png" width="500"/>

## Sub album (J)

* Open the album and press <kbd>J</kbd>, or use **Options** > **Sub album**.
* Fill in the information and privacy, then save.

<img class="media-screen" src="../../src/manual/settings/user/actions/create-subalbum.png" width="500"/>

Sub albums are listed in the **Sub albums** tab of the parent album. Once created, you can upload to it (<kbd>P</kbd>) or move media into it from another album (<kbd>M</kbd>).

<ScreenVideo src="../../src/manual/settings/user/actions/sub-album.webm" />

## Album cover (H)

* Open a media item that belongs to an album, then press <kbd>H</kbd> or use **Options** > **Set as cover**.

When the media is already the cover, the option reads **Cover**. Press <kbd>H</kbd> again to stop using it as the cover.

## Get embed codes (K)

* Select one or more media items and press <kbd>K</kbd>, or use **Actions** > **Get embed codes**.

<img class="media-screen" src="../../src/manual/settings/user/actions/codes-imgs.png" width="500"/>

<img class="media-screen" src="../../src/manual/settings/user/actions/code.png" width="400"/>

## Assign category (C)

* Select one or more media items and press <kbd>C</kbd>, or use **Actions** > **Assign category**.

<img class="media-screen" src="../../src/manual/settings/user/actions/assing.png" width="500"/>

## Flag as safe (V)

* Select one or more media items and press <kbd>V</kbd>, or use **Actions** > **Flag as safe**.

## Flag as unsafe (F)

* Select one or more media items and press <kbd>F</kbd>, or use **Actions** > **Flag as unsafe**.

<img class="media-screen" src="../../src/manual/settings/user/actions/flag.png" width="500"/>

## Approve (O)

Available to content managers in the moderation queue.

* Select one or more media items and press <kbd>O</kbd>, or use **Actions** > **Approve**.

Approved media becomes public.

## Like (L)

* Open the media or album and press <kbd>L</kbd>, or click the heart button next to **Options**.

Press <kbd>L</kbd> again to remove the like.

<img class="media-screen" src="../../src/manual/settings/user/actions/like.png" width="400"/>

:::tip
See [File](../content/file.md) for more about file pages.
:::
