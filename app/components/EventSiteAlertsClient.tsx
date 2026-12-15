"use client";
import { SiteAlert } from "@teamimpact/veda-ui-blocks";
import { useEffect, useState } from "react";
import { AppLink } from "@/app/components/AppLink";
import { isEventActive } from "@/app/site-config/event/event.helpers";
import { CONTENT_TYPES, type EventContent } from "@/app/site-config/types";

type EventSiteAlertProps = Pick<
  EventContent,
  "id" | "title" | "activationStartDate" | "activationEndDate"
>;

const dismissalKey = ({ id, activationStartDate }: EventSiteAlertProps) =>
  `event-site-alert-dismissed:${id}:${activationStartDate}`;

// Browsers that block site data throw on any storage access.
const isDismissed = (event: EventSiteAlertProps) => {
  try {
    return localStorage.getItem(dismissalKey(event)) !== null;
  } catch {
    return false;
  }
};

const saveDismissal = (event: EventSiteAlertProps) => {
  try {
    localStorage.setItem(dismissalKey(event), "true");
  } catch {}
};

export function EventSiteAlertsClient({
  eventSiteAlerts,
}: {
  eventSiteAlerts: EventSiteAlertProps[];
}) {
  // Pages are built at deploy time, so dates and dismissals are checked in the browser.
  const [visibleAlerts, setVisibleAlerts] = useState<EventSiteAlertProps[]>([]);
  useEffect(() => {
    setVisibleAlerts(
      eventSiteAlerts.filter((event) => isEventActive(event) && !isDismissed(event)),
    );
  }, [eventSiteAlerts]);

  return (
    <div>
      {visibleAlerts.map((event) => (
        <SiteAlert
          key={event.id}
          title="Notice"
          callToAction={{
            label: "View Event Page",
            href: `${CONTENT_TYPES.event.route}/${event.id}`,
            as: AppLink,
          }}
          onDismiss={() => saveDismissal(event)}
        >
          The NASA Disasters Program is supporting response for {event.title}.
        </SiteAlert>
      ))}
    </div>
  );
}
