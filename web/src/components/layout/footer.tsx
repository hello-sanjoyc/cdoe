import Link from "next/link";
import type { SiteSettings } from "@/lib/api/strapi";

const links = [["/", "Home"], ["/programmes", "Programmes"], ["/notices", "Notices"], ["/hei-documents", "HEI Informations"], ["/contact", "Contact"]];

export function Footer({ settings }: { settings?: SiteSettings | null }) {
  const institution = settings?.institution;
  const address = settings?.address;
  const addressLines = [address?.buildingName, address?.addressLine1, address?.addressLine2, [address?.city, address?.district, address?.state, address?.postalCode].filter(Boolean).join(", ")].filter(Boolean);
  return <footer className="bg-navy text-slate-100"><div className="site-container grid gap-10 py-14 md:grid-cols-[1fr_auto]"><div><h2 className="font-serif text-2xl">{institution?.fullName ?? "Centre for Distance & Online Education"}</h2><address className="mt-4 not-italic text-slate-300">{(addressLines.length ? addressLines : ["VIDYASAGAR BHAVAN", "Centre for Distance & Online Education (CDOE)", "The University of Burdwan, Golapbag, Bardhaman", "Dist: Purba Bardhaman, West Bengal, 713104"]).map((line, index) => <span key={line} className={`block ${index === 0 ? "font-semibold text-white" : ""}`}>{line}</span>)}</address></div><div><h2 className="text-sm font-semibold tracking-wide text-white uppercase">Explore</h2><ul className="mt-4 space-y-2">{links.map(([href, label]) => <li key={href}><Link href={href} className="footer-link text-sm">{label}</Link></li>)}</ul></div></div><div className="border-t border-white/15"><div className="site-container py-5 text-sm text-slate-300">{settings?.configuration?.footerCopyright ?? "© CDOE, The University of Burdwan"}</div></div></footer>;
}
