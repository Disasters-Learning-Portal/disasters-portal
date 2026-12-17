---
name: Event Activation
about: Work to follow a natural disaster Event
title: "DISASTER EVENT ACTIVATION: [Event Name]"
labels: Activation Event
type: task
assignees: ""
---

## Purpose

To trigger a new NASA Disasters Team **Event Activation**.

Let's use this issue to coordinate work across teams, track handoffs, and monitor progress as we work to integrate a new Disasters Event into [the Portal], backend Data Services ([STAC]), and MMGIS [Visualization Tool]. For expected sequence of updates, see the [Event Activation Workflow].

## Event Details

### Event Data Requirements (by the code or [the program])

These can be found in the documented specifications for [`EventContent`](https://github.com/Disasters-Learning-Portal/disasters-portal/blob/develop/docs/content-specs/event.md) pages.

### **Reference**

- Example [EGIS Data Gallery Page URL](https://gis.earthdata.nasa.gov/portal/home/group.html?id=15f22eae89184fb38eaa2118b957bfe9)
- Possible [`DATA` layers](https://github.com/Disasters-Learning-Portal/disasters-portal/blob/main/app/site-config/data/index.ts)
- Image URLs should be relative, like `/img/placeholder/template-horizontal.webp`

## Tasks per Team

- [ ] [Leads] New `Event` Page with initial event information
- [ ] [Leads] Add the event `id` to the `events` field of related content (news, stories, data stories, data, training), so it shows in the gallery Event filter
- [ ] [Data Services] Ingest the data and notify Plugins team when available.
- [ ] [Plugins] Update the Visualization Tool as needed.
- [ ] [Leads] Review that the event and associated data are accessible and functioning as expected.
- [ ] [Leads] Set the event's `activationEndDate` when the response ends, or at activation if the end is already planned, and bump `dateUpdated`. The site alert hides after that day.

## Acceptance Criteria

- [ ] The Event page reflects the available event information and associated datasets.
- [ ] Relevant data is available as expected through the Portal and MMGIS Visualization tool.
- [ ] Outstanding work, limitations, or follow-up items are documented.

[the Portal]: https://science.data.nasa.gov/disasters
[STAC]: https://disasters.openveda.cloud/api/stac/
[Visualization Tool]: https://science.data.nasa.gov/disasters/data-visualization
[Event Activation Workflow]: https://github.com/Disasters-Learning-Portal/disasters-portal/blob/develop/docs/event-activation-workflow.md
[the program]: https://docs.google.com/spreadsheets/d/1lSkzn-j_RWV-m-MX997WhDQsRau5cdfT9UVnEMDakv4/edit?gid=0#gid=0
