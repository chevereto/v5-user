# Album

An album is a folder for media. It belongs to a user, has its own URL, and can hold sub albums. Each album has a privacy setting that also applies to the media inside it.

Albums are listed in the **Albums** tab of the user's profile. They can be shared, liked and embedded.

## Album page

The album page shows the album's media as a listing, with the album details on top.

**Header** includes:

* **Owner** — the owner's card. If the album has [call to action](#call-to-action) buttons, they show next to it
* **Breadcrumbs** — the parent albums, shown when the album is a sub album
* **Title** — the album name
* **Details** — the number of files, when the album was created, and how many views it has. A crossed-out eye icon shows when the album isn't public
* **Tags** — the most used tags in the album. Click a tag to show only the media with that tag
* **Description** — optional text shown below the tags

On the right side of the header:

* **Go up** — shown in sub albums, takes you to the parent album
* **Like** — the heart button with the like count, if likes are enabled
* **Options** (**⋮**) — the actions for the album. See [Actions](#actions)

A view is counted once per visitor session.

## Tabs

| Tab         | Shows                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------- |
| Media tabs  | The album's media, sorted by **Most recent**, **Oldest**, **Most viewed**, **Most liked** or **AZ** |
| Embed codes | Codes for all the media in the album                                                                |
| Sub albums  | The albums inside this album, sorted A to Z                                                         |
| Info        | The album data. Administrators only                                                                 |

* **Most liked** shows only when likes are enabled
* **Embed codes** shows only if the website shows embed codes to you. The administrator can show them to everyone, to signed-in users only, or to no one

## Privacy

The privacy setting controls who can see the album and its media. You set it when you create or edit an album.

| Option                         | Who can see it                 |
| ------------------------------ | ------------------------------ |
| Public                         | Anyone                         |
| Private (just me)              | Only you                       |
| Private (anyone with the link) | Anyone who has the album URL   |
| Private (password protected)   | Anyone who enters the password |

* Content managers can see albums of any privacy
* Visitors who enter the right password can see the album until their session ends. After many wrong attempts they must solve a CAPTCHA, if the website uses one, and access is blocked for the rest of the day after too many failures
* **Private (just me)** isn't available to guests
* If the website forces a privacy for all content, the **Privacy** field isn't shown

:::tip Private media
Media is private when it is in a private album or sub album. Media on its own can't be private.
:::

## Sub albums

A sub album is an album inside another album. It has its own name, description and privacy, separate from the parent album.

* Sub albums are listed in the **Sub albums** tab of the parent album
* When you open a sub album, breadcrumbs show the path of parent albums and **Go up** takes you one level up
* Moving an album into another album makes it a sub album. An album can't be moved into itself or into one of its own sub albums
* Sub albums always belong to the owner of the parent album

## Album cover

The cover is the image shown for the album in listings.

If you don't pick one, the most recent file in the album is used. To pick a cover:

* Open a media item in the album, then press <kbd>H</kbd> or use **Options** > **Set as cover**

When the media is already the cover, the option reads **Cover**. Press <kbd>H</kbd> again to stop using it as the cover.

## Sharing

* Open the album and press <kbd>S</kbd>, or use **Options** > **Share**

A box opens with the album URL and the social networks to share it on. **Share** shows only if the website has sharing enabled.

Media inside the album can be shared from its own page.

## Likes

* Open the album and press <kbd>L</kbd>, or click the heart button next to **Options**

Press <kbd>L</kbd> again to remove the like. Likes are available if the website has them enabled. Albums you like show in the **Liked** tab of your profile.

## Embed codes

The **Embed codes** tab of the album gives codes for all the media in the album at once. Pick a format, then click **copy**.

| Format   | Options                                                           |
| -------- | ----------------------------------------------------------------- |
| Link     | Viewer link, Direct link, Frame link, Thumbnail link, Medium link |
| HTML     | Embed, Full linked, Medium linked, Thumbnail linked               |
| Markdown | Full, Full linked, Medium linked, Thumbnail linked                |
| BBCode   | Full, Full linked, Medium linked, Thumbnail linked                |

For only some of the media, select them in the listing and press <kbd>K</kbd>, or use **Actions** > **Get embed codes**.

## Call to action

Content managers can add call to action buttons to an album, such as a **Buy now** link. The buttons show on the album page and on the media in the album.

* Open the album and press <kbd>E</kbd>, or use **Options** > **Edit**
* Check **Enable call to action buttons**
* For each button, fill in the **Label**, the **Icon** (an emoji or a Font Awesome icon) and the **Href** (a URL such as `https://…`)
* Use the **+** and trash buttons to add or remove buttons, and drag them to change their order

## Creating an album

Requires [Sign in](../../account/login.md).

* In your profile, click **Create album** or press <kbd>A</kbd>
* Fill in the **Name** (up to 100 characters), an optional **Description**, and the **Privacy**
* Submit the form. You are taken to the new album

To create an album with existing content, select the items in a listing and press <kbd>A</kbd>, or use **Actions** > **Create album**. The selected items are moved into the new album.

You can also create an album right after uploading:

* When the upload finishes, click **create new album**
* Fill in the form. All the files you just uploaded are moved into the new album

Guests can do this too if the website allows guest albums, but they can't edit the album later unless they sign in.

## Editing an album

Requires [Sign in](../../account/login.md). Available to the owner and to content managers.

* Open the album and press <kbd>E</kbd>, or use **Options** > **Edit**
* Change the **Name**, **Description** or **Privacy**. With **Private (password protected)** you can set or change the password
* Submit to save the changes

Switching to any other privacy removes the password.

## Creating a sub album

Requires [Sign in](../../account/login.md). Available to the owner and to content managers.

* Open the parent album and press <kbd>J</kbd>, or use **Options** > **Sub album**
* Fill in the **Name**, an optional **Description**, and the **Privacy**
* Submit the form. You are taken to the new sub album

## Uploading to an album

Requires [Sign in](../../account/login.md). Available to the owner.

* Open the album and press <kbd>P</kbd>, or use **Options** > **Upload to album**

The uploader opens with the album already selected. If the website uses a dedicated upload page, **Upload to album** takes you to that page instead, and <kbd>P</kbd> isn't available.

## Moving content into an album

* Select the media or albums in a listing
* Press <kbd>M</kbd>, or use **Actions** > **Move to album**
* Pick an existing album or create a new one, then submit

Moving an album into another album makes it a sub album.

## Deleting an album

Requires [Sign in](../../account/login.md). Available to content managers, and to the owner if the website allows users to delete their content.

* Open the album and press <kbd>Del</kbd>, or use **Options** > **Delete**, and confirm

To delete several albums, select them in your albums listing, press <kbd>Del</kbd> (or <kbd>Backspace</kbd>) or use **Actions** > **Delete**, and confirm.

:::warning
Deleting an album also deletes its sub albums and all the files in them. This can't be undone.
:::

## Actions

These shortcuts work on the album page:

| Action          | Key            | Available to                                       |
| --------------- | -------------- | -------------------------------------------------- |
| Edit            | <kbd>E</kbd>   | Owner and content managers                         |
| Sub album       | <kbd>J</kbd>   | Owner and content managers                         |
| Upload to album | <kbd>P</kbd>   | Owner                                              |
| Share           | <kbd>S</kbd>   | Anyone, if sharing is enabled                      |
| Like            | <kbd>L</kbd>   | Signed-in users, if likes are enabled              |
| Delete          | <kbd>Del</kbd> | Owner and content managers, if deleting is allowed |

These shortcuts work on the items selected in the album listing:

| Action          | Key                                   |
| --------------- | ------------------------------------- |
| Select all      | <kbd>.</kbd>                          |
| Clear selection | <kbd>Z</kbd>                          |
| Create album    | <kbd>A</kbd>                          |
| Move to album   | <kbd>M</kbd>                          |
| Get embed codes | <kbd>K</kbd>                          |
| Flag as safe    | <kbd>V</kbd>                          |
| Flag as unsafe  | <kbd>F</kbd>                          |
| Delete          | <kbd>Del</kbd> / <kbd>Backspace</kbd> |

See [Actions](../listings/actions.md) for the full list of actions and shortcuts.
