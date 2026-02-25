"use client";

import { useState } from "react";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
type TenantStatus = "Paid" | "Overdue" | "Partial";

interface TenantEntry {
    id: string; name: string; room: string; initials: string;
    gradientFrom: string; gradientTo: string;
    amount: string; amountNum: number;
    status: TenantStatus; overdueDays?: number; paidDate?: string; method?: string;
    history: { month: string; amount: string; status: TenantStatus; date: string; note?: string }[];
}

/* ─────────────────────────────────────────────
   MOCK DATA
───────────────────────────────────────────── */
const TENANTS: TenantEntry[] = [
    {
        id: "t1", name: "Alex Thompson", room: "101-A", initials: "AT", gradientFrom: "#60a5fa", gradientTo: "#2563eb",
        amount: "₹4,500", amountNum: 4500, status: "Paid", paidDate: "Nov 1", method: "UPI",
        history: [
            { month: "Nov 2024", amount: "₹8,500", status: "Paid", date: "Nov 1" },
            { month: "Oct 2024", amount: "₹8,500", status: "Paid", date: "Oct 2" },
            { month: "Sep 2024", amount: "₹8,500", status: "Paid", date: "Sep 1" },
            { month: "Aug 2024", amount: "₹8,500", status: "Paid", date: "Aug 3" },
        ]
    },
    {
        id: "t2", name: "Ravi Patel", room: "210-B", initials: "RP", gradientFrom: "#f472b6", gradientTo: "#9333ea",
        amount: "₹3,200", amountNum: 3200, status: "Overdue", overdueDays: 7,
        history: [
            { month: "Nov 2024", amount: "₹5,500", status: "Overdue", date: "—", note: "No payment received" },
            { month: "Oct 2024", amount: "₹5,500", status: "Overdue", date: "—", note: "No payment received" },
            { month: "Sep 2024", amount: "₹5,500", status: "Paid", date: "Sep 4" },
        ]
    },
    {
        id: "t3", name: "David Chen", room: "105-A", initials: "DC", gradientFrom: "#4ade80", gradientTo: "#16a34a",
        amount: "₹4,500", amountNum: 4500, status: "Partial", overdueDays: 1,
        history: [
            { month: "Nov 2024", amount: "₹2,250", status: "Partial", date: "Nov 3", note: "50% paid" },
            { month: "Oct 2024", amount: "₹4,500", status: "Paid", date: "Oct 1" },
            { month: "Sep 2024", amount: "₹4,500", status: "Paid", date: "Sep 2" },
        ]
    },
    {
        id: "t4", name: "Anju George", room: "307-C", initials: "AG", gradientFrom: "#fb923c", gradientTo: "#ea580c",
        amount: "₹5,800", amountNum: 5800, status: "Overdue", overdueDays: 14,
        history: [
            { month: "Nov 2024", amount: "₹5,800", status: "Overdue", date: "—", note: "No payment received" },
            { month: "Oct 2024", amount: "₹5,800", status: "Paid", date: "Oct 6" },
            { month: "Sep 2024", amount: "₹5,800", status: "Paid", date: "Sep 5" },
        ]
    },
    {
        id: "t5", name: "Sarah Jenkins", room: "205-C", initials: "SJ", gradientFrom: "#f472b6", gradientTo: "#be185d",
        amount: "₹9,500", amountNum: 9500, status: "Paid", paidDate: "Nov 1", method: "UPI",
        history: [
            { month: "Nov 2024", amount: "₹9,500", status: "Paid", date: "Nov 1" },
            { month: "Oct 2024", amount: "₹9,500", status: "Paid", date: "Oct 5" },
            { month: "Sep 2024", amount: "₹9,500", status: "Partial", date: "Sep 9", note: "Partial—balance waived" },
        ]
    },
    {
        id: "t6", name: "Priya Sharma", room: "301-B", initials: "PS", gradientFrom: "#fbbf24", gradientTo: "#b45309",
        amount: "₹4,500", amountNum: 4500, status: "Paid", paidDate: "Nov 2", method: "Bank Transfer",
        history: [
            { month: "Nov 2024", amount: "₹8,500", status: "Paid", date: "Nov 2" },
            { month: "Oct 2024", amount: "₹8,500", status: "Paid", date: "Oct 3" },
            { month: "Sep 2024", amount: "₹8,500", status: "Paid", date: "Sep 2" },
        ]
    },
    {
        id: "t7", name: "Meera Nair", room: "402-C", initials: "MN", gradientFrom: "#a78bfa", gradientTo: "#7c3aed",
        amount: "₹7,200", amountNum: 7200, status: "Paid", paidDate: "Nov 3", method: "UPI",
        history: [
            { month: "Nov 2024", amount: "₹14,000", status: "Paid", date: "Nov 1" },
            { month: "Oct 2024", amount: "₹14,000", status: "Paid", date: "Oct 1" },
        ]
    },
];

