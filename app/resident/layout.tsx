"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const NAV_LINKS = [
    { label: "Dashboard", href: "/resident", icon: "🏠" },
    { label: "Payments", href: "/resident/payments", icon: "💳" },
    { label: "Maintenance", href: "/resident/maintenance", icon: "🔧" },
    { label: "Community", href: "/resident/community", icon: "👥" },
];

const USER = {
    name: "Alex Johnson",
    email: "alex@resident.com",
    initials: "AJ",
    role: "Resident · Room 402",
    avatarBg: "linear-gradient(135deg,#a78bfa,#7c3aed)",
};

function ResidentHeader() {
    const pathname = usePathname();
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(e.target as Node))
                setProfileOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const isActive = (href: string) =>
        href === "/resident" ? pathname === "/resident" : pathname.startsWith(href);

    return (
        <header className="rph-header">
            {/* Brand */}
            <div className="rph-brand">
                <div className="rph-brand__icon">
                    <svg width="16" height="16" viewBox="0 0 36 36" fill="none">
                        <path d="M6 10h8v8H6zM6 20h8v8H6zM22 10h8v8h-8z" fill="white" opacity="0.95" />
                        <path d="M22 20h8v8h-8z" fill="white" opacity="0.4" />
                    </svg>
                </div>
                <span className="rph-brand__name">Hosteler</span>
                <span className="rph-brand__sep">|</span>
                <span className="rph-brand__sub">Resident</span>
            </div>

            {/* Desktop nav tabs */}
            <nav className="rph-nav" aria-label="Resident navigation">
                {NAV_LINKS.map(link => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`rph-nav__link${isActive(link.href) ? " is-active" : ""}`}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>

            {/* Right side */}
            <div className="rph-right">
                {/* Search */}
                <div className="rph-search">
                    <svg className="rph-search__icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input type="search" className="rph-search__input" placeholder="Search…" aria-label="Search" />
                </div>

                {/* Bell */}
                <button className="rph-icon-btn" aria-label="Notifications">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="rph-notif-dot" />
                </button>

                {/* Avatar + dropdown */}
                <div className="rph-profile" ref={profileRef}>
                    <button
                        className="rph-avatar"
                        style={{ background: USER.avatarBg }}
                        onClick={() => setProfileOpen(v => !v)}
                        aria-label="Profile menu"
                    >
                        {USER.initials}
                    </button>
                    {profileOpen && (
                        <div className="rph-dropdown">
                            <div className="rph-dropdown__head">
                                <div className="rph-dropdown__avatar" style={{ background: USER.avatarBg }}>
                                    {USER.initials}
                                </div>
                                <div>
                                    <p className="rph-dropdown__name">{USER.name}</p>
                                    <p className="rph-dropdown__email">{USER.email}</p>
                                    <span className="rph-dropdown__role">{USER.role}</span>
                                </div>
                            </div>
                            <div className="rph-dropdown__body">
                                <button className="rph-dropdown__item"><span>👤</span> My Profile</button>
                                <button className="rph-dropdown__item"><span>⚙️</span> Settings</button>
                                <div className="rph-dropdown__divider" />
                                <button className="rph-dropdown__item rph-dropdown__item--danger"><span>🚪</span> Sign Out</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

function ResidentBottomNav() {
    const pathname = usePathname();
    const isActive = (href: string) =>
        href === "/resident" ? pathname === "/resident" : pathname.startsWith(href);

    return (
        <nav className="rph-bottom-nav" aria-label="Mobile navigation">
            {NAV_LINKS.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={`rph-bottom-nav__item${isActive(link.href) ? " is-active" : ""}`}
                >
                    <span className="rph-bottom-nav__icon">{link.icon}</span>
                    <span className="rph-bottom-nav__label">{link.label}</span>
                </Link>
            ))}
        </nav>
    );
}

export default function ResidentLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="rph-layout">
            <ResidentHeader />
            <main className="rph-main">
                <div className="rph-page-wrap">
                    {children}
                </div>
            </main>
            <ResidentBottomNav />
        </div>
    );
}
