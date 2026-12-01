import Image from "next/image";

export default function MaintenancePage() {
  return <main className="maintenance-page relative"><Image src="/assets/images/under-maintenance.jpg" alt="Website under maintenance" fill priority className="maintenance-page__image" sizes="100vw" /></main>;
}
