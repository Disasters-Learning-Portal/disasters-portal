import type {
  GeoConfigProviderProps,
  StacCompareMapProps,
  StacSingleLayerMapProps,
} from "@teamimpact/veda-ui-blocks";
import type { ReactElement, ReactNode } from "react";
import type { AppRoutes } from "@/.next/types/routes";
import type {
  CardDetailedPropsArgs,
  CardFeaturedPropsArgs,
  CardSimplePropsArgs,
} from "@/app/site-config/content.helpers";

export const CONTENT_TYPES: Record<ContentType, { route: AppRoutes; label: string }> = {
  data: { route: "/data-gallery", label: "Data" },
  datastory: { route: "/news-events-stories", label: "Data Story" },
  event: { route: "/news-events-stories", label: "Event" },
  news: { route: "/news-events-stories", label: "News" },
  story: { route: "/news-events-stories", label: "Story" },
  training: { route: "/training", label: "Training" },
};

/** Themes ordered by theme chronology */
export type Theme = "prepare" | "respond" | "recover" | "resilience";

/** Object is ordered by theme chronology */
export const CONTENT_THEMES: Record<Theme, { label: string; color?: string; description: string }> =
  {
    prepare: {
      label: "Prepare",
      color: "accent-warm",
      description: "Anticipate risk and boost readiness",
    },
    respond: {
      label: "Respond",
      color: "secondary",
      description: "Support real-time decisions with timely insights",
    },
    recover: {
      label: "Recover",
      color: "accent-cool",
      description: "Assess impacts and rebuild stronger",
    },
    resilience: {
      label: "Build Resilience",
      color: "success",
      description: "Safeguard communities for enduring impact",
    },
  } as const;

export const CONTENT_CATEGORIES = [
  "cyclone",
  "earthquake",
  "fire",
  "flood",
  "heat",
  "hurricane",
  "landslide",
  "severe weather",
  "tropical cyclone",
  "tsunami",
  "typhoon",
  "volcano",
  "winter weather",
] as const;

export type Category = (typeof CONTENT_CATEGORIES)[number];

type GalleryRouteBase = (typeof CONTENT_TYPES)[ContentType]["route"];
export type GalleryRoute = GalleryRouteBase | `${GalleryRouteBase}?${string}`;

export const SHOW_IN_PAGE_NAVIGATION_CONTENT_TYPES: ContentType[] = [
  "event",
  "news",
  "story",
  "datastory",
  "training",
];

type GeoConfig = Omit<GeoConfigProviderProps, "children">;

export type ContentBlock =
  | {
      type: "text";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      paragraphs: ReactNode[];
    }
  | {
      type: "list";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      items: (string | ReactElement | { label: string; href: string })[];
    }
  | { type: "note"; text: string }
  | {
      type: "slider";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      before: { src: string; alt: string };
      after: { src: string; alt: string };
    }
  | {
      type: "video";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      src: string;
      caption?: string;
    }
  | {
      type: "image";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      src: string;
      alt: string;
      /** USWDS maxw-* token. The image fills the column unless capped here. */
      maxWidth?: "card" | "card-lg" | "mobile" | "mobile-lg" | "tablet";
      caption?: string;
      height?: number;
      width?: number;
    }
  | (StacSingleLayerMapProps &
      GeoConfig & {
        type: "stacSingleLayer";
        heading?: string;
        headingLevel?: "h2" | "h3" | "h4";
      })
  | (StacCompareMapProps &
      GeoConfig & {
        type: "stacCompare";
        heading?: string;
        headingLevel?: "h2" | "h3" | "h4";
      })
  | {
      type: "sectionCardSimple";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      link?: { href: GalleryRoute; label?: string };
      cards: CardSimplePropsArgs[];
    }
  | {
      type: "sectionCardGallery";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      link?: { href: GalleryRoute; label?: string };
      cards: (Omit<CardDetailedPropsArgs, "title"> & { title: string })[];
    }
  | {
      type: "carousel";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      /** Cards visible at once on desktop. Collapses to 1 on mobile. */
      maxVisibleItems?: 1 | 2 | 3;
      items: {
        id: string;
        title: string;
        description?: string;
        image: { src: string; alt: string };
        /** Rendered as a Tag above the title. */
        tag?: string;
      }[];
    }
  | {
      type: "sectionCardFeatured";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      card: Omit<CardFeaturedPropsArgs, "title"> & { title: string };
    };

type WithDatePublished = {
  /**
   * When this content went live. (This date will not change.) Shown only on the masthead.
   * @label Published
   */
  datePublished: DateString;
};
type WithDateUpdated = {
  /**
   * Last time this content changed. (Update on every edit.) Shown only on the masthead.
   * @label Updated
   */
  dateUpdated: DateString;
};

export type InternalCardContent = {
  /**
   * Lowercase words separated by hyphens; usually a shortened title.
   * @label URL slug
   */
  id: string;
  contentType: ContentType;
  /**
   * Shown on the masthead and on every card, so it must fit the narrowest card or expect it to be truncated.
   * @label Title
   * @maxLength 50
   * @recommendedLength 35
   */
  title: string;
  /**
   * Added temporarily to triage a few extra long titles.
   * @deprecated
   */
  subtitle?: string;
  horizontalImage: Image;
  verticalImage: Image;
  themes: Theme[];
  /**
   * @label HAZARD
   */
  categories: Category[];
  /**
   * One or more event ids.
   */
  events?: string[];
  /**
   * Shown on cards, except for Event pages, where it's shown on the masthead.
   * @maxLength 130
   */
  description?: string;
};

