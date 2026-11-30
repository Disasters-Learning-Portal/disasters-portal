import { EVENT_TEMPLATE_HERO_IMAGE_SRC } from "@/app/site-config/content.constants";
import { describeContentSuite } from "@/app/site-config/test.helpers";
import { EVENTS } from "./index";

await describeContentSuite({
  contentType: "event",
  dir: import.meta.dirname,
  barrel: EVENTS,
  templateImageSrc: EVENT_TEMPLATE_HERO_IMAGE_SRC,
});
