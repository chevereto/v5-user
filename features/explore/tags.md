# Tags

Tags are free-form keywords that users assign to media to describe its content. Unlike [categories](categories.md), which the system administrator defines and allow only one per media, tags are created on the fly by users and a media can have many of them.

::: tip
Tags are part of the Explore functionality. When Explore is disabled, tag pages aren't available. See [Explore menu](menu.md).
:::

## Browsing tags

The tags listing is accessible from the [Explore menu](menu.md) under **Content → Tags**, or directly at:

```plain
/explore/tags
```

The listing shows only tags that are assigned to at least one media. You can sort it by:

* **Most recent** — newest tags first, by the date the tag was created
* **Oldest** — oldest tags first
* **Most viewed** — tags whose tag page has been visited the most (tags never visited aren't listed)
* **AZ** — alphabetical order by tag name

The [Explore menu](menu.md#top-tags) also shows the **Top Tags**, a quick-access list of the tags assigned to the most media.

## Browsing a tag

Each tag has its own listing page accessible at:

```plain
/tag/{tag-name}
```

For example, a tag named `sunset` is browsable at `/tag/sunset`. Tag names are case-sensitive: `/tag/Sunset` and `/tag/sunset` are different tags.

Each tag page displays:

* The **tag name** and its **description** (if it has one) at the top
* A media listing sortable by:
  * **Most recent** — newest media first
  * **Oldest** — oldest media first
  * **Most viewed** — media with the most views first
  * **Most liked** — media with the most likes first (shown only when likes are enabled)
  * **AZ** — alphabetical order by title
* A **Slideshow** button that plays the listed media as an automatic presentation. Unlike the [Viewer](../listings/viewer.md), it advances on its own and has no editing controls or actions

Content managers also get the **All / Actions** bulk action menu. See [Actions](../listings/actions.md).

Each visit to a tag page counts as a view for that tag, once per browsing session. These views drive the **Most viewed** sort of the tags listing.

### Combining tags

You can browse several tags at once by separating them with commas in the URL:

```plain
/tag/sunset,beach
```

By default this lists media having **any** of the given tags. Add `?match=all` to list only media having **all** of them:

```plain
/tag/sunset,beach?match=all
```

Every tag in the URL must exist, otherwise the page isn't found. The system administrator may limit how many tags can be combined in a single tag page.

## Tags on media pages

When a media has tags, its page shows them as clickable chips. Click any tag to open its tag page.

See [File](../content/file.md) for details on the file page.

## Filtering by tags

Profiles and albums show the tags used in their content above the listing, so you can narrow it down without leaving the page.

* **User profile** — the user's most used tags (up to 20) are shown in the **Files** and **Albums** sections. See [User profile](../../profile/user-profile.md#tags-filter).
* **Album** — the tags used by the album's media are shown above its listing.

Click a tag to filter the listing by it. Each tag chip also has:

* A **+** button to add the tag to the active filter
* A **−** button to remove the tag from the active filter

Filters are kept in the URL as the `tag` parameter, for example `?tag=sunset,beach`. When filtering albums, opening an album keeps the filter applied to its content.

## Adding tags to media

Requires [Sign in](../../account/login.md). Tags can be assigned at upload time or by editing the media afterward. In both places the **Tags** field takes a comma-separated list, and it suggests existing tags as you type.

### At upload time

* Use the **Tags** upload option to assign tags to every file in the queue
* Click any file preview to assign tags to that file only

When both are used, the file gets the tags from both fields.

See [Upload local](../upload/local.md) for details on the upload flow.

### Via the edit form

Click the **Edit** button on any media page you can edit to open the edit form, which includes a **Tags** field for adding, changing or removing tags.

See [File](../content/file.md#editing) for details on the edit form.

## Tag rules

Tags are cleaned up when saved:

* Spaces around each tag are trimmed and repeated spaces collapse into one
* Duplicated tags are removed
* Tags that don't follow the rules below are silently skipped

A valid tag:

* Has up to 32 characters
* Can't contain commas (`,`), slashes (`/`) or hash signs (`#`)
* Can't be made only of symbols such as `.`, `?`, `!` or spaces (for example `...` or `!!!`)
* Can't contain words blocked by the website

Spaces are allowed inside a tag, so `golden hour` is a single tag. The system administrator may also limit how many tags each media can have, and how many tags the website can hold in total.

A tag is created the first time it's used. Using an existing name reuses that tag.

## Managing tags

Content managers can edit or delete a tag with the **Edit** (<kbd>E</kbd>) and **Delete** (<kbd>Del</kbd>) buttons on its tag page. These buttons are shown only when browsing a single tag.

| Field       | Description                                          |
| ----------- | ---------------------------------------------------- |
| Name        | The tag name, following the [tag rules](#tag-rules)  |
| Description | Optional text shown at the top of the tag page       |

Deleting a tag removes it from every media that had it. This can't be undone.
