import type {
  CardDetailedProps,
  CardProps,
  CardSimpleProps,
  TagProps,
} from "@teamimpact/veda-ui-blocks";
import { AppImage } from "@/app/components/AppImage";
import { AppLink } from "@/app/components/AppLink";
import {
  type Category,
  CONTENT_THEMES,
  CONTENT_TYPES,
  type Content,
  type ContentType,
  type DateString,
  type GalleryCardContent,
  type Image,
  type IterableItemWithId,
  type Theme,
} from "@/app/site-config/types";
import { isImage, isInternalContent, pickKeys } from "./typed.helpers";

// Takes in prop object with `children`, and rekeys as `label` for components with nested component props.
const childrenToLabel = <T extends { children: string }>({ children, ...rest }: T) => ({
  label: children,
  ...rest,
});

export const makeOutlineTagProps = (
  tag: string,
  tagProps?: Omit<TagProps, "variant" | "size" | "children">,
) => ({
  variant: "outline" as const,
  borderColor: "base-light" as const,
  children: toTitleCase(tag),
  ...tagProps,
});

const makeTextTagProps = (
  tag: string,
  tagProps?: Omit<TagProps, "variant" | "size" | "children">,
) => ({
  variant: "text" as const,
  children: toTitleCase(tag),
  ...tagProps,
});

const makeDateTagProps = (label: "Published" | "Updated", date: DateString) =>
  childrenToLabel(makeTextTagProps(`${label}: ${toNASAStyleDate(date)}`));

export const makeThemeTagProps = (tag: Theme) => {
  const { label } = CONTENT_THEMES[tag];
  return label;
};

export const makeContentTypeTagProps = (tag: ContentType) => {
  const { label } = CONTENT_TYPES[tag];
  return label;
};

const makeCardTagProps = (themes: Theme[] = [], categories: Category[] = [], type: ContentType) =>
  [
    ...themes.map((t) => makeOutlineTagProps(makeThemeTagProps(t))),
    ...categories.map((c) => makeOutlineTagProps(c)),
    makeOutlineTagProps(makeContentTypeTagProps(type)),
  ].map(childrenToLabel);

const makeCardCTAProps = ({
  id,
  contentType,
  url,
}: {
  id: string;
  contentType: ContentType;
  url?: string;
}) => ({
  href: url ? url : `${CONTENT_TYPES[contentType].route}/${id}`,
  label: `View ${toTitleCase(CONTENT_TYPES[contentType].label)}`,
  variant: "arrow" as const,
  color: "secondary" as const,
  isExternal: !!url,
  as: AppLink,
});

export type CardMastheadPropsArgs = Omit<
  CardProps<typeof AppLink>,
  "title" | "image" | "colorMode" | "isMastHead" | "tag" | "callToActionSecondary"
> & {
  image: Image | CardProps["image"];
  title?: string;
  theme?: Theme;
  datePublished?: DateString;
  dateUpdated?: DateString;
};

export const makeCardMastHeadProps = ({
  image,
  title,
  subtitle,
  theme,
  datePublished,
  dateUpdated,
  callToAction,
  ...rest
}: CardMastheadPropsArgs): CardProps<typeof AppLink> => ({
  className: "blocks-card--contentpage",
  image: isImage(image) ? <AppImage {...image} sizes="100vw" fill preload={true} /> : image,
  tag: datePublished
    ? makeDateTagProps("Published", datePublished)
    : dateUpdated && makeDateTagProps("Updated", dateUpdated),
  title: title ?? (theme ? CONTENT_THEMES[theme].label : undefined),
  description: subtitle,
  callToAction: callToAction && {
    ...callToAction,
    variant: "button",
    color: "secondary",
    as: callToAction.as ?? AppLink,
  },
  colorMode: "dark",
  isMastHead: true,
  ...rest,
});

export type CardFeaturedPropsArgs = Omit<
  CardProps,
  "image" | "imagePosition" | "callToAction" | "callToActionSecondary"
> & {
  id: string;
  callToAction?: {
    label: string;
    href: string;
  };
  callToActionSecondary?: {
    label: string;
    href: string;
  };
  image?: {
    alt: string;
    src: string;
  };
  imagePosition?: "left" | "right";
};

export const makeCardFeaturedProps = (
  props: CardFeaturedPropsArgs,
): IterableItemWithId<CardProps<typeof AppLink, typeof AppLink>> => {
  const {
    id,
    callToAction,
    callToActionSecondary,
    image,
    imagePosition = "right",
    ...rest
  } = props;
  return {
    id,
    callToAction: callToAction && {
      ...callToAction,
      variant: "arrow",
      color: "secondary",
      as: AppLink,
    },
    callToActionSecondary: callToActionSecondary && {
      ...callToActionSecondary,
      variant: "arrow",
      color: "secondary",
      as: AppLink,
    },
    image: image && (
      <AppImage
        alt={image.alt}
        src={image.src}
        sizes="(max-width: 640px) 100vw, (max-width: 1400px) 50vw, 700px"
        fill
        style={{ objectFit: "cover" }}
      />
    ),
    imagePosition: image && imagePosition,
    ...rest,
  };
};

/**
 * Project a content entry down to the card fields the Gallery needs
 * including fields not rendered on the card, and instead used for filtering.
 * Gallery is a client component, so pages (server components) can only
 * pass it serializable props: Content extras like ContentBlock bodies
 * carry JSX and cannot cross the server -> client boundary.
 */
