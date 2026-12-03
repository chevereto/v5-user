---
sidebarDepth: 0
---

# Formats

Chevereto supports **AVIF JXL JPG PNG BMP GIF WEBP MOV MP4 WEBM**. Each website enables its own selection, shown in the upload box.

## Image

| Format | Notes                                    |
| ------ | ---------------------------------------- |
| AVIF   |                                          |
| JXL    | JPEG XL. Available only if enabled       |
| JPG    | Also accepts `.jpeg` files               |
| PNG    |                                          |
| BMP    | Converted to PNG on upload               |
| GIF    | Animated GIF supported                   |
| WEBP   | Animated WebP depends on the server      |

## Video

| Format | Notes                               |
| ------ | ----------------------------------- |
| MOV    | QuickTime video                     |
| MP4    |                                     |
| WEBM   |                                     |

## How files are checked

Chevereto checks the file content, not just its name. A file renamed to `.jpg` that isn't a real JPEG image is rejected.

If you upload a format the website doesn't accept, the upload fails with a disabled or unavailable format error.

## Upload limits

The upload box shows the maximum file size next to the format list, for example **MAX 8 GB**. Larger files are rejected with a **File too big** error.

* Guests may have a lower limit than registered users. If a warning icon shows next to the maximum size, hover it to see the limit you get after you [Sign up](../../user/account/signup.md).
* The website may set a maximum width and height for images. Larger images are downsized automatically to fit, keeping their proportions.
