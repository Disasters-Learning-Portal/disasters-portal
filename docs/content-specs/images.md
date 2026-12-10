## Images

Images are used across different components across the site:

| Image slot             | Used on page types                         | Alt text    |
| ---------------------- | ------------------------------------------ | ----------- |
| Horizontal (Landscape) | Data, Story, News, Data Story, Event, Training | Informative |
| Vertical (Portrait)    | Data, Story, News, Data Story, Event, Training | Informative |
| Person photo           | About (team)                               | Name only   |

### Formatting

Images need to be encoded as [WebP](https://en.wikipedia.org/wiki/WebP) files. This can be done via command line on MacOS, by using the webp package.

Before using [the webp package](https://developers.google.com/speed/webp/docs/cwebp), install it via Homebrew:

```sh
brew install webp
```

Then, to convert an image, run:

```sh
cwebp [options] input_file -o output_file.webp
```

### General Recommendations

- Do not bake text, logos, or legends into photos: they get cropped and screen readers can't read them.
- Don't reuse one tight crop for both the masthead and cards. Upload a large original and set a focal point instead.
- Masthead images sit behind a fade and text: avoid very bright or busy images.
- Every image needs rights cleared under the NASA Image Use Policy.
- File format should be webp export.
