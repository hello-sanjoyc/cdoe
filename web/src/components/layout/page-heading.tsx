import Link from "next/link";
import Image from "next/image";

export function PageHeading({
    title,
    description,
    backgroundImage,
}: {
    title: string;
    description: string;
    backgroundImage?: string;
}) {
    return (
        <section className="relative isolate overflow-hidden bg-[#0b481e] py-16 text-white sm:py-20">
            {backgroundImage && (
                <Image
                    src={backgroundImage}
                    alt=""
                    aria-hidden="true"
                    fill
                    className="absolute inset-0 -z-20 size-full object-cover"
                    sizes="100vw"
                />
            )}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b481e]/95 via-[#1e6e2a]/88 to-[#86b54a]/50" />
            <div className="site-container">
                <nav
                    aria-label="Breadcrumb"
                    className="text-base text-white/75"
                >
                    <ol className="flex gap-2">
                        <li>
                            <Link
                                href="/"
                                className="underline underline-offset-2 hover:text-white"
                            >
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page">{title}</li>
                    </ol>
                </nav>
                <h1 className="mt-6 font-serif text-5xl tracking-tight sm:text-6xl">
                    {title}
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-9 text-white/85">
                    {description}
                </p>
            </div>
        </section>
    );
}
