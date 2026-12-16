import type { CardProps } from "@teamimpact/veda-ui-blocks";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { AppImage } from "@/app/components/AppImage";
import { AppLink } from "@/app/components/AppLink";
import { PrintLink } from "@/app/components/PrintLink";
import {
  type CardDetailedPropsArgs,
  type CardFeaturedPropsArgs,
  type CardMastheadPropsArgs,
  type CardSimplePropsArgs,
  makeCardDetailedImageLeftProps,
  makeCardDetailedProps,
  makeCardFeaturedProps,
  makeCardMastHeadProps,
  makeCardSimpleProps,
  makeGalleryCardContent,
  toNASAStyleDate,
  toTitleCase,
} from "./content.helpers";
import type { ExternalContent, GalleryCardContent, InternalContent } from "./types";

const horizontalImage = { src: "/horizontal.jpg", alt: "Horizontal" };
const verticalImage = { src: "/vertical.jpg", alt: "Vertical" };

describe("toNASAStyleDate", () => {
  it.each([
    ["2025-01-13", "Jan. 13, 2025"],
    ["2025-02-13", "Feb. 13, 2025"],
    ["2025-03-13", "March 13, 2025"],
    ["2025-04-13", "April 13, 2025"],
    ["2025-05-13", "May 13, 2025"],
    ["2025-06-13", "June 13, 2025"],
    ["2025-07-13", "July 13, 2025"],
    ["2025-08-13", "Aug. 13, 2025"],
    ["2025-09-13", "Sept. 13, 2025"],
    ["2025-10-13", "Oct. 13, 2025"],
    ["2025-11-13", "Nov. 13, 2025"],
    ["2025-12-13", "Dec. 13, 2025"],
  ] as const)("formats %s as %s", (date, formatted) => {
    expect(toNASAStyleDate(date)).toBe(formatted);
  });

  it("throws an error on an invalid date", () => {
    expect(() => toNASAStyleDate("2026-02-30")).toThrow("Invalid date: 2026-02-30");
  });
});

describe("toTitleCase", () => {
  it("capitalizes the first letter of each word", () => {
    expect(toTitleCase("severe weather")).toBe("Severe Weather");
  });

  it("lowercases the rest of each word", () => {
    expect(toTitleCase("DATA STORY")).toBe("Data Story");
  });

  it("returns an empty string unchanged", () => {
    expect(toTitleCase("")).toBe("");
  });
});

describe("makeGalleryCardContent", () => {
  const requiredOnly: InternalContent = {
    id: "card-1",
    contentType: "datastory",
    title: "Card",
    horizontalImage,
    verticalImage,
    themes: ["respond"],
    categories: ["flood"],
    datePublished: "2026-01-01",
  };

  const allProps: InternalContent = {
    ...requiredOnly,
    subtitle: "Subtitle",
    description: "Description",
    events: ["texas-floods"],
    body: [{ type: "note", text: "Body" }],
  };

  const expectedGalleryCardProps: GalleryCardContent = {
    id: "card-1",
    contentType: "datastory",
    title: "Card",
    subtitle: "Subtitle",
    description: "Description",
    horizontalImage,
    verticalImage,
    themes: ["respond"],
    categories: ["flood"],
    events: ["texas-floods"],
  };

  it("only returns gallery card fields", () => {
    const result = makeGalleryCardContent(allProps);
    expect(result).toStrictEqual(expectedGalleryCardProps);
  });

  it("returns optional gallery card fields as undefined when they are not provided", () => {
    const result = makeGalleryCardContent(requiredOnly);
    expect(result.subtitle).toBeUndefined();
    expect(result.description).toBeUndefined();
    expect(result.events).toBeUndefined();
  });

  it("returns the url property of external content", () => {
    const externalContent: ExternalContent = {
      ...allProps,
      url: "https://example.com",
    };
    expect(makeGalleryCardContent(externalContent)).toHaveProperty("url", "https://example.com");
    expect(makeGalleryCardContent(allProps)).not.toHaveProperty("url");
  });
});

