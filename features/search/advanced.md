# Advanced search

Advanced search narrows [search](basic.md) results by combining words, exact phrases, excluded words, and a category. Content managers can also search by storage and IP address.

## Open the advanced search

* In the top bar click the **Search** icon (magnifying glass), or press <kbd>/</kbd>
* Click the **Advanced search** icon (sliders) at the end of the search bar

<img class="media-screen" src="../../src/manual/explorer/search/search-avz.png" alt="Advanced search dialog" width="500"/>

* Fill in any combination of the fields
* Click **Submit**

| Field                     | Description                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------- |
| All these words           | Words to look for, for example `tri-colour rat terrier`                             |
| This exact word or phrase | Text that must appear as typed, for example `rat terrier`                           |
| None of these words       | Words to leave out, each one with a minus sign before it: `-rodent -"Jack Russell"` |
| Category                  | Limit results to one category. Shown only when the website has categories           |
| Storage                   | Limit results to one storage. Content managers only                                 |
| IP address                | Find content by the IP address it came from. Content managers only                  |

The results open in the **Files** tab. Use the tabs to see matching **Albums** and **Users**. The search bar on the results page shows your fields combined into a single query. To learn more about that query, see [Search operators](#search-operators).

::: tip
**Category** and **Storage** filter files only. In the **Albums** and **Users** tabs these fields have no effect.
:::

::: tip
When **This exact word or phrase** is filled in, the results match that phrase and the words in **All these words** and **None of these words** are not used.
:::

## Search operators

You can type operators straight into the search bar instead of using the dialog.

| Operator               | Example                | Result                                                   |
| ---------------------- | ---------------------- | -------------------------------------------------------- |
| `word`                 | `terrier`              | Content that contains the word                           |
| `"phrase"`             | `"rat terrier"`        | Content that contains the exact phrase                   |
| `-word`                | `-rodent`              | Leave out content that contains the word                 |
| `category:{url_key}`   | `category:animals`     | Files in the category with that URL key                  |
| `storage:{id}`         | `storage:2`            | Files stored in the storage with that ID                 |
| `storage:local`        | `storage:local`        | Files stored on the website's local storage              |
| `storage:external`     | `storage:external`     | Files stored on any external storage                     |
| `ip:{address}`         | `ip:192.168.1.*`       | Files, albums, or users that came from that IP address   |

The `storage:` and `ip:` operators work only for content managers and are ignored for everyone else.

### Search by IP address

The IP address matches:

* The uploader IP for **Files**
* The creation IP for **Albums**
* The registration IP for **Users**

Use `*` as a wildcard to match a range. For example, `192.168.1.*` matches every address from `192.168.1.0` to `192.168.1.255`.

::: tip
Search by IP address on its own. If you add other words, the IP address won't match.
:::
