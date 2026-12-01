import Link from "next/link";
import {
    ArrowUpRight,
    BookOpen,
    ExternalLink,
    FileText,
    GraduationCap,
    LinkIcon,
    Mail,
    Megaphone,
    Phone,
} from "lucide-react";
import type { CmsLink, Homepage } from "@/lib/api/strapi";
import { ScrollReveal } from "@/components/common/scroll-reveal";

const iconMap = {
    "book-open": BookOpen,
    megaphone: Megaphone,
    mail: Mail,
    "graduation-cap": GraduationCap,
    "file-text": FileText,
    phone: Phone,
    "external-link": ExternalLink,
    link: LinkIcon,
};
const ctaVariantClasses = {
    primary: "border border-white/20 bg-saffron text-navy hover:bg-[#e8841a]",
    secondary:
        "border border-white/45 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-navy",
    outline:
        "border-2 border-white bg-transparent text-white hover:bg-white hover:text-navy",
} as const;
const fallbackHero: NonNullable<Homepage["Hero"]> = {
    eyebrow: "Centre for Distance & Online Education",
    headingLine1: "Empowering Learners.",
    headingLine2: "Transforming Futures.",
    headingLine3: "Anywhere, Anytime.",
    description:
        "The Centre for Distance & Online Education extends the academic reach of The University of Burdwan through learner-focused distance education.",
    backgroundImage: { url: "/assets/images/cdoe-building.webp" },
    ctaLinks: [
        {
            label: "Register for PG",
            url: `${process.env.NEXT_PUBLIC_STUDENT_PORTAL_URL ?? "#"}/admissions/registration`,
            variant: "primary",
            openInNewTab: true,
        },
        {
            label: "Register for MBA",
            url: `${process.env.NEXT_PUBLIC_STUDENT_CBCS_PORTAL_URL ?? "#"}/mba/registration`,
            variant: "secondary",
            openInNewTab: true,
        },
    ],
};
const fallbackQuickLinks: CmsLink[] = [
    {
        title: "Explore Programmes",
        description: "Browse the programme catalogue.",
        icon: "book-open",
        url: "/programmes",
    },
    {
        title: "View Notices",
        description: "Read notices and circulars.",
        icon: "megaphone",
        url: "/notices",
    },
    {
        title: "Contact CDOE",
        description: "Find enquiry options and guidance.",
        icon: "mail",
        url: "/contact",
    },
];

export function HomepageHero({ hero }: { hero?: Homepage["Hero"] }) {
    const content =
        hero?.isActive === false
            ? fallbackHero
            : {
                  ...fallbackHero,
                  ...hero,
                  ctaLinks: hero?.ctaLinks?.length
                      ? hero.ctaLinks
                      : fallbackHero.ctaLinks,
              };
    const imageUrl =
        content.backgroundImage?.url ?? "/assets/images/cdoe-building.webp";
    const ctaLinks = content.ctaLinks ?? fallbackHero.ctaLinks ?? [];
    return (
        <section className="hero-surface relative isolate overflow-hidden text-white">
            <div
                className="hero-building absolute inset-y-0 right-0 -z-20 w-[64%]"
                style={{
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "right",
                }}
                aria-label={content.backgroundAlt ?? ""}
                role="img"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b481e]/95 via-[#1e6e2a]/88 to-[#86b54a]/50" />
            <div className="hero-pattern absolute inset-0 opacity-30" />
            <div className="site-container relative grid min-h-[490px] items-center">
                <div className="motion-hero z-10 py-16 md:py-20">
                    <p className="text-sm font-bold tracking-[.2em] text-white/80 uppercase">
                        {content.eyebrow}
                    </p>
                    <h1 className="mt-8 max-w-3xl font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                        {content.headingLine1}
                        <span className="block text-saffron italic">
                            {content.headingLine2}
                        </span>
                        {content.headingLine3}
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
                        {content.description}
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                        {ctaLinks
                            .filter(
                                (link) =>
                                    link.isActive !== false &&
                                    link.url &&
                                    link.label,
                            )
                            .sort(
                                (a, b) =>
                                    (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
                            )
                            .map((link) => (
                                <a
                                    key={`${link.label}-${link.url}`}
                                    href={link.url}
                                    target={
                                        link.openInNewTab ? "_blank" : undefined
                                    }
                                    rel={
                                        link.openInNewTab
                                            ? "noreferrer"
                                            : undefined
                                    }
                                    className={`motion-cta inline-flex min-h-14 items-center justify-between gap-5 rounded-xl px-5 py-3 font-bold shadow-lg sm:min-w-60 ${ctaVariantClasses[link.variant ?? "secondary"]}`}
                                >
                                    <span>
                                        {link.smallLabel && (
                                            <span className="block text-[0.68rem] uppercase opacity-70">
                                                {link.smallLabel}
                                            </span>
                                        )}
                                        {link.label}
                                    </span>
                                    <ArrowUpRight className="size-5" />
                                </a>
                            ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function HomepageQuickLinks({ links }: { links?: CmsLink[] }) {
    const items = links?.length ? links : fallbackQuickLinks;
    return (
        <section
            className="border-b border-slate-200 bg-white"
            aria-label="Quick access"
        >
            <div className="site-container grid sm:grid-cols-2 lg:grid-cols-3">
                {items
                    .filter((item) => item.isActive !== false)
                    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
                    .map((item, index) => {
                        const Icon =
                            iconMap[item.icon as keyof typeof iconMap] ??
                            LinkIcon;
                        const common = (
                            <>
                                <Icon className="quick-link-icon size-7 text-green" />
                                <h2 className="mt-4 text-xl font-semibold text-navy">
                                    {item.title}
                                </h2>
                                {item.description && (
                                    <p className="mt-3 leading-6 text-slate-600">
                                        {item.description}
                                    </p>
                                )}
                            </>
                        );
                        const className = "quick-link-card focus-ring block h-full border-t border-slate-200 px-7 py-7 lg:border-t-0 lg:border-r lg:last:border-r-0";
                        return <ScrollReveal key={`${item.title}-${item.url}`} delay={index * 90}>{item.linkType === "external" ? (
                            <a
                                key={`${item.title}-${item.url}`}
                                href={item.url}
                                target={
                                    item.openInNewTab ? "_blank" : undefined
                                }
                                rel={
                                    item.openInNewTab ? "noreferrer" : undefined
                                }
                                className={className}
                            >
                                {common}
                            </a>
                        ) : (
                            <Link
                                key={`${item.title}-${item.url}`}
                                href={item.url ?? "#"}
                                className={className}
                            >
                                {common}
                            </Link>
                        )}</ScrollReveal>;
                    })}
            </div>
        </section>
    );
}
