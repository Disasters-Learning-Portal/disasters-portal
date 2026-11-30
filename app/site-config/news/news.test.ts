import { describeContentSuite } from "@/app/site-config/test.helpers";
import { NEWS } from "./index";

await describeContentSuite({
  contentType: "news",
  dir: import.meta.dirname,
  barrel: NEWS,
});
