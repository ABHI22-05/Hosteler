"use client";

import { useState } from "react";

const TRANSACTIONS = [
    { date: "Nov 12, 2024", name: "John Doe", unit: "Apt 4B – Skyline Towers", method: "Card (Ending 4242)", amount: "₹12,000", status: "Paid", initials: "JD", bg: "#dbeafe" },
    { date: "Nov 10, 2024", name: "Jane Smith", unit: "Apt 2A – Oakwood Estates", method: "Bank Transfer", amount: "₹9,500", status: "Pending", initials: "JS", bg: "#fce7f3" },
    { date: "Nov 05, 2024", name: "Robert Brown", unit: "Unit 12 – Urban Loft", method: "Cash / Offline", amount: "₹15,000", status: "Overdue", initials: "RB", bg: "#fee2e2" },
    { date: "Sep 28, 2024", name: "Alice White", unit: "Apt 3C – Skyline Towers", method: "Card (Ending 0091)", amount: "₹11,000", status: "Paid", initials: "AW", bg: "#dcfce7" },
    { date: "Oct 15, 2024", name: "Raj Malhotra", unit: "Suite 5B – Prestige View", method: "UPI", amount: "₹18,500", status: "Paid", initials: "RM", bg: "#fef3c7" },
    { date: "Oct 02, 2024", name: "Priya Iyer", unit: "Apt 1A – Green Residency", method: "Bank Transfer", amount: "₹8,200", status: "Pending", initials: "PI", bg: "#ede9fe" },
];

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
    Paid: { bg: "#dcfce7", text: "#15803d" },
    Pending: { bg: "#fef3c7", text: "#b45309" },
    Overdue: { bg: "#fee2e2", text: "#dc2626" },
};

const TABS = ["All Payments", "Paid", "Pending", "Overdue"];

