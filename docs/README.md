# Docs

| Doc                                                            | What it covers                                                                           |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [`images.md`](images.md)                                       | How images are used, WebP conversion, and general guidelines to follow                   |
| [`event-activation-workflow.md`](event-activation-workflow.md) | Who does what, and when, after a disaster activation                                     |
| [`content-specs/`](content-specs/)                             | Each content type's fields, with label, required, type, length limits and allowed values |
| [`adr/`](adr/)                                                 | Architecture decisions, with the options considered and why one was chosen               |

## Content specs

Each file in `content-specs/` comes from one content type in [`app/site-config/types.ts`](../app/site-config/types.ts):

| Spec                                           | Type               |
| ---------------------------------------------- | ------------------ |
| [`story.md`](content-specs/story.md)           | `StoryContent`     |
| [`event.md`](content-specs/event.md)           | `EventContent`     |
| [`data.md`](content-specs/data.md)             | `DataContent`      |
| [`news.md`](content-specs/news.md)             | `NewsContent`      |
| [`data-story.md`](content-specs/data-story.md) | `DataStoryContent` |
| [`training.md`](content-specs/training.md)     | `TrainingContent`  |

To change a spec, edit the type or its JSDoc in `types.ts`, then run:

```sh
pnpm docs:specs
```

The pre-commit hook runs this command whenever `types.ts` is staged. CI fails if `content-specs/` doesn't match the types.

### Adding a new content type

1. Add the type name and output file name to `SPECS` in [`scripts/generate-content-specs.mjs`](../scripts/generate-content-specs.mjs),
2. Run `pnpm docs:specs`.
3. Add the new spec to the table above.
