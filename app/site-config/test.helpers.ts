import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { describe, expect, it } from "vitest";
import {
  CONTENT_DESCRIPTION_MAX_LENGTH,
  CONTENT_TITLE_MAX_LENGTH,
  HORIZONTAL_IMAGE_RATIO_RANGE,
} from "@/app/site-config/content.constants";
import type { ContentType, Image } from "@/app/site-config/types";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "../../public");

/** Files that live beside content files but are not content. */
const NON_CONTENT_FILE = /^(index\.ts|.*\.(helpers|test)\.tsx?|toplevel-page__.*)$/;

type ValidatedContent = {
  id: string;
  title: string;
  description?: string;
  thumbnailImage: Image;
  horizontalImage: Image;
  verticalImage: Image;
};

type ContentSuiteOptions<T extends ValidatedContent> = {
  contentType: ContentType;
  /** Directory holding the `<contentType>__<id>` files and their barrel. */
  dir: string;
  barrel: T[];
  /** Placeholder image that skips the filename check while content is authored. */
  templateImageSrc?: string;
};

/** Registers the file, barrel and field checks shared by every content type. */
export async function describeContentSuite<T extends ValidatedContent>({
  contentType,
  dir,
  barrel,
  templateImageSrc,
}: ContentSuiteOptions<T>): Promise<void> {
  const prefix = `${contentType}__`;
  const files = await Promise.all(
    readdirSync(dir)
      .filter((name) => /\.tsx?$/.test(name) && !NON_CONTENT_FILE.test(name))
      .map(async (file) => ({
        file,
        id: file.replace(/\.tsx?$/, "").replace(new RegExp(`^${prefix}`), ""),
        exports: Object.values((await import(path.join(dir, file))) as Record<string, T>),
      })),
  );

  describe(`${contentType} barrel`, () => {
    it.each(barrel)(`$id corresponds to a file in the ${contentType} directory`, ({ id }) => {
      expect(files.map((f) => f.id)).toContain(id);
    });
  });

  describe.each(files)(`${contentType} content file: $file`, ({ file, id, exports }) => {
    it(`is named lowercase '${prefix}<id>' matching the exported id`, () => {
      const basename = file.replace(/\.tsx?$/, "");
      expect(basename).toBe(`${prefix}${exports[0].id}`);
      expect(basename).toBe(basename.toLowerCase());
    });

    it("exports exactly one variable", () => {
      expect(exports).toHaveLength(1);
    });

    it("is included in the barrel", () => {
      expect(barrel).toContain(exports[0]);
    });

    it("has an id matching the filename-derived id", () => {
      expect(exports[0].id).toBe(id);
    });
  });

  describe.each(barrel)(`${contentType} $id validation`, (content) => {
    it(`has a title no longer than ${CONTENT_TITLE_MAX_LENGTH} characters`, () => {
      expect(content.title.length).toBeLessThanOrEqual(CONTENT_TITLE_MAX_LENGTH);
    });

    it.skipIf(content.description === undefined)(
      `has a description no longer than ${CONTENT_DESCRIPTION_MAX_LENGTH} characters`,
      () => {
        expect(content.description?.length).toBeLessThanOrEqual(CONTENT_DESCRIPTION_MAX_LENGTH);
      },
    );

    describe("horizontalImage", () => {
      const { src } = content.horizontalImage;
      const isTemplate = src === templateImageSrc;
      if (isTemplate) {
        console.warn(`${contentType} '${content.id}' is still using the template hero image`);
      }

      it(`is located in /img/${contentType}/`, () => {
        expect(path.dirname(src)).toBe(`/img/${contentType}`);
      });

      it.skipIf(isTemplate)(`has a filename prefixed with the ${contentType} id`, () => {
        const filename = path.basename(src, path.extname(src));
        expect(filename.startsWith(content.id)).toBe(true);
      });

      it(`has a width-to-height ratio between ${HORIZONTAL_IMAGE_RATIO_RANGE.min} and ${HORIZONTAL_IMAGE_RATIO_RANGE.max}`, () => {
        const { width, height } = imageSize(readFileSync(path.join(PUBLIC_DIR, src)));
        const ratio = width / height;
        expect(ratio).toBeGreaterThanOrEqual(HORIZONTAL_IMAGE_RATIO_RANGE.min);
        expect(ratio).toBeLessThanOrEqual(HORIZONTAL_IMAGE_RATIO_RANGE.max);
      });
    });

    describe.each(["thumbnailImage", "verticalImage"] as const)("%s", (slot) => {
      const { src } = content[slot];

      it(`is located in /img/${contentType}/`, () => {
        expect(path.dirname(src)).toBe(`/img/${contentType}`);
      });

      it("exists in public/", () => {
        expect(existsSync(path.join(PUBLIC_DIR, src))).toBe(true);
      });
    });
  });
}
