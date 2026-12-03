# Content Listings

Content listings show the content of a user, an album or a category. Unlike [Discovery](../explore/discovery.md) listings, which browse the whole website, content listings are scoped to a single owner or container.

<img class="media-screen" src="../../src/manual/settings/user/content/order.png" width="600" alt="Content listing sort tabs"/>

## Where they're used

| Listing                                           | Path                    | Shows                                |
| ------------------------------------------------- | ----------------------- | ------------------------------------ |
| [User files](../../user/profile/user-profile.md)  | `/{username}`           | Files uploaded by the user           |
| [User albums](../../user/profile/albums.md)       | `/{username}/albums`    | Top-level albums created by the user |
| [User liked](../../user/profile/liked.md)         | `/{username}/liked`     | Files and albums liked by the user   |
| [User following](../../user/profile/following.md) | `/{username}/following` | Users followed by the user           |
| [User followers](../../user/profile/followers.md) | `/{username}/followers` | Users following the user             |
| [Album](../content/album.md)                      | `/album/{id}`           | Files in the album                   |
| [Sub albums](../content/album.md#sub-albums)      | `/album/{id}/sub`       | Albums nested in the album           |
| [Category](../explore/categories.md)              | `/category/{url-key}`   | Files in the category                |

* **Liked** is available only when likes are enabled, and has **Files** and **Albums** tabs to switch between liked files and albums
* **Following** and **Followers** are available only when followers are enabled
* Album paths are shown in their short format. When SEO album URLs are enabled, the album name goes before the ID, for example `/album/{name}.{id}`

## Sorting

Each listing shows tabs to change the sort order. The first tab is the default.

| Sort        | Order                             |
| ----------- | --------------------------------- |
| Top         | Users with the most uploads first |
| Most recent | Newest first                      |
| Oldest      | Oldest first                      |
| Most viewed | Most views first                  |
| Most liked  | Most likes first                  |
| AZ          | Alphabetical order                |

* **Most liked** is shown only when likes are enabled
* **AZ** sorts files by title, albums by name and users by username
* For users, **Most viewed** and **Most liked** count the views and likes received by their content
* **Top** is shown only in user listings (**Following** and **Followers**), where it's the default
* **Sub albums** are listed in **AZ** order

## Sort in the URL

The current sort is kept in the `sort` URL parameter, so you can share or bookmark a sorted listing:

```plain
/{username}/albums?sort=views_desc
```

| Value              | Sort        |
| ------------------ | ----------- |
| `image_count_desc` | Top         |
| `date_desc`        | Most recent |
| `date_asc`         | Oldest      |
| `views_desc`       | Most viewed |
| `likes_desc`       | Most liked  |
| `title_asc`        | AZ (files)  |
| `name_asc`         | AZ (albums) |
| `username_asc`     | AZ (users)  |

## Filter by tags

User files, user albums and album listings show the most used [tags](../explore/tags.md) (up to 20) above the listing. Click on a tag to show only the content with that tag. The tag filter is kept when changing the sort order.

## What gets listed

* Albums and their files follow the album [privacy](../content/album.md#privacy): private albums are listed only to their owner and to content managers
* Listings of a [private profile](../../user/profile/user-profile.md#private-profile) are available only to its owner and to content managers
* Category listings don't include content from banned users
* Not safe content from others is listed only if enabled in your [Content settings](../../user/settings/account.md#content-settings)

## Actions

Content owners and content managers can select content in these listings to edit, move or delete it. See [Actions](actions.md).
