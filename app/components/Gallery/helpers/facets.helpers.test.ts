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
  it("offers all registry values, disabling ones with no results", () => {
    const selection = { ...EMPTY_FACETS, themes: ["respond" as const] };
    const groups = listFacetOptions([floodNews, fireData], selection);
    const themes = groups.find((g) => g.key === "themes")!;
    // Both prepare and respond appear in the data (fireData has prepare, floodNews has respond)
    // and are offered; recover is in fireData too. All theme registry values are listed.
    const offered = themes.options.filter((o) => !o.disabled).map((o) => o.value);
    expect(offered).toContain("prepare");
    expect(offered).toContain("respond");
    expect(offered).toContain("recover");
    // respond is selected
    expect(themes.options.find((o) => o.value === "respond")!.selected).toBe(true);
  });

  it("keeps a selected value enabled so the user can uncheck it", () => {
    const selection = { ...EMPTY_FACETS, hazards: ["fire" as const] };
    // No items have "fire" — it would return no results — but it stays enabled
    // so the user can deselect it.
    const groups = listFacetOptions([floodNews], selection);
    const hazards = groups.find((g) => g.key === "hazards")!;
    const fire = hazards.options.find((o) => o.value === "fire")!;
    expect(fire.selected).toBe(true);
    expect(fire.disabled).toBe(false);
  });

  it("hides the content type facet with only one option in the registry", () => {
    // With a single content type in the data, the facet is hidden (scalar).
    const groups = listFacetOptions([floodNews], EMPTY_FACETS);
    expect(groups.find((g) => g.key === "contentTypes")).toBeUndefined();
  });

  it("shows the content type facet when two or more types are available", () => {
    const groups = listFacetOptions([floodNews, fireData], EMPTY_FACETS);
    const ct = groups.find((g) => g.key === "contentTypes")!;
    expect(ct.options.map((o) => o.value)).toContain("data");
    expect(ct.options.map((o) => o.value)).toContain("news");
  });

  it("disables options that would return no results given other facet selections", () => {
    // Selecting hazard=flood means only floodNews matches. fireData is excluded.
    // In the themes section, fireData contributed "prepare" and "recover".
    // With flood selected, only floodNews (respond) remains, so prepare/recover
    // should be disabled in the themes section.
    const selection = { ...EMPTY_FACETS, hazards: ["flood" as const] };
    const groups = listFacetOptions([floodNews, fireData], selection);
    const themes = groups.find((g) => g.key === "themes")!;
    // floodNews has theme "respond", so it stays enabled
    expect(themes.options.find((o) => o.value === "respond")!.disabled).toBe(false);
    // fireData had "prepare" and "recover" — now disabled because fireData
    // doesn't match hazard=flood
    expect(themes.options.find((o) => o.value === "prepare")!.disabled).toBe(true);
    expect(themes.options.find((o) => o.value === "recover")!.disabled).toBe(true);
  });

  it("does not disable sibling options within the same section", () => {
    // Selecting hazard=flood should NOT disable hazard=fire, because within
    // the hazards section selections are OR — adding fire widens results.
    const selection = { ...EMPTY_FACETS, hazards: ["flood" as const] };
    const groups = listFacetOptions([floodNews, fireData], selection);
    const hazards = groups.find((g) => g.key === "hazards")!;
    expect(hazards.options.find((o) => o.value === "fire")!.disabled).toBe(false);
  });
});
