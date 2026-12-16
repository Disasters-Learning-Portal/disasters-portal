import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { describe, expect, it } from "vitest";
import {
  CONTENT_DESCRIPTION_MAX_LENGTH,
  CONTENT_TITLE_MAX_LENGTH,
  HORIZONTAL_IMAGE_RATIO_RANGE,
  PLACEHOLDER_HORIZONTAL_SRC,
  PLACEHOLDER_VERTICAL_SRC,
  VERTICAL_IMAGE_RATIO_RANGE,
} from "@/app/site-config/content.constants";
import type { EventContent as ContentType } from "@/app/site-config/types";
import { EVENTS as CONTENT_BARREL } from "./index";

const CONTENT_TYPE_NAME = "event";
const CONTENT_DIR = import.meta.dirname;
const PUBLIC_DIR = path.resolve(CONTENT_DIR, "../../../public");

const contentFiles = await Promise.all(
  readdirSync(CONTENT_DIR)
    .filter((name) => new RegExp(`^${CONTENT_TYPE_NAME}__.*\\.tsx?$`).test(name))
    .map(async (file) => ({
      file,
      id: file.replace(new RegExp(`^${CONTENT_TYPE_NAME}__`), "").replace(/\.tsx?$/, ""),
      exports: Object.values((await import(`./${file}`)) as Record<string, ContentType>),
    })),
);

describe(`${CONTENT_TYPE_NAME} barrel`, () => {
  it.todo("should be typed as EventContent", () => {
    // Compile-time assertion: CONTENT_BARREL must remain typed as ContentType[]
    const _typeCheck: ContentType[] = CONTENT_BARREL;
  });

  const contentIds = new Set(contentFiles.map((f) => f.id));
  it.each(
    CONTENT_BARREL,
  )(`${CONTENT_TYPE_NAME} barrel file content ($id) exists in the ${CONTENT_TYPE_NAME} directory`, ({
    id,
  }) => {
    expect(contentIds).toContain(id);
  });
});

describe.each(contentFiles)(`${CONTENT_TYPE_NAME} content file: $file`, ({ id, exports }) => {
  it("exports exactly one variable", () => {
    expect(exports).toHaveLength(1);
  });

  it(`is included in the ${CONTENT_TYPE_NAME} barrel`, () => {
    expect(CONTENT_BARREL).toContain(exports[0]);
  });

  it("has an id matching the filename-derived id", () => {
    expect(id).toBe(exports[0].id);
  });
});

describe.each(CONTENT_BARREL)(`${CONTENT_TYPE_NAME} $id validation`, (content) => {
  it(`has a title no longer than ${CONTENT_TITLE_MAX_LENGTH} characters`, () => {
    expect(content.title.length).toBeLessThanOrEqual(CONTENT_TITLE_MAX_LENGTH);
  });

  it.skipIf(content.description === undefined)(
    `has a description no longer than ${CONTENT_DESCRIPTION_MAX_LENGTH} characters`,
    () => {
      expect(content.description?.length).toBeLessThanOrEqual(CONTENT_DESCRIPTION_MAX_LENGTH);
    },
  );

  it.skipIf(content.activationEndDate === undefined)(
    "has an activation end date on or after the start date",
    () => {
      expect(String(content.activationEndDate) >= content.activationStartDate).toBe(true);
    },
  );

  describe("dates", () => {
    it.each([
      { field: "activationStartDate", value: content.activationStartDate },
      ...(content.activationEndDate
        ? [{ field: "activationEndDate", value: content.activationEndDate }]
        : []),
    ])("$field ($value) is a real calendar day", ({ value }) => {
      // DateString checks shape only, and toISOString rolls 2026-02-30 over to March.
      expect(new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10)).toBe(value);
    });
  });

  describe("horizontalImage", () => {
    const isTemplate = content.horizontalImage.src === PLACEHOLDER_HORIZONTAL_SRC;
    if (isTemplate) {
      console.warn(`${CONTENT_TYPE_NAME} '${content.id}' is still using the placeholder image`);
    }

    it.skipIf(isTemplate)(`is located in /img/${CONTENT_TYPE_NAME}/`, () => {
      expect(path.dirname(content.horizontalImage.src)).toBe(`/img/${CONTENT_TYPE_NAME}`);
    });

    it.skipIf(isTemplate)(`has a filename prefixed with the ${CONTENT_TYPE_NAME} id`, () => {
      const filename = path.basename(
        content.horizontalImage.src,
        path.extname(content.horizontalImage.src),
      );
      expect(filename.startsWith(content.id)).toBe(true);
    });

    it(`has a width-to-height ratio between ${HORIZONTAL_IMAGE_RATIO_RANGE.min} and ${HORIZONTAL_IMAGE_RATIO_RANGE.max}`, () => {
      const { width, height } = imageSize(
        readFileSync(path.join(PUBLIC_DIR, content.horizontalImage.src)),
      );
      const ratio = width / height;
      expect(ratio).toBeGreaterThanOrEqual(HORIZONTAL_IMAGE_RATIO_RANGE.min);
      expect(ratio).toBeLessThanOrEqual(HORIZONTAL_IMAGE_RATIO_RANGE.max);
    });
  });

  describe("verticalImage", () => {
    const isTemplate = content.verticalImage.src === PLACEHOLDER_VERTICAL_SRC;
    if (isTemplate) {
      console.warn(`${CONTENT_TYPE_NAME} '${content.id}' is still using the placeholder image`);
    }

    it.skipIf(isTemplate)(`is located in /img/${CONTENT_TYPE_NAME}/`, () => {
      expect(path.dirname(content.verticalImage.src)).toBe(`/img/${CONTENT_TYPE_NAME}`);
    });

    it.skipIf(isTemplate)(`has a filename prefixed with the ${CONTENT_TYPE_NAME} id`, () => {
      const filename = path.basename(
        content.verticalImage.src,
        path.extname(content.verticalImage.src),
      );
      expect(filename.startsWith(content.id)).toBe(true);
    });

    it(`has a width-to-height ratio between ${VERTICAL_IMAGE_RATIO_RANGE.min} and ${VERTICAL_IMAGE_RATIO_RANGE.max}`, () => {
      const { width, height } = imageSize(
        readFileSync(path.join(PUBLIC_DIR, content.verticalImage.src)),
      );
      const ratio = width / height;
      expect(ratio).toBeGreaterThanOrEqual(VERTICAL_IMAGE_RATIO_RANGE.min);
      expect(ratio).toBeLessThanOrEqual(VERTICAL_IMAGE_RATIO_RANGE.max);
    });
  });
});
