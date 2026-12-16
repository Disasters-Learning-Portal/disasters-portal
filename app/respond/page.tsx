import {
  ContentBlockRenderer,
  PageMasthead,
  SectionCardSimple,
  SectionCardSimpleMini,
  SectionHeading,
} from "@/app/components";
import {
  type CardSimplePropsArgs,
  makeCardMastHeadProps,
  makeCardSimpleProps,
} from "@/app/site-config/content.helpers";
import { transformEventToCardSimpleMiniProps } from "@/app/site-config/event/event.helpers";
import {
  RESPOND_CONTENT,
  RESPOND_DATASTORIES,
  RESPOND_EVENTS,
  RESPOND_STORIES,
  RESPOND_TRAININGS,
} from "@/app/site-config/theme/theme__respond";
import { pickKeys, typedMap } from "@/app/site-config/typed.helpers";

export default function RespondPage() {
  const { theme, subtitle, horizontalImage } = RESPOND_CONTENT;

  const stories: CardSimplePropsArgs[] = RESPOND_STORIES.slice(0, 2).map((i) =>
    pickKeys(i, [
      "id",
      "contentType",
      "horizontalImage",
      "verticalImage",
      "themes",
      "title",
      "subtitle",
    ]),
  );

  const dataStories: CardSimplePropsArgs[] = RESPOND_DATASTORIES.map((i) => ({
    ...pickKeys(i, [
      "id",
      "contentType",
      "horizontalImage",
      "verticalImage",
      "themes",
      "title",
      "subtitle",
    ]),
    ...("url" in i ? { url: i.url } : {}),
  }));

  const trainings: CardSimplePropsArgs[] = RESPOND_TRAININGS.map((i) => ({
    ...pickKeys(i, ["id", "contentType", "horizontalImage", "verticalImage", "title", "subtitle"]),
    ...("url" in i ? { url: i.url } : {}),
  }));

  return (
    <>
      <PageMasthead
        {...makeCardMastHeadProps({ subtitle, title: theme, image: horizontalImage })}
      />
      <SectionCardSimpleMini
        sectionHeading={
          <SectionHeading
            linkProps={{ label: "More Events", href: "/news-events-stories?type=event" }}
          >
            Latest Events
          </SectionHeading>
        }
        cards={typedMap(RESPOND_EVENTS, transformEventToCardSimpleMiniProps)}
      />
      <SectionCardSimple
        sectionHeading={
          <SectionHeading
            linkProps={{ label: "More Stories of Impact", href: "/news-events-stories?type=story" }}
          >
            Stories of Impact
          </SectionHeading>
        }
        cards={typedMap(stories, makeCardSimpleProps)}
      />
      {RESPOND_CONTENT.body.map((block, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reorders
        <ContentBlockRenderer key={index} block={block} />
      ))}
      {dataStories.length > 0 && (
        <SectionCardSimple
          sectionHeading={
            <SectionHeading
              linkProps={{
                label: "More Data Stories",
                href: "/news-events-stories?type=datastory",
              }}
            >
              Data Stories
            </SectionHeading>
          }
          cards={typedMap(dataStories, makeCardSimpleProps)}
        />
      )}
      <SectionCardSimple
        sectionHeading={
          <SectionHeading linkProps={{ label: "More Resources and Learning", href: "/training" }}>
            Resources & Learning
          </SectionHeading>
        }
        cards={typedMap(trainings, makeCardSimpleProps)}
      />
    </>
  );
}
