import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { DocumentCatalogue } from "@/components/pages/document-catalogue";
import { notices } from "@/lib/content";

export const metadata: Metadata = { title: "Notices | CDOE" };

export default function NoticesPage() {
  return <><PageHeading title="Notices and circulars" description="Browse official notices and circulars, then download the supporting document directly." backgroundImage="/assets/images/page-headings/notices-heading.webp" /><DocumentCatalogue documents={notices} kind="Notices" /></>;
}
