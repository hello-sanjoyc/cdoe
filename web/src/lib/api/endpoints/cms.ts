const populated = (resource: string, populate: string) => `${resource}?populate=${encodeURIComponent(populate)}`;

/** Public REST resources served by Strapi. */
export const CMS_ENDPOINTS = {
  siteSettings: populated("/api/site-setting", "institution,contact,address,configuration,branding.primaryLogo"),
  navigationSettings: populated("/api/navigation-setting", "primaryNavigation.children,secondaryNavigation.children"),
  homepage: populated("/api/homepage", "Hero.backgroundImage,Hero.mobileBackgroundImage,Hero.ctaLinks,quickLinks,About"),
  programmePage: populated("/api/programme", "bannerImage,academicProgrammes.banner,academicProgrammes.documents"),
} as const;
