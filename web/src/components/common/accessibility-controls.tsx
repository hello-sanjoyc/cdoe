"use client";

import { Accessibility, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

type Preferences = { textSize: number; contrast: boolean; grayscale: boolean; underline: boolean };
const defaults: Preferences = { textSize: 100, contrast: false, grayscale: false, underline: false };

export function AccessibilityControls() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Preferences>(() => {
    if (typeof window === "undefined") return defaults;
    try { return { ...defaults, ...JSON.parse(localStorage.getItem("cdoe-accessibility") ?? "{}") }; } catch { return defaults; }
  });
  useEffect(() => { const root = document.documentElement; root.style.fontSize = `${prefs.textSize}%`; root.dataset.highContrast = String(prefs.contrast); root.dataset.grayscale = String(prefs.grayscale); root.dataset.underlineLinks = String(prefs.underline); localStorage.setItem("cdoe-accessibility", JSON.stringify(prefs)); }, [prefs]);
  const update = (change: Partial<Preferences>) => setPrefs({ ...prefs, ...change });
  return <><div className="fixed bottom-5 left-5 z-40">{open && <section className="mb-3 w-72 rounded-xl border border-slate-300 bg-white p-4 shadow-xl" aria-label="Accessibility options"><h2 className="font-serif text-lg text-navy">Accessibility options</h2><div className="mt-3 grid grid-cols-2 gap-2 text-sm"><button className="control-button" onClick={() => update({ textSize: Math.min(120, prefs.textSize + 10) })}>Increase text</button><button className="control-button" onClick={() => update({ textSize: Math.max(90, prefs.textSize - 10) })}>Decrease text</button><button className="control-button" aria-pressed={prefs.contrast} onClick={() => update({ contrast: !prefs.contrast })}>High contrast</button><button className="control-button" aria-pressed={prefs.grayscale} onClick={() => update({ grayscale: !prefs.grayscale })}>Grayscale</button><button className="control-button" aria-pressed={prefs.underline} onClick={() => update({ underline: !prefs.underline })}>Underline links</button><button className="control-button" onClick={() => setPrefs(defaults)}>Reset settings</button></div></section>}<button className="focus-ring flex min-h-11 items-center gap-2 rounded-full bg-green px-4 font-semibold text-white shadow-lg" onClick={() => setOpen(!open)} aria-expanded={open}><Accessibility className="size-5" /> Accessibility</button></div><button className="focus-ring fixed right-5 bottom-5 grid size-11 place-items-center rounded-full border border-slate-400/60 bg-navy text-white shadow-lg" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ChevronUp /></button></>;
}
