import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { default: "Eldire Photography | Wicklow, Ireland", template: "%s | Eldire Photography" },
  description: site.description,
};
// Match the dark canvas when mobile browsers tint their surrounding UI.
export const viewport: Viewport = {
  themeColor: "#0e111c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-IE"><body><SiteShell>{children}</SiteShell></body></html>;
}
