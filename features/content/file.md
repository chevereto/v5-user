# File

The file page displays a single media (an image or a video) along with its details, tags, embed codes and actions. Every media has its own file page, with its own URL.

<img class="media-screen" alt="File page" src="../../src/manual/explorer/explorer/img-info.png" width="800"/>

## Media viewer

The file is shown at the top of the page, sized to fit the screen.

* **Click** the image to toggle between the fitted size and its natural size
* **Drag** the bar below the media to resize the viewer. Double-click the bar to reset it. When the bar has focus, `↑` and `↓` resize it too. The size you pick is remembered in your browser
* When the file is an animated GIF, a video or a 360° image, or is larger than the size limit set by the administrator, a button shows on top of it: **Play GIF**, **Play video**, **Load 360° view** or the file size. Click it to load the full file

The website may disable right-click on the media.

## Details

Below the viewer you will find:

* **Owner** — the owner's card. If the media is in an album with [call to action](album.md#call-to-action) buttons, they show next to it
* **Title** — the media title, shown only when it has one
* **File details** — the type, dimensions, duration (videos only), format and file size, e.g. `1429 × 636 — JPG 154.6 KB`. A crossed-out eye icon shows when the media is in a private [album](album.md#privacy)
* **Location** — where the media is, when it was uploaded and how many views it has:
  * **Added to** the album, and the category if it has one, when the media is in an album
  * **Uploaded to** the category, when the media has a category but no album
* **Expires** — shown when the media is set to be removed automatically. Hover it to see the date
* **Tags** — the media [tags](../explore/tags.md). Click a tag to open its page

A view is counted once per visitor session.

On the right side of the header:

* **Like** — the heart button with the like count, if likes are enabled
* **Options** (**⋮**) — the actions for the media. See [Actions](#actions)

## Tabs

| Tab         | Shows                                                                       |
| ----------- | --------------------------------------------------------------------------- |
| About       | The media description, or "No description provided." if it doesn't have one |
| Comments    | The comments for the media                                                  |
| Embed codes | Codes to embed or link the media elsewhere                                  |
| EXIF data   | The camera data stored in the file, such as the camera model and exposure   |
| Info        | The media data. Administrators only                                         |

* **Comments** shows only if the website has comments enabled
* **Embed codes** shows only if the website shows embed codes to you. The administrator can show them to everyone, to signed-in users only, or to no one
* **EXIF data** shows only if the website displays EXIF data and the file has it
* Content managers also see the file ID, the uploader IP address and the upload date in the **About** tab
* The administrator chooses which tab opens first

## Embed codes

The **Embed codes** tab gives ready-to-copy codes for the media. Click **copy** next to a code to copy it.

| Format   | Options                                                           |
| -------- | ----------------------------------------------------------------- |
| Link     | Viewer link, Direct link, Frame link, Thumbnail link, Medium link |
| HTML     | Embed, Full linked, Medium linked, Thumbnail linked               |
| Markdown | Full, Full linked, Medium linked, Thumbnail linked                |
| BBCode   | Full, Full linked, Medium linked, Thumbnail linked                |

* Options for a size the file doesn't have aren't shown. For example, a small image may have no **Medium** size
* **Frame** is the still image of a video
* For videos, the HTML codes use a video player, and the Markdown codes show the frame linked to the file page
* If downloads are enabled, the **Link** labels are download links for that size
* When the media is in a private album, a notice above the codes explains who can see it

<img class="media-screen" alt="Embed codes tab" src="../../src/manual/explorer/explorer/url.png" width="600"/>

## Album thumbnails

When the media is in an [album](album.md), thumbnails of the nearby media in that album show between the viewer and the details.

* Click a thumbnail to open that media
* Use the arrows, or press <kbd>←</kbd> and <kbd>→</kbd>, to go to the previous or next media
* Click the last icon to open the album

<img class="media-screen" alt="Album thumbnails" src="../../src/manual/explorer/explorer/imgs-album.png" width="500"/>

## Editing

Requires [Sign in](../../account/login.md). Available to the owner and to content managers.

* Press <kbd>E</kbd>, or use **Options** > **Edit**
* Change any of these fields:
  * **Title** — optional display name
  * **Tags** — optional, separated by commas. Suggestions show as you type
  * **Album** — move the media to one of the owner's [albums](album.md)
  * **Category** — shown only if the website has categories
  * **Flag not safe** — mark the media as not safe for work. It can't be changed if the administrator doesn't allow it
  * **Description** — optional text shown in the **About** tab
* Submit to save the changes

**Tags** and **Album** show only when the media belongs to a user.

## Album cover

Requires [Sign in](../../account/login.md). Available to the owner and to content managers, when the media is in an album.

* Press <kbd>H</kbd>, or use **Options** > **Set as cover**

When the media is already the cover, the option reads **Cover**. Press <kbd>H</kbd> again to stop using it as the cover. See [Album cover](album.md#album-cover).

## Sharing

* Press <kbd>S</kbd>, or use **Options** > **Share**

A box opens with the media URL and the social networks to share it on. **Share** shows only if the website has sharing enabled.

## Likes

* Press <kbd>L</kbd>, or click the heart button next to **Options**

Press <kbd>L</kbd> again to remove the like. Likes are available if the website has them enabled. If you aren't signed in, you are taken to the sign in page. Media you like shows in the **Liked** tab of your profile.

## Downloading

* Use **Options** > **Download**

This downloads the original file. **Download** shows only if the website has downloads enabled.

## Deleting

Requires [Sign in](../../account/login.md). Available to content managers, and to the owner if the website allows users to delete their content.

* Press <kbd>Del</kbd>, or use **Options** > **Delete**, and confirm

You can also delete the media by opening the **Delete link** you got when you uploaded it. This works without signing in.

:::warning
Deleting the media can't be undone.
:::

## Access

You can't see a file page when:

* The media is in a private album that isn't yours. Media in a **Private (anyone with the link)** album can be seen by anyone with the media URL
* The media is in a password-protected album. You are taken to the album to enter the password first
* The media is waiting for approval. Only content managers can see it
* The website is private and you aren't signed in. You are taken to the sign in page

Content managers can see all media.

## Actions

These shortcuts work on the file page:

| Action          | Key                         | Available to                                       |
| --------------- | --------------------------- | -------------------------------------------------- |
| Edit            | <kbd>E</kbd>                | Owner and content managers                         |
| Set as cover    | <kbd>H</kbd>                | Owner and content managers, in an album            |
| Share           | <kbd>S</kbd>                | Anyone, if sharing is enabled                      |
| Like            | <kbd>L</kbd>                | Signed-in users, if likes are enabled              |
| Delete          | <kbd>Del</kbd>              | Owner and content managers, if deleting is allowed |
| Previous / next | <kbd>←</kbd> / <kbd>→</kbd> | Anyone, in an album                                |

Content managers also have **Options** > **Approve** for media waiting for approval. Approving the media makes it public.

See [Actions](../listings/actions.md) for the full list of actions and shortcuts.
