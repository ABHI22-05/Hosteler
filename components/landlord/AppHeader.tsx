"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavLink { label: string; href: string; }
export interface AppUser { name: string; email: string; initials: string; role: string; avatarBg?: string; }

interface AppHeaderProps {
    brand: string;
    navLinks: NavLink[];
    user: AppUser;
    onMenuClick: () => void;
    searchPlaceholder?: string;
}

export default function AppHeader({ brand, navLinks, user, onMenuClick, searchPlaceholder = "Search..." }: AppHeaderProps) {
    const pathname = usePathname();
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handler(e: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
        }
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    function isActive(href: string) {
        if (href === "/landlord" || href === "/resident") return pathname === href;
        return pathname.startsWith(href);
    }

    return (
        <header className="app-header">
            {/* Left: hamburger + brand */}
            <div className="app-header__left">
                <button className="app-header__hamburger" onClick={onMenuClick} aria-label="Open menu">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                </button>
                <div className="app-header__brand">
                    <div className="app-header__brand-icon">
                        <svg width="18" height="18" viewBox="0 0 36 36" fill="none">
                            <path d="M6 10h8v8H6zM6 20h8v8H6zM22 10h8v8h-8z" fill="white" opacity="0.9" />
                            <path d="M22 20h8v8h-8z" fill="white" opacity="0.45" />
                        </svg>
                    </div>
                    <span className="app-header__brand-name">{brand}</span>
                </div>
            </div>

            {/* Center nav links */}
            <nav className="app-header__nav" aria-label="Main navigation">
                {navLinks.map(link => (
                    <Link key={link.href} href={link.href}
                        className={`app-header__nav-link${isActive(link.href) ? " is-active" : ""}`}>
                        {link.label}
                    </Link>
                ))}
            </nav>

            {/* Right: search + icons + profile */}
            <div className="app-header__right">
                <div className="app-header__search">
                    <svg className="app-header__search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input type="search" className="app-header__search-input" placeholder={searchPlaceholder} aria-label="Search" />
                </div>

                <button className="app-header__icon-btn" aria-label="Notifications">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="app-header__notif-dot" />
                </button>

                <button className="app-header__icon-btn" aria-label="Settings">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                </button>

                {/* Profile dropdown */}
                <div className="app-header__profile" ref={profileRef}>
                    <button className="app-header__avatar"
                        style={{ background: user.avatarBg ?? "linear-gradient(135deg,#60a5fa,#1d4ed8)" }}
                        onClick={() => setProfileOpen(v => !v)} aria-label="Profile menu">
                        {user.initials}
                    </button>
                    {profileOpen && (
                        <div className="app-header__dropdown">
                            <div className="app-header__dropdown-head">
                                <div className="app-header__dropdown-avatar"
                                    style={{ background: user.avatarBg ?? "linear-gradient(135deg,#60a5fa,#1d4ed8)" }}>
                                    {user.initials}
                                </div>
                                <div>
                                    <p className="app-header__dropdown-name">{user.name}</p>
                                    <p className="app-header__dropdown-email">{user.email}</p>
                                    <span className="app-header__dropdown-role">{user.role}</span>
                                </div>
                            </div>
                            <div className="app-header__dropdown-body">
                                {[
                                    { icon: "👤", label: "My Profile" },
                                    { icon: "⚙️", label: "Account Settings" },
                                    { icon: "🔔", label: "Notifications" },
                                ].map(item => (
                                    <button key={item.label} className="app-header__dropdown-item">
                                        <span>{item.icon}</span>{item.label}
                                    </button>
                                ))}
                                <div className="app-header__dropdown-divider" />
                                <button className="app-header__dropdown-item app-header__dropdown-item--danger">
                                    <span>🚪</span>Sign Out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
