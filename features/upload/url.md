# Upload URL

You can upload files from other websites by adding their URLs. The website fetches each file and adds it to your upload queue.

::: warning Administrators only
Only administrators can upload from URLs, and only if it's enabled at [Enable uploads (URL)](https://v5-admin.chevereto.com/settings/file-uploads.html#enable-uploads-url). Other users won't see this option.
:::

<video class="media-screen" width="100%" controls autoplay>
<source src="../../src/manual/upload/addurl.webm" type="video/webm">
</video>

## Add file URLs

* Click the **Upload** button (cloud icon) in the top bar
* Click **add file URLs**
* In the **File URLs** dialog, paste one or more URLs in **Add file URLs here**
* Submit the form

The URLs are added to the upload queue. From there it works the same as a [local upload](local.md): you can set the [upload options](local.md#upload-options), [edit each file](local.md#edit-each-file) and click **Upload**.

::: tip
You can also paste (**Ctrl+V** or **Cmd+V**) text with URLs anywhere on the page to add them to the queue.
:::

## Paste many URLs

You can paste any text that contains URLs, for example a list of links or a block of HTML or BBCode embed codes. The website finds the URLs in the text and ignores everything else. Each URL is queued only once, even if it appears more than once.

## URL requirements

Each URL must:

* Start with `http://` or `https://`
* Point directly to the file, not to a page that shows it
* Be on a public address. URLs on private networks, `localhost` or the website itself won't be fetched
* Not redirect to another address. Use the final URL instead

The file must be in one of the accepted [Formats](formats.md) and within the maximum file size.

::: info
The website downloads the file itself, so the remote website will see the website's server IP address.
:::

If a URL can't be fetched you'll see it in the [upload errors](local.md#upload-errors).
