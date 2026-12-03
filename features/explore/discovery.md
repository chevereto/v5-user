# Discovery

The discovery listings allow you to browse the public content of the website using general interest criteria (recent, trending, popular) or by content type (images, videos, albums, users, etc.).

::: tip
Discovery listings are part of [Explore](menu.md), which may require [Sign in](../../user/account/login.md) or may be completely disabled by the system administrator.
:::

## Discovery listings

Discovery listings sort content by a fixed criteria. Each one shows tabs to switch between content types:

| Tab    | Shows                                        |
| ------ | -------------------------------------------- |
| Files  | Media (images and videos)                    |
| Albums | Albums                                       |
| Tags   | [Tags](tags.md)                              |
| Users  | Users, shown only when users are enabled     |

### Recent

Sorts content by date, most recent first.

```plain
/explore/recent
```

### Trending

Sorts content by views, most viewed first. Content without views isn't listed.

```plain
/explore/trending
```

### Popular

Sorts content by likes, most liked first. Content without likes isn't listed.

```plain
/explore/popular
```

* Shown only when likes are enabled
* Doesn't include the **Tags** tab

### Following

Requires [Sign in](../../user/account/login.md).

Lists media uploaded by the users you follow.

```plain
/following
```

* Shown only when followers are enabled
* Lists media only, sortable by **Most recent**, **Most viewed**, **Most liked** and **AZ**

## Content listings

Content listings show a single type of content.

| Entry    | Shows           | Path                |
| -------- | --------------- | ------------------- |
| Images   | Images          | `/explore/images`   |
| Videos   | Videos          | `/explore/videos`   |
| Animated | Animated images | `/explore/animated` |
| Tags     | [Tags](tags.md) | `/explore/tags`     |
| Albums   | Albums          | `/explore/albums`   |
| Users    | Users           | `/explore/users`    |

Each content listing can be sorted using its tabs:

| Sort        | Order                         | Available in             |
| ----------- | ----------------------------- | ------------------------ |
| Top         | Users with the most uploads   | Users                    |
| Most recent | Newest first                  | All                      |
| Oldest      | Oldest first                  | All                      |
| Most viewed | Most views first              | All                      |
| Most liked  | Most likes first              | All except Tags          |
| AZ          | Alphabetical order            | All                      |

**Most liked** is shown only when likes are enabled.

## What gets listed

Discovery and content listings show only public content:

* Content in private, password protected or otherwise restricted albums isn't listed
* Content from banned users isn't listed
* Not safe content from others is listed only if enabled in your [Content settings](../../user/settings/account.md#content-settings)
* Albums are listed only when they reach the minimum number of files set by the system administrator (one by default)
* Tags are listed only when assigned to at least one file
* Users are listed only when they have uploads, an avatar or a background image, and their profile isn't [private](../../user/settings/profile.md#privacy)