export const makeGalleryCardContent = (content: Content): GalleryCardContent => {
  const base = pickKeys(content, [
    "id",
    "contentType",
    "title",
    "subtitle",
    "description",
    "thumbnailImage",
    "verticalImage",
    "horizontalImage",
    "themes",
    "categories",
    "events",
  ]);
  return isInternalContent(content) ? base : { ...base, url: content.url };
};

export type CardDetailedPropsArgs = Omit<
  CardDetailedProps,
  "image" | "imagePosition" | "tags" | "callToAction"
> & {
  id: string;
  contentType: ContentType;
  horizontalImage: {
    alt: string;
    src: string;
  };
  verticalImage: {
    alt: string;
    src: string;
  };
  themes?: Theme[];
  categories?: Category[];
  url?: string;
};

export const makeCardDetailedProps = ({
  id,
  contentType,
  horizontalImage,
  verticalImage,
  themes,
  categories,
  url,
  ...rest
}: CardDetailedPropsArgs): IterableItemWithId<CardDetailedProps<typeof AppLink>> => ({
  id,
  image: (
    <AppImage
      {...horizontalImage}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1400px) 50vw, 700px"
    />
  ),
  imagePosition: "top",
  tags: makeCardTagProps(themes, categories, contentType),
  callToAction: makeCardCTAProps({ id, contentType, url }),
  ...rest,
});

export const makeCardDetailedImageLeftProps = ({
  id,
  contentType,
  horizontalImage,
  verticalImage,
  themes,
  categories,
  url,
  ...rest
}: CardDetailedPropsArgs): IterableItemWithId<CardDetailedProps<typeof AppLink>> => ({
  id,
  image: <AppImage {...verticalImage} fill sizes="200px" />,
  imagePosition: "left",
  tags: makeCardTagProps(themes, categories, contentType),
  callToAction: makeCardCTAProps({ id, contentType, url }),
  ...rest,
});

export type CardSimplePropsArgs = Omit<
  CardSimpleProps,
  "as" | "colorMode" | "image" | "isExternal" | "size" | "tag"
> & {
  id: string;
  contentType: ContentType;
  horizontalImage: {
    alt: string;
    src: string;
  };
  verticalImage: {
    alt: string;
    src: string;
  };
  subtitle?: string;
  tag?: Theme | ContentType | Category | "active";
  themes?: Theme[];
  url?: string;
};

export const makeCardSimpleProps = ({
  id,
  contentType,
  description,
  subtitle,
  horizontalImage,
  verticalImage,
  tag,
  themes,
  url,
  ...rest
}: CardSimplePropsArgs): IterableItemWithId<
  Omit<CardSimpleProps<typeof AppLink>, "image"> & {
    horizontalImage: CardSimpleProps["image"];
    verticalImage: CardSimpleProps["image"];
  }
> => ({
  id,
  horizontalImage: <AppImage {...horizontalImage} fill sizes="(max-width: 1400px) 100vw, 1400px" />,
  verticalImage: <AppImage {...verticalImage} fill sizes="(max-width: 1400px) 100vw, 1400px" />,
  colorMode: "dark",
  // tag is set on active event
  tag: childrenToLabel(
    tag
      ? makeTextTagProps(tag)
      : themes?.[0]
        ? makeTextTagProps(makeThemeTagProps(themes[0]))
        : makeTextTagProps(makeContentTypeTagProps(contentType)),
  ),
  href: url ? url : `${CONTENT_TYPES[contentType].route}/${id}`,
  isExternal: !!url,
  as: AppLink,
  description: subtitle ?? description,
  ...rest,
});

type CardCarouselPropsArgs = Omit<
  CardProps,
  "image" | "imagePosition" | "tag" | "callToAction" | "colorMode"
> & {
  id: string;
  contentType: ContentType;
  thumbnailImage: {
    alt: string;
    src: string;
  };
  url?: string;
};

/** @expected-unused */
export const makeCardCarouselProps = ({
  id,
  contentType,
  thumbnailImage,
  url,
  ...rest
}: CardCarouselPropsArgs): IterableItemWithId<CardProps<typeof AppLink>> => ({
  id,
  image: (
    <AppImage
      {...thumbnailImage}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1400px) 50vw, 700px"
    />
  ),
  tag: childrenToLabel(makeOutlineTagProps(makeContentTypeTagProps(contentType))),
  callToAction: makeCardCTAProps({ id, contentType, url }),
  imagePosition: "cover",
  colorMode: "dark",
  ...rest,
});

/**
 * NASA Stylebook and Communications Manual, 13th edition (February 2025) / AP style:
 * abbreviate Jan., Feb., Aug., Sept., Oct., Nov. and Dec., spell the rest out.
 * https://github.com/Disasters-Learning-Portal/disasters-portal/issues/479
 *
 * Formatted in UTC so the day never shifts.
 */
export const toNASAStyleDate = (date: DateString) => {
  const d = new Date(date);
  const months = [
    "Jan.",
    "Feb.",
    "March",
    "April",
    "May",
    "June",
    "July",
    "Aug.",
    "Sept.",
    "Oct.",
    "Nov.",
    "Dec.",
  ];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
};

export const toTitleCase = (str: string) =>
  str.toLowerCase().replace(/\b\w/g, (match) => match.toUpperCase());
