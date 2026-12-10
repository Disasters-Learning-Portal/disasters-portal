<!-- Generated from app/site-config/types.ts. Run `pnpm docs:specs` instead of editing. -->

## `EventContent`

| Field | Label | Required | Type | Length | Notes |
|---|---|---|---|---|---|
| `id` | URL slug | Yes | string |  | Lowercase words separated by hyphens; usually a shortened title. |
| `title` | Title | Yes | string | max 60, aim for 35 | Shown on the masthead and on every card, so it must fit the narrowest card or expect it to be truncated. |
| `subtitle` |  | No | string |  | **Deprecated.** |
| `horizontalImage.src` |  | Yes | string |  | Follow the guidelines in [image-specs.md](../image-specs.md) |
| `horizontalImage.alt` |  | Yes | string |  |  |
| `verticalImage.src` |  | Yes | string |  | Follow the guidelines in [image-specs.md](../image-specs.md) |
| `verticalImage.alt` |  | Yes | string |  |  |
| `themes` |  | Yes | One or more of the allowed values |  | Values: `prepare`, `respond`, `recover`, `resilience` |
| `categories` | HAZARD | Yes | One or more of the allowed values |  | Values: `cyclone`, `earthquake`, `fire`, `flood`, `heat`, `hurricane`, `landslide`, `severe weather`, `tropical cyclone`, `tsunami`, `typhoon`, `volcano`, `winter weather` |
| `events` |  | No | string[] |  | One or more event ids. |
| `description` |  | No | string | max 160 | Shown on cards, except for Event pages, where it's shown on the masthead. |
| `dateUpdated` | Updated | Yes | Date (YYYY-MM-DD) |  | Last time this content changed. (Update on every edit.) Shown only on the masthead. |
| `contentType` | TYPE | Auto | "event" |  |  |
| `isLatest` |  | No | boolean |  | Adds the `active` tag to the event's card, except in the gallery. |
| `startDate` | START DATE | Yes | Date (YYYY-MM-DD) |  | Activation Start Date: when NASA Disasters began responding to the Disaster. |
| `activationEndDate` | END DATE | No | Date (YYYY-MM-DD) |  | Activation End Date: when NASA Disasters stops responding to the Disaster. |
| `region` | REGION | Yes | string |  | Locations impacted. Comma-delimited list. Shown in the sidebar. |
| `linkDHSFEMA` | What DHS and FEMA are doing | No | Link (label and href) |  | Shown in the event overview. |
| `linkUSGovernment` | What the U.S. government is doing | No | Link (label and href) |  | Shown in the event overview. |
| `egisDataGalleryUrl` | EGIS Data Gallery URL | No | string |  | Provided by the Disasters team as part of an Event Activation. Example: [EGIS Data Gallery Page URL](https://gis.earthdata.nasa.gov/portal/home/group.html?id=15f22eae89184fb38eaa2118b957bfe9) |
| `body` |  | No | Content blocks |  |  |
| `relatedContent` |  | No | string[] |  | IDs of related content. Not shown on event pages yet. |
