import { describe, expect, it } from "vitest";
import { createTestCard } from "@/app/site-config/content.fixtures";
import {
  collectAvailableFacets,
  EMPTY_FACETS,
  getFacetLabel,
  listFacetOptions,
  listSelectedFacetValues,
  matchesFacets,
  parseFacets,
  setFacetParams,
  toggleFacetValue,
} from "./facets.helpers";

const floodNews = createTestCard("flood-news", {
  contentType: "news",
  themes: ["respond"],
  categories: ["flood"],
});

const fireData = createTestCard("fire-data", {
  contentType: "data",
  themes: ["prepare", "recover"],
  categories: ["fire"],
});

describe("getFacetLabel", () => {
  it("uses the theme or content type label, otherwise title case", () => {
    expect(getFacetLabel("resilience")).toBe("Build Resilience");
    expect(getFacetLabel("datastory")).toBe("Data Story");
    expect(getFacetLabel("severe weather")).toBe("Severe Weather");
  });
});

describe("parseFacets", () => {
  it("reads repeated params into each facet", () => {
    const params = new URLSearchParams("theme=prepare&theme=respond&hazard=flood&type=news");
    expect(parseFacets(params)).toStrictEqual({
      themes: ["prepare", "respond"],
      hazards: ["flood"],
      events: [],
      contentTypes: ["news"],
    });
  });

  it("drops unknown values", () => {
    const params = new URLSearchParams("theme=unknown&hazard=meteor&type=podcast");
    expect(parseFacets(params)).toStrictEqual({
      themes: [],
      hazards: [],
      events: [],
      contentTypes: [],
    });
  });

  it("keeps known values next to unknown ones", () => {
    const params = new URLSearchParams("theme=prepare&theme=unknown");
    expect(parseFacets(params)).toStrictEqual({
      themes: ["prepare"],
      hazards: [],
      events: [],
      contentTypes: [],
    });
  });

  it("ignores params that are not facets", () => {
    const params = new URLSearchParams("q=flood&unknown=prepare&theme=respond&page=2");
    expect(parseFacets(params)).toStrictEqual({
      themes: ["respond"],
      hazards: [],
      events: [],
      contentTypes: [],
    });
  });

  it("drops values that differ in letter case", () => {
    const params = new URLSearchParams("theme=Prepare&hazard=FLOOD&type=News");
    expect(parseFacets(params)).toStrictEqual({
      themes: [],
      hazards: [],
      events: [],
      contentTypes: [],
    });
  });

  it("ignores param names that differ in letter case", () => {
    const params = new URLSearchParams("Theme=prepare&HAZARD=flood&Type=news");
    expect(parseFacets(params)).toStrictEqual({
      themes: [],
      hazards: [],
      events: [],
      contentTypes: [],
    });
  });
});

describe("setFacetParams", () => {
  it("replaces existing url facet params with updated facet params", () => {
    const params = new URLSearchParams("q=flood&theme=prepare");
    setFacetParams(params, { ...EMPTY_FACETS, themes: ["respond"], hazards: ["fire"] });
    expect(params.toString()).toBe("q=flood&theme=respond&hazard=fire");
  });

  it("leaves params that are not facets untouched", () => {
    const params = new URLSearchParams("q=flood&unknown=prepare&theme=prepare&page=2");
    setFacetParams(params, { ...EMPTY_FACETS, themes: ["respond"], hazards: ["fire"] });
    expect(params.toString()).toBe("q=flood&unknown=prepare&page=2&theme=respond&hazard=fire");
  });

  it("removes the facet params when nothing is selected", () => {
    const params = new URLSearchParams("q=flood&theme=prepare&hazard=fire&type=news");
    setFacetParams(params, EMPTY_FACETS);
    expect(params.toString()).toBe("q=flood");
  });
});

describe("matchesFacets", () => {
  it("matches everything when no facet is selected", () => {
    expect(matchesFacets(floodNews, EMPTY_FACETS)).toBe(true);
  });

  it("matches any selected value within one facet", () => {
    expect(matchesFacets(floodNews, { ...EMPTY_FACETS, themes: ["prepare", "respond"] })).toBe(
      true,
    );
  });

  it("requires a match in every selected facet", () => {
    expect(
      matchesFacets(floodNews, { ...EMPTY_FACETS, themes: ["respond"], hazards: ["flood"] }),
    ).toBe(true);
    expect(
      matchesFacets(floodNews, { ...EMPTY_FACETS, themes: ["respond"], hazards: ["fire"] }),
    ).toBe(false);
  });

  it("does not match an item with no values in a selected facet", () => {
    const uncategorized = createTestCard("uncategorized", { categories: [] });
    expect(matchesFacets(uncategorized, { ...EMPTY_FACETS, hazards: ["fire"] })).toBe(false);
  });
});

