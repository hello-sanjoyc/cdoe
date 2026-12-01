# Codex Task: Create Site Settings Content Type in Strapi

## Project Context

We are developing the official website for the **Centre for Distance & Online Education (CDOE), The University of Burdwan**.

Project root:

`/Users/sanjoyc/Development/nextjs/cdoe`

The project contains multiple independently deployable applications in a single Git repository. **This is NOT a monorepo managed by a shared workspace.**

- `web/` — Next.js frontend with Tailwind CSS
- `cms/` — Strapi CMS
- Other applications — Independently managed backend services

All Strapi-related modifications must be performed inside the `cms/` directory.

## Objective

Create a production-ready **Strapi Single Type** named `Site Settings`, with reusable components, initial content, proper validation, and REST API support.

Before implementation:

1. Inspect the existing Strapi project structure.
2. Identify the installed Strapi version and current configuration.
3. Follow the conventions and APIs supported by that version.
4. Do not overwrite existing customizations.
5. Do not introduce unnecessary dependencies.

Use TypeScript if the current Strapi application is configured with TypeScript.

---

## 1. Create Single Type: Site Settings

**Display Name:** Site Settings

**Singular Name:** site-setting

**Plural Name:** site-settings

**API ID:** site-setting

**Kind:** Single Type

Create the following components and attach them to Site Settings.

### Component 1: Institution Information

Category: `settings`

Component name: `institution`

Fields:

| Field               | Type      | Required |
| ------------------- | --------- | -------- |
| fullName            | String    | Yes      |
| shortName           | String    | Yes      |
| universityName      | String    | Yes      |
| universityShortName | String    | No       |
| universityWebsite   | String    | No       |
| websiteUrl          | String    | Yes      |
| establishedYear     | Integer   | No       |
| description         | Rich Text | No       |
| recognitionText     | Text      | No       |

Default values:

- fullName: Centre for Distance & Online Education
- shortName: CDOE
- universityName: The University of Burdwan
- universityShortName: BU
- universityWebsite: https://www.buruniv.ac.in
- websiteUrl: https://cdoe.buruniv.ac.in

Do not invent the established year, recognition or accreditation information.

### Component 2: Contact Information

Category: `settings`

Component name: `contact`

Fields:

| Field                 | Type   | Required |
| --------------------- | ------ | -------- |
| studentHelpEmail      | Email  | Yes      |
| studentHelpPhone      | String | Yes      |
| generalEmail          | Email  | No       |
| admissionEmail        | Email  | No       |
| technicalSupportEmail | Email  | No       |
| officePhone           | String | No       |
| officeHours           | String | No       |
| whatsappNumber        | String | No       |
| grievanceEmail        | Email  | No       |

Initial values:

- studentHelpEmail: studentsupport@cdoe.buruinv.ac.in
- studentHelpPhone: +91 78109 22456

Important: The supplied email domain `buruinv.ac.in` differs from the website domain `buruniv.ac.in`. Preserve the supplied value initially, but report the discrepancy for manual verification. Do not silently change it.

All telephone numbers must use String fields, never integer fields.

### Component 3: Address Information

Category: `settings`

Component name: `address`

Fields:

| Field         | Type   | Required |
| ------------- | ------ | -------- |
| buildingName  | String | Yes      |
| addressLine1  | String | No       |
| addressLine2  | String | No       |
| city          | String | Yes      |
| district      | String | Yes      |
| state         | String | Yes      |
| postalCode    | String | Yes      |
| country       | String | Yes      |
| fullAddress   | Text   | Yes      |
| googleMapsUrl | String | No       |

Initial values:

- buildingName: VIDYASAGAR BHAVAN
- addressLine1: Centre for Distance & Online Education (CDOE)
- addressLine2: The University of Burdwan, Golapbag
- city: Bardhaman
- district: Purba Bardhaman
- state: West Bengal
- postalCode: 713104
- country: India
- fullAddress: VIDYASAGAR BHAVAN, Centre for Distance & Online Education (CDOE), The University of Burdwan, Golapbag, Bardhaman, Dist: Purba Bardhaman, West Bengal, 713104

