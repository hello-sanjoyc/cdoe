"use client";

import { Download, FileText } from "lucide-react";
import { useState } from "react";
import { formatDate, type HeiDocument, type Notice } from "@/lib/content";
import { ScrollReveal } from "@/components/common/scroll-reveal";

type Document = Notice | HeiDocument;
const isNotice = (document: Document): document is Notice => "category" in document;

export function DocumentCatalogue({ documents, kind }: { documents: Document[]; kind: "Notices" | "HEI Informations" }) {
  const [page, setPage] = useState(1);
  const ordered = [...documents].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
  const perPage = 10;
  const pages = Math.ceil(ordered.length / perPage);
  const visible = ordered.slice((page - 1) * perPage, page * perPage);
  return <section className="bg-off-white py-12 sm:py-16" aria-label={kind}><div className="site-container"><div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold tracking-widest text-green uppercase">Document library</p><h2 className="mt-2 font-serif text-3xl text-navy">Latest {kind}</h2></div><p className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">{ordered.length} documents</p></div><div className="space-y-4">{visible.map((document, index) => <ScrollReveal key={document.id} delay={index * 70}><DocumentCard document={document} /></ScrollReveal>)}</div>{pages > 1 && <nav className="mt-8 flex justify-center gap-2" aria-label={`${kind} pages`}><button className="button-secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>{Array.from({ length: pages }, (_, i) => i + 1).map((item) => <button key={item} className={item === page ? "button-primary" : "button-secondary"} aria-current={item === page ? "page" : undefined} onClick={() => setPage(item)}>{item}</button>)}<button className="button-secondary" disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button></nav>}</div></section>;
}

function DocumentCard({ document }: { document: Document }) {
  const [day, month] = formatDate(document.publishedOn).split(" ");
  const year = document.publishedOn.slice(0, 4);
  return <article className="motion-card group grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-green sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-start sm:p-6"><time dateTime={document.publishedOn} className="flex min-h-20 flex-col items-center justify-center rounded-xl bg-saffron-tint px-3 text-center text-sm font-bold leading-6 text-navy"><span>{day} {month}</span><span>{year}</span></time><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-green-tint px-3 py-1 text-xs font-bold text-green">{isNotice(document) ? document.category : "HEI Document"}</span>{isNotice(document) && document.isNew && <span className="text-xs font-bold text-[#b42318]">New</span>}<span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500"><FileText className="size-3.5" />{document.files.length} {document.files.length === 1 ? "file" : "files"}</span></div><h2 className="mt-3 text-xl font-semibold"><a href={document.files[0]?.fileUrl} download className="document-card-link text-navy underline decoration-slate-300 decoration-2 underline-offset-4 transition-colors">{document.title}</a></h2>{isNotice(document) && <p className="mt-2 text-sm leading-6 text-slate-600">{document.description}</p>}<div className="mt-4 flex flex-wrap gap-2">{document.files.map((entry, index) => <a key={entry.fileUrl} className="button-secondary min-w-0 max-w-full gap-2 text-left" href={entry.fileUrl} download><Download className="size-4 shrink-0" /><span>{document.files.length === 1 ? "Download" : `Download file ${index + 1}`}</span><span className="text-xs font-medium text-slate-500">{entry.fileType} · {entry.fileSize}</span></a>)}</div></div></article>;
}
