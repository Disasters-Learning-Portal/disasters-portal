## Images

Images are used across different components across the site:

| Image slot             | Used on page types                                    | Alt text    |
| ---------------------- | ----------------------------------------------------- | ----------- |
| Horizontal (Landscape) | Theme, Data, Story, News, Data Story, Event, Training | Informative |
| Vertical (Portrait)    | Theme, Data, Story, News, Data Story, Event, Training | Informative |
| Person photo           | About (team)                                          | Name only   |

### Size, crop and proportions

We cannot predict the exact size or crop a user will see, since it depends on their screen size, window size, and zoom level. The Portal website is responsive, and to keep downloads light, [Next.js automatically serves a resized, compressed version of each image](https://nextjs.org/docs/app/getting-started/images) that's close to the size the user's screen needs. That means we don't need to supply separate, device-optimized versions of each image.

- **File size:** Each image should not exceed 500 KB. Horizontal images (used as page mastheads) should remain sharp at widths of no less than 1600px.
  Vertical images should remain sharp at heights of no less than 625px.

- **Cropping:** Center the subject (the focal point) vertically and horizontally, and check that the image still makes sense cropped to a square at its center. The ratios below are intended to preserve more than 75% of the area across most of the image slots on site, with priority given to the desktop view.

- **Width-to-height ratios**
  - **Horizontal (landscape): 2.1 to 2.3**
  - **Vertical (portrait): 0.9 to 1**

#### Horizontal Image Cropping Diagram

![Horizontal image spec example](img/spec-images-horizontal.webp)

#### Vertical Image Cropping Diagram

![Vertical image spec example](img/spec-images-vertical.webp)

### Formatting

Images need to be encoded as [WebP](https://en.wikipedia.org/wiki/WebP) files. This can be done via command line on macOS, by using the webp package.

Before using [the webp package](https://developers.google.com/speed/webp/docs/cwebp), install it via Homebrew:

```sh
brew install webp
```

Then, to convert an image, run:

```sh
cwebp [options] input_file -o output_file.webp
```

### General Recommendations

- Do not bake text, logos, or legends into photos: screen readers can't read them.
- Images often sit behind a fade and text: avoid very bright or busy images.
- Every image needs rights cleared under the NASA Image Use Policy.
