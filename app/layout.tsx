import { Footer } from "@teamimpact/veda-ui-blocks";
import type { Metadata } from "next";
import "@teamimpact/veda-ui-blocks/hds.css";

import { AppLink, EventSiteAlerts, HeaderWithCurrentPath } from "@/app/components";
import { withBasePath } from "@/app/site-config/env.helpers";
import { EVENTS } from "@/app/site-config/event";
import { MOCK_FOOTER_PROPS } from "@/app/site-config/footer";

export const metadata: Metadata = {
  title: "NASA Disasters PORTAL",
  description: "NASA Disasters PORTAL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // CSS cannot resolve public/ URLs under a base path; expose it as a var
      style={
        {
          "--image-logo-url": `url("${withBasePath("/img/logo-emblem.svg")}")`,
        } as React.CSSProperties
      }
    >
      <body
        className="minh-viewport"
        style={{
          display: "grid",
          gridTemplateRows:
            "auto auto auto 1fr auto" /* banner, event site alerts, header, main, footer */,
        }}
      >
        <EventSiteAlerts
          eventSiteAlerts={EVENTS.map(({ id, title, activationStartDate, activationEndDate }) => ({
            id,
            title,
            activationStartDate,
            activationEndDate,
          }))}
        />
        <HeaderWithCurrentPath />
        <main>{children}</main>
        <Footer {...MOCK_FOOTER_PROPS} linksAs={AppLink} />
      </body>
    </html>
  );
}
