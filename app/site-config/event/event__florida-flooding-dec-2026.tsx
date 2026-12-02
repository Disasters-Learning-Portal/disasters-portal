import { DATA__FLORIDA_FLOODING_DEC_2026 } from "@/app/site-config/data";

import type { EventContent } from "@/app/site-config/types";

export const EVENT__FLORIDA_FLOODING_DEC_2026: EventContent = {
  id: "florida-flooding-dec-2026",

  contentType: "event",

  title: "Florida Flooding December 2026",

  description:
    "Multiple rounds of heavy rain occurred along the Atlantic Coast of Florida during the first few weeks of November 2025, prompting NASA to support federal and state response partners to assess flooding and other impacts from the heavy rain in the region.",

  dateUpdated: "2026-12-02",

  thumbnailImage: {
    src: "/img/event/template-hero.webp",
    alt: "Florida Flooding December 2026",
  },

  horizontalImage: {
    src: "/img/event/template-hero.webp",
    alt: "Florida Flooding December 2026",
  },

  verticalImage: {
    src: "/img/event/template-hero.webp",
    alt: "Florida Flooding December 2026",
  },

  themes: ["respond"],

  categories: ["flood"],

  region: "Florida",

  startDate: "2026-12-01",

  linkUSGovernment: {
    label: "Learn more",
    href: "https://www.fema.gov/disaster/4957",
  },

  body: [
    {
      type: "text",
      paragraphs: [
        "A first bout of heavy rain began on November 2, 2026, followed by a second deluge that began November 16, 2026. The St. Johns River takes weeks to months to drain, and water levels in Brevard County were ~2 feet higher than historic levels in some areas in the weeks following the heavy rain. In coordination with the FEMA Response Geospatial Office, FEMA Region 4, and the Florida Geospatial Information Office, the NASA Disasters Program shared satellite-derived maps and data with partners to assess flood extent and other impacts from the heavy rain.",
      ],
    },

    {
      type: "sectionCardGallery",
      heading: "Event Data Gallery",
      cards: DATA__FLORIDA_FLOODING_DEC_2026,
    },
  ],
};
