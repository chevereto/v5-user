# Categories

Categories are site-wide labels used to organize media. The system administrator defines them. Each media can belong to one category, and each category gets its own public listing page.

::: tip
Categories are part of the Explore functionality. When Explore is disabled for you, category pages aren't available and categories aren't shown. See [Explore menu](menu.md).
:::

## Browsing categories

Categories are listed in the [Explore menu](menu.md#categories) under **Categories**.

* **All** lists content from every category
* Click any category name to browse its content

## Browsing a category

Each category has its own listing page accessible at:

```plain
/category/{url-key}
```

For example, a category with URL key `art` is browsable at `/category/art`.

Each category page displays:

* The category **name** and its **description** (if it has one) at the top
* A media listing sortable by:
  * **Most recent** — newest media first
  * **Oldest** — oldest media first
  * **Most viewed** — media with the most views first
  * **Most liked** — media with the most likes first (shown only when likes are enabled)
  * **AZ** — alphabetical order by title
* A **Slideshow** button that plays the listed media as an automatic presentation. Unlike the [Viewer](../listings/viewer.md), it advances on its own and has no editing controls or actions

Content managers also get the **All / Actions** bulk action menu. See [Actions](../listings/actions.md).

## Category on media pages

When a media belongs to a category, its page shows a link to that category next to the upload date, for example **Uploaded to Art**. Click the category name to browse the category.

See [File](../content/file.md) for details on the file page.

## Assigning a category

Each media can be assigned to one category. The category field is shown only if the website has categories.

### At upload time

* Use the **Category** upload option to assign a category to every file in the queue
* Click any file preview to assign a category to that file only

See [Upload local](../upload/local.md) for details on the upload flow.

### Via the edit form

Requires [Sign in](../../account/login.md). Click the **Edit** button on any media page to open the edit form, which includes a **Category** field.

See [File](../content/file.md#editing) for details on the edit form.

### In bulk

Select one or more media in a listing and use the **Assign category** action (<kbd>C</kbd> key).

See [Actions](../listings/actions.md#assign-category-c) for details.

## Searching by category

Use the **Category** field in the [Advanced search](../search/advanced.md) dialog to limit results to one category.

You can also type the `category:` operator followed by the category URL key in the search bar:

```plain
sunset category:art
```

## Managing categories

The system administrator creates and manages categories from the dashboard. Each category has:

| Field       | Description                                                      |
| ----------- | ---------------------------------------------------------------- |
| Name        | Display name, up to 32 characters                                |
| URL key     | Used in the category URL, up to 32 characters, must be unique    |
| Description | Optional text shown at the top of the category page              |

The URL key accepts only letters (`a-z`, `A-Z`), numbers, hyphens (`-`), and underscores (`_`). It's case-sensitive: `/category/Art` and `/category/art` are different addresses.

Administrators can also edit or delete a category with the **Edit** (<kbd>E</kbd>) and **Delete** (<kbd>Del</kbd>) buttons on its category page.
