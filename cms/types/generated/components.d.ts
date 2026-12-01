import type { Schema, Struct } from '@strapi/strapi';

export interface HomepageAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_about_sections';
  info: {
    displayName: 'About Section';
  };
  attributes: {
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface HomepageHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    backgroundAlt: Schema.Attribute.String;
    backgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    ctaLinks: Schema.Attribute.Component<'shared.cta-button', true>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    headingLine1: Schema.Attribute.String;
    headingLine2: Schema.Attribute.String;
    headingLine3: Schema.Attribute.String;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    mobileBackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    overlayColor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#075323'>;
    overlayEnabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    overlayOpacity: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<0.75>;
  };
}

export interface HomepageQuickLinksSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_quick_links_sections';
  info: {
    displayName: 'Quick Links Section';
  };
  attributes: {
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    items: Schema.Attribute.Component<'shared.items', true>;
    title: Schema.Attribute.String;
  };
}

export interface NavigationMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_menu_items';
  info: {
    displayName: 'Menu Item';
  };
  attributes: {
    children: Schema.Attribute.Component<'navigation.submenu-item', true>;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    linkType: Schema.Attribute.Enumeration<['internal', 'external']>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sortOrder: Schema.Attribute.Integer;
    url: Schema.Attribute.String;
  };
}

export interface NavigationSubmenuItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_submenu_items';
  info: {
    displayName: 'Submenu Item';
    icon: 'bulletList';
  };
  attributes: {
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    linkType: Schema.Attribute.Enumeration<['internal', 'external']>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    url: Schema.Attribute.String;
  };
}

