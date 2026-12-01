import { Header } from "@/components/layout/header";
import { AccessibilityControls } from "@/components/common/accessibility-controls";
import { Footer } from "@/components/layout/footer";
import { getNavigationSettings, getSiteSettings } from "@/lib/api/strapi";
import type { ReactNode } from "react";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const [settingsResult, navigationResult] = await Promise.allSettled([getSiteSettings(), getNavigationSettings()]);
  const settings = settingsResult.status === "fulfilled" ? settingsResult.value : null;
  const navigation = navigationResult.status === "fulfilled" ? navigationResult.value?.primaryNavigation : null;

  return <><a className="skip-link" href="#main-content">Skip to main content</a><Header settings={settings} navigation={navigation} /><main id="main-content" tabIndex={-1}>{children}</main><Footer settings={settings} /><AccessibilityControls /></>;
}
