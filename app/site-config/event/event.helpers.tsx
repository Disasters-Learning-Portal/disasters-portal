import type { SidebarDetail } from "@/app/components/PageSidebar";
import {
  makeCardMastHeadProps,
  makeCardSimpleProps,
  toNASAStyleDate,
} from "@/app/site-config/content.helpers";
import type { ContentBlock, EventContent } from "@/app/site-config/types";

/** Adds the event's EGIS link to the first gallery block in its body. */
export const transformEventToBody = (event: EventContent): ContentBlock[] | undefined => {
  const { body, egisDataGalleryUrl } = event;
  if (!body || !egisDataGalleryUrl) return body;

  const galleryIndex = body.findIndex((block) => block.type === "sectionCardGallery");
  return body.map((block, i) =>
    i === galleryIndex && block.type === "sectionCardGallery"
      ? { ...block, externalLink: { href: egisDataGalleryUrl, label: "View GIS Services" } }
      : block,
  );
};

export const transformEventToCardSimpleMiniProps = (
  event: EventContent,
): ReturnType<typeof makeCardSimpleProps> => {
  const { isLatest, id, contentType, horizontalImage, verticalImage, title } = event;
  return makeCardSimpleProps({
    id,
    contentType,
    horizontalImage,
    verticalImage,
    title,
    ...(isLatest ? { tag: "active" } : {}),
  });
};

export const transformEventToPageMastHeadProps = (
  event: EventContent,
): ReturnType<typeof makeCardMastHeadProps> => {
  const { dateUpdated, horizontalImage, title, subtitle, description } = event;

  return makeCardMastHeadProps({
    image: horizontalImage,
    title,
    subtitle: subtitle ?? description,
    dateUpdated,
  });
};

export const transformEventToPageSidebarDetails = (event: EventContent): SidebarDetail[] => {
  const { region, startDate } = event;

  return [
    { label: "Region", content: region },
    { label: "Start Date", content: toNASAStyleDate(startDate) },
  ];
};

export const transformEventToSectionOverviewProps = (event: EventContent) => {
  const { linkDHSFEMA, linkUSGovernment } = event;

  return {
    items: [
      linkUSGovernment
        ? {
            label: "What the U.S. government is doing",
            link: {
              className: "text-bold",
              isExternal: true,
              href: linkUSGovernment.href,
              label: linkUSGovernment.label ?? "Read more",
            },
          }
        : null,
      linkDHSFEMA
        ? {
            label: "What DHS and FEMA are doing",
            link: {
              className: "text-bold",
              isExternal: true,
              href: linkDHSFEMA.href,
              label: linkDHSFEMA.label ?? "Read more",
            },
          }
        : null,
    ].filter((item): item is NonNullable<typeof item> => item !== null),
  };
};
