'use strict';

const { compileStrapi, createStrapi } = require('@strapi/strapi');

const PROGRAMME_UID = 'api::programme.programme';

const programmes = [
  {
    name: "Master's Programmes (M.A. / M.Sc.)",
    slug: 'postgraduate-programmes',
    level: 'Postgraduate Programmes',
    duration: '2 Years / 4 Semesters',
    deliveryMode: 'Through Study Centres',
    imageUrl: '/assets/images/programmes/postgraduate-study-centres.png',
    imageAlt: 'Postgraduate learners studying together at a study centre',
    description: 'Pursue postgraduate studies with the flexibility of distance learning through our network of Study Centres.',
    cardDetails: [
      { label: 'Subjects', value: 'Computer Science (CBCS), Bengali, English, Sanskrit, History & Philosophy' },
      { label: 'Location', value: 'Through Study Centres' },
    ],
    admissionInstructions: [
      { label: 'General subjects', fileUrl: '/uploads/programmes/pg-admission-instruction.pdf' },
      { label: 'Computer Science', fileUrl: '/uploads/programmes/pg-admission-computer-science-instruction.pdf' },
    ],
    isActive: true,
    sortOrder: 1,
  },
  {
    name: 'Bachelor of Education (B.Ed.)',
    slug: 'bachelor-of-education',
    level: 'Professional Programme',
    duration: '2 Years',
    deliveryMode: 'On-campus',
    imageUrl: '/assets/images/programmes/bed-teacher-education.png',
    imageAlt: 'Teacher educator guiding trainee teachers in a classroom',
    description: 'A professional teacher education programme designed to develop the knowledge, skills and competencies required for a career in education.',
    cardDetails: [{ label: 'Location', value: 'The University of Burdwan Campus only' }],
    admissionInstructions: [],
    isActive: true,
    sortOrder: 2,
  },
  {
    name: 'Master of Business Administration (MBA)',
    slug: 'master-of-business-administration',
    level: 'Management Programme',
    duration: '4 Semesters',
    deliveryMode: 'On-campus',
    imageUrl: '/assets/images/programmes/mba-management.png',
    imageAlt: 'MBA students collaborating on a business strategy project',
    description: 'Develop managerial, analytical and leadership capabilities through an MBA programme offering specialisations across key areas of business management.',
    cardDetails: [
      { label: 'Specialisations', value: 'Human Resource, Finance, Marketing, Systems & Operations' },
      { label: 'Location', value: 'The University of Burdwan Campus only' },
    ],
    admissionInstructions: [{ label: 'MBA', fileUrl: '/uploads/programmes/mba-admission-instruction.pdf' }],
    isActive: true,
    sortOrder: 3,
  },
];

const ensurePublicFindPermission = async (strapi) => {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole) return false;

  const action = 'api::programme.programme.find';
  const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
    where: { action, role: publicRole.id },
  });
  if (existing) return false;

  await strapi.db.query('plugin::users-permissions.permission').create({
    data: { action, role: publicRole.id },
  });
  return true;
};

const seedProgrammes = async (strapi) => {
  const documents = strapi.documents(PROGRAMME_UID);
  let created = 0;

  for (const programme of programmes) {
    const existing = await documents.findFirst({
      filters: { slug: programme.slug },
      status: 'draft',
    });
    if (existing) continue;

    const record = await documents.create({ status: 'draft', data: programme });
    await documents.publish({ documentId: record.documentId });
    created += 1;
  }

  return created;
};

const main = async () => {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  try {
    const created = await seedProgrammes(app);
    const permissionCreated = await ensurePublicFindPermission(app);
    app.log.info(`Programme seed complete: ${created} record(s) created; existing records were left unchanged.`);
    app.log.info(permissionCreated ? 'Enabled public read-only find permission for Programmes.' : 'Public Programmes read permission was already present.');
  } finally {
    await app.destroy();
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