describe("makeCardSimpleProps", () => {
  const requiredOnly: CardSimplePropsArgs = {
    id: "story-1",
    contentType: "story",
    title: "Flooding in Texas",
    horizontalImage,
    verticalImage,
  };

  const cardImageProps = { fill: true, sizes: "(max-width: 1400px) 100vw, 1400px" };

  const expectedCardSimpleProps = {
    id: "story-1",
    title: "Flooding in Texas",
    horizontalImage: createElement(AppImage, { ...horizontalImage, ...cardImageProps }),
    verticalImage: createElement(AppImage, { ...verticalImage, ...cardImageProps }),
    colorMode: "dark",
    tag: { label: "Story", variant: "text" },
    href: "/news-events-stories/story-1",
    isExternal: false,
    as: AppLink,
    description: undefined,
  };

  it("returns only the card props", () => {
    const result = makeCardSimpleProps({
      ...requiredOnly,
      themes: ["respond", "recover"],
      subtitle: "Subtitle",
      url: "https://example.com",
    });
    expect(result).not.toHaveProperty("themes");
    expect(result).not.toHaveProperty("subtitle");
    expect(result).not.toHaveProperty("url");
  });

  it("passes through CardSimpleProps (id, title, titleAs) and native element props (style)", () => {
    const result = makeCardSimpleProps({ ...requiredOnly, titleAs: "h4", style: { color: "red" } });
    expect(result.id).toBe(requiredOnly.id);
    expect(result.title).toBe(requiredOnly.title);
    expect(result.titleAs).toBe("h4");
    expect(result.style).toStrictEqual({ color: "red" });
  });

  it("sets colorMode to dark", () => {
    expect(makeCardSimpleProps(requiredOnly).colorMode).toBe("dark");
  });

  it("sets horizontal and vertical images in AppImage", () => {
    const result = makeCardSimpleProps(requiredOnly);
    expect(result.horizontalImage).toStrictEqual(expectedCardSimpleProps.horizontalImage);
    expect(result.verticalImage).toStrictEqual(expectedCardSimpleProps.verticalImage);
  });

  it("links to the content page with AppLink when there is no url", () => {
    const result = makeCardSimpleProps(requiredOnly);
    expect(result.href).toBe("/news-events-stories/story-1");
    expect(result.isExternal).toBe(false);
    expect(result.as).toBe(AppLink);
  });

  it("links to the url with AppLink and marks it external", () => {
    const result = makeCardSimpleProps({ ...requiredOnly, url: "https://example.com" });
    expect(result.href).toBe("https://example.com");
    expect(result.isExternal).toBe(true);
    expect(result.as).toBe(AppLink);
  });

  it("tags with the explicit tag", () => {
    const result = makeCardSimpleProps({ ...requiredOnly, contentType: "event", tag: "active" });
    expect(result.tag).toStrictEqual({ label: "Active", variant: "text" });
  });

  it("tags with the first theme when there is no explicit tag", () => {
    const result = makeCardSimpleProps({ ...requiredOnly, themes: ["resilience", "prepare"] });
    expect(result.tag).toStrictEqual({ label: "Build Resilience", variant: "text" });
  });

  it("tags with the first theme when there are several", () => {
    const result = makeCardSimpleProps({ ...requiredOnly, themes: ["resilience", "prepare"] });
    expect(result.tag).toStrictEqual({ label: "Build Resilience", variant: "text" });
  });

  it("tags with the content type when there is no explicit tag or theme", () => {
    const result = makeCardSimpleProps(requiredOnly);
    expect(result.tag).toStrictEqual({ label: "Story", variant: "text" });
  });

  it("passes through the description when subtitle is not provided", () => {
    const result = makeCardSimpleProps({ ...requiredOnly, description: "Description" });
    expect(result.description).toBe("Description");
  });

  it("overrides the description with subtitle when provided", () => {
    const result = makeCardSimpleProps({
      ...requiredOnly,
      subtitle: "Subtitle",
      description: "Description",
    });
    expect(result.description).toBe("Subtitle");
  });
});

