# Account

`/settings/account`

In this section you can adjust the general settings of your account. Changes are applied when you click **Save changes**.

::: tip Availability
Some of the settings described here are only shown when the website administrator has enabled them, so you may not see all of them.
:::

## Access settings

To access account settings:

* In the top bar, click on the **User Icon** (requires [Sign in](../account/login.md))
* Click on **Settings**

<img class="media-screen" src="../../src/manual/settings/account/settings.png" width="400"/>

## Username

The username is the unique identifier of your account, and it is also used in the URL of your profile.

* It must have between 3 and 16 characters
* Only letters, numbers and underscore (`_`) are allowed
* It is stored in lowercase
* It can't be already in use by another user, and it can't match a reserved name used by the website routes (for example `account`, `api` or `settings`)

<img class="media-screen" src="../../src/manual/settings/account/username.png" width="500"/>

::: warning Profile URL
Changing your username also changes the URL of your profile. Links shared using the old username will no longer work.
:::

## Email

The email address associated with your account. It will be used for all types of communications, including account recovery and notifications.

When email confirmation is enabled by the website, changing the email address won't apply right away. Chevereto will send a message to the new address with a link to confirm it, and the change takes effect once you open that link.

<img class="media-screen" src="../../src/manual/settings/account/email.png" width="500"/>

## Auto delete uploads

Sets a default expiration for your uploads, after which they will be deleted automatically. Options range from **5 minutes** to **1 year**, or **Don't auto delete** to keep your uploads indefinitely.

This setting applies to all your uploads by default. You can override it on each upload.

<img class="media-screen" src="../../src/manual/settings/account/autodelete.png" width="500"/>

## Keep EXIF data

Check **Keep EXIF data on upload** to preserve the EXIF metadata of your images. When unchecked, Chevereto removes that information from the image files you upload.

::: tip EXIF
EXIF metadata provides specific information about images captured by a digital camera, including timestamp, exposure, camera model, location (GPS), etc. Consider removing it if you don't want to share that information.
:::

<img class="media-screen" src="../../src/manual/settings/account/exif.png" width="400"/>

## Automatic metadata tags

Check **Assign camera model tag on upload** to automatically tag your uploads with the camera make and model, taken from the image EXIF data.

## Newsletter

Check **Send me emails with news about** (followed by the website name) to receive news emails from the website.

## Content settings

Check **Show not safe content in listings (from others)** to display NSFW (not safe for work) content uploaded by other users in listings. When unchecked, that content is hidden from listings.

<img class="media-screen" src="../../src/manual/settings/account/content.png" width="400"/>

## Language

Chevereto automatically detects your language. You can override it by choosing any of the languages enabled on the website.

<img class="media-screen" src="../../src/manual/settings/account/language.png" width="500"/>

## Timezone

The timezone is used to display dates and times in your local time. Select the **region** first and then the **city** within that region.

<img class="media-screen" src="../../src/manual/settings/account/timezone.png" width="500"/>
