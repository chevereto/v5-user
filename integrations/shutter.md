---
sidebarDepth: 2
---

# Shutter

[Shutter](https://shutter-project.org/) is a free and open source screenshot program for Linux. With the [Chevereto plugin for Shutter](https://github.com/dinsdalepiranha/shutter-chevereto-uploader) you can upload your screenshots to your Chevereto website right from Shutter and get back the link.

## Install the plugin

Download [Chevereto.pm](https://github.com/dinsdalepiranha/shutter-chevereto-uploader/blob/main/Chevereto.pm) and copy it to the Shutter upload plugins folder:

```sh
sudo cp Chevereto.pm /usr/share/shutter/resources/system/upload_plugins/upload/
```

Restart Shutter to load the plugin.

## Add Chevereto to Shutter

You need your [API key](../settings/api.md) and the address of your Chevereto website.

- In Shutter go to **Edit** > **Preferences** > **Upload**
- Find the **Chevereto** row under the **Host** column
- In **Username** enter your website address, for example `https://mysite.com`
- In **Password** enter your API key
- Close the **Preferences** window

::: tip
Your website address must start with `https://`. Don't add `/api/1/upload` or a trailing slash, the plugin adds the upload path for you.
:::

## Upload screenshots

- In Shutter select a screenshot and click **Export**
- In the **Public hosting** tab, open **Choose account** and pick **Chevereto**
- Click **Upload**

Shutter uploads the screenshot to your account and shows the links to it, ready to copy.

## Need help?

Refer to the [shutter-chevereto-uploader repository](https://github.com/dinsdalepiranha/shutter-chevereto-uploader) for help about the plugin.