describe("makeCardDetailedProps", () => {
  const requiredOnly: CardDetailedPropsArgs = {
    id: "story-1",
    contentType: "datastory",
    title: "Flooding in Texas",
    horizontalImage,
    verticalImage,
  };

  const contentTypeTag = { label: "Data Story", variant: "outline", borderColor: "base-light" };
  const expectedCardDetailedProps = {
    id: "story-1",
    title: "Flooding in Texas",
    image: createElement(AppImage, {
      ...horizontalImage,
      fill: true,
      sizes: "(max-width: 640px) 100vw, (max-width: 1400px) 50vw, 700px",
    }),
    imagePosition: "top",
    tags: [contentTypeTag],
    callToAction: {
      href: "/news-events-stories/story-1",
      label: "View Data Story",
      variant: "arrow",
      color: "secondary",
      isExternal: false,
      as: AppLink,
    },
  };

  it("returns only the card props", () => {
    const result = makeCardDetailedProps({
      ...requiredOnly,
      themes: ["prepare"],
      categories: ["severe weather"],
      url: "https://example.com",
    });

    expect(result).not.toHaveProperty("themes");
    expect(result).not.toHaveProperty("categories");
    expect(result).not.toHaveProperty("url");
  });

  it("passes through CardDetailedProps (id, title, description) and native element props (style)", () => {
    const result = makeCardDetailedProps({
      ...requiredOnly,
      description: "Description",
      style: { color: "red" },
    });
    expect(result.id).toBe(requiredOnly.id);
    expect(result.title).toBe(requiredOnly.title);
    expect(result.description).toBe("Description");
    expect(result.style).toStrictEqual({ color: "red" });
  });

  it("wraps the horizontal image in AppImage and sets position to top", () => {
    const result = makeCardDetailedProps(requiredOnly);
    expect(result.image).toStrictEqual(expectedCardDetailedProps.image);
    expect(result.imagePosition).toBe("top");
  });

  it("tags the themes, then the categories, then the content type", () => {
    const result = makeCardDetailedProps({
      ...requiredOnly,
      themes: ["prepare", "resilience"],
      categories: ["severe weather", "cyclone"],
    });
    expect(result.tags).toStrictEqual([
      { label: "Prepare", variant: "outline", borderColor: "base-light" },
      { label: "Build Resilience", variant: "outline", borderColor: "base-light" },
      { label: "Severe Weather", variant: "outline", borderColor: "base-light" },
      { label: "Cyclone", variant: "outline", borderColor: "base-light" },
      contentTypeTag,
    ]);
  });

  it("tags only the content type when themes and categories are left out", () => {
    expect(makeCardDetailedProps(requiredOnly).tags).toStrictEqual([contentTypeTag]);
  });

  it("links to the content page with AppLink when there is no url", () => {
    // biome-ignore lint/style/noNonNullAssertion: mock sets call to action
    const result = makeCardDetailedProps(requiredOnly).callToAction!;
    expect(result.href).toStrictEqual("/news-events-stories/story-1");
    expect(result.isExternal).toStrictEqual(false);
    expect(result.as).toStrictEqual(AppLink);
  });

  it("links to the url with AppLink and marks it external", () => {
    // biome-ignore lint/style/noNonNullAssertion: mock sets call to action
    const result = makeCardDetailedProps({
      ...requiredOnly,
      url: "https://example.com",
    }).callToAction!;
    expect(result.href).toBe("https://example.com");
    expect(result.isExternal).toBe(true);
    expect(result.as).toStrictEqual(AppLink);
  });
});