export type ExternalCardContent = InternalCardContent & { url: string };

export type GalleryCardContent = InternalCardContent | ExternalCardContent;

export type TrainingContent = Omit<InternalCardContent, "contentType"> &
  WithDateUpdated & {
    /** @label TYPE */
    contentType: "training";
    body?: ContentBlock[]; // TODO: require body
    relatedContent?: string[];
    pdfLink?: { label: string; href: string };
  };

export type TrainingContentExternal = Omit<ExternalCardContent, "contentType"> & {
  contentType: "training";
};

export type DataContent = Omit<InternalCardContent, "contentType"> & {
  /** @label TYPE */
  contentType: "data";
  body?: ContentBlock[]; // TODO: require body
  relatedContent?: string[];
  /** The sidebar CTA renders only when this is set. */
  exploreDataUrl?: string;
};

export type NewsContent = Omit<InternalCardContent, "contentType"> &
  WithDatePublished & {
    /** @label TYPE */
    contentType: "news";
    body?: ContentBlock[]; // TODO: require body
  };

export type StoryContent = Omit<InternalCardContent, "contentType"> &
  WithDatePublished & {
    /** @label TYPE */
    contentType: "story";
    body?: ContentBlock[]; // TODO: require body
  };

export type DataStoryContent = Omit<InternalCardContent, "contentType"> &
  WithDatePublished & {
    /** @label TYPE */
    contentType: "datastory";
    body?: ContentBlock[]; // TODO: require body
  };

export type DataStoryContentExternal = Omit<ExternalCardContent, "contentType"> & {
  contentType: "datastory";
};

export type EventContent = Omit<InternalCardContent, "contentType"> &
  WithDateUpdated & {
    /** @label TYPE */
    contentType: "event";
    /** Adds the `active` tag to the event's card, except in the gallery. */
    isLatest?: boolean;
    /**
     * Activation Start Date: the day NASA Disasters began responding to the Disaster.
     * This date, along with `activationEndDate`, is used to calculate whether an Event is active.
     * A site alert is shown for an event that is active.
     * The day is in the site timezone, see [content dates ADR](../adr/0001-content-dates.md).
     * @label START DATE
     */
    activationStartDate: DateString;
    /**
     * Activation End Date: the last day of NASA Disasters' response, planned or actual.
     * This date, along with `activationStartDate`, is used to calculate whether an Event is active.
     * Leave empty or set to a future date to indicate an Event is active.
     * A site alert is shown for an event that is active.
     * The day is in the site timezone, see [content dates ADR](../adr/0001-content-dates.md).
     * @label END DATE
     */
    activationEndDate?: DateString;
    /**
     * Locations impacted. Comma-delimited list. Shown in the sidebar.
     * @label REGION
     */
    region: string;
    /**
     * Shown in the event overview.
     * @label What DHS and FEMA are doing
     */
    linkDHSFEMA?: { label: string; href: string };
    /**
     * Shown in the event overview.
     * @label What the U.S. government is doing
     */
    linkUSGovernment?: { label: string; href: string };
    /**
     * Provided by the Disasters team as part of an Event Activation.
     * Example: [EGIS Data Gallery Page URL](https://gis.earthdata.nasa.gov/portal/home/group.html?id=15f22eae89184fb38eaa2118b957bfe9)
     * @label EGIS Data Gallery URL
     */
    egisDataGalleryUrl?: string;
    body?: ContentBlock[]; // TODO: require body
    /** IDs of related content. Not shown on event pages yet. */
    relatedContent?: string[];
  };

export type InternalContent =
  | DataContent
  | StoryContent
  | DataStoryContent
  | NewsContent
  | EventContent
  | TrainingContent;

export type ExternalContent = DataStoryContentExternal | TrainingContentExternal;

export type Content = InternalContent | ExternalContent;

export type ContentType = Content["contentType"];

export type ThemeContent = {
  id: string;
  title?: string;
  subtitle: string;
  horizontalImage: Image;
  verticalImage: Image;
  theme: Theme;
  body: ContentBlock[];
};

/**
 * Utility Types
 */

export type IterableItemWithId<T> = T & { id: string };

export type Image = {
  /**
   * Follow the guidelines in [images.md](../images.md)
   */
  src: string;
  alt: string;
};

/**
 * Content dates, authored as `YYYY-MM-DD` and formatted at render time.
 * A calendar day in the site timezone, see docs/adr/0001-content-dates.md.
 * Checks shape, not the calendar: 2026-02-30 passes. Years stay at 20xx to keep
 * the union small enough for TypeScript to represent (ts2590).
 */
type OneToNine = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type ZeroToNine = 0 | OneToNine;
type YYYY = `20${ZeroToNine}${ZeroToNine}`;
type MM = `0${OneToNine}` | `1${0 | 1 | 2}`;
type DD = `0${OneToNine}` | `${1 | 2}${ZeroToNine}` | `3${0 | 1}`;
export type DateString = `${YYYY}-${MM}-${DD}`;