const STATUS_COLOR: Record<TenantStatus, { bg: string; text: string }> = {
    Paid: { bg: "#dcfce7", text: "#15803d" },
    Overdue: { bg: "#fee2e2", text: "#dc2626" },
    Partial: { bg: "#fef3c7", text: "#b45309" },
};
const STATUS_DOT: Record<TenantStatus, string> = { Paid: "#22c55e", Overdue: "#ef4444", Partial: "#f59e0b" };

/* ─────────────────────────────────────────────
   MINI CHART
───────────────────────────────────────────── */
function CollectionChart() {
    const pts = [30, 55, 48, 72, 65, 90, 78, 88, 70, 95, 82, 100];
    const w = 400, h = 120;
    const xs = pts.map((_, i) => (i / (pts.length - 1)) * w);
    const ys = pts.map(p => h - (p / 100) * h);
    const poly = xs.map((x, i) => `${x},${ys[i]}`).join(" ");
    const area = `${xs[0]},${h} ${poly} ${xs[xs.length - 1]},${h}`;
    return (
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "100%" }} preserveAspectRatio="none">
            <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
            </defs>
            <polygon points={area} fill="url(#cg)" />
            <polyline points={poly} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {xs.map((x, i) => <circle key={i} cx={x} cy={ys[i]} r="3" fill="white" stroke="#2563eb" strokeWidth="2" />)}
        </svg>
    );
}

