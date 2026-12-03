# User Profile

The user profile is the public page of a user. It shows the user's identity (avatar, name, bio and links) together with the content they have shared: files, albums, likes and social connections.

<video class="media-screen" width="100%" controls autoplay>
<source src="../../src/manual/settings/user/content/social.webm" type="video/webm">
</video>

## Access my profile

* In the top bar, click on the **User Icon** (requires [Sign in](../account/login.md))
* Click on **My Profile**

<img class="media-screen" src="../../src/manual/settings/user/content/user-content.png" width="400"/>

Or navigate directly to `/{username}`.

## Profile header

The top of the profile displays the user's information:

* **Avatar** and **Name** (the username is shown when no name is set)
* **Social links** for X, Facebook and the user's website, when available
* **Following** and **Followers** counts
* **Bio**
* **Counters** for files, albums and likes, each linking to its section

To change your avatar, name, website or bio, go to [Profile settings](../settings/profile.md).

## Profile sections

The profile content is organized in sections, available as tabs:

| Section                     | Path                     | Description                                 |
| --------------------------- | ------------------------ | ------------------------------------------- |
| **Files**                   | `/{username}`            | Files uploaded by the user                  |
| [Albums](albums.md)         | `/{username}/albums`     | Albums created by the user                  |
| [Liked](liked.md)           | `/{username}/liked`      | Files and albums liked by the user          |
| [Following](following.md)   | `/{username}/following`  | Users followed by the user                  |
| [Followers](followers.md)   | `/{username}/followers`  | Users following the user                    |

::: tip
**Liked**, **Following** and **Followers** are available only when the system has likes and followers enabled.
:::

Files and albums can be sorted using the listing tabs, see [Content Listings](../../features/listings/content.md).

## Tags filter

Below the profile header, the user's most used [tags](../../features/explore/tags.md) are shown (up to 20). Click on a tag to filter the user's files or albums by it.

## Profile background

The profile background is a cover image displayed at the top of the profile.

To set the profile background:

* Click on the **Upload profile background** button (requires [Sign in](../account/login.md))
* Select an image from your device

<img class="media-screen" src="../../src/manual/settings/user/profile/background.png" width="600"/>

If a background already exists, click on the **Change background** button (camera icon) to:

* **Upload new image** to replace the current background
* **Delete background** to remove it, this can't be undone

<img class="media-screen" src="../../src/manual/settings/user/profile/back-change.png" width="600"/>

## Create album

From your profile, click on **Create album** (requires [Sign in](../account/login.md)) or press `A`. See [Create album](../../features/listings/actions.md#create-album-a).

## User search

Use the profile search to find content from that particular user. Results are split into **Images** and **Albums** tabs.

* Media is matched by its title, name, description and original filename
* Albums are matched by their name and description

<img class="media-screen" src="../../src/manual/settings/user/content/search.png" width="400"/>

## Follow user

Following users allows you to keep up with the content provided by other users. This content will be available in [Following](following.md).

To follow a user:

* Click on the **Follow** button (requires [Sign in](../account/login.md))

To unfollow, click the button again (it shows **Following** while you follow the user).

::: info
The **Follow** button isn't available on your own profile, nor when your own profile is private.
:::

## Private profile

When a user enables [privacy](../settings/profile.md#privacy), their profile becomes private:

* The profile is visible only to its owner (displayed with a **Private profile** label)
* For other users, the profile isn't found
* Following, followers and likes counts aren't displayed
