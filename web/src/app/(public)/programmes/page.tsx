import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { ProgrammeCard } from "@/components/pages/programme-card";
import { getProgrammeCatalogue } from "@/lib/api/strapi";

export const metadata: Metadata = { title: "Programmes | CDOE" };

export default async function ProgrammesPage() {
  const catalogue = await getProgrammeCatalogue().catch(() => null);
  const programmes = catalogue?.programmes ?? [];
  return <><PageHeading title={catalogue?.title ?? ""} description={catalogue?.description ?? ""} backgroundImage={catalogue?.bannerImage} /><section className="bg-off-white py-12 sm:py-16" aria-label="Programme catalogue"><div className="site-container space-y-7">{programmes.length > 0 ? programmes.map((programme) => <ProgrammeCard key={programme.slug} programme={programme} />) : <p className="rounded-xl border border-slate-200 bg-white p-6 text-slate-700">There are no active programmes to display at the moment.</p>}</div></section></>;
}