/* ─────────────────────────────────────────────
   INCOME BAR LINE
───────────────────────────────────────────── */
function IncomeLine({ label, value, pct, color }: { label: string; value: string; pct: number; color: string }) {
    return (
        <div className="rt-income-line">
            <div className="rt-income-line__top">
                <span className="rt-income-line__label">{label}</span>
                <span className="rt-income-line__value" style={{ color }}>{value}</span>
            </div>
            <div className="rt-income-bar-track">
                <div className="rt-income-bar-fill" style={{ width: `${pct}%`, background: color }} />
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   TENANT DETAIL PANEL
───────────────────────────────────────────── */
function TenantDetailPanel({ tenant, onClose }: { tenant: TenantEntry; onClose: () => void }) {
    const sc = STATUS_COLOR[tenant.status];
    const paid = tenant.history.filter(h => h.status === "Paid").length;
    const total = tenant.history.length;
    const pct = Math.round((paid / total) * 100);
    return (
        <div className="rt-panel-overlay" onClick={onClose}>
            <div className="rt-panel" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="rt-panel__header">
                    <div className="rt-panel__avatar"
                        style={{ background: `linear-gradient(135deg,${tenant.gradientFrom},${tenant.gradientTo})` }}>
                        {tenant.initials}
                    </div>
                    <div className="rt-panel__header-info">
                        <h2 className="rt-panel__name">{tenant.name}</h2>
                        <p className="rt-panel__room">Room {tenant.room}</p>
                        <span className="rt-panel__status-badge" style={{ background: sc.bg, color: sc.text }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: STATUS_DOT[tenant.status], display: "inline-block", marginRight: 4 }} />
                            {tenant.status}
                        </span>
                    </div>
                    <button className="rt-panel__close" onClick={onClose}>✕</button>
                </div>

                {/* Summary */}
                <div className="rt-panel__summary">
                    <div className="rt-panel__sum-item">
                        <p className="rt-panel__sum-label">This Month</p>
                        <p className="rt-panel__sum-val" style={{ color: "var(--color-primary)" }}>{tenant.amount}</p>
                    </div>
                    <div className="rt-panel__sum-item">
                        <p className="rt-panel__sum-label">Payment Rate</p>
                        <p className="rt-panel__sum-val" style={{ color: pct >= 80 ? "#16a34a" : "#dc2626" }}>{pct}%</p>
                    </div>
                    <div className="rt-panel__sum-item">
                        <p className="rt-panel__sum-label">Paid / Total</p>
                        <p className="rt-panel__sum-val">{paid}/{total} months</p>
                    </div>
                    {tenant.paidDate && (
                        <div className="rt-panel__sum-item">
                            <p className="rt-panel__sum-label">Last Paid</p>
                            <p className="rt-panel__sum-val">{tenant.paidDate}</p>
                        </div>
                    )}
                </div>

                {/* Progress bar */}
                <div className="rt-panel__progress-wrap">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: "var(--color-text-muted)", fontWeight: 600 }}>Payment Compliance</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: pct >= 80 ? "#16a34a" : "#dc2626" }}>{pct}%</span>
                    </div>
                    <div className="rt-panel__bar-track">
                        <div className="rt-panel__bar-fill" style={{ width: `${pct}%`, background: pct >= 80 ? "#22c55e" : "#f59e0b" }} />
                    </div>
                </div>

                {/* History */}
                <div className="rt-panel__history">
                    <h3 className="rt-panel__history-title">Payment History</h3>
                    {tenant.history.map((h, i) => {
                        const c = STATUS_COLOR[h.status];
                        return (
                            <div key={i} className="rt-panel__hist-row">
                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <span className="rt-panel__hist-dot" style={{ background: STATUS_DOT[h.status] }} />
                                    <div>
                                        <p className="rt-panel__hist-month">{h.month}</p>
                                        {h.note && <p className="rt-panel__hist-note">{h.note}</p>}
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                                    <span className="rt-panel__hist-badge" style={{ background: c.bg, color: c.text }}>{h.status}</span>
                                    <span className="rt-panel__hist-date">{h.date}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="rt-panel__footer">
                    <button className="rt-panel__btn rt-panel__btn--outline" onClick={onClose}>Close</button>
                    <button className="rt-panel__btn rt-panel__btn--warn">💬 Send Reminder</button>
                    <button className="rt-panel__btn rt-panel__btn--primary">✓ Mark Paid</button>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function RentTrackerPage() {
    const [month, setMonth] = useState("November 2024");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<TenantStatus | "All">("All");
    const [selected, setSelected] = useState<TenantEntry | null>(null);

    const filteredTenants = TENANTS.filter(t => {
        const mS = statusFilter === "All" || t.status === statusFilter;
        const q = search.toLowerCase();
        const mQ = !q || t.name.toLowerCase().includes(q) || t.room.toLowerCase().includes(q);
        return mS && mQ;
    });

    const unpaid = TENANTS.filter(t => t.status === "Overdue" || t.status === "Partial");
    const paid = TENANTS.filter(t => t.status === "Paid");

    return (
        <main className="dash-content">
            {/* Page header */}
            <div className="rt-header">
                <div>
                    <h1 className="rt-header__title">Rent Tracker</h1>
                    <p className="rt-header__sub">Monitor collection, track individuals, and analyze payment trends.</p>
                </div>
                <div className="rt-header__actions">
                    <button className="rt-month-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {month}
                    </button>
                    <button className="rt-export-btn">Export CSV</button>
                </div>
            </div>

            {/* Stats cards */}
            <div className="rt-stats-row">
                {([
                    { label: "Total Revenue", val: "₹3,85,000", sub: "+8.2% vs Oct", subCls: "rt-stat__sub--green", icon: "💰" },
                    { label: "Pending Amount", val: "₹45,200", sub: "4 residents", subCls: "rt-stat__sub--orange", icon: "⏳" },
                    { label: "Collection Rate", val: "88.3%", sub: "Target: 95%", subCls: "rt-stat__sub--orange", icon: "📈", pct: 88 },
                    { label: "Net Profit", val: "₹2,41,000", sub: "+12% vs Oct", subCls: "rt-stat__sub--green", icon: "🏦" },
                ] as { label: string; val: string; sub: string; subCls: string; icon: string; pct?: number }[]).map(s => (
                    <div key={s.label} className="rt-stat-card">
                        <div className="rt-stat-card__top">
                            <span className="rt-stat-card__label">{s.label}</span>
                            <span className="rt-stat-card__icon">{s.icon}</span>
                        </div>
                        <p className="rt-stat-card__val">{s.val}</p>
                        <p className={`rt-stat-card__sub ${s.subCls}`}>{s.sub}</p>
                        {s.pct !== undefined && (
                            <div className="rt-stat-card__bar-track">
                                <div className="rt-stat-card__bar-fill" style={{ width: `${s.pct}%` }} />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="rt-two-col">
                <div className="data-card">
                    <div className="rt-chart-head">
                        <div>
                            <p className="rt-chart-title">Collection Trends</p>
                            <p className="rt-chart-sub">Monthly collection rate (%)</p>
                        </div>
                        <span className="rt-chart-badge">Last 12 months</span>
                    </div>
                    <div style={{ height: 160 }}><CollectionChart /></div>
                    <div className="rt-chart-labels">
                        {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m, i) => (
                            <span key={i} className="rt-chart-label">{m}</span>
                        ))}
                    </div>
                </div>

                <div className="data-card">
                    <p className="rt-income-title">Income vs Expenses</p>
                    <IncomeLine label="Rent Income" value="₹3,85,000" pct={100} color="#2563eb" />
                    <IncomeLine label="Maintenance" value="₹62,000" pct={16} color="#f59e0b" />
                    <IncomeLine label="Utilities" value="₹45,000" pct={12} color="#ef4444" />
                    <IncomeLine label="Staff Salaries" value="₹37,000" pct={10} color="#8b5cf6" />
                    <div className="rt-margin-row">
                        <span className="rt-margin-label">Net Margin</span>
                        <span className="rt-margin-val">₹2,41,000</span>
                    </div>
                </div>
            </div>

            {/* --- PER-TENANT TRACKING SECTION --- */}
            <div className="rt-tracker-section">
                <div className="rt-tracker-head">
                    <div>
                        <h2 className="rt-tracker-title">Tenant Rent Tracking</h2>
                        <p className="rt-tracker-sub">Click any row to view detailed payment history for that resident.</p>
                    </div>
                    <div className="rt-tracker-filters">
                        <div className="rt-search-wrap">
                            <svg className="rt-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input type="search" className="rt-search-input" placeholder="Search tenant or room…"
                                value={search} onChange={e => setSearch(e.target.value)} />
                        </div>
                        <div className="rt-status-tabs">
                            {(["All", "Paid", "Partial", "Overdue"] as const).map(s => (
                                <button key={s} className={`rt-status-tab${statusFilter === s ? " is-active" : ""}`}
                                    onClick={() => setStatusFilter(s)}>
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="rt-tenant-grid">
                    {filteredTenants.map(t => {
                        const sc = STATUS_COLOR[t.status];
                        const paid = t.history.filter(h => h.status === "Paid").length;
                        const pct = Math.round((paid / t.history.length) * 100);
                        return (
                            <div key={t.id} className="rt-tenant-card" onClick={() => setSelected(t)}>
                                <div className="rt-tenant-card__left">
                                    <div className="rt-tenant-avatar"
                                        style={{ background: `linear-gradient(135deg,${t.gradientFrom},${t.gradientTo})` }}>
                                        {t.initials}
                                    </div>
                                    <div>
                                        <p className="rt-tenant-card__name">{t.name}</p>
                                        <p className="rt-tenant-card__room">Room {t.room}</p>
                                    </div>
                                </div>
                                <div className="rt-tenant-card__right">
                                    <div>
                                        <p className="rt-tenant-card__amount">{t.amount}</p>
                                        <div className="rt-mini-bar-track">
                                            <div className="rt-mini-bar-fill" style={{ width: `${pct}%`, background: STATUS_DOT[t.status] }} />
                                        </div>
                                    </div>
                                    <span className="rt-tenant-card__badge" style={{ background: sc.bg, color: sc.text }}>
                                        {t.overdueDays ? `${t.overdueDays}d late` : t.status}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                    {filteredTenants.length === 0 && (
                        <div style={{ padding: "32px", textAlign: "center", color: "var(--color-text-muted)", gridColumn: "1/-1" }}>
                            No tenants found.
                        </div>
                    )}
                </div>
            </div>

            {/* Classic unpaid / paid tables */}
            <div className="rt-two-col">
                {/* Unpaid */}
                <div className="data-card" style={{ padding: 0 }}>
                    <div className="rt-table-head">
                        <p className="rt-table-title">Unpaid Rents</p>
                        <span className="rt-table-badge rt-table-badge--red">{unpaid.length} pending</span>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <table className="rt-table">
                            <thead><tr><th>Tenant</th><th>Room</th><th>Amount</th><th>Action</th></tr></thead>
                            <tbody>
                                {unpaid.map(t => (
                                    <tr key={t.id} className="rt-table__row" onClick={() => setSelected(t)}>
                                        <td>
                                            <div className="rt-tenant-cell">
                                                <div className="rt-tenant-avatar rt-tenant-avatar--sm"
                                                    style={{ background: `linear-gradient(135deg,${t.gradientFrom},${t.gradientTo})` }}>
                                                    {t.initials}
                                                </div>
                                                <span className="rt-tenant-name">{t.name}</span>
                                            </div>
                                        </td>
                                        <td className="rt-prop">{t.room}</td>
                                        <td>
                                            <span className="rt-amount">{t.amount}</span>
                                            {t.overdueDays && <span className="rt-overdue-badge">{t.overdueDays}d</span>}
                                            {t.status === "Partial" && <span className="rt-partial-badge">Partial</span>}
                                        </td>
                                        <td>
                                            <button className="rt-remind-btn" onClick={ev => ev.stopPropagation()}>Remind</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Paid */}
                <div className="data-card" style={{ padding: 0 }}>
                    <div className="rt-table-head">
                        <p className="rt-table-title">Recent Payments</p>
                        <span className="rt-table-badge rt-table-badge--green">Verified</span>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <table className="rt-table">
                            <thead><tr><th>Tenant</th><th>Room</th><th>Amount</th><th>Date</th></tr></thead>
                            <tbody>
                                {paid.map(t => (
                                    <tr key={t.id} className="rt-table__row" onClick={() => setSelected(t)}>
                                        <td>
                                            <div className="rt-tenant-cell">
                                                <div className="rt-tenant-avatar rt-tenant-avatar--sm"
                                                    style={{ background: `linear-gradient(135deg,${t.gradientFrom},${t.gradientTo})` }}>
                                                    {t.initials}
                                                </div>
                                                <span className="rt-tenant-name">{t.name}</span>
                                            </div>
                                        </td>
                                        <td className="rt-prop">{t.room}</td>
                                        <td><span className="rt-amount">{t.amount}</span><span className="rt-paid-badge">Paid</span></td>
                                        <td style={{ color: "var(--color-text-muted)", fontSize: 12 }}>{t.paidDate} · {t.method}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Tenant detail panel */}
            {selected && <TenantDetailPanel tenant={selected} onClose={() => setSelected(null)} />}
        </main>
    );
}