export default function PaymentsPage() {
    const [tab, setTab] = useState("All Payments");
    const [page, setPage] = useState(1);

    const filtered = tab === "All Payments"
        ? TRANSACTIONS
        : TRANSACTIONS.filter(t => t.status === tab);

    return (
        <main className="dash-content">
            {/* Heading */}
            <div className="rm-page-head">
                <div>
                    <h1 className="rm-page-head__title">Payments & Invoices</h1>
                    <p className="rm-page-head__sub">Monitor revenue stream and manage tenant billing cycles.</p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button className="rm-export-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                        Export CSV
                    </button>
                    <button className="rm-export-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                        Record Offline Payment
                    </button>
                    <button className="rm-add-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                        Generate Invoice
                    </button>
                </div>
            </div>

            {/* Stat cards */}
            <div className="rt-stats-row">
                {[
                    { label: "Total Received", val: "₹42,850", sub: "+12.5% vs last month", subCls: "rt-stat-sub--green", icon: "💳", iconCls: "rt-stat-icon--blue" },
                    { label: "Pending Approvals", val: "₹3,120", sub: "6 invoices awaiting", subCls: "rt-stat-sub--orange", icon: "📋", iconCls: "rt-stat-icon--orange" },
                    { label: "Overdue Balance", val: "₹850", sub: "2 high priority alerts", subCls: "rt-stat-sub--orange", icon: "⚠️", iconCls: "rt-stat-icon--orange" },
                    { label: "Monthly Occupancy", val: "94%", sub: "Target: 95%", subCls: "", icon: "🏠", iconCls: "rt-stat-icon--green", pct: 94 },
                ].map(s => (
                    <div key={s.label} className="rt-stat-card">
                        <div className="rt-stat-card__top">
                            <span className="rt-stat-label">{s.label}</span>
                            <span className={`rt-stat-icon ${s.iconCls}`}>{s.icon}</span>
                        </div>
                        <p className="rt-stat-val">{s.val}</p>
                        <p className={`rt-stat-sub ${s.subCls}`}>{s.sub}</p>
                        {(s as any).pct !== undefined && (
                            <div className="rt-progress-bar"><div className="rt-progress-fill" style={{ width: `${(s as any).pct}%` }} /></div>
                        )}
                    </div>
                ))}
            </div>

            {/* Table card */}
            <div className="data-card" style={{ padding: 0 }}>
                {/* Tabs */}
                <div style={{ display: "flex", gap: 0, borderBottom: "1px solid var(--color-border)", padding: "0 20px", flexWrap: "wrap" }}>
                    {TABS.map(t => (
                        <button key={t} onClick={() => { setTab(t); setPage(1); }}
                            style={{
                                padding: "14px 16px", fontSize: 13, fontWeight: tab === t ? 700 : 500,
                                color: tab === t ? "var(--color-primary)" : "var(--color-text-muted)",
                                borderBottom: tab === t ? "2px solid var(--color-primary)" : "2px solid transparent",
                                background: "none", border: "none", cursor: "pointer",
                                marginBottom: -1, transition: "color 0.15s",
                            }}>
                            {t}
                            {t === "Pending" && <span style={{ background: "#fef3c7", color: "#b45309", borderRadius: 20, fontSize: 10, fontWeight: 600, padding: "1px 6px", marginLeft: 5 }}>6</span>}
                            {t === "Overdue" && <span style={{ background: "#fee2e2", color: "#dc2626", borderRadius: 20, fontSize: 10, fontWeight: 600, padding: "1px 6px", marginLeft: 5 }}>2</span>}
                        </button>
                    ))}
                </div>

                {/* Filters row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px", borderBottom: "1px solid var(--color-border)", flexWrap: "wrap", gap: 10 }}>
                    <div style={{ display: "flex", gap: 8 }}>
                        <select className="rm-select">
                            <option>Property: All</option><option>Skyline Towers</option><option>Oakwood Estates</option>
                        </select>
                        <select className="rm-select">
                            <option>Date Range: Oct 2024</option><option>Nov 2024</option><option>Dec 2024</option>
                        </select>
                    </div>
                    <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>Showing 1–{filtered.length} of {TRANSACTIONS.length} transactions</p>
                </div>

                {/* Table */}
                <div style={{ overflowX: "auto" }}>
                    <table className="rd-table">
                        <thead>
                            <tr>
                                {["DATE", "TENANT & PROPERTY", "METHOD", "AMOUNT", "STATUS", "ACTIONS"].map(h => (
                                    <th key={h}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(t => {
                                const sc = STATUS_COLORS[t.status];
                                return (
                                    <tr key={t.name + t.date}>
                                        <td style={{ fontSize: 13, color: "var(--color-text-muted)", whiteSpace: "nowrap" }}>{t.date}</td>
                                        <td>
                                            <div className="rd-name-cell">
                                                <div className="rd-avatar" style={{ background: t.bg }}>{t.initials}</div>
                                                <div>
                                                    <p className="rd-name">{t.name}</p>
                                                    <p className="rd-email">{t.unit}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{t.method}</td>
                                        <td style={{ fontWeight: 700, fontSize: 14 }}>{t.amount}</td>
                                        <td>
                                            <span className="rd-rent-badge" style={{ background: sc.bg, color: sc.text }}>● {t.status}</span>
                                        </td>
                                        <td>
                                            {t.status === "Pending" && <button className="rt-remind-btn">Send Reminder</button>}
                                            {t.status === "Overdue" && <button className="rm-add-btn" style={{ padding: "6px 14px", fontSize: 12 }}>Take Action</button>}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="rd-pagination">
                    <p className="rd-pagination__info">Showing 1 to {filtered.length} of {TRANSACTIONS.length} results</p>
                    <div className="rd-pagination__pages">
                        <button className="rd-pg-btn">Previous</button>
                        {[1, 2, 3].map(p => (
                            <button key={p} className={`rd-pg-btn${page === p ? " is-active" : ""}`} onClick={() => setPage(p)}>{p}</button>
                        ))}
                        <button className="rd-pg-btn">Next</button>
                    </div>
                </div>
            </div>

            {/* Bottom two cards */}
            <div className="rt-two-col">
                <div className="data-card" style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><circle cx="12" cy="12" r="9" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                    </div>
                    <div>
                        <p style={{ fontWeight: 700, fontSize: 14 }}>Recurring Invoices</p>
                        <p style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 4 }}>There are 12 automated invoices scheduled for generation on Nov 1st.</p>
                        <button style={{ background: "none", border: "none", color: "var(--color-primary)", fontWeight: 600, fontSize: 13, cursor: "pointer", marginTop: 8, padding: 0 }}>View Schedule →</button>
                    </div>
                </div>
                <div className="data-card" style={{ background: "#1e293b" }}>
                    <p style={{ fontWeight: 700, fontSize: 15, color: "white", marginBottom: 6 }}>Need help with payments?</p>
                    <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 16 }}>Chat with our support about merchant integrations.</p>
                    <button style={{ background: "white", color: "#1e293b", border: "none", borderRadius: 9, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Contact Support</button>
                </div>
            </div>
        </main>
    );
}
