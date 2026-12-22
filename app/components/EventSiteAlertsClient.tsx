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

const DISMISSED_IDS_KEY = "event-site-alert-ids-dismissed";

// Browsers that block site data throw on any storage access.
const readDismissedIds = (): string[] => {
  try {
    const ids = JSON.parse(localStorage.getItem(DISMISSED_IDS_KEY) ?? "[]");
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
};

const isDismissed = (id: string) => readDismissedIds().includes(id);

const updateDismissed = (id: string) => {
  try {
    localStorage.setItem(DISMISSED_IDS_KEY, JSON.stringify([...readDismissedIds(), id]));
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
      eventSiteAlerts.filter((event) => isEventActive(event) && !isDismissed(event.id)),
    );
  }, [eventSiteAlerts]);

  return (
    <div>
      {visibleAlerts.map((event) => (
        <SiteAlert
          key={event.id}
          title="Notice"
          callToAction={{
            label: `View ${CONTENT_TYPES.event.label} Page`,
            href: `${CONTENT_TYPES.event.route}/${event.id}`,
            as: AppLink,
          }}
          onDismiss={() => updateDismissed(event.id)}
        >
          The NASA Disasters Program is supporting response for {event.title}.
        </SiteAlert>
      ))}
    </div>
  );
}
