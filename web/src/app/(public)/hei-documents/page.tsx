import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { DocumentCatalogue } from "@/components/pages/document-catalogue";
import { heiDocuments } from "@/lib/content";

export const metadata: Metadata = { title: "HEI Informations | CDOE" };

export default function HeiDocumentsPage() {
  return <><PageHeading title="HEI Informations" description="Browse and download documents published for the Higher Education Institution." backgroundImage="/assets/images/page-headings/hei-documents-heading.webp" /><DocumentCatalogue documents={heiDocuments} kind="HEI Informations" /></>;
}
