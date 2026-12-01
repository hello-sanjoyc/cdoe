"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavigationItem } from "@/lib/api/strapi";

type NavbarProps = { items: NavigationItem[] };

export function Navbar({ items }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const visibleItems = items.filter((item) => item.isActive !== false).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const links = (mobile = false) => visibleItems.map((item) => {
    const href = item.url || "#";
    const external = item.linkType === "external";
    const isCurrent = !external && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
    return <li key={`${item.label}-${href}`}><a className={`focus-ring block rounded-md px-4 py-3 text-sm font-semibold transition-colors ${isCurrent ? "bg-green-tint text-green" : "text-navy hover:bg-slate-100"} ${mobile ? "text-base" : ""}`} href={href} aria-current={isCurrent ? "page" : undefined} target={item.openInNewTab ? "_blank" : undefined} rel={external && item.openInNewTab ? "noreferrer" : undefined} onClick={() => setIsOpen(false)}>{item.label}</a></li>;
  });

  return <>
    <button type="button" className="focus-ring grid size-11 place-items-center rounded-lg border border-slate-200 text-navy hover:bg-slate-100 lg:hidden" aria-label="Open navigation menu" aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(true)}><Menu className="size-6" /></button>
    <nav className="hidden lg:block" aria-label="Primary navigation"><ul className="flex items-center gap-1">{links()}</ul></nav>
    {isOpen && <div className="fixed inset-0 z-50 lg:hidden"><button type="button" className="absolute inset-0 w-full bg-navy/45 backdrop-blur-[1px]" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} /><aside id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Mobile navigation" className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-white p-5 shadow-2xl"><div className="flex items-center justify-between border-b border-slate-200 pb-4"><span className="font-serif text-2xl text-navy">Menu</span><button type="button" className="focus-ring grid size-11 place-items-center rounded-lg border border-slate-200 text-navy hover:bg-slate-100" aria-label="Close navigation menu" onClick={() => setIsOpen(false)}><X className="size-6" /></button></div><nav className="mt-5" aria-label="Mobile primary navigation"><ul className="space-y-1">{links(true)}</ul></nav></aside></div>}
  </>;
}
