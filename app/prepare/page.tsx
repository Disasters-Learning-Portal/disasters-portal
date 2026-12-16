import { ContentBlockRenderer, PageMasthead } from "@/app/components";
import { makeCardMastHeadProps } from "@/app/site-config/content.helpers";
import { PREPARE_CONTENT } from "@/app/site-config/theme/theme__prepare";

export default function PreparePage() {
  const { theme, subtitle, horizontalImage } = PREPARE_CONTENT;

  return (
    <>
      <PageMasthead
        {...makeCardMastHeadProps({ subtitle, title: theme, image: horizontalImage })}
      />
      {PREPARE_CONTENT.body.map((block, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reorders
        <ContentBlockRenderer key={index} block={block} />
      ))}
    </>
  );
}
