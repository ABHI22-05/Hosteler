"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
    DashboardIcon, RoomIcon, ResidentsIcon, RentTrackerIcon,
    ReportsIcon, SearchIcon, BellIcon, SettingsIcon, LogoutIcon,
} from "./DashboardIcons";

const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: <DashboardIcon />, href: "/landlord" },
    { id: "rooms", label: "Room Management", icon: <RoomIcon />, href: "/landlord/rooms" },
    { id: "residents", label: "Residents", icon: <ResidentsIcon />, href: "/landlord/residents" },
    { id: "rent-tracker", label: "Rent Tracker", icon: <RentTrackerIcon />, href: "/landlord/rent-tracker" },
    { id: "payments", label: "Payments", icon: <ReportsIcon />, href: "/landlord/payments" },
];

const USER = {
    name: "Rajesh Kumar",
    email: "rajesh@hosteler.com",
    initials: "RK",
    role: "Premium Owner",
    gradient: "linear-gradient(135deg,#60a5fa,#1d4ed8)",
};

const NOTIFICATIONS = [
    { emoji: "💰", title: "Room 302 rent paid", time: "2 min ago" },
    { emoji: "🔧", title: "Maintenance: Room 201-B", time: "1 hr ago" },
    { emoji: "👤", title: "New resident: Anjali Singh", time: "3 hrs ago" },
    { emoji: "📅", title: "Lease expiry: Room 105-A", time: "Yesterday" },
];

export interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    collapsed: boolean;
    onToggleCollapse: () => void;
}

