# Basic search

Search finds files, albums, and users on the website by keyword.

::: tip
Search may require [Sign in](../../account/login.md) or may be completely disabled by the system administrator.
:::

## Search the website

* In the top bar click the **Search** icon (magnifying glass), or press <kbd>/</kbd>

<img class="media-screen" src="../../src/manual/explorer/search/search.png" alt="Search icon in the top bar" width="400"/>

* Type the **keyword** in the search bar

<img class="media-screen" src="../../src/manual/explorer/search/search-av.png" alt="Search bar" width="400"/>

* Press <kbd>Enter</kbd> to submit the search

To close the search bar, clear the keyword and click the **close** (✕) icon. Pressing <kbd>Esc</kbd> clears the keyword.

::: tip
The top bar search isn't available on phone-sized screens.
:::

## Search results

The results page shows tabs to switch between content types:

| Tab    | Searches in                                                    |
| ------ | -------------------------------------------------------------- |
| Files  | Name, title, description, and original filename of the media   |
| Albums | Name and description of the album                              |
| Users  | Name and username, shown only when users are enabled           |

Results include only the content you are allowed to see. Content managers also get the **All / Actions** bulk action menu. See [Actions](../listings/actions.md).

You can also link to a search directly by URL:

```plain
/search/images?q={keyword}
/search/albums?q={keyword}
/search/users?q={keyword}
```

To narrow results with exact phrases, excluded words, or a category, use the [Advanced search](advanced.md).

## Search a user's content

Each user profile has its own search box that finds only that user's files and albums.

* Go to the user profile
* Type the **keyword** in the search box next to the profile counters
* Press <kbd>Enter</kbd> to submit the search

The results are listed in the profile, with tabs for **Images** (all the user's media) and **Albums**.