export interface SettingsAddress extends Struct.ComponentSchema {
  collectionName: 'components_settings_addresses';
  info: {
    description: 'Physical address details for CDOE.';
    displayName: 'Address Information';
  };
  attributes: {
    addressLine1: Schema.Attribute.String;
    addressLine2: Schema.Attribute.String;
    buildingName: Schema.Attribute.String & Schema.Attribute.Required;
    city: Schema.Attribute.String & Schema.Attribute.Required;
    country: Schema.Attribute.String & Schema.Attribute.Required;
    district: Schema.Attribute.String & Schema.Attribute.Required;
    fullAddress: Schema.Attribute.Text & Schema.Attribute.Required;
    googleMapsUrl: Schema.Attribute.String;
    postalCode: Schema.Attribute.String & Schema.Attribute.Required;
    state: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SettingsBranding extends Struct.ComponentSchema {
  collectionName: 'components_settings_brandings';
  info: {
    description: 'Public visual identity assets and colors.';
    displayName: 'Branding';
  };
  attributes: {
    defaultSocialImage: Schema.Attribute.Media<'images'>;
    favicon: Schema.Attribute.Media<'images'>;
    footerLogo: Schema.Attribute.Media<'images'>;
    primaryColor: Schema.Attribute.String;
    primaryLogo: Schema.Attribute.Media<'images'>;
    secondaryColor: Schema.Attribute.String;
    secondaryLogo: Schema.Attribute.Media<'images'>;
    universityLogo: Schema.Attribute.Media<'images'>;
  };
}

export interface SettingsConfiguration extends Struct.ComponentSchema {
  collectionName: 'components_settings_configurations';
  info: {
    description: 'Display-only public website flags and defaults.';
    displayName: 'Website Configuration';
  };
  attributes: {
    announcementText: Schema.Attribute.String;
    announcementUrl: Schema.Attribute.String;
    defaultLanguage: Schema.Attribute.Enumeration<['en', 'bn']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'en'>;
    footerCopyright: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u00A9 CDOE, The University of Burdwan'>;
    maintenanceMessage: Schema.Attribute.Text;
    maintenanceMode: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    showAnnouncementBar: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    showVisitorCounter: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    supportedLanguages: Schema.Attribute.JSON;
  };
}

export interface SettingsContact extends Struct.ComponentSchema {
  collectionName: 'components_settings_contacts';
  info: {
    description: 'Public contact channels for student and general support.';
    displayName: 'Contact Information';
  };
  attributes: {
    admissionEmail: Schema.Attribute.Email;
    generalEmail: Schema.Attribute.Email;
    grievanceEmail: Schema.Attribute.Email;
    officeHours: Schema.Attribute.String;
    officePhone: Schema.Attribute.String;
    studentHelpEmail: Schema.Attribute.Email & Schema.Attribute.Required;
    studentHelpPhone: Schema.Attribute.String & Schema.Attribute.Required;
    technicalSupportEmail: Schema.Attribute.Email;
    whatsappNumber: Schema.Attribute.String;
  };
}

export interface SettingsInstitution extends Struct.ComponentSchema {
  collectionName: 'components_settings_institutions';
  info: {
    description: 'Core public institution identity for the website.';
    displayName: 'Institution Information';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    establishedYear: Schema.Attribute.Integer;
    fullName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Centre for Distance & Online Education'>;
    recognitionText: Schema.Attribute.Text;
    shortName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'CDOE'>;
    universityName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'The University of Burdwan'>;
    universityShortName: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'BU'>;
    universityWebsite: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'https://www.buruniv.ac.in'>;
    websiteUrl: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'https://cdoe.buruniv.ac.in'>;
  };
}

export interface SettingsSeo extends Struct.ComponentSchema {
  collectionName: 'components_settings_seos';
  info: {
    description: 'Default metadata used when a page has no custom SEO values.';
    displayName: 'SEO Defaults';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text;
    metaKeywords: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String;
    ogImage: Schema.Attribute.Media<'images'>;
    robotsFollow: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    robotsIndex: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface SettingsSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_settings_social_links';
  info: {
    description: 'Optional official social media link.';
    displayName: 'Social Link';
  };
  attributes: {
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String;
    platform: Schema.Attribute.Enumeration<
      ['facebook', 'youtube', 'instagram', 'linkedin', 'x', 'whatsapp']
    > &
      Schema.Attribute.Required;
    sortOrder: Schema.Attribute.Integer;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta_buttons';
  info: {
    displayName: 'ctaButton';
  };
  attributes: {
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    smallLabel: Schema.Attribute.String;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1>;
    url: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary', 'outline']>;
  };
}

export interface SharedDocLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_doc_links';
  info: {
    displayName: 'docLinks';
  };
  attributes: {
    label: Schema.Attribute.String;
    newWindow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    order: Schema.Attribute.Integer;
    url: Schema.Attribute.String;
  };
}

export interface SharedItems extends Struct.ComponentSchema {
  collectionName: 'components_shared_items';
  info: {
    displayName: 'quickLink';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Enumeration<
      [
        'book-open',
        'megaphone',
        'mail',
        'graduation-cap',
        'file-text',
        'phone',
        'external-link',
        'link',
      ]
    > &
      Schema.Attribute.Required;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    linkType: Schema.Attribute.Enumeration<['internal', 'external']>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_page_banners';
  info: {
    displayName: 'pageBanner';
  };
  attributes: {
    pageBackground: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    pageDescription: Schema.Attribute.Text;
    pageTitle: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text;
    metaRobots: Schema.Attribute.Enumeration<
      ['index-follow', 'noindex-follow', 'noindex-nofollow', 'index-nofollow']
    >;
    metaTitle: Schema.Attribute.String;
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ogTitle: Schema.Attribute.String;
    ogType: Schema.Attribute.Enumeration<['website', 'article']>;
    structuredData: Schema.Attribute.JSON;
    twitterCard: Schema.Attribute.Enumeration<
      ['summary', 'summary_large_image']
    >;
    twitterDescription: Schema.Attribute.Text;
    twitterImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    twitterTitle: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'homepage.about-section': HomepageAboutSection;
      'homepage.hero-section': HomepageHeroSection;
      'homepage.quick-links-section': HomepageQuickLinksSection;
      'navigation.menu-item': NavigationMenuItem;
      'navigation.submenu-item': NavigationSubmenuItem;
      'settings.address': SettingsAddress;
      'settings.branding': SettingsBranding;
      'settings.configuration': SettingsConfiguration;
      'settings.contact': SettingsContact;
      'settings.institution': SettingsInstitution;
      'settings.seo': SettingsSeo;
      'settings.social-link': SettingsSocialLink;
      'shared.cta-button': SharedCtaButton;
      'shared.doc-links': SharedDocLinks;
      'shared.items': SharedItems;
      'shared.page-banner': SharedPageBanner;
      'shared.seo': SharedSeo;
    }
  }
}
