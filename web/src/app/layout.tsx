import type { Metadata } from "next";
import { Playfair_Display, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
    variable: "--font-roboto",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    display: "swap",
});

const playfairDisplay = Playfair_Display({
    variable: "--font-playfair",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    style: ["normal", "italic"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Centre for Distance & Online Education | The University of Burdwan",
    description:
        "Official website of the Centre for Distance & Online Education, The University of Burdwan.",
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            {
                url: "/favicon-16x16.png",
                type: "image/png",
                sizes: "16x16",
            },
            {
                url: "/favicon-32x32.png",
                type: "image/png",
                sizes: "32x32",
            },
        ],
        apple: [
            {
                url: "/apple-touch-icon.png",
                type: "image/png",
            },
        ],
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${roboto.variable} ${playfairDisplay.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
