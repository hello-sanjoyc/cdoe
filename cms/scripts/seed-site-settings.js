'use strict';

const { compileStrapi, createStrapi } = require('@strapi/strapi');

const SITE_SETTING_UID = 'api::site-setting.site-setting';

const initialSettings = {
  title: 'Site Settings',
  institution: {
    fullName: 'Centre for Distance & Online Education',
    shortName: 'CDOE',
    universityName: 'The University of Burdwan',
    universityShortName: 'BU',
    universityWebsite: 'https://www.buruniv.ac.in',
    websiteUrl: 'https://cdoe.buruniv.ac.in',
  },
  contact: {
    studentHelpEmail: 'studentsupport@cdoe.buruinv.ac.in',
    studentHelpPhone: '+91 78109 22456',
  },
  address: {
    buildingName: 'VIDYASAGAR BHAVAN',
    addressLine1: 'Centre for Distance & Online Education (CDOE)',
    addressLine2: 'The University of Burdwan, Golapbag',
    city: 'Bardhaman',
    district: 'Purba Bardhaman',
    state: 'West Bengal',
    postalCode: '713104',
    country: 'India',
    fullAddress:
      'VIDYASAGAR BHAVAN, Centre for Distance & Online Education (CDOE), The University of Burdwan, Golapbag, Bardhaman, Dist: Purba Bardhaman, West Bengal, 713104',
  },
  branding: {},
  socialLinks: [],
  seo: {
    metaTitle: 'Centre for Distance & Online Education | The University of Burdwan',
    metaDescription:
      'Official website of the Centre for Distance & Online Education (CDOE), The University of Burdwan.',
    canonicalUrl: 'https://cdoe.buruniv.ac.in',
    robotsIndex: true,
    robotsFollow: true,
  },
  configuration: {
    maintenanceMode: false,
    showAnnouncementBar: false,
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'bn', 'hi'],
    footerCopyright: '© CDOE, The University of Burdwan',
    showVisitorCounter: false,
  },
};

const populate = {
  institution: true,
  contact: true,
  address: true,
  branding: {
    populate: {
      primaryLogo: true,
      secondaryLogo: true,
      universityLogo: true,
      favicon: true,
      footerLogo: true,
      defaultSocialImage: true,
    },
  },
  socialLinks: true,
  seo: {
    populate: {
      ogImage: true,
    },
  },
  configuration: true,
};

const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const mergeMissing = (existing, defaults) => {
  if (Array.isArray(defaults)) {
    return {
      value: Array.isArray(existing) ? existing : defaults,
      changed: !Array.isArray(existing),
    };
  }

  if (!isPlainObject(defaults)) {
    return {
      value: existing ?? defaults,
      changed: existing === null || existing === undefined,
    };
  }

  const next = isPlainObject(existing) ? { ...existing } : {};
  let changed = !isPlainObject(existing);

  for (const [key, defaultValue] of Object.entries(defaults)) {
    const merged = mergeMissing(next[key], defaultValue);

    if (merged.changed) {
      next[key] = merged.value;
      changed = true;
    }
  }

  return { value: next, changed };
};

const ensurePublicFindPermission = async (strapi) => {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });

  if (!publicRole) {
    strapi.log.warn('Public users-permissions role was not found; skipping public read permission.');
    return false;
  }

  const action = 'api::site-setting.site-setting.find';
  const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
    where: {
      action,
      role: publicRole.id,
    },
  });

  if (existing) {
    return false;
  }

  await strapi.db.query('plugin::users-permissions.permission').create({
    data: {
      action,
      role: publicRole.id,
    },
  });

  return true;
};

const ensurePublishedDisplayTitle = async (strapi) => {
  const published = await strapi.documents(SITE_SETTING_UID).findFirst({
    status: 'published',
  });

  if (!published || published.title) {
    return false;
  }

  await strapi.db.query(SITE_SETTING_UID).update({
    where: { id: published.id },
    data: { title: initialSettings.title },
  });

  return true;
};

const seedSiteSettings = async (strapi) => {
  const documentService = strapi.documents(SITE_SETTING_UID);
  const existing = await documentService.findFirst({
    status: 'draft',
    populate,
  });

  if (!existing) {
    const created = await documentService.create({
      status: 'draft',
      data: initialSettings,
    });

    await documentService.publish({ documentId: created.documentId });

    return {
      action: 'created',
      published: true,
      documentId: created.documentId,
    };
  }

  const merged = mergeMissing(existing, initialSettings);

  if (!merged.changed) {
    return {
      action: 'unchanged',
      published: false,
      documentId: existing.documentId,
    };
  }

  const updated = await documentService.update({
    documentId: existing.documentId,
    data: merged.value,
  });

  return {
    action: 'updated_missing_fields',
    published: false,
    documentId: updated.documentId,
  };
};

const main = async () => {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  try {
    const settingsResult = await seedSiteSettings(app);
    const publishedTitleUpdated = await ensurePublishedDisplayTitle(app);
    const permissionCreated = await ensurePublicFindPermission(app);

    app.log.info(
      `Site Settings seed ${settingsResult.action} for document ${settingsResult.documentId}.`
    );
    app.log.info(
      settingsResult.published
        ? 'Created settings were published for public REST reads.'
        : 'Existing published settings were not overwritten.'
    );
    app.log.info(
      publishedTitleUpdated
        ? 'Updated the published Site Settings display title.'
        : 'Published Site Settings display title was already present or skipped.'
    );
    app.log.info(
      permissionCreated
        ? 'Enabled public read-only find permission for Site Settings.'
        : 'Public read-only find permission was already present or skipped.'
    );
  } finally {
    try {
      await app.destroy();
    } catch (error) {
      app.log.warn(`Strapi shutdown warning after seed: ${error.message}`);
    }
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
