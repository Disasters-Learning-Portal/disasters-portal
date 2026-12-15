import { notFound } from "next/navigation";
import { ContentPageLayout, SectionOverview } from "@/app/components";
import { makeCardMastHeadProps } from "@/app/site-config/content.helpers";
import { DATASTORIES } from "@/app/site-config/datastory";
import { EVENTS } from "@/app/site-config/event";
import {
  transformEventToBody,
  transformEventToPageMastHeadProps,
  transformEventToPageSidebarDetails,
  transformEventToSectionOverviewProps,
} from "@/app/site-config/event/event.helpers";
import { NEWS } from "@/app/site-config/news";
import { STORIES } from "@/app/site-config/story";
import { isInternalContent } from "@/app/site-config/typed.helpers";

export const generateStaticParams = () =>
  [...STORIES, ...DATASTORIES, ...NEWS, ...EVENTS]
    .filter(isInternalContent)
    .map(({ id }) => ({ id }));

export default async function NewsEventsStoriesItemPage(
  props: PageProps<"/news-events-stories/[id]">,
) {
  const { id } = await props.params;

  const contentItem = [...STORIES, ...DATASTORIES, ...NEWS, ...EVENTS]
    .filter(isInternalContent)
    .find((i) => i.id === id);

  if (!contentItem) notFound();

  const { contentType, title, subtitle, horizontalImage, themes, categories, body } = contentItem;
  const isEvent = contentItem.contentType === "event";

  return (
    <ContentPageLayout
      masthead={
        isEvent
          ? transformEventToPageMastHeadProps(contentItem)
          : makeCardMastHeadProps({
              image: horizontalImage,
              title,
              subtitle,
              datePublished: contentItem.datePublished,
            })
      }
      contentType={contentType}
      themes={themes}
      categories={categories}
      details={isEvent ? transformEventToPageSidebarDetails(contentItem) : undefined}
      body={isEvent ? transformEventToBody(contentItem) : body}
    >
      {isEvent && (
        <SectionOverview
          {...transformEventToSectionOverviewProps(contentItem)}
          isMultiColumnLayout
          className="margin-top-0 margin-bottom-0"
        />
      )}
    </ContentPageLayout>
  );
}
