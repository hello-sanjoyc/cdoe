# Codex Task: Implement Primary and Secondary Navigation in Strapi

## Project Context

Project root: `/Users/sanjoyc/Development/nextjs/cdoe`

Strapi application: `cms/`

Package manager: **PNPM exclusively**.

This repository contains multiple independent projects. It is not a PNPM workspace or monorepo-managed application.

## Objective

Implement a production-ready navigation management system in Strapi using a Single Type named `Navigation Settings`, with two separately editable navigation groups:

- Primary Navigation
- Secondary Navigation

Both groups must support ordered menu items, optional dropdown submenus, internal and external links, and multilingual labels.

## Step 1: Inspect Existing Project

Before implementing:

1. Identify the installed Strapi version.
2. Inspect existing API schemas and components.
3. Check whether i18n is configured.
4. Follow existing TypeScript and code conventions.
5. Avoid overwriting existing content types or components.

## Step 2: Create Navigation Settings Single Type

Display name: `Navigation Settings`

Singular name: `navigation-setting`

Plural name: `navigation-settings`

Kind: Single Type

Fields:

**primaryNavigation**

- Type: Component
- Component: `navigation.menu-item`
- Repeatable: true

**secondaryNavigation**

- Type: Component
- Component: `navigation.menu-item`
- Repeatable: true

## Step 3: Create Menu Item Component

Category: `navigation`

Component: `menu-item`

Fields:

- `label`: String, required
- `url`: String
- `linkType`: Enumeration (`internal`, `external`), default `internal`
- `openInNewTab`: Boolean, default false
- `isActive`: Boolean, default true
- `sortOrder`: Integer, default 0
- `children`: Repeatable Component referencing `navigation.submenu-item`

Validation:

- Internal URLs should support relative routes starting with `/`.
- External URLs must use `https://` or `http://`.
- URL is required for clickable items; allow an empty URL only when the item is intended as a parent dropdown.
- No recursive component nesting.

## Step 4: Create Submenu Item Component

Category: `navigation`

Component: `submenu-item`

Fields:

- `label`: String, required
- `url`: String, required
- `linkType`: Enumeration (`internal`, `external`)
- `openInNewTab`: Boolean, default false
- `isActive`: Boolean, default true
- `sortOrder`: Integer, default 0

Do not create nested submenu components beyond this level.

## Step 5: Initial Primary Navigation Data

Seed the Primary Navigation with these records:

| sortOrder | label            | url               | linkType | isActive |
| --------- | ---------------- | ----------------- | -------- | -------- |
| 1         | Home             | /                 | internal | true     |
| 2         | Programmes       | /programmes       | internal | true     |
| 3         | Notices          | /notices          | internal | true     |
| 4         | HEI Informations | /hei-informations | internal | true     |
| 5         | Contact          | /contact          | internal | true     |

All menu items:

- openInNewTab = false
- children = []

These are provisional URL slugs. Check existing Next.js routes if available; do not overwrite verified route conventions.

Preserve the provided display labels.

## Step 6: Secondary Navigation

Initialize `secondaryNavigation` as an empty array.

Administrators must be able to add and reorder Secondary Navigation items through the Strapi administration panel.

Do not invent secondary menu entries.

## Step 7: Multilingual Support

The website supports:

- English (en)
- Bengali (bn)
- Hindi (hi)

Inspect installed Strapi i18n capabilities.

Configure navigation content for localization in a version-compatible way.

Preferred behavior:

- Each language can have translated menu labels.
- Internal route paths remain compatible with the Next.js localized routing strategy.
- External URLs may remain identical across locales.
- Sorting and visibility should remain consistent across languages unless deliberately configured otherwise.

Do not invent Bengali or Hindi translations.

Document any limitations in synchronizing repeatable components across locales.

## Step 8: Seed Script

Create an idempotent seed script.

Requirements:

- Use Strapi's supported APIs for the installed version.
- Create Navigation Settings if missing.
- Populate initial Primary Navigation.
- Initialize Secondary Navigation as empty.
- Do not overwrite administrator-edited records.
- Do not duplicate menu entries on repeated execution.
- Publish the initial English navigation record if Draft & Publish is enabled.
- Preserve existing localized records.

Add the following script to `cms/package.json`:

`seed:navigation`

Expected command:

`pnpm run seed:navigation`

Use PNPM exclusively.

## Step 9: REST API

The required endpoint should be:

Local:
`http://localhost:1337/cms/api/navigation-setting`

Production:
`https://cdoe.buruniv.ac.in/cms/api/navigation-setting`

Respect the existing `/cms` Strapi base-path configuration.

Do not assume the base path is already working; inspect and confirm.

Ensure primary and secondary navigation, including submenu items, can be populated.

Allow public read access to published navigation only, if consistent with the existing site's authorization approach.

Do not allow public create, update or delete operations.

## Step 10: Frontend Data Contract

The Next.js frontend should be able to consume navigation data in a structure equivalent to:

```json
{
    "primaryNavigation": [
        {
            "label": "Home",
            "url": "/",
            "linkType": "internal",
            "openInNewTab": false,
            "isActive": true,
            "sortOrder": 1,
            "children": []
        },
        {
            "label": "Programmes",
            "url": "/programmes",
            "linkType": "internal",
            "openInNewTab": false,
            "isActive": true,
            "sortOrder": 2,
            "children": []
        },
        {
            "label": "Notices",
            "url": "/notices",
            "linkType": "internal",
            "openInNewTab": false,
            "isActive": true,
            "sortOrder": 3,
            "children": []
        },
        {
            "label": "HEI Informations",
            "url": "/hei-informations",
            "linkType": "internal",
            "openInNewTab": false,
            "isActive": true,
            "sortOrder": 4,
            "children": []
        },
        {
            "label": "Contact",
            "url": "/contact",
            "linkType": "internal",
            "openInNewTab": false,
            "isActive": true,
            "sortOrder": 5,
            "children": []
        }
    ],
    "secondaryNavigation": []
}
```

The example is a normalized frontend response, not necessarily the raw Strapi API payload.

If adding frontend integration, use existing Next.js conventions. Do not introduce a new data-fetching architecture.

## Step 11: Verification

Run relevant commands using PNPM:

```bash
cd /Users/sanjoyc/Development/nextjs/cdoe/cms

pnpm exec strapi ts:generate-types

pnpm run seed:navigation

pnpm build
```

Verify:

1. Navigation Settings appears in the Strapi admin panel.
2. Both Primary Navigation and Secondary Navigation are separately editable.
3. Administrators can create, update, remove and reorder menu items.
4. Dropdown submenu items are editable.
5. Data is correctly returned through the REST API.
6. Active/inactive state works in the data contract.
7. Menu ordering is correct.
8. Public mutation endpoints are disabled.
9. Running the seed twice does not create duplicate entries.
10. Existing Strapi features remain functional.

Report any checks that could not be executed.

## Constraints

- PNPM only; no npm, npx or yarn.
- No changes to unrelated applications.
- No additional dependencies unless necessary.
- No invented menu content or translations.
- Preserve existing CMS configuration.
- Use production-compatible Strapi APIs and schemas.

At completion, provide a concise summary of created files, configuration changes, seed commands, REST endpoint and verification results.
