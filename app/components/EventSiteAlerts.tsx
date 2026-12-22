import { EVENTS } from "@/app/site-config/event";
import { EventSiteAlertsClient } from "./EventSiteAlertsClient";

// Runs at build time, so the browser component gets these fields and not the full events.
export function EventSiteAlerts() {
  return (
    <EventSiteAlertsClient
      eventSiteAlerts={EVENTS.map(({ id, title, activationStartDate, activationEndDate }) => ({
        id,
        title,
        activationStartDate,
        activationEndDate,
      }))}
    />
  );
}
