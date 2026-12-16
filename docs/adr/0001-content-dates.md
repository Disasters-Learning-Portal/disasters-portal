---
status: proposed
date: 2026-12-16
decision-makers: "@vgeorge @ifsimicoded @emmalu"
---

# Content dates are Eastern calendar days

> [!IMPORTANT]
> Pending: whether the activation end date is inclusive needs feedback from the Disasters team, see [#711](https://github.com/Disasters-Learning-Portal/disasters-portal/issues/711). Until then the site treats it as inclusive. The alert shows through the end date. This ADR stays `proposed` until it is confirmed.

## Context and Problem Statement

Currently, the Portal site has several content date fields: `datePublished`, `dateUpdated`, `activationStartDate` and `activationEndDate`. Activation dates also decide when the site shows an event site alert ([#671](https://github.com/Disasters-Learning-Portal/disasters-portal/issues/671)).

The site is a static export, so the alert check runs in the browser. A date with no timezone is a different day in Hawaii than in New York. [#763](https://github.com/Disasters-Learning-Portal/disasters-portal/pull/763) first used UTC timestamps for activation dates only, leaving two date formats.

Open questions are storage format and whether the end date is inclusive. The NASA Stylebook settles the timezone.

## Decision Criteria

* The site should show the same alert start and end dates for every visitor
* Content should not require offsets or daylight saving time from editors
* There should be one format used for all content dates
* We should comply with the official NASA styles

## Considered Options

### Storage

| Option | Example | Same moment for all | No offset math for editors | One format | Time within a day |
|---|---|---|---|---|---|
| Plain day | `2024-10-24` | Yes, with Eastern "today" | Yes | Yes | No |
| UTC timestamp | `2024-10-24T04:00:00Z` | Yes | No | After backfill | Yes |
| Timestamp with offset | `2024-10-24T00:00:00-04:00` | Yes | No, offset changes with DST | After backfill | Yes |
| Mixed | Days and UTC timestamps | Yes | No, for activation dates | No | Activation dates only |

No content uses a time of day. Every activation date so far is midnight Eastern.

### End date (pending)

With `activationEndDate: "2024-10-24"`:

| Option | End date means | Last day shown | First day hidden | Notes |
|---|---|---|---|---|
| Inclusive | Last day of the response | Oct 24 | Oct 25 | Reads as "responded through Oct 24" |
| Exclusive | First day after the response | Oct 23 | Oct 24 | Usual for timestamp ranges, authors writing "ends Oct 24" lose a day |

## Decision Outcome

Chosen option: plain day, Eastern "today", inclusive end date (pending, see the note at the top).

Rationale:

* Eastern per the NASA Stylebook and Communications Manual, 13th ed. (Feb 2025), `time` entry and Social media section. Not published online
* Rejected timezones: UTC switches alerts the evening before, Central has no NASA source, visitor's local day differs by location
* Eastern "today" gives every visitor the same moment without timestamps
* One format for all content dates
* Inclusive end date reads as the last day of the response, so editors writing "ends Oct 24" keep that day

## Consequences

* Every content date is a `DateString`, its JSDoc links here
* Editors enter the Eastern day, even for events abroad. A flood at 5am Dec 15 in Nepal is Dec 14 in Eastern time, so it is entered as `2026-12-14`
* `CONTENT_TIMEZONE` in `app/site-config/content.constants.ts` sets the timezone. Changing it needs a new ADR
* `contentToday()` in `app/site-config/content.helpers.tsx` is the only reader of today's date
* Alert shows while `activationStartDate <= today <= activationEndDate`, or from start when there is no end date
* Alerts within a day need a new ADR
* TinaCMS date fields must store a day only, see [#576](https://github.com/Disasters-Learning-Portal/disasters-portal/issues/576)
