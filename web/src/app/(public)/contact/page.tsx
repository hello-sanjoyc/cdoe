import type { Metadata } from "next";
import { Building, Clock3, Mail, Phone } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";

export const metadata: Metadata = { title: "Contact | CDOE" };

function ContactInfo({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return <div className="flex gap-3 rounded-xl border border-slate-200 p-4"><span className="text-green">{icon}</span><div><h3 className="font-semibold text-navy">{title}</h3><div className="mt-1 text-sm leading-6 text-slate-600">{children}</div></div></div>;
}

export default function ContactPage() {
  return <><PageHeading title="Contact and enquiries" description="For verified contact information, please use the details published by the University." backgroundImage="/assets/images/page-headings/vidyasagar-bhavan-heading.webp" /><section className="site-container py-12 sm:py-16"><div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]"><aside><h2 className="font-serif text-3xl text-navy">Office information</h2><div className="mt-5 space-y-4"><ContactInfo icon={<Building />} title="Office address">VIDYASAGAR BHAVAN<br />Centre for Distance &amp; Online Education (CDOE)<br />The University of Burdwan, Golapbag<br />Bardhaman, Purba Bardhaman, West Bengal 713104</ContactInfo><ContactInfo icon={<Clock3 />} title="Office hours">Any Working Day From 11am to 4pm</ContactInfo></div></aside><div><div className="grid gap-4 sm:grid-cols-3">{[["Enquiry", "7810922456"], ["Registration & Migration", "6296107489"], ["Technical Support", "9475562187"]].map(([title, phone]) => <ContactInfo key={title} icon={<Phone />} title={title}>{phone}</ContactInfo>)}</div><a href="mailto:studentsupport@dde.buruniv.ac.in" className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:bg-off-white"><Mail className="size-6 shrink-0 text-green" /><span><span className="block font-semibold text-navy">Email support</span><span className="mt-1 block text-sm text-slate-600">studentsupport@dde.buruniv.ac.in</span></span></a><div className="mt-5 overflow-hidden rounded-xl border border-slate-200 shadow-sm"><iframe title="CDOE location at Vidyasagar Bhavan, Golapbag, Bardhaman" src="https://www.google.com/maps?q=Vidyasagar%20Bhavan%2C%20Golapbag%2C%20Bardhaman&output=embed" className="h-[360px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></div></section></>;
}
