import { describe, expect, it, vi } from "vitest";
import { createTestCard } from "@/app/site-config/content.fixtures";
import { EMPTY_FACETS } from "./facets.helpers";
import { applyFilters, buildAppliedFilters, type FilterState } from "./filters.helpers";

const floodNews = createTestCard("flood-news", {
  title: "Flood news",
  subtitle: "Rivers rising",
  categories: ["flood"],
});

const fireData = createTestCard("fire-data", {
  title: "Fire data",
  description: "Burn scar maps",
  categories: ["fire"],
});

const items = [floodNews, fireData];

describe("applyFilters", () => {
  it("returns every item when no filter is set", () => {
    expect(applyFilters(items, { query: "", facets: EMPTY_FACETS })).toStrictEqual(items);
  });

  it("matches the query case-insensitively in title, subtitle or description", () => {
    expect(applyFilters(items, { query: "news", facets: EMPTY_FACETS })).toStrictEqual([floodNews]);
    expect(applyFilters(items, { query: "RIVERS", facets: EMPTY_FACETS })).toStrictEqual([
      floodNews,
    ]);
    expect(applyFilters(items, { query: "burn scar", facets: EMPTY_FACETS })).toStrictEqual([
      fireData,
    ]);
  });

  it("requires both the query and the facets to match", () => {
    const fire = { ...EMPTY_FACETS, hazards: ["fire" as const] };
    const flood = { ...EMPTY_FACETS, hazards: ["flood" as const] };
    expect(applyFilters(items, { query: "data", facets: fire })).toStrictEqual([fireData]);
    expect(applyFilters(items, { query: "data", facets: flood })).toStrictEqual([]);
  });
});

describe("buildAppliedFilters", () => {
  const filters: FilterState = {
    query: "flood",
    facets: { ...EMPTY_FACETS, themes: ["respond", "recover"], hazards: ["fire"] },
  };

  it("lists the query pill first, then facet pills", () => {
    expect(buildAppliedFilters(filters, () => {})).toStrictEqual([
      { id: "query", value: "Text: “flood”", remove: expect.any(Function) },
      { id: "themes-respond", value: "respond", remove: expect.any(Function) },
      { id: "themes-recover", value: "recover", remove: expect.any(Function) },
      { id: "hazards-fire", value: "fire", remove: expect.any(Function) },
    ]);
  });

  it("returns no pills when no filter is set", () => {
    expect(buildAppliedFilters({ query: "", facets: EMPTY_FACETS }, () => {})).toStrictEqual([]);
  });

  it("removing the query pill clears only the query", () => {
    const setFilters = vi.fn();
    buildAppliedFilters(filters, setFilters)[0].remove();
    expect(setFilters).toHaveBeenCalledExactlyOnceWith({
      query: "",
      facets: { themes: ["respond", "recover"], hazards: ["fire"], events: [], contentTypes: [] },
    });
  });

  it("removing a facet pill deselects only that value", () => {
    const setFilters = vi.fn();
    buildAppliedFilters(filters, setFilters)[1].remove();
    expect(setFilters).toHaveBeenCalledExactlyOnceWith({
      query: "flood",
      facets: { themes: ["recover"], hazards: ["fire"], events: [], contentTypes: [] },
    });
  });
});
