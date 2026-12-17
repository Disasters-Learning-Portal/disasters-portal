import { toTitleCase } from "@/app/site-config/content.helpers";
import { EVENTS } from "@/app/site-config/event";
import { getTypedEntries, isContentType, isTheme } from "@/app/site-config/typed.helpers";
import {
  type Category,
  CONTENT_CATEGORIES,
  CONTENT_THEMES,
  CONTENT_TYPES,
  type ContentType,
  type GalleryCardContent,
  type Theme,
} from "@/app/site-config/types";

export type FacetSelection = {
  themes: Theme[];
  hazards: Category[];
  events: string[];
  contentTypes: ContentType[];
};

export const EMPTY_FACETS: FacetSelection = {
  themes: [],
  hazards: [],
  events: [],
  contentTypes: [],
};

type FacetConfig = {
  param: string;
  title: string;
  /** URL values, shown verbatim; the CONTENT_THEMES labels are intentionally not applied. */
  options: readonly string[];
  /** An item with no values matches nothing while the facet is active. */
  getItemValues: (item: GalleryCardContent) => readonly string[];
  /**
   * Hide the facet's UI section when the data offers fewer than two options.
   * Only valid for scalar facets (every item carries exactly one value), where
   * a single option cannot change results. Multi-value facets keep single
   * options: they can still exclude items with an empty taxonomy.
   */
  scalar?: boolean;
};

const FACETS: Record<keyof FacetSelection, FacetConfig> = {
  themes: {
    param: "theme",
    title: "Need",
    options: Object.keys(CONTENT_THEMES),
    getItemValues: (item) => item.themes,
  },
  hazards: {
    param: "hazard",
    title: "Hazard",
    options: CONTENT_CATEGORIES,
    getItemValues: (item) => item.categories,
  },
  events: {
    param: "event",
    title: "Event",
    options: EVENTS.map((event) => event.id),
    getItemValues: (item) => [
      ...(item.contentType === "event" ? [item.id] : []),
      ...(item.events ?? []),
    ],
  },
  contentTypes: {
    param: "type",
    title: "Content Type",
    options: Object.keys(CONTENT_TYPES),
    getItemValues: (item) => [item.contentType],
    scalar: true,
  },
};

export function getFacetLabel(value: string): string {
  if (isTheme(value)) return CONTENT_THEMES[value].label;
  if (isContentType(value)) return CONTENT_TYPES[value].label;
  const event = EVENTS.find((entry) => entry.id === value);
  if (event) return event.title;
  return toTitleCase(value);
}

const FACET_KEYS = getTypedEntries(FACETS).map(([key]) => key);

export const FACET_PARAMS = FACET_KEYS.map((key) => FACETS[key].param);

/** The one place plain strings are narrowed back into the typed selection. */
function mapFacets(pick: (config: FacetConfig) => string[]): FacetSelection {
  return {
    themes: pick(FACETS.themes) as Theme[],
    hazards: pick(FACETS.hazards) as Category[],
    events: pick(FACETS.events) as string[],
    contentTypes: pick(FACETS.contentTypes) as ContentType[],
  };
}

export function parseFacets(params: URLSearchParams): FacetSelection {
  return mapFacets((config) =>
    // Unknown values are dropped so a stale link degrades to unfiltered, not empty.
    params.getAll(config.param).filter((value) => config.options.includes(value)),
  );
}

export function setFacetParams(params: URLSearchParams, facets: FacetSelection): void {
  for (const param of FACET_PARAMS) {
    params.delete(param);
  }
  for (const key of FACET_KEYS) {
    for (const value of facets[key]) {
      params.append(FACETS[key].param, value);
    }
  }
}

/** OR within a facet, AND across facets. */
export function matchesFacets(item: GalleryCardContent, facets: FacetSelection): boolean {
  return FACET_KEYS.every((key) => {
    const selected: readonly string[] = facets[key];
    return (
      selected.length === 0 ||
      FACETS[key].getItemValues(item).some((value) => selected.includes(value))
    );
  });
}

/** The values the UI can offer: anything else would filter to nothing. */
export function collectAvailableFacets(items: GalleryCardContent[]): FacetSelection {
  return mapFacets((config) => {
    const present = new Set(items.flatMap((item) => config.getItemValues(item)));
    return config.options.filter((value) => present.has(value));
  });
}

export function setFacetValue(
  facets: FacetSelection,
  key: keyof FacetSelection,
  value: string,
): FacetSelection {
  return { ...facets, [key]: value ? [value] : [] };
}

export function toggleFacetValue(
  facets: FacetSelection,
  key: keyof FacetSelection,
  value: string,
): FacetSelection {
  const selected: readonly string[] = facets[key];
  const next = selected.includes(value)
    ? selected.filter((entry) => entry !== value)
    : [...selected, value];
  return { ...facets, [key]: next } as FacetSelection;
}

/** Flattened in registry order, so pills render in a stable sequence. */
export function listSelectedFacetValues(
  facets: FacetSelection,
): { key: keyof FacetSelection; value: string }[] {
  return FACET_KEYS.flatMap((key) => {
    const selected: readonly string[] = facets[key];
    return selected.map((value) => ({ key, value }));
  });
}

export type FacetOptionGroup = {
  key: keyof FacetSelection;
  param: string;
  title: string;
  options: { value: string; selected: boolean; disabled: boolean }[];
};

/**
 * For each facet value, check whether selecting it would return results,
 * given the selections in all OTHER sections (AND across sections).
 * Selections within the same section are ignored (OR within a section),
 * so checking “flood” doesn't grey out “fire” next to it.
 */
function computeCrossFacetAvailability(
  items: GalleryCardContent[],
  selection: FacetSelection,
): Record<keyof FacetSelection, Set<string>> {
  const result: Record<string, Set<string>> = {};
  for (const key of FACET_KEYS) {
    // Build a selection that ignores the current section's picks.
    const crossFacets = { ...selection, [key]: [] } as FacetSelection;
    // Pre-filter to items that match all OTHER sections.
    const candidates = items.filter((item) => matchesFacets(item, crossFacets));
    const present = new Set(candidates.flatMap((item) => FACETS[key].getItemValues(item)));
    result[key] = present;
  }
  return result as Record<keyof FacetSelection, Set<string>>;
}

export function listFacetOptions(
  items: GalleryCardContent[],
  selection: FacetSelection,
): FacetOptionGroup[] {
  const available = computeCrossFacetAvailability(items, selection);
  const groups = FACET_KEYS.map((key) =>
    toOptionGroup(key, {
      selected: selection[key],
      available: available[key],
      allValues: FACETS[key].options,
    }),
  );
  const hasEnoughOptions = (group: FacetOptionGroup) => {
    if (FACETS[group.key].scalar) {
      // A scalar facet with fewer than two available options can't change results.
      const enabled = group.options.filter((o) => !o.disabled);
      return enabled.length >= 2;
    }
    return group.options.length >= 1;
  };
  return groups.filter(hasEnoughOptions);
}

type FacetValues = {
  selected: readonly string[];
  available: ReadonlySet<string>;
  allValues: readonly string[];
};

function toOptionGroup(
  key: keyof FacetSelection,
  { selected, available, allValues }: FacetValues,
): FacetOptionGroup {
  const { param, title } = FACETS[key];
  const isSelected = (value: string) => selected.includes(value);
  const isAvailable = (value: string) => available.has(value) || isSelected(value);
  const options = allValues.map((value) => ({
    value,
    selected: isSelected(value),
    disabled: !isAvailable(value),
  }));
  return { key, param, title, options };
}
