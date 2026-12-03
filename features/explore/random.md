# Random Mode

Random mode opens a random media from the public content of the website.

::: tip
Random mode may require [Sign in](../../user/account/login.md) or may be completely disabled by the system administrator.
:::

## Open a random media

* In the top bar click the **Explore** button (compass icon)
* Under **Discovery** click **Random**

If [Explore](menu.md) is disabled, the top bar shows a **Random** button (shuffle icon) instead.

<img class="media-screen" src="../../src/manual/explorer/explorer/random.png" alt="Random media" width="400"/>

You can also go to the random URL directly:

```plain
/?random
```

Each time you open random mode you're taken to the viewer page of a different media. The media you last viewed won't be picked again in a row.

## What gets picked

Random mode picks only public content:

* Media in private, password protected or otherwise restricted albums isn't picked
* Media pending moderation isn't picked
* Not safe media isn't picked unless the system administrator allows it, but your own not safe media can still be picked
* If the website runs in personal mode, only media from the website owner is picked
* If the website is private and forces content privacy, only your own media is picked

If no media can be found, you're redirected to the homepage.
