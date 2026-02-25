"use client";

import { useState } from "react";

const TRANSACTIONS = [
    { date: "Nov 1, 2024", desc: "Monthly Rent – November", amount: "₹12,500", method: "Auto-Pay (UPI)", status: "Paid", id: "TXN-00419" },
    { date: "Oct 1, 2024", desc: "Monthly Rent – October", amount: "₹12,500", method: "Auto-Pay (UPI)", status: "Paid", id: "TXN-00392" },
    { date: "Sep 5, 2024", desc: "Damage Deposit", amount: "₹2,000", method: "Bank Transfer", status: "Paid", id: "TXN-00348" },
    { date: "Dec 1, 2024", desc: "Monthly Rent – December", amount: "₹12,500", method: "Auto-Pay (UPI)", status: "Upcoming", id: "TXN-00441" },
];

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
    Paid: { bg: "#dcfce7", color: "#15803d" },
    Upcoming: { bg: "#eff6ff", color: "#2563eb" },
    Overdue: { bg: "#fee2e2", color: "#dc2626" },
};

export default function ResidentPaymentsPage() {
    const [tab, setTab] = useState("All");
    const shown = tab === "All" ? TRANSACTIONS : TRANSACTIONS.filter(t => t.status === tab);

    return (
        <div className="rp-page">
            {/* Header */}
            <div className="rp-page-head">
                <div>
                    <h1 className="rp-welcome__title">My Payments</h1>
                    <p className="rp-welcome__sub">Track your rent payments and transaction history.</p>
                </div>
                <button className="rp-primary-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    Pay Now
                </button>
            </div>

            {/* Stat cards */}
            <div className="rp-stat-row">
                <div className="rp-stat-card">
                    <p className="rp-stat-card__label">Current Balance</p>
                    <p className="rp-stat-card__val">₹12,500</p>
                    <span className="rp-stat-card__badge rp-stat-card__badge--orange">Due Dec 1</span>
                </div>
                <div className="rp-stat-card">
                    <p className="rp-stat-card__label">Total Paid (2024)</p>
                    <p className="rp-stat-card__val" style={{ color: "#16a34a" }}>₹1,37,000</p>
                    <p className="rp-stat-card__hint">11 payments on time</p>
                </div>
                <div className="rp-stat-card">
                    <p className="rp-stat-card__label">Next Auto-Pay</p>
                    <p className="rp-stat-card__val">Dec 1, 2024</p>
                    <span className="rp-stat-card__badge" style={{ background: "#eff6ff", color: "#2563eb" }}>Auto-Pay ON</span>
                </div>
            </div>

            {/* Table card */}
            <div className="rp-card" style={{ padding: 0 }}>
                {/* Tab bar */}
                <div className="rp-tab-bar">
                    {["All", "Paid", "Upcoming"].map(t => (
                        <button
                            key={t}
                            className={`rp-tab${tab === t ? " is-active" : ""}`}
                            onClick={() => setTab(t)}
                        >{t}</button>
                    ))}
                </div>

                {/* Scrollable table */}
                <div className="rp-table-scroll">
                    <table className="rp-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th className="rp-table__hide-sm">Method</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {shown.map(t => {
                                const sc = STATUS_STYLE[t.status] ?? { bg: "#f1f5f9", color: "#64748b" };
                                return (
                                    <tr key={t.id}>
                                        <td className="rp-table__date">{t.date}</td>
                                        <td>
                                            <p className="rp-table__desc">{t.desc}</p>
                                            <p className="rp-table__sub">{t.id}</p>
                                        </td>
                                        <td className="rp-table__muted rp-table__hide-sm">{t.method}</td>
                                        <td className="rp-table__amount">{t.amount}</td>
                                        <td>
                                            <span className="rp-badge" style={{ background: sc.bg, color: sc.color }}>● {t.status}</span>
                                        </td>
                                        <td>
                                            {t.status === "Paid" && (
                                                <button className="rp-dl-btn" aria-label="Download receipt">
                                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
