import Link from "next/link";
import { HomepageHero, HomepageQuickLinks } from "@/components/pages/home/cms-home-sections";
import { About } from "@/components/pages/home/about";
import { ProgrammeSummaryCards } from "@/components/pages/home/programme-summary-cards";
import { getHomepage, getProgrammeCatalogue } from "@/lib/api/strapi";
import { formatDate, noticeMarqueeMessages, notices } from "@/lib/content";

export default async function Home() {
  const homepageResult = await Promise.allSettled([getHomepage(), getProgrammeCatalogue()]);
  const homepage = homepageResult[0].status === "fulfilled" ? homepageResult[0].value : null;
  const programmes = homepageResult[1].status === "fulfilled" ? homepageResult[1].value?.programmes ?? [] : [];
  const latestNotices = [...notices].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn)).slice(0, 3);

  return <>
    <HomepageHero hero={homepage?.Hero} />
    <section className="sticky top-0 z-40 overflow-hidden bg-yellow-300 text-[#800000] shadow-sm" aria-label="Latest notices"><div className="site-container overflow-hidden"><div className="info-marquee flex w-max items-center gap-14 whitespace-nowrap py-3 font-semibold">{[...noticeMarqueeMessages, ...noticeMarqueeMessages].map((message, index) => <span key={`${message}-${index}`}>• {message}</span>)}</div></div></section>
    <HomepageQuickLinks links={homepage?.quickLinks} />
    <About about={homepage?.About} />
    <section className="site-container grid gap-10 py-16 lg:grid-cols-2 lg:gap-14"><section><p className="text-sm font-bold tracking-widest text-green uppercase">Stay informed</p><div className="mt-2 flex items-end justify-between"><h2 className="font-serif text-4xl text-navy">Notices</h2><Link href="/notices" className="font-bold text-green underline underline-offset-4">View all</Link></div><div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">{latestNotices.map((notice) => <article key={notice.id} className="py-5"><a href={notice.files[0].fileUrl} download className="notice-summary-link flex rounded-xl p-2 sm:-mx-2 sm:p-3"><time className="grid size-15 shrink-0 place-items-center rounded-lg bg-saffron-tint text-center text-xs font-bold leading-5 text-navy">{formatDate(notice.publishedOn)}</time><div className="ml-4"><span className="rounded-full bg-green-tint px-2.5 py-1 text-xs font-bold text-green">{notice.category}</span><h3 className="notice-summary-link__title mt-2 font-semibold leading-6 text-navy underline decoration-slate-300 underline-offset-4">{notice.title}</h3></div></a></article>)}</div></section><section><p className="text-sm font-bold tracking-widest text-green uppercase">Academic catalogue</p><div className="mt-2 flex items-end justify-between"><h2 className="font-serif text-4xl text-navy">Programmes</h2><Link href="/programmes" className="font-bold text-green underline underline-offset-4">View all</Link></div><ProgrammeSummaryCards programmes={programmes} /></section></section>
  </>;
}
