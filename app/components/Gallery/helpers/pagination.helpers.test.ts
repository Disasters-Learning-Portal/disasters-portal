import { describe, expect, it } from "vitest";
import { getPaginationState } from "./pagination.helpers";

const items = Array.from({ length: 14 }, (_, i) => i + 1);

describe("getPaginationState", () => {
  it("returns the expected page items, total pages and current page given 6 items per page", () => {
    expect(getPaginationState(items, 2)).toStrictEqual({
      pageItems: [7, 8, 9, 10, 11, 12],
      totalPages: 3,
      currentPage: 2,
    });
  });

  it("returns the remaining items on the last page, without adding an empty page when the items fill it exactly", () => {
    expect(getPaginationState(items, 3)).toStrictEqual({
      pageItems: [13, 14],
      totalPages: 3,
      currentPage: 3,
    });
    expect(getPaginationState(items.slice(0, 12), 2)).toStrictEqual({
      pageItems: [7, 8, 9, 10, 11, 12],
      totalPages: 2,
      currentPage: 2,
    });
  });

  it("clamps a page past the end to the last page", () => {
    expect(getPaginationState(items, 99)).toStrictEqual({
      pageItems: [13, 14],
      totalPages: 3,
      currentPage: 3,
    });
  });

  it("clamps an Infinity page to the last page", () => {
    expect(getPaginationState(items, Number.POSITIVE_INFINITY)).toStrictEqual({
      pageItems: [13, 14],
      totalPages: 3,
      currentPage: 3,
    });
  });

  it("clamps a page below one to the first page", () => {
    expect(getPaginationState(items, 0)).toStrictEqual({
      pageItems: [1, 2, 3, 4, 5, 6],
      totalPages: 3,
      currentPage: 1,
    });
  });

  it("clamps a -Infinity page to the first page", () => {
    expect(getPaginationState(items, Number.NEGATIVE_INFINITY)).toStrictEqual({
      pageItems: [1, 2, 3, 4, 5, 6],
      totalPages: 3,
      currentPage: 1,
    });
  });

  it("has one empty page when there are no items", () => {
    expect(getPaginationState([], 1)).toStrictEqual({
      pageItems: [],
      totalPages: 1,
      currentPage: 1,
    });
  });
});
