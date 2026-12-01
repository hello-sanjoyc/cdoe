import type { Homepage, RichTextBlock } from "@/lib/api/strapi";
import { ScrollReveal } from "@/components/common/scroll-reveal";

const fallback = {
  eyebrow: "About",
  heading: "Centre for Distance & Online Education",
  description: "Centre for Distance & Online Education, in accordance with the suggestion of the Distance Education Council, was established in 1994. It was the first of its kind in West Bengal and has evolved into a well-equipped centre at the Golapbag Campus.",
};

function textFromBlock(block: RichTextBlock): string {
  return block.text ?? block.children?.map(textFromBlock).join("") ?? "";
}

export function About({ about }: { about?: Homepage["About"] }) {
  const content = about?.isActive === false ? undefined : about;
  const paragraphs = content?.description
    ?.map(textFromBlock)
    .filter(Boolean) ?? [fallback.description];

  return <section className="bg-off-white py-16 sm:py-20"><ScrollReveal className="site-container max-w-4xl"><p className="text-sm font-bold tracking-widest text-green uppercase">{content?.eyebrow ?? fallback.eyebrow}</p><h2 className="mt-3 font-serif text-4xl tracking-tight text-navy">{content?.heading ?? fallback.heading}</h2>{paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph}`} className="mt-6 text-lg leading-8 text-slate-700">{paragraph}</p>)}</ScrollReveal></section>;
}
