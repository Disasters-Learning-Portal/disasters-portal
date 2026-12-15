import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppImage } from "@/app/components/AppImage";
import { AppLink } from "@/app/components/AppLink";
import type { EventContent } from "@/app/site-config/types";
import {
  isEventActive,
  transformEventToCardSimpleMiniProps,
  transformEventToPageMastHeadProps,
  transformEventToPageSidebarDetails,
  transformEventToSectionOverviewProps,
} from "./event.helpers";

const horizontalImage = { src: "/horizontal.jpg", alt: "Horizontal" };
const verticalImage = { src: "/vertical.jpg", alt: "Vertical" };

const requiredOnlyEvent: EventContent = {
  id: "texas-floods",
  contentType: "event",
  title: "Texas Floods",
  horizontalImage,
  verticalImage,
  themes: ["respond"],
  categories: ["flood"],
  dateUpdated: "2025-07-10",
  activationStartDate: "2025-07-04",
  region: "Texas, USA",
};

const linkUSGovernment = { label: "Government response", href: "https://usa.gov" };
const linkDHSFEMA = { label: "FEMA response", href: "https://fema.gov" };

const fullEvent: EventContent = {
  ...requiredOnlyEvent,
  subtitle: "Subtitle",
  description: "Flooding in central Texas",
  isLatest: false,
  linkUSGovernment,
  linkDHSFEMA,
  body: [{ type: "note", text: "Body" }],
  relatedContent: ["related-story"],
};

describe("isEventActive", () => {
  const activationStartDate = "2026-12-10";
  const event = { activationStartDate, activationEndDate: "2026-12-11" } as const;

  afterEach(() => {
    vi.useRealTimers();
  });

  it("is inactive the day before the activation start date", () => {
    vi.setSystemTime("2026-12-09T12:00:00Z");
    expect(isEventActive(event)).toBe(false);
  });

  it("is active on the activation start date", () => {
    vi.setSystemTime("2026-12-10T12:00:00Z");
    expect(isEventActive(event)).toBe(true);
  });

  it("is active on the activation end date", () => {
    vi.setSystemTime("2026-12-11T12:00:00Z");
    expect(isEventActive(event)).toBe(true);
  });

  it("is inactive the day after the activation end date", () => {
    vi.setSystemTime("2026-12-12T12:00:00Z");
    expect(isEventActive(event)).toBe(false);
  });

  it("is active when there is no activation end date", () => {
    vi.setSystemTime("2027-12-11T12:00:00Z");
    expect(isEventActive({ activationStartDate })).toBe(true);
  });

  it("changes day at midnight Eastern time, not UTC", () => {
    vi.setSystemTime("2026-12-12T04:59:59Z");
    expect(isEventActive(event)).toBe(true);
    vi.setSystemTime("2026-12-12T05:00:00Z");
    expect(isEventActive(event)).toBe(false);
  });
});

describe("transformEventToCardSimpleMiniProps", () => {
  const cardImageProps = { fill: true, sizes: "(max-width: 1400px) 100vw, 1400px" };
  const cardProps = {
    id: "texas-floods",
    title: "Texas Floods",
    horizontalImage: createElement(AppImage, { ...horizontalImage, ...cardImageProps }),
    verticalImage: createElement(AppImage, { ...verticalImage, ...cardImageProps }),
    colorMode: "dark",
    tag: { label: "Event", variant: "text" },
    href: "/news-events-stories/texas-floods",
    isExternal: false,
    as: AppLink,
    description: undefined,
  };

  it("returns only the card mini props and drops the rest of the event", () => {
    expect(transformEventToCardSimpleMiniProps(fullEvent)).toStrictEqual(cardProps);
  });

  it("returns the same card mini props when the optional fields are left out", () => {
    expect(transformEventToCardSimpleMiniProps(requiredOnlyEvent)).toStrictEqual(cardProps);
  });

  it("tags the latest event as active", () => {
    expect(transformEventToCardSimpleMiniProps({ ...fullEvent, isLatest: true })).toStrictEqual({
      ...cardProps,
      tag: { label: "Active", variant: "text" },
    });
  });
});

describe("transformEventToPageMastHeadProps", () => {
  const mastHeadProps = {
    className: "blocks-card--contentpage",
    image: createElement(AppImage, {
      ...horizontalImage,
      sizes: "100vw",
      fill: true,
      preload: true,
    }),
    tag: { label: "Updated: July 10, 2025", variant: "text" },
    title: "Texas Floods",
    description: undefined,
    callToAction: undefined,
    colorMode: "dark",
    isMastHead: true,
  };

  it("returns only the masthead props, with the subtitle as the description", () => {
    expect(transformEventToPageMastHeadProps(fullEvent)).toStrictEqual({
      ...mastHeadProps,
      description: "Subtitle",
    });
  });

  it("falls back to the description when there is no subtitle", () => {
    const event = { ...requiredOnlyEvent, description: "Flooding in central Texas" };
    expect(transformEventToPageMastHeadProps(event)).toStrictEqual({
      ...mastHeadProps,
      description: "Flooding in central Texas",
    });
  });

  it("has no description when the subtitle and the description are left out", () => {
    expect(transformEventToPageMastHeadProps(requiredOnlyEvent)).toStrictEqual(mastHeadProps);
  });
});

describe("transformEventToPageSidebarDetails", () => {
  it("lists the region and the start date", () => {
    expect(transformEventToPageSidebarDetails(fullEvent)).toStrictEqual([
      { label: "Region", content: "Texas, USA" },
      { label: "Start Date", content: "July 4, 2025" },
    ]);
  });
});

describe("transformEventToSectionOverviewProps", () => {
  const usGovernmentItem = {
    label: "What the U.S. government is doing",
    link: {
      className: "text-bold",
      isExternal: true,
      href: "https://usa.gov",
      label: "Government response",
    },
  };
  const dhsFemaItem = {
    label: "What DHS and FEMA are doing",
    link: {
      className: "text-bold",
      isExternal: true,
      href: "https://fema.gov",
      label: "FEMA response",
    },
  };

  it("lists the U.S. government link before the DHS/FEMA link", () => {
    expect(transformEventToSectionOverviewProps(fullEvent)).toStrictEqual({
      items: [usGovernmentItem, dhsFemaItem],
    });
  });

  it("lists only the U.S. government link when the DHS/FEMA link is undefined", () => {
    const event = { ...requiredOnlyEvent, linkUSGovernment };
    expect(transformEventToSectionOverviewProps(event)).toStrictEqual({
      items: [usGovernmentItem],
    });
  });

  it("lists only the DHS/FEMA link when the U.S. government link is undefined", () => {
    const event = { ...requiredOnlyEvent, linkDHSFEMA };
    expect(transformEventToSectionOverviewProps(event)).toStrictEqual({ items: [dhsFemaItem] });
  });

  it("returns no items when both links are undefined", () => {
    expect(transformEventToSectionOverviewProps(requiredOnlyEvent)).toStrictEqual({ items: [] });
  });
});