### Component 4: Branding

Category: `settings`

Component name: `branding`

Fields:

| Field              | Type                 | Required |
| ------------------ | -------------------- | -------- |
| primaryLogo        | Media (single image) | No       |
| secondaryLogo      | Media (single image) | No       |
| universityLogo     | Media (single image) | No       |
| favicon            | Media (single image) | No       |
| footerLogo         | Media (single image) | No       |
| defaultSocialImage | Media (single image) | No       |
| primaryColor       | String               | No       |
| secondaryColor     | String               | No       |

Apply hex color validation if appropriate.

Do not generate or upload placeholder logos.

### Component 5: Social Link

Category: `settings`

Component name: `social-link`

Fields:

| Field     | Type        | Required |
| --------- | ----------- | -------- |
| platform  | Enumeration | Yes      |
| url       | String      | Yes      |
| label     | String      | No       |
| isActive  | Boolean     | Yes      |
| sortOrder | Integer     | No       |

Platform enumeration:

- facebook
- youtube
- instagram
- linkedin
- x
- whatsapp

Default `isActive` to true.

The Site Settings field `socialLinks` must be a **repeatable component** referencing `settings.social-link`.

Do not create fabricated social media URLs.

### Component 6: SEO Defaults

Category: `settings`

Component name: `seo`

Fields:

| Field           | Type                 | Required |
| --------------- | -------------------- | -------- |
| metaTitle       | String               | No       |
| metaDescription | Text                 | No       |
| metaKeywords    | String               | No       |
| canonicalUrl    | String               | No       |
| ogImage         | Media (single image) | No       |
| robotsIndex     | Boolean              | Yes      |
| robotsFollow    | Boolean              | Yes      |

Initial values:

- metaTitle: Centre for Distance & Online Education | The University of Burdwan
- metaDescription: Official website of the Centre for Distance & Online Education (CDOE), The University of Burdwan.
- canonicalUrl: https://cdoe.buruniv.ac.in
- robotsIndex: true
- robotsFollow: true

Individual CMS pages must be able to override these SEO defaults in future.

### Component 7: Website Configuration

Category: `settings`

Component name: `configuration`

Fields:

| Field               | Type        | Required |
| ------------------- | ----------- | -------- |
| maintenanceMode     | Boolean     | Yes      |
| maintenanceMessage  | Text        | No       |
| showAnnouncementBar | Boolean     | Yes      |
| announcementText    | String      | No       |
| announcementUrl     | String      | No       |
| defaultLanguage     | Enumeration | Yes      |
| supportedLanguages  | JSON        | No       |
| footerCopyright     | String      | No       |
| showVisitorCounter  | Boolean     | Yes      |

Default values:

- maintenanceMode: false
- showAnnouncementBar: false
- defaultLanguage: en
- supportedLanguages: ["en", "bn", "hi"]
- footerCopyright: © CDOE, The University of Burdwan
- showVisitorCounter: false

Supported values for `defaultLanguage`:

- en
- bn
- hi

Do not interpret `admissionOpen` as the authoritative admission status of the Laravel system. It is a CMS display flag only.

---

## 2. Site Settings Single Type Schema

Create the Single Type using the following component fields:

| Field         | Component              | Repeatable |
| ------------- | ---------------------- | ---------- |
| institution   | settings.institution   | No         |
| contact       | settings.contact       | No         |
| address       | settings.address       | No         |
| branding      | settings.branding      | No         |
| socialLinks   | settings.social-link   | Yes        |
| seo           | settings.seo           | No         |
| configuration | settings.configuration | No         |

Do not duplicate institution names, website URLs or contact details directly in the Single Type.

Enable Draft & Publish only if appropriate for the installed Strapi version and the website's settings publication workflow.

## 3. Multilingual Support

The website will support:

- English (`en`)
- Bengali (`bn`)
- Hindi (`hi`)

Inspect whether Strapi i18n is installed and enabled.

Configure localization only for appropriate editorial text, such as institution description, address display text, SEO title and description, maintenance messages, announcements, and copyright text.