describe("collectAvailableFacets", () => {
  it("lists the values present in the items, in registry order", () => {
    expect(collectAvailableFacets([floodNews, fireData])).toStrictEqual({
      themes: ["prepare", "respond", "recover"],
      hazards: ["fire", "flood"],
      events: [],
      contentTypes: ["data", "news"],
    });
  });

  it("returns empty facets for no items", () => {
    expect(collectAvailableFacets([])).toStrictEqual({
      themes: [],
      hazards: [],
      events: [],
      contentTypes: [],
    });
  });
});

describe("toggleFacetValue", () => {
  it("adds a value that is not selected", () => {
    expect(toggleFacetValue(EMPTY_FACETS, "hazards", "fire")).toStrictEqual({
      themes: [],
      hazards: ["fire"],
      events: [],
      contentTypes: [],
    });
  });

  it("removes a value that is selected", () => {
    const facets = { ...EMPTY_FACETS, hazards: ["fire" as const, "flood" as const] };
    expect(toggleFacetValue(facets, "hazards", "fire")).toStrictEqual({
      themes: [],
      hazards: ["flood"],
      events: [],
      contentTypes: [],
    });
  });

  it("does not change the selection it is given", () => {
    const facets = { ...EMPTY_FACETS, hazards: ["fire" as const] };
    const toggled = toggleFacetValue(facets, "hazards", "flood");
    expect(toggled.hazards).toStrictEqual(["fire", "flood"]);
    expect(facets).toStrictEqual({ themes: [], hazards: ["fire"], events: [], contentTypes: [] });
  });
});

describe("listSelectedFacetValues", () => {
  it("flattens selected values in registry order", () => {
    expect(
      listSelectedFacetValues({
        contentTypes: ["news"],
        events: [],
        hazards: ["fire"],
        themes: ["respond"],
      }),
    ).toStrictEqual([
      { key: "themes", value: "respond" },
      { key: "hazards", value: "fire" },
      { key: "contentTypes", value: "news" },
    ]);
  });

  it("returns an empty list when nothing is selected", () => {
    expect(listSelectedFacetValues(EMPTY_FACETS)).toStrictEqual([]);
  });
});

describe("listFacetOptions", () => {
  it("offers available values and marks the selected ones", () => {
    const available = {
      themes: ["prepare" as const, "respond" as const],
      hazards: [],
      events: [],
      contentTypes: [],
    };
    const selection = { ...EMPTY_FACETS, themes: ["respond" as const] };
    expect(listFacetOptions(selection, available)).toStrictEqual([
      {
        key: "themes",
        param: "theme",
        title: "Need",
        options: [
          { value: "prepare", selected: false },
          { value: "respond", selected: true },
        ],
      },
    ]);
  });

  it("keeps a selected value that is no longer available", () => {
    const selection = { ...EMPTY_FACETS, hazards: ["fire" as const] };
    expect(listFacetOptions(selection, EMPTY_FACETS)).toStrictEqual([
      {
        key: "hazards",
        param: "hazard",
        title: "Hazard",
        options: [{ value: "fire", selected: true }],
      },
    ]);
  });

  it("hides the content type facet with one option but keeps other single-option facets", () => {
    const available = {
      ...EMPTY_FACETS,
      hazards: ["fire" as const],
      contentTypes: ["news" as const],
    };
    expect(listFacetOptions(EMPTY_FACETS, available)).toStrictEqual([
      {
        key: "hazards",
        param: "hazard",
        title: "Hazard",
        options: [{ value: "fire", selected: false }],
      },
    ]);
  });

  it("shows the content type facet when two or more types are available", () => {
    const available = { ...EMPTY_FACETS, contentTypes: ["data" as const, "news" as const] };
    expect(listFacetOptions(EMPTY_FACETS, available)).toStrictEqual([
      {
        key: "contentTypes",
        param: "type",
        title: "Content Type",
        options: [
          { value: "data", selected: false },
          { value: "news", selected: false },
        ],
      },
    ]);
  });
});
