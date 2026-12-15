"use client";
import { SiteAlert } from "@teamimpact/veda-ui-blocks";
import { useEffect, useState } from "react";
import { AppLink } from "@/app/components/AppLink";
import { isEventActive } from "@/app/site-config/event/event.helpers";
import { CONTENT_TYPES, type EventContent } from "@/app/site-config/types";

export type EventSiteAlertProps = Pick<
  EventContent,
  "id" | "title" | "activationStartDate" | "activationEndDate"
>;

export function EventSiteAlerts({ eventSiteAlerts }: { eventSiteAlerts: EventSiteAlertProps[] }) {
  // Pages are built at deploy time, so the dates are checked in the browser.
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <div>
      {isMounted &&
        eventSiteAlerts
          .filter((event) => isEventActive(event))
          .map(({ id, title }) => (
            <SiteAlert
              key={id}
              title="Notice"
              callToAction={{
                label: "View Event Page",
                href: `${CONTENT_TYPES.event.route}/${id}`,
                as: AppLink,
              }}
              onDismiss={() => {}}
            >
              The NASA Disasters Program is supporting response for {title}.
            </SiteAlert>
          ))}
    </div>
  );
}