describe("makeCardDetailedImageLeftProps", () => {
  const card: CardDetailedPropsArgs = {
    id: "story-1",
    contentType: "datastory",
    title: "Flooding in Texas",
    horizontalImage,
    verticalImage,
  };

  const image = createElement(AppImage, { ...verticalImage, fill: true, sizes: "200px" });

  it("returns only the card props", () => {
    const props = makeCardDetailedImageLeftProps({
      ...card,
      description: "Description",
      themes: ["prepare"],
      categories: ["severe weather"],
      url: "https://example.com",
    });
    expect(props).toStrictEqual({
      id: "story-1",
      title: "Flooding in Texas",
      description: "Description",
      image,
      imagePosition: "left",
      tags: [
        { label: "Prepare", variant: "outline", borderColor: "base-light" },
        { label: "Severe Weather", variant: "outline", borderColor: "base-light" },
        { label: "Data Story", variant: "outline", borderColor: "base-light" },
      ],
      callToAction: {
        href: "https://example.com",
        label: "View Data Story",
        variant: "arrow",
        color: "secondary",
        isExternal: true,
        as: AppLink,
      },
    });
  });

  it("wraps the vertical image in AppImage and puts it on the left", () => {
    const props = makeCardDetailedImageLeftProps(card);
    expect(props.image).toStrictEqual(image);
    expect(props.imagePosition).toBe("left");
  });

  it("links to the content page with AppLink when there is no url", () => {
    expect(makeCardDetailedImageLeftProps(card).callToAction).toStrictEqual({
      href: "/news-events-stories/story-1",
      label: "View Data Story",
      variant: "arrow",
      color: "secondary",
      isExternal: false,
      as: AppLink,
    });
  });
});

describe("makeCardFeaturedProps", () => {
  const callToAction = { label: "Learn More", href: "/news-events-stories/finding-floods" };
  const callToActionSecondary = { label: "View Data", href: "/data-gallery" };
  const image = { src: "/featured.jpg", alt: "Featured" };

  const card: CardFeaturedPropsArgs = { id: "finding-floods", title: "Finding the Floods" };

  const arrowLinkProps = { variant: "arrow", color: "secondary", as: AppLink };
  const imageElement = createElement(AppImage, {
    ...image,
    sizes: "(max-width: 640px) 100vw, (max-width: 1400px) 50vw, 700px",
    fill: true,
    style: { objectFit: "cover" },
  });

  it("returns only the card props", () => {
    const props = makeCardFeaturedProps({
      ...card,
      description: "Description",
      callToAction,
      image,
      imagePosition: "right",
    });
    expect(props).toStrictEqual({
      id: "finding-floods",
      title: "Finding the Floods",
      description: "Description",
      callToAction: { ...callToAction, ...arrowLinkProps },
      callToActionSecondary: undefined,
      image: imageElement,
      imagePosition: "right",
    });
  });

  it("passes through card props (id, title, description, imageAttribution) and native element props (style)", () => {
    const imageAttribution = { author: "NASA" };
    const props = makeCardFeaturedProps({
      ...card,
      description: "Description",
      imageAttribution,
      style: { color: "red" },
    });
    expect(props.id).toBe(card.id);
    expect(props.title).toBe(card.title);
    expect(props.description).toBe("Description");
    expect(props.imageAttribution).toStrictEqual(imageAttribution);
    expect(props.style).toStrictEqual({ color: "red" });
  });

  it("styles the call to action as an arrow link with AppLink", () => {
    const props = makeCardFeaturedProps({ ...card, callToAction });
    expect(props.callToAction).toStrictEqual({ ...callToAction, ...arrowLinkProps });
  });

  it("styles the secondary call to action as an arrow link with AppLink", () => {
    const props = makeCardFeaturedProps({ ...card, callToActionSecondary });
    expect(props.callToActionSecondary).toStrictEqual({
      ...callToActionSecondary,
      ...arrowLinkProps,
    });
  });

  it("has no calls to action when they are left out", () => {
    const props = makeCardFeaturedProps(card);
    expect(props.callToAction).toBeUndefined();
    expect(props.callToActionSecondary).toBeUndefined();
  });

  it("wraps the image in AppImage and puts it on the right by default", () => {
    const props = makeCardFeaturedProps({ ...card, image });
    expect(props.image).toStrictEqual(imageElement);
    expect(props.imagePosition).toBe("right");
  });

  it("has no image position without an image", () => {
    const props = makeCardFeaturedProps({ ...card, imagePosition: "left" });
    expect(props.image).toBeUndefined();
    expect(props.imagePosition).toBeUndefined();
  });
});

