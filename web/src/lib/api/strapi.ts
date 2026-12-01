import { CMS_ENDPOINTS } from "@/lib/api/endpoints/cms";
import { cacheLife, cacheTag } from "next/cache";

const cmsBaseUrl = (
    process.env.NEXT_PUBLIC_CMS_URL ?? "http://localhost:1337"
).replace(/\/$/, "");

function resolveCmsUrl(url: string | undefined): string | undefined {
    if (!url || /^https?:\/\//.test(url)) return url;
    return `${cmsBaseUrl}${url.startsWith("/") ? url : `/${url}`}`;
}

export class CmsRequestError extends Error {
    constructor(
        message: string,
        public readonly status: number,
    ) {
        super(message);
        this.name = "CmsRequestError";
    }
}

async function requestCms<T>(
    endpoint: string,
    options?: RequestInit,
): Promise<T> {
    const response = await fetch(`${cmsBaseUrl}${endpoint}`, {
        ...options,
        headers: { Accept: "application/json", ...options?.headers },
        cache: "no-store",
    });

    if (!response.ok) {
        throw new CmsRequestError(
            `CMS request failed: ${response.status} ${response.statusText}`,
            response.status,
        );
    }

    return response.json() as Promise<T>;
}

/**
 * Caches public Strapi responses for one minute, then revalidates in the
 * background. Entries expire after one hour if they are not refreshed.
 */
async function fetchCachedCms(endpoint: string): Promise<unknown> {
    "use cache";
    cacheLife("cms");
    cacheTag("strapi-content");
    return requestCms<unknown>(endpoint);
}

/** Fetches public Strapi REST content with cacheable reads by default. */
export async function fetchCms<T>(
    endpoint: string,
    options?: RequestInit,
): Promise<T> {
    if (options) return requestCms<T>(endpoint, options);
    return fetchCachedCms(endpoint) as Promise<T>;
}

export type CmsMedia = { url?: string; alternativeText?: string | null };

export type NavigationItem = {
    label: string;
    url?: string | null;
    linkType?: "internal" | "external";
    openInNewTab?: boolean;
    isActive?: boolean;
    sortOrder?: number | null;
    children?: NavigationItem[];
};

export type SiteSettings = {
    institution?: { fullName?: string; universityName?: string };
    contact?: { studentHelpEmail?: string; studentHelpPhone?: string };
    address?: {
        buildingName?: string;
        addressLine1?: string;
        addressLine2?: string;
        city?: string;
        district?: string;
        state?: string;
        postalCode?: string;
    };
    configuration?: { footerCopyright?: string; maintenanceMode?: boolean };
    branding?: { primaryLogo?: CmsMedia | null };
};

export type CmsLink = {
    smallLabel?: string;
    label?: string;
    title?: string;
    description?: string;
    icon?: string;
    url?: string;
    linkType?: "internal" | "external";
    variant?: "primary" | "secondary" | "outline";
    openInNewTab?: boolean;
    isActive?: boolean;
    sortOrder?: number | null;
};
export type Homepage = {
    Hero?: {
        eyebrow?: string;
        headingLine1?: string;
        headingLine2?: string;
        headingLine3?: string;
        description?: string;
        backgroundImage?: CmsMedia | null;
        mobileBackgroundImage?: CmsMedia | null;
        backgroundAlt?: string;
        overlayEnabled?: boolean;
        overlayOpacity?: number | null;
        overlayColor?: string;
        isActive?: boolean;
        ctaLinks?: CmsLink[];
    } | null;
    quickLinks?: CmsLink[];
    About?: {
        eyebrow?: string;
        heading?: string;
        description?: RichTextBlock[];
        isActive?: boolean;
    } | null;
};

export type RichTextBlock = {
    type?: string;
    children?: RichTextBlock[];
    text?: string;
};

export type Programme = {
    slug: string;
    name: string;
    level: string;
    duration: string;
    deliveryMode: string;
    imageUrl: string;
    imageAlt: string;
    description: string;
    cardDetails: { label: string; value: string }[];
    admissionInstructions: {
        label: string;
        fileUrl: string;
        openInNewTab?: boolean;
    }[];
    isActive: boolean;
    sortOrder: number;
};

type AcademicProgramme = {
    name?: string;
    slug?: string;
    categoryEyebrow?: string;
    overview?: string;
    subjectLabel?: string | null;
    subjectValue?: string | null;
    location?: string | null;
    duration?: string;
    deliveryMode?: string;
    banner?: CmsMedia | null;
    documents?: {
        label?: string | null;
        url?: string | null;
        newWindow?: boolean | null;
        order?: number | null;
    }[];
    isActive?: boolean;
    sortOrder?: number | null;
};

type ProgrammePage = {
    title?: string;
    description?: RichTextBlock[];
    bannerImage?: CmsMedia | null;
    academicProgrammes?: AcademicProgramme[];
};

export type ProgrammeCatalogue = {
    title: string;
    description: string;
    bannerImage?: string;
    programmes: Programme[];
};

type StrapiResponse<T> = { data: T | { attributes: T } | null };

function unwrap<T>(response: StrapiResponse<T>): T | null {
    if (!response.data) return null;
    const data = response.data as T & { attributes?: T };
    return data.attributes ?? data;
}

/** Returns global public-facing settings from the Strapi Site Settings single type. */
export async function getSiteSettings(): Promise<SiteSettings | null> {
    const settings = unwrap(
        await fetchCms<StrapiResponse<SiteSettings>>(
            CMS_ENDPOINTS.siteSettings,
        ),
    );
    const logo = settings?.branding?.primaryLogo;

    if (!settings || !logo) return settings;

    return {
        ...settings,
        branding: {
            ...settings.branding,
            primaryLogo: { ...logo, url: resolveCmsUrl(logo.url) },
        },
    };
}

/** Returns primary and secondary navigation managed in Strapi. */
export async function getNavigationSettings(): Promise<{
    primaryNavigation: NavigationItem[];
    secondaryNavigation: NavigationItem[];
} | null> {
    const navigation = unwrap(
        await fetchCms<
            StrapiResponse<{
                primaryNavigation?: NavigationItem[];
                secondaryNavigation?: NavigationItem[];
            }>
        >(CMS_ENDPOINTS.navigationSettings),
    );
    return navigation
        ? {
              primaryNavigation: navigation.primaryNavigation ?? [],
              secondaryNavigation: navigation.secondaryNavigation ?? [],
          }
        : null;
}

/** Returns the CMS-managed homepage hero and quick-link content. */
export async function getHomepage(): Promise<Homepage | null> {
    const homepage = unwrap(
        await fetchCms<StrapiResponse<Homepage>>(CMS_ENDPOINTS.homepage),
    );
    const hero = homepage?.Hero;
    if (!homepage || !hero) return homepage;

    return {
        ...homepage,
        Hero: {
            ...hero,
            backgroundImage: hero.backgroundImage
                ? {
                      ...hero.backgroundImage,
                      url: resolveCmsUrl(hero.backgroundImage.url),
                  }
                : hero.backgroundImage,
            mobileBackgroundImage: hero.mobileBackgroundImage
                ? {
                      ...hero.mobileBackgroundImage,
                      url: resolveCmsUrl(hero.mobileBackgroundImage.url),
                  }
                : hero.mobileBackgroundImage,
        },
    };
}

function blocksToText(blocks: RichTextBlock[] | undefined): string {
    const text = (block: RichTextBlock): string =>
        `${block.text ?? ""}${block.children?.map(text).join("") ?? ""}`;
    return blocks?.map(text).join("\n").trim() ?? "";
}

/** Returns the CMS-managed programme page and its enabled programme cards. */
export async function getProgrammeCatalogue(): Promise<ProgrammeCatalogue | null> {
    const page = unwrap(
        await fetchCms<StrapiResponse<ProgrammePage>>(CMS_ENDPOINTS.programmePage),
    );
    if (!page) return null;

    return {
        title: page.title ?? "",
        description: blocksToText(page.description),
        bannerImage: resolveCmsUrl(page.bannerImage?.url),
        programmes: (page.academicProgrammes ?? [])
            .filter((programme) => programme.isActive)
            .sort((first, second) =>
                (first.sortOrder ?? 0) - (second.sortOrder ?? 0),
            )
            .map((programme) => ({
                slug: programme.slug ?? "",
                name: programme.name ?? "",
                level: programme.categoryEyebrow ?? "",
                duration: programme.duration ?? "",
                deliveryMode: programme.deliveryMode ?? "",
                imageUrl: resolveCmsUrl(programme.banner?.url) ?? "",
                imageAlt:
                    programme.banner?.alternativeText ?? programme.name ?? "",
                description: programme.overview ?? "",
                cardDetails: [
                    programme.subjectLabel && programme.subjectValue
                        ? {
                              label: programme.subjectLabel,
                              value: programme.subjectValue,
                          }
                        : null,
                    programme.location
                        ? { label: "Location", value: programme.location }
                        : null,
                ].filter(
                    (
                        detail,
                    ): detail is { label: string; value: string } =>
                        detail !== null,
                ),
                admissionInstructions: (programme.documents ?? [])
                    .filter(
                        (
                            document,
                        ): document is {
                            label: string;
                            url: string;
                            newWindow?: boolean | null;
                            order?: number | null;
                        } => Boolean(document.label && document.url),
                    )
                    .sort(
                        (first, second) =>
                            (first.order ?? 0) - (second.order ?? 0),
                    )
                    .map((document) => ({
                        label: document.label,
                        fileUrl: resolveCmsUrl(document.url) ?? document.url,
                        openInNewTab: document.newWindow ?? true,
                    })),
                isActive: true,
                sortOrder: programme.sortOrder ?? 0,
            })),
    };
}
