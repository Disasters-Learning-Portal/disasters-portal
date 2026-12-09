import type { CardSimpleProps } from "@teamimpact/veda-ui-blocks";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { getCardSimpleImage, getCardSimpleSize, getGridColumnClass } from "./component.helpers";

describe("getGridColumnClass", () => {
  it("uses four columns when the count divides by four", () => {
    expect(getGridColumnClass(8)).toBe("grid-col-12 tablet:grid-col-6 desktop:grid-col-3");
  });

  it("uses three columns when the count divides by three", () => {
    expect(getGridColumnClass(6)).toBe("grid-col-12 tablet:grid-col-4");
  });

  it("uses two columns when the count divides by two only", () => {
    expect(getGridColumnClass(2)).toBe("grid-col-12 tablet:grid-col-6");
  });

  it("uses one column for a count that does not evenly divide by four, three or two", () => {
    expect(getGridColumnClass(5)).toBe("grid-col-12");
  });

  it("never uses more columns than maxCardsPerRow", () => {
    expect(getGridColumnClass(12, 3)).toBe("grid-col-12 tablet:grid-col-4");
    expect(getGridColumnClass(4, 2)).toBe("grid-col-12 tablet:grid-col-6");
    expect(getGridColumnClass(8, 3)).toBe("grid-col-12 tablet:grid-col-6");
    expect(getGridColumnClass(6, 2)).toBe("grid-col-12 tablet:grid-col-6");
    expect(getGridColumnClass(4, 1)).toBe("grid-col-12");
  });
});

describe("getCardSimpleSize", () => {
  it("is small for 4 cards or 3 cards per row", () => {
    expect(getCardSimpleSize(4)).toBe("sm");
    expect(getCardSimpleSize(3)).toBe("sm");
    expect(getCardSimpleSize(6)).toBe("sm");
    expect(getCardSimpleSize(8)).toBe("sm");
  });

  it("is medium for 2 cards or 1 card per row", () => {
    expect(getCardSimpleSize(2)).toBe("md");
    expect(getCardSimpleSize(1)).toBe("md");
    expect(getCardSimpleSize(5)).toBe("md");
    expect(getCardSimpleSize(10)).toBe("md");
  });

  it("never uses more cards than maxCardsPerRow to determine size", () => {
    expect(getCardSimpleSize(4, 2)).toBe("md");
    expect(getCardSimpleSize(3, 2)).toBe("md");
    expect(getCardSimpleSize(6, 2)).toBe("md");
    expect(getCardSimpleSize(8, 3)).toBe("md");
    expect(getCardSimpleSize(6, 3)).toBe("sm");
  });
});

describe("getCardSimpleImage", () => {
  // createElement's return type is wider than the card's image type.
  const images = {
    horizontalImage: createElement("img", { alt: "Horizontal" }) as CardSimpleProps["image"],
    verticalImage: createElement("img", { alt: "Vertical" }) as CardSimpleProps["image"],
  };

  it("is the vertical image for 4 cards or 3 cards per row", () => {
    expect(getCardSimpleImage(4, undefined, images)).toBe(images.verticalImage);
    expect(getCardSimpleImage(3, undefined, images)).toBe(images.verticalImage);
    expect(getCardSimpleImage(6, undefined, images)).toBe(images.verticalImage);
  });

  it("is the horizontal image for 2 cards or 1 card per row", () => {
    expect(getCardSimpleImage(2, undefined, images)).toBe(images.horizontalImage);
    expect(getCardSimpleImage(1, undefined, images)).toBe(images.horizontalImage);
    expect(getCardSimpleImage(5, undefined, images)).toBe(images.horizontalImage);
  });

  it("never uses more cards than maxCardsPerRow to determine image", () => {
    expect(getCardSimpleImage(4, 2, images)).toBe(images.horizontalImage);
    expect(getCardSimpleImage(8, 3, images)).toBe(images.horizontalImage);
    expect(getCardSimpleImage(6, 2, images)).toBe(images.horizontalImage);
    expect(getCardSimpleImage(6, 3, images)).toBe(images.verticalImage);
  });
});