Keep identifiers, email addresses, telephone numbers, website URLs, branding assets and operational flags non-localized.

Do not duplicate operational settings independently for each language.

If component-level localization is not supported as requested by the installed Strapi version, explain the limitation and implement a version-compatible design.

Do not create artificial Bengali or Hindi translations.

## 4. Seed Initial Site Settings

Create an idempotent seed script that initializes the Site Settings record.

Requirements:

1. Use the installed Strapi version's supported Document Service or entity APIs.
2. Create the record if it does not exist.
3. Preserve existing administrator-edited content.
4. Support safe initialization of missing fields.
5. Do not delete existing media or social links.
6. Avoid duplicates when the seed script runs repeatedly.
7. Do not automatically overwrite previously published content.
8. Do not seed invented email addresses, URLs or institutional details.

The seed script should be manually executable through a package script, for example:

`pnpm run seed:settings`

Implement the actual command in accordance with the installed Strapi version and package manager.

Do not seed data automatically on every application startup.

## 5. REST API Configuration

The frontend will access Strapi using the `/cms` base path.

Desired endpoints:

- Local: `http://localhost:1337/cms/api/site-setting`
- Production: `https://cdoe.buruniv.ac.in/cms/api/site-setting`

Check the existing server URL, REST prefix, route configuration and intended reverse-proxy setup.

Configure the Strapi base URL or application mounting correctly for the installed version. Do not assume that changing only the REST prefix will move the admin panel and every plugin endpoint under `/cms`.

Required intended admin URL:

`http://localhost:1337/cms/admin`

Preserve the default REST API convention `/api` under the `/cms` base path.

Ensure the Strapi configuration is compatible with development and reverse-proxy production environments.

## 6. API Permissions and Security

The frontend should be able to read published website settings.

Requirements:

- Allow read-only access to the published Site Settings endpoint using the appropriate Strapi permissions mechanism.
- Do not enable public create, update or delete access.
- Do not expose draft content publicly.
- Avoid exposing unnecessary fields or other content types.
- Do not expose secrets or internal credentials.
- Do not weaken existing administrative authentication.

Important: Keep actual application-wide maintenance enforcement, authentication and admission controls in the appropriate application/backend layer. CMS configuration flags should not be trusted as authorization controls.

## 7. API Population

Confirm that the API can return the required components and nested media data using a valid Strapi population query.

Document the correct REST API query syntax for the installed version.

If appropriate, create a server-side Next.js helper that retrieves and normalizes Site Settings, but only if an existing established CMS integration pattern is present. Do not modify the `web/` application unnecessarily.

## 8. Validation and Testing

After implementing:

1. Validate every Strapi schema.
2. Run the relevant Strapi type-generation command, if available.
3. Run the build.
4. Verify all component references.
5. Verify the Single Type appears in the Strapi administration panel.
6. Confirm that the seeding script is idempotent.
7. Confirm that published settings can be retrieved through REST.
8. Verify public mutation permissions remain disabled.
9. Ensure the existing Strapi collections and components are unaffected.

Do not claim a test passed unless it was actually executed successfully.

## 9. Expected Deliverables

Provide:

- Complete Site Settings Single Type schema.
- Seven reusable component schemas.
- Idempotent initial-data seed script.
- Package script for seeding.
- Any necessary API route and permission configuration.
- Any necessary `/cms` base-path configuration.
- A sample GET API request with nested component population.
- A concise setup and verification guide.

## 10. Final Response Requirements

After implementation, report:

1. Files created and modified.
2. Database-related changes, if any.
3. How to run the seed script.
4. How to access Site Settings through Strapi admin.
5. How to fetch settings through REST.
6. Which build and verification checks passed or failed.
7. Any limitations, assumptions or institutional data requiring verification.

**Important constraints:**

- Do not restructure the project.
- Do not introduce a monorepo workspace.
- Do not modify the Laravel applications.
- Do not replace existing Strapi configuration without first inspecting it.
- Do not fabricate institutional contact details.
- Follow Strapi's installed-version conventions rather than outdated examples.
- Keep the implementation maintainable, secure and production-ready.
