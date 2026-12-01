import type { CmsMedia } from "@/lib/api/strapi";
import Link from "next/link";

type BrandProps = { name: string; university: string; logo?: CmsMedia | null };

export function Brand({ name, university, logo }: BrandProps) {
    return (
        <Link
            href="/"
            aria-label={`${name}, ${university}`}
            className="flex min-w-0 items-center gap-4"
        >
            {logo?.url ? (
                // Strapi controls this public URL; using img avoids a remote-image host allowlist.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    className="size-14 shrink-0 object-contain"
                    src={logo.url}
                    alt={logo.alternativeText ?? `${university} emblem`}
                />
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    className="size-14 shrink-0 object-contain"
                    src="/assets/images/logo.png"
                    alt={`${university} official seal`}
                />
            )}
            <span className="min-w-0">
                <span className="block font-serif text-xl leading-tight text-navy sm:text-2xl">
                    {name}
                </span>
                <span className="m-0 block text-lg font-bold text-slate-600">
                    {university}
                </span>
            </span>
        </Link>
    );
}
