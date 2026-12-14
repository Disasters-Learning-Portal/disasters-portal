## Images

Images are used across different components across the site:

| Image slot             | Used on page types                             | Alt text    |
| ---------------------- | ---------------------------------------------- | ----------- |
| Horizontal (Landscape) | Data, Story, News, Data Story, Event, Training | Informative |
| Vertical (Portrait)    | Data, Story, News, Data Story, Event, Training | Informative |
| Person photo           | About (team)                                   | Name only   |

### Size, crop and proportions

The size and crop an end user sees most depends on their device and cannot be predicted. The Portal website is responsive, and Next.js resizes each image dynamically to the user's device, so we don't need to export one per anticipated size.

- **Cropping:** Center the subject (the focal point) vertically and horizontally, and check that the image still makes sense cropped to a square at its center.
- **Width-to-height ratios:**
  - **Horizontal: 2.1 to 2.3** - This range keeps about 78% of the image across the full range of possible dynamic crops.
  - **Vertical: 0.9 to 1** - This range favors the portrait layouts used on desktop.
- **File size:** Each image should not exceed 500 KB.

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