describe("makeCardMastHeadProps", () => {
  const image = { src: "/masthead.jpg", alt: "Masthead" };
  const imageElement = createElement(AppImage, {
    ...image,
    sizes: "100vw",
    fill: true,
    preload: true,
  });

  const card: CardMastheadPropsArgs = { image, title: "Flooding in Texas" };

  it("returns only the masthead props", () => {
    const callToAction = { label: "Explore Data", href: "https://example.com", isExternal: true };
    const props = makeCardMastHeadProps({
      ...card,
      subtitle: "Subtitle",
      datePublished: "2026-01-05",
      callToAction,
    });
    expect(props).toStrictEqual({
      className: "blocks-card--contentpage",
      image: imageElement,
      tag: { label: "Published: Jan. 5, 2026", variant: "text" },
      title: "Flooding in Texas",
      description: "Subtitle",
      callToAction: { ...callToAction, variant: "button", color: "secondary", as: AppLink },
      colorMode: "dark",
      isMastHead: true,
    });
  });

  it("passes through card props (title, imageAttribution) and native element props (id, style)", () => {
    const imageAttribution = { author: "NASA" };
    const props = makeCardMastHeadProps({
      ...card,
      imageAttribution,
      id: "masthead",
      style: { color: "red" },
    });
    expect(props.title).toBe(card.title);
    expect(props.imageAttribution).toStrictEqual(imageAttribution);
    expect(props.id).toBe("masthead");
    expect(props.style).toStrictEqual({ color: "red" });
  });

  it("sets className, colorMode and isMastHead", () => {
    const props = makeCardMastHeadProps(card);
    expect(props.className).toBe("blocks-card--contentpage");
    expect(props.colorMode).toBe("dark");
    expect(props.isMastHead).toBe(true);
  });

  it("wraps the image in AppImage", () => {
    expect(makeCardMastHeadProps(card).image).toStrictEqual(imageElement);
  });

  it("passes through an image that is already an element", () => {
    // createElement's return type is wider than the card's image type.
    const element = createElement("img", { alt: "Masthead" }) as CardProps["image"];
    expect(makeCardMastHeadProps({ ...card, image: element }).image).toBe(element);
  });

  it("shows the published date over the updated date", () => {
    const props = makeCardMastHeadProps({
      ...card,
      datePublished: "2026-01-05",
      dateUpdated: "2026-02-10",
    });
    expect(props.tag).toStrictEqual({ label: "Published: Jan. 5, 2026", variant: "text" });
  });

  it("shows the updated date when there is no published date", () => {
    const props = makeCardMastHeadProps({ ...card, dateUpdated: "2026-02-10" });
    expect(props.tag).toStrictEqual({ label: "Updated: Feb. 10, 2026", variant: "text" });
  });

  it("has no tag when both dates are left out", () => {
    expect(makeCardMastHeadProps(card).tag).toBeUndefined();
  });

  it("falls back to the theme label when there is no title", () => {
    expect(makeCardMastHeadProps({ image, theme: "recover" }).title).toBe("Recover");
  });

  it("shows the subtitle as the description", () => {
    const props = makeCardMastHeadProps({ ...card, subtitle: "Subtitle" });
    expect(props.description).toBe("Subtitle");
  });

  it("shows the description when there is no subtitle", () => {
    const props = makeCardMastHeadProps({ ...card, description: "Description" });
    expect(props.description).toBe("Description");
  });

  it("styles the call to action as a secondary button with AppLink", () => {
    const callToAction = { label: "Read more", href: "/news-events-stories" };
    const props = makeCardMastHeadProps({ ...card, callToAction });
    expect(props.callToAction).toStrictEqual({
      ...callToAction,
      variant: "button",
      color: "secondary",
      as: AppLink,
    });
  });

  it("keeps the link component given for the call to action", () => {
    const callToAction = { label: "Download PDF", href: "/training.pdf", as: PrintLink };
    const props = makeCardMastHeadProps({ ...card, callToAction });
    expect(props.callToAction).toStrictEqual({
      ...callToAction,
      variant: "button",
      color: "secondary",
    });
  });

  it("has no call to action when it is left out", () => {
    expect(makeCardMastHeadProps(card).callToAction).toBeUndefined();
  });
});
