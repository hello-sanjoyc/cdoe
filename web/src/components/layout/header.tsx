import { Brand } from "@/components/layout/brand";
import { Navbar } from "@/components/layout/navbar";
import { Topbar } from "@/components/layout/topbar";
import type { NavigationItem, SiteSettings } from "@/lib/api/strapi";

const defaultNavigation: NavigationItem[] = [
  { label: "Home", url: "/", sortOrder: 1 }, { label: "Programmes", url: "/programmes", sortOrder: 2 },
  { label: "Notices", url: "/notices", sortOrder: 3 }, { label: "HEI Informations", url: "/hei-informations", sortOrder: 4 },
  { label: "Contact", url: "/contact", sortOrder: 5 },
];

type HeaderProps = { settings?: SiteSettings | null; navigation?: NavigationItem[] | null };

export function Header({ settings, navigation }: HeaderProps) {
  const institution = settings?.institution;
  const contact = settings?.contact;
  return <header>
    <Topbar phone={contact?.studentHelpPhone ?? "+91 78109 22456"} email={contact?.studentHelpEmail ?? "studentsupport@dde.buruniv.ac.in"} />
    <div className="border-b border-slate-200 bg-white"><div className="site-container flex items-center justify-between gap-5 py-5">
      <Brand name={institution?.fullName ?? "Centre for Distance & Online Education"} university={institution?.universityName ?? "The University of Burdwan"} logo={settings?.branding?.primaryLogo} />
      <Navbar items={navigation?.length ? navigation : defaultNavigation} />
    </div></div>
  </header>;
}
