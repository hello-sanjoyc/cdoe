import Link from "next/link";
import { Download } from "lucide-react";
import type { Programme } from "@/lib/api/strapi";

export function ProgrammeSummaryCards({ programmes }: { programmes: Programme[] }) {
    if (programmes.length === 0) {
        return <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600">There are no active programmes to display at the moment.</p>;
    }

    return <div className="mt-6 space-y-4">
        {programmes.map((programme) => (
            <article key={programme.slug} className="motion-card group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-green sm:p-7">
                <div className="w-full min-w-0">
                    <span className="text-xs font-bold tracking-wide text-green uppercase">{programme.level}</span>
                    <h3 className="mt-2 text-xl font-semibold leading-7 text-navy"><Link href="/programmes" className="programme-summary-card__title underline decoration-slate-300 decoration-2 underline-offset-4">{programme.name}</Link></h3>
                </div>
                {programme.admissionInstructions.length > 0 && <div className="mt-4 flex w-full flex-col gap-3">{programme.admissionInstructions.map((instruction) => <a key={instruction.fileUrl} href={instruction.fileUrl} target={instruction.openInNewTab ? "_blank" : undefined} rel={instruction.openInNewTab ? "noreferrer" : undefined} className="programme-summary-card__download inline-flex w-full items-center gap-3 text-sm font-normal text-green underline underline-offset-4"><Download className="size-4 shrink-0" />{instruction.label}</a>)}</div>}
            </article>
        ))}
    </div>;
}