export default function Sidebar({ isOpen, onClose, collapsed, onToggleCollapse }: SidebarProps) {
    const pathname = usePathname();
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const notifRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);

    const isActive = (href: string) =>
        href === "/landlord" ? pathname === "/landlord" : pathname.startsWith(href);

    const closeDropdowns = () => { setNotifOpen(false); setProfileOpen(false); };

    /* Click-outside to close dropdowns */
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <>
            {/* Mobile overlay */}
            <div
                className={`sb-overlay${isOpen ? " is-active" : ""}`}
                onClick={() => { onClose(); closeDropdowns(); }}
                aria-hidden="true"
            />

            <aside
                className={`sb${collapsed ? " sb--collapsed" : ""}${isOpen ? " sb--mobile-open" : ""}`}
                aria-label="Main navigation"
            >
                {/* ─── Brand ─── */}
                <div className="sb-brand">
                    {!collapsed && (
                        <div className="sb-brand__logo">
                            <svg width="20" height="20" viewBox="0 0 36 36" fill="none">
                                <path d="M6 10h8v8H6zM6 20h8v8H6zM22 10h8v8h-8z" fill="white" opacity="0.95" />
                                <path d="M22 20h8v8h-8z" fill="white" opacity="0.4" />
                            </svg>
                        </div>
                    )}
                    {!collapsed && (
                        <div className="sb-brand__text">
                            <p className="sb-brand__name">Hosteler</p>
                            <p className="sb-brand__sub">Property Manager</p>
                        </div>
                    )}
                    <button
                        className="sb-collapse-btn"
                        onClick={onToggleCollapse}
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            {collapsed ? <polyline points="9 18 15 12 9 6" /> : <polyline points="15 18 9 12 15 6" />}
                        </svg>
                    </button>
                </div>

                {/* ─── Toolbar (expanded) ─── */}
                {!collapsed && (
                    <div className="sb-toolbar">
                        <div className="sb-search">
                            <span className="sb-search__icon"><SearchIcon size={13} /></span>
                            <input className="sb-search__input" type="search" placeholder="Search..." aria-label="Search" />
                        </div>

                        {/* Notifications */}
                        <div className="sb-toolbar__rel" ref={notifRef}>
                            <button
                                id="sb-notif-btn"
                                className={`sb-icon-btn${notifOpen ? " is-active" : ""}`}
                                aria-label="Notifications"
                                onClick={() => { setNotifOpen(v => !v); setProfileOpen(false); }}
                            >
                                <BellIcon size={15} />
                                <span className="sb-notif-dot" />
                            </button>

                            {notifOpen && (
                                <div className="sb-dropdown sb-notif-dropdown" role="menu" aria-label="Notifications">
                                    <div className="sb-notif-header">
                                        <p className="sb-dropdown__heading" style={{ border: "none", padding: "0" }}>Notifications</p>
                                        <span className="sb-notif-count">{NOTIFICATIONS.length} new</span>
                                    </div>
                                    <div className="sb-notif-list">
                                        {NOTIFICATIONS.map(n => (
                                            <button key={n.title} className="sb-dropdown__item sb-notif-item" role="menuitem">
                                                <span className="sb-dropdown__emoji">{n.emoji}</span>
                                                <div>
                                                    <p className="sb-dropdown__item-title">{n.title}</p>
                                                    <p className="sb-dropdown__item-time">{n.time}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    <button className="sb-notif-footer">Mark all as read</button>
                                </div>
                            )}
                        </div>

                        {/* Settings */}
                        <button className="sb-icon-btn" aria-label="Settings">
                            <SettingsIcon size={15} />
                        </button>
                    </div>
                )}

                {/* ─── Collapsed: icon column ─── */}
                {collapsed && (
                    <div className="sb-toolbar sb-toolbar--col">
                        <button className="sb-icon-btn" aria-label="Search" title="Search"><SearchIcon size={15} /></button>
                        <div className="sb-toolbar__rel" ref={notifRef} style={{ position: "relative" }}>
                            <button
                                className={`sb-icon-btn${notifOpen ? " is-active" : ""}`}
                                aria-label="Notifications" title="Notifications"
                                onClick={() => setNotifOpen(v => !v)}
                            >
                                <BellIcon size={15} />
                                <span className="sb-notif-dot" />
                            </button>
                            {notifOpen && (
                                <div className="sb-dropdown sb-notif-dropdown" style={{ left: "calc(100% + 8px)", top: 0, bottom: "auto" }}>
                                    <div className="sb-notif-header">
                                        <p className="sb-dropdown__heading" style={{ border: "none", padding: "0" }}>Notifications</p>
                                        <span className="sb-notif-count">{NOTIFICATIONS.length}</span>
                                    </div>
                                    <div className="sb-notif-list">
                                        {NOTIFICATIONS.map(n => (
                                            <div key={n.title} className="sb-dropdown__item">
                                                <span className="sb-dropdown__emoji">{n.emoji}</span>
                                                <div>
                                                    <p className="sb-dropdown__item-title">{n.title}</p>
                                                    <p className="sb-dropdown__item-time">{n.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        <button className="sb-icon-btn" aria-label="Settings" title="Settings"><SettingsIcon size={15} /></button>
                    </div>
                )}

                <div className="sb-divider" />

                {/* ─── Navigation ─── */}
                <nav className="sb-nav">
                    {!collapsed && <p className="sb-nav__label">Main Menu</p>}
                    {NAV_ITEMS.map(item => (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={`sb-nav-item${isActive(item.href) ? " is-active" : ""}${collapsed ? " sb-nav-item--icon" : ""}`}
                            onClick={onClose}
                            title={collapsed ? item.label : undefined}
                        >
                            <span className="sb-nav-item__icon">{item.icon}</span>
                            {!collapsed && <span className="sb-nav-item__label">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                {/* ─── User profile footer ─── */}
                <div className="sb-footer">
                    <div className="sb-footer__rel" ref={profileRef}>
                        <button
                            className={`sb-user-btn${collapsed ? " sb-user-btn--icon" : ""}`}
                            onClick={() => { setProfileOpen(v => !v); setNotifOpen(false); }}
                            aria-label="Profile menu"
                        >
                            <div className="sb-avatar" style={{ background: USER.gradient }}>{USER.initials}</div>
                            {!collapsed && (
                                <>
                                    <div className="sb-user-info">
                                        <p className="sb-user-info__name">{USER.name}</p>
                                        <p className="sb-user-info__role">{USER.role}</p>
                                    </div>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, color: "var(--color-text-faint)" }}>
                                        <polyline points={profileOpen ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                                    </svg>
                                </>
                            )}
                        </button>

                        {profileOpen && (
                            <div className={`sb-dropdown${collapsed ? " sb-dropdown--right" : " sb-dropdown--up"}`}>
                                <div className="sb-dropdown__profile-head">
                                    <div className="sb-avatar sb-avatar--lg" style={{ background: USER.gradient }}>{USER.initials}</div>
                                    <div>
                                        <p className="sb-dropdown__name">{USER.name}</p>
                                        <p className="sb-dropdown__email">{USER.email}</p>
                                        <span className="sb-dropdown__badge">{USER.role}</span>
                                    </div>
                                </div>
                                <div className="sb-dropdown__body">
                                    <button className="sb-dropdown__action"><span>👤</span> My Profile</button>
                                    <button className="sb-dropdown__action"><span>⚙️</span> Account Settings</button>
                                    <div className="sb-dropdown__divider" />
                                    <button className="sb-dropdown__action sb-dropdown__action--danger">
                                        <LogoutIcon size={14} /> Sign Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
}

