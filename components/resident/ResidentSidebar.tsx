"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    {
        id: "dashboard", label: "Dashboard", href: "/resident",
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
    },
    {
        id: "unit", label: "My Unit", href: "/resident/unit",
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9V20h18V9L12 3 3 9z" /><rect x="9" y="13" width="6" height="7" /></svg>,
    },
    {
        id: "transactions", label: "Transactions", href: "/resident/payments",
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 9h20" /></svg>,
    },
    {
        id: "maintenance", label: "Service Requests", href: "/resident/maintenance",
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
    },
    {
        id: "lease", label: "Lease Documents", href: "/resident/lease",
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>,
    },
    {
        id: "community", label: "Community", href: "/resident/community",
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    },
];

interface ResidentSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ResidentSidebar({ isOpen, onClose }: ResidentSidebarProps) {
    const pathname = usePathname();
    function isActive(href: string) {
        return href === "/resident" ? pathname === "/resident" : pathname.startsWith(href);
    }
    return (
        <>
            <div className={`sidebar-overlay${isOpen ? " is-active" : ""}`} onClick={onClose} aria-hidden="true" />
            <aside className={`rp-sidebar${isOpen ? " is-open" : ""}`} aria-label="Resident navigation">
                <nav className="rp-sidebar__nav">
                    <p className="rp-sidebar__label">Resident Menu</p>
                    {NAV_ITEMS.map(item => (
                        <Link key={item.id} href={item.href}
                            className={`rp-nav-item${isActive(item.href) ? " is-active" : ""}`}
                            onClick={onClose}>
                            <span className="rp-nav-item__icon">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Building Support Card */}
                <div className="rp-support-card">
                    <p className="rp-support-card__title">Building Support</p>
                    <p className="rp-support-card__sub">Available 24/7 for emergencies.</p>
                    <button className="rp-support-card__btn">Call Concierge</button>
                </div>
            </aside>
        </>
    );
}
