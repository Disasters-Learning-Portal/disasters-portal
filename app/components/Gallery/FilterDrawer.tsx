"use client";

import { Accordion, Checkbox, Drawer, Link, Select } from "@teamimpact/veda-ui-blocks";
import { useEffect, useState } from "react";
import type { GalleryCardContent } from "@/app/site-config/types";
import {
  EMPTY_FACETS,
  type FacetSelection,
  getFacetLabel,
  listFacetOptions,
  setFacetValue,
  toggleFacetValue,
} from "./helpers/facets.helpers";

type FilterDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  /** The committed selection, from the URL. */
  appliedFacets: FacetSelection;
  /** All gallery items, used to compute which options would return results. */
  items: GalleryCardContent[];
  onApply: (facets: FacetSelection) => void;
};

/**
 * The Filters drawer: an accordion of facet checkboxes with an
 * Apply/Clear footer. Checkbox toggles edit a local draft and nothing
 * commits until Apply; closing discards the draft.
 */
export function FilterDrawer({
  isOpen,
  onClose,
  appliedFacets,
  items,
  onApply,
}: FilterDrawerProps) {
  const [draft, setDraft] = useState(EMPTY_FACETS);

  // Reseed the draft on open and whenever the applied selection changes
  // (e.g. back/forward while open), so Apply never reverts the URL.
  useEffect(() => {
    if (isOpen) setDraft(appliedFacets);
  }, [isOpen, appliedFacets]);

  return (
    <Drawer
      title="Filters"
      isOpen={isOpen}
      onClose={onClose}
      footer={
        <div className="grid-row grid-gap flex-align-center">
          <div className="mobile:grid-col-6 grid-col-12 mobile:margin-bottom-0 margin-bottom-2">
            <Link
              as="button"
              variant="button"
              className="width-full bg-secondary"
              onClick={() => {
                onApply(draft);
                onClose();
              }}
            >
              Apply Filters
            </Link>
          </div>
          <div className="mobile:grid-col-6 grid-col-12 text-center">
            <Link variant="text" onClick={() => setDraft(EMPTY_FACETS)}>
              Clear all
            </Link>
          </div>
        </div>
      }
    >
      <Accordion
        titleAs="h3"
        data-allow-multiple
        items={listFacetOptions(items, draft).map((group) => {
          const sectionId = `filter-${group.param}`;
          return {
            id: sectionId,
            title: group.title,
            expanded: true,
            content:
              group.key === "events" ? (
                <Select
                  name={sectionId}
                  label={group.title}
                  labelProps={{ className: "usa-sr-only" }}
                  options={[
                    { value: "", label: "Select an event" },
                    ...group.options.map((option) => ({
                      label: getFacetLabel(option.value),
                      value: option.value,
                      disabled: option.disabled,
                    })),
                  ]}
                  selectProps={{
                    value: draft[group.key][0] ?? "",
                    onChange: (e) => {
                      setDraft(setFacetValue(draft, group.key, e.target.value));
                    },
                  }}
                />
              ) : (
                group.options.map((option) => (
                  <Checkbox
                    key={option.value}
                    name={sectionId}
                    label={getFacetLabel(option.value)}
                    value={option.value}
                    inputProps={{
                      checked: option.selected,
                      disabled: option.disabled,
                      onChange: () => setDraft(toggleFacetValue(draft, group.key, option.value)),
                    }}
                  />
                ))
              ),
          };
        })}
      />
    </Drawer>
  );
}
