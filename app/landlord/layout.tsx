"use client";

import { useState } from "react";
import Sidebar from "@/components/landlord/Sidebar";

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className={`dash-layout${collapsed ? " dash-layout--collapsed" : ""}`}>
            <Sidebar
                isOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
                collapsed={collapsed}
                onToggleCollapse={() => setCollapsed(v => !v)}
            />
            <div className="dash-main">
                {/* Mobile top bar */}
                <div className="dash-mobile-bar">
                    <button
                        className="dash-hamburger"
                        onClick={() => setMobileOpen(v => !v)}
                        aria-label="Open menu"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                    <span className="dash-mobile-bar__title">Hosteler</span>
                </div>
                <div className="dash-page-wrap">
                    {children}
                </div>
            </div>
        </div>
    );
}
