---
sidebarDepth: 2
---

# chupo

[chupo](https://github.com/h4nz4/chupo) is a free and open source command-line tool that uploads images to your Chevereto website and gives you back the links. It runs on Windows, macOS and Linux, uploads many files at once and prints plain links that you can send to other commands or save to a file.

## Get chupo

chupo needs [Python](https://www.python.org/) 3.13 or newer. Install it with [uv](https://github.com/astral-sh/uv):

```sh
uv tool install chupo
```

Or with pip:

```sh
pip install chupo
```

Run `chupo --version` to check that it works.

## Add Chevereto to chupo

You need your [API key](../settings/api.md) and the address of your Chevereto website, for example `https://mysite.com`.

Run your first upload with the `--save` option to store your website address and API key, so you don't need to enter them again:

```sh
chupo photo.png -u https://mysite.com -k YOUR_API_KEY --save
```

chupo saves these settings to `~/.config/chupo/settings.json` on macOS and Linux, and to `%APPDATA%\chupo\settings.json` on Windows.

::: tip
You can also set the `CHEVERETO_URL` and `CHEVERETO_API_KEY` environment variables. Options you type in the command take priority over environment variables, which take priority over the saved settings.
:::

## Upload images

To upload an image, run:

```sh
chupo photo.png
```

chupo uploads the image to your account and prints its link.

Other useful commands:

| Command                           | Description                                      |
| --------------------------------- | ------------------------------------------------ |
| `chupo a.png b.png c.jpg`         | Upload multiple images                           |
| `chupo photo.png > links.txt`     | Save the links to a file                         |
| `chupo photo.png -f json`         | Print the full JSON response for each upload     |
| `chupo photo.png -f pretty`       | Show a progress spinner and the links in panels  |
| `chupo photo.png -f pretty -v`    | Same, and show all the image details             |

Run `chupo --help` to see all options.

## Need help?

Refer to the [chupo repository](https://github.com/h4nz4/chupo) for help about chupo.
