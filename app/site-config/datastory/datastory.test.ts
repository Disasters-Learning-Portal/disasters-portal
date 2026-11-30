import { describeContentSuite } from "@/app/site-config/test.helpers";
import { DATASTORIES } from "./index";

await describeContentSuite({
  contentType: "datastory",
  dir: import.meta.dirname,
  barrel: DATASTORIES,
});
