import { Mail, Phone } from "lucide-react";

type TopbarProps = {
    phone: string;
    email: string;
    studentLoginUrl?: string;
    staffLoginUrl?: string;
};

export function Topbar({
    phone,
    email,
    studentLoginUrl = "/student-login",
    staffLoginUrl = "/staff-login",
}: TopbarProps) {
    return (
        <div className="bg-saffron text-sm font-medium text-white">
            <div className="site-container flex min-h-11 flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2">
                <address className="flex flex-wrap items-center gap-x-5 gap-y-2 not-italic">
                    <a
                        className="header-link inline-flex items-center gap-2"
                        href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    >
                        <Phone aria-hidden="true" className="size-3.5" />
                        <span>{phone}</span>
                    </a>
                    <span className="hidden h-4 w-px bg-white/40 sm:block" />
                    <a
                        className="header-link inline-flex items-center gap-2"
                        href={`mailto:${email}`}
                    >
                        <Mail aria-hidden="true" className="size-3.5" />
                        <span>{email}</span>
                    </a>
                </address>
                <nav
                    aria-label="Account links"
                    className="flex items-center gap-5 whitespace-nowrap"
                >
                    <a className="header-link" href={studentLoginUrl}>
                        Student Login
                    </a>
                    <span className="h-4 w-px bg-white/40" />
                    <a className="header-link" href={staffLoginUrl}>
                        Staff Login
                    </a>
                </nav>
            </div>
        </div>
    );
}
