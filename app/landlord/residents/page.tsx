"use client";

import { useState } from "react";
import { PlusIcon, SearchIcon } from "@/components/landlord/DashboardIcons";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
type AadhaarStatus = "Verified" | "Pending";
type RentStatus = "Paid" | "Overdue" | "Partial";

interface Payment { month: string; amount: string; status: RentStatus; date: string; method: string; }
interface Resident {
    id: string; name: string; email: string; phone: string;
    room: string; wing: string; floor: number; bed?: string;
    aadhaar: AadhaarStatus; rentStatus: RentStatus; moveIn: string;
    initials: string; gradientFrom: string; gradientTo: string;
    age: number; idProof: string; emergencyContact: string;
    payments: Payment[];
    notes?: string;
}

/* ─────────────────────────────────────────────
   MOCK DATA
───────────────────────────────────────────── */
const RESIDENTS: Resident[] = [
    {
        id: "r1", name: "Alex Thompson", email: "alex@email.com", phone: "+91 98765 43210", room: "101-A", wing: "Wing A", floor: 1, aadhaar: "Verified", rentStatus: "Paid", moveIn: "Jan 2024", initials: "AT", gradientFrom: "#60a5fa", gradientTo: "#2563eb", age: 24, idProof: "Aadhaar: ****-****-3456", emergencyContact: "Mark Thompson (+91 55544 33221)", payments: [
            { month: "Nov 2024", amount: "₹8,500", status: "Paid", date: "Nov 1, 2024", method: "UPI" },
            { month: "Oct 2024", amount: "₹8,500", status: "Paid", date: "Oct 2, 2024", method: "UPI" },
            { month: "Sep 2024", amount: "₹8,500", status: "Paid", date: "Sep 1, 2024", method: "Bank Transfer" },
        ]
    },
    {
        id: "r2", name: "Sarah Jenkins", email: "sarah@email.com", phone: "+91 87654 32109", room: "205-C", wing: "Wing C", floor: 2, aadhaar: "Verified", rentStatus: "Overdue", moveIn: "Mar 2024", initials: "SJ", gradientFrom: "#f472b6", gradientTo: "#be185d", age: 26, idProof: "Aadhaar: ****-****-7823", emergencyContact: "Tom Jenkins (+91 66655 44332)", payments: [
            { month: "Nov 2024", amount: "₹9,500", status: "Overdue", date: "—", method: "—" },
            { month: "Oct 2024", amount: "₹9,500", status: "Paid", date: "Oct 5, 2024", method: "UPI" },
        ]
    },
    {
        id: "r3", name: "David Chen", email: "david@email.com", phone: "+91 76543 21098", room: "105-A", wing: "Wing A", floor: 1, aadhaar: "Pending", rentStatus: "Partial", moveIn: "Feb 2024", initials: "DC", gradientFrom: "#4ade80", gradientTo: "#16a34a", age: 28, idProof: "Aadhaar: ****-****-4523 (Pending verification)", emergencyContact: "Liu Chen (+91 44433 22110)", payments: [
            { month: "Nov 2024", amount: "₹2,250", status: "Partial", date: "Nov 3, 2024", method: "UPI" },
            { month: "Oct 2024", amount: "₹4,500", status: "Paid", date: "Oct 1, 2024", method: "Cash" },
        ]
    },
    {
        id: "r4", name: "Priya Sharma", email: "priya@email.com", phone: "+91 65432 10987", room: "301-B", wing: "Wing B", floor: 3, aadhaar: "Verified", rentStatus: "Paid", moveIn: "Dec 2023", initials: "PS", gradientFrom: "#fbbf24", gradientTo: "#b45309", age: 22, idProof: "Aadhaar: ****-****-1198", emergencyContact: "Ramesh Sharma (+91 33322 11009)", payments: [
            { month: "Nov 2024", amount: "₹8,500", status: "Paid", date: "Nov 2, 2024", method: "UPI" },
            { month: "Oct 2024", amount: "₹8,500", status: "Paid", date: "Oct 3, 2024", method: "UPI" },
            { month: "Sep 2024", amount: "₹8,500", status: "Paid", date: "Sep 2, 2024", method: "UPI" },
        ]
    },
    {
        id: "r5", name: "Ravi Patel", email: "ravi@email.com", phone: "+91 54321 09876", room: "210-B", wing: "Wing B", floor: 2, bed: "Bed 2", aadhaar: "Pending", rentStatus: "Overdue", moveIn: "Jun 2024", initials: "RP", gradientFrom: "#f472b6", gradientTo: "#9333ea", age: 30, idProof: "Aadhaar: ****-****-6632 (Pending)", emergencyContact: "Gita Patel (+91 22211 00998)", payments: [
            { month: "Nov 2024", amount: "₹5,500", status: "Overdue", date: "—", method: "—" },
            { month: "Oct 2024", amount: "₹5,500", status: "Overdue", date: "—", method: "—" },
        ]
    },
    {
        id: "r6", name: "Meera Nair", email: "meera@email.com", phone: "+91 43210 98765", room: "402-C", wing: "Wing C", floor: 4, aadhaar: "Verified", rentStatus: "Paid", moveIn: "Apr 2024", initials: "MN", gradientFrom: "#a78bfa", gradientTo: "#7c3aed", age: 25, idProof: "Aadhaar: ****-****-9234", emergencyContact: "Sundar Nair (+91 11100 99876)", payments: [
            { month: "Nov 2024", amount: "₹14,000", status: "Paid", date: "Nov 1, 2024", method: "Bank Transfer" },
            { month: "Oct 2024", amount: "₹14,000", status: "Paid", date: "Oct 1, 2024", method: "Bank Transfer" },
        ]
    },
    {
        id: "r7", name: "Arun Kumar", email: "arun@email.com", phone: "+91 32109 87654", room: "103-A", wing: "Wing A", floor: 1, bed: "Bed 1", aadhaar: "Verified", rentStatus: "Partial", moveIn: "May 2024", initials: "AK", gradientFrom: "#38bdf8", gradientTo: "#0284c7", age: 27, idProof: "Aadhaar: ****-****-5577", emergencyContact: "Anita Kumar (+91 99988 77665)", payments: [
            { month: "Nov 2024", amount: "₹2,750", status: "Partial", date: "Nov 4, 2024", method: "UPI" },
            { month: "Oct 2024", amount: "₹5,500", status: "Paid", date: "Oct 2, 2024", method: "Cash" },
        ]
    },
    {
        id: "r8", name: "Sneha Reddy", email: "sneha@email.com", phone: "+91 21098 76543", room: "305-C", wing: "Wing C", floor: 3, aadhaar: "Pending", rentStatus: "Paid", moveIn: "Jul 2024", initials: "SR", gradientFrom: "#34d399", gradientTo: "#059669", age: 23, idProof: "Aadhaar: ****-****-4411 (Pending)", emergencyContact: "Raja Reddy (+91 88877 66554)", payments: [
            { month: "Nov 2024", amount: "₹11,000", status: "Paid", date: "Nov 2, 2024", method: "UPI" },
            { month: "Oct 2024", amount: "₹11,000", status: "Paid", date: "Oct 1, 2024", method: "UPI" },
        ]
    },
];

/* ─────────────────────────────────────────────
   BADGE CONFIGS
───────────────────────────────────────────── */
const RENT_COLORS: Record<RentStatus, { bg: string; text: string }> = {
    Paid: { bg: "#dcfce7", text: "#15803d" },
    Overdue: { bg: "#fee2e2", text: "#dc2626" },
    Partial: { bg: "#fef3c7", text: "#b45309" },
};

const RENT_STATUS_STYLES: Record<RentStatus, string> = {
    Paid: "rs-payment-badge--paid",
    Overdue: "rs-payment-badge--overdue",
    Partial: "rs-payment-badge--partial",
};

const PAGE_SIZE = 6;

/* ─────────────────────────────────────────────
   RESIDENT DETAIL MODAL
───────────────────────────────────────────── */
function ResidentDetailModal({ resident, onClose }: { resident: Resident; onClose: () => void }) {
    const rc = RENT_COLORS[resident.rentStatus];
    const totalPaid = resident.payments.filter(p => p.status === "Paid").length;
    return (
        <div className="rs-modal-overlay" onClick={onClose}>
            <div className="rs-modal" onClick={e => e.stopPropagation()} role="dialog">
                {/* Header */}
                <div className="rs-modal__header">
                    <div
                        className="rs-modal__avatar-lg"
                        style={{ background: `linear-gradient(135deg,${resident.gradientFrom},${resident.gradientTo})` }}
                    >
                        {resident.initials}
                    </div>
                    <div className="rs-modal__header-info">
                        <h2 className="rs-modal__name">{resident.name}</h2>
                        <p className="rs-modal__meta">{resident.email} · {resident.phone}</p>
                        <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
                            <span className={`rs-badge rs-badge--${resident.aadhaar.toLowerCase()}`}>
                                {resident.aadhaar === "Verified" ? "✓" : ""} Aadhaar {resident.aadhaar}
                            </span>
                            <span className="rs-rent-badge" style={{ background: rc.bg, color: rc.text }}>
                                {resident.rentStatus}
                            </span>
                        </div>
                    </div>
                    <button className="rs-modal__close" onClick={onClose}>✕</button>
                </div>

                <div className="rs-modal__body">
                    {/* Key details */}
                    <div className="rs-modal__info-grid">
                        <div className="rs-modal__info-item">
                            <p className="rs-modal__info-label">🏠 Room</p>
                            <p className="rs-modal__info-val">{resident.room}{resident.bed ? ` · ${resident.bed}` : ""}</p>
                        </div>
                        <div className="rs-modal__info-item">
                            <p className="rs-modal__info-label">🔑 Wing / Floor</p>
                            <p className="rs-modal__info-val">{resident.wing} · Floor {resident.floor}</p>
                        </div>
                        <div className="rs-modal__info-item">
                            <p className="rs-modal__info-label">📅 Move-in Date</p>
                            <p className="rs-modal__info-val">{resident.moveIn}</p>
                        </div>
                        <div className="rs-modal__info-item">
                            <p className="rs-modal__info-label">🎂 Age</p>
                            <p className="rs-modal__info-val">{resident.age} years</p>
                        </div>
                        <div className="rs-modal__info-item" style={{ gridColumn: "1/-1" }}>
                            <p className="rs-modal__info-label">🪪 ID Proof</p>
                            <p className="rs-modal__info-val">{resident.idProof}</p>
                        </div>
                        <div className="rs-modal__info-item" style={{ gridColumn: "1/-1" }}>
                            <p className="rs-modal__info-label">🆘 Emergency Contact</p>
                            <p className="rs-modal__info-val">{resident.emergencyContact}</p>
                        </div>
                    </div>

                    {/* Rent summary */}
                    <div className="rs-modal__section">
                        <div className="rs-modal__section-head">
                            <h3 className="rs-modal__section-title">Rent History</h3>
                            <span className="rs-modal__section-badge">
                                {totalPaid}/{resident.payments.length} paid
                            </span>
                        </div>
                        <div className="rs-payment-list">
                            {resident.payments.map((p, i) => (
                                <div key={i} className="rs-payment-row">
                                    <div className="rs-payment-row__left">
                                        <span className={`rs-payment-dot rs-payment-dot--${p.status.toLowerCase()}`} />
                                        <div>
                                            <p className="rs-payment-month">{p.month}</p>
                                            <p className="rs-payment-method">{p.status === "Overdue" ? "Not paid yet" : p.method + " · " + p.date}</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <p className="rs-payment-amount">{p.amount}</p>
                                        <span className={`rs-payment-badge ${RENT_STATUS_STYLES[p.status]}`}>{p.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Notes */}
                    {resident.notes && (
                        <div className="rs-modal__section">
                            <h3 className="rs-modal__section-title">Notes</h3>
                            <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.6 }}>{resident.notes}</p>
                        </div>
                    )}
                </div>

                <div className="rs-modal__footer">
                    <button className="rs-modal__btn rs-modal__btn--outline" onClick={onClose}>Close</button>
                    <button className="rs-modal__btn rs-modal__btn--warn">💬 Send Reminder</button>
                    <button className="rs-modal__btn rs-modal__btn--primary">✏️ Edit Details</button>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function ResidentsPage() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [filter, setFilter] = useState<RentStatus | "All">("All");
    const [selected, setSelected] = useState<Resident | null>(null);

    const filtered = RESIDENTS.filter(r => {
        const mF = filter === "All" || r.rentStatus === filter;
        const q = search.toLowerCase();
        const mQ = !q || r.name.toLowerCase().includes(q) || r.room.toLowerCase().includes(q) || r.phone.includes(q);
        return mF && mQ;
    });
    const pages = Math.ceil(filtered.length / PAGE_SIZE);
    const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const statuses: { label: string; v: RentStatus | "All"; count: number; cls: string }[] = [
        { label: "All Residents", v: "All", count: RESIDENTS.length, cls: "" },
        { label: "Paid", v: "Paid", count: RESIDENTS.filter(r => r.rentStatus === "Paid").length, cls: "rd-filter--paid" },
        { label: "Overdue", v: "Overdue", count: RESIDENTS.filter(r => r.rentStatus === "Overdue").length, cls: "rd-filter--overdue" },
        { label: "Partial", v: "Partial", count: RESIDENTS.filter(r => r.rentStatus === "Partial").length, cls: "rd-filter--partial" },
    ];

    return (
        <main className="dash-content">
            {/* Heading */}
            <div className="rd-header">
                <div>
                    <h1 className="rd-header__title">Resident Directory</h1>
                    <p className="rd-header__sub">{RESIDENTS.length} residents across all wings — click a row to view details.</p>
                </div>
                <button className="rd-add-btn">
                    <PlusIcon size={14} /> Add Resident
                </button>
            </div>

            {/* Stats row */}
            <div className="rd-stats-row">
                {[
                    { label: "TOTAL", value: String(RESIDENTS.length), cls: "rd-stat--neutral" },
                    { label: "VERIFIED", value: `${RESIDENTS.filter(r => r.aadhaar === "Verified").length}`, cls: "rd-stat--green" },
                    { label: "OVERDUE", value: `${RESIDENTS.filter(r => r.rentStatus === "Overdue").length}`, cls: "rd-stat--red" },
                    { label: "PARTIAL", value: `${RESIDENTS.filter(r => r.rentStatus === "Partial").length}`, cls: "rd-stat--orange" },
                ].map(s => (
                    <div key={s.label} className={`rd-stat-card ${s.cls}`}>
                        <p className="rd-stat-num">{s.value}</p>
                        <p className="rd-stat-label">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Filter + Search bar */}
            <div className="rd-toolbar">
                <div className="rd-filter-tabs">
                    {statuses.map(s => (
                        <button key={s.v}
                            className={`rd-filter-tab${filter === s.v ? " is-active" : ""} ${s.cls}`}
                            onClick={() => { setFilter(s.v); setPage(1); }}>
                            {s.label} <span className="rd-filter-tab__count">{s.count}</span>
                        </button>
                    ))}
                </div>
                <div className="rd-search-wrap">
                    <span className="rd-search-icon"><SearchIcon size={14} /></span>
                    <input type="search" className="rd-search-input"
                        placeholder="Search name, room, phone…"
                        value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
                </div>
            </div>

            {/* Table */}
            <div className="rd-card">
                <div style={{ overflowX: "auto" }}>
                    <table className="rd-table">
                        <thead>
                            <tr>
                                <th>Resident</th><th>Room</th><th>Phone</th>
                                <th>Aadhaar</th><th>Rent Status</th><th>Move-In</th><th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {shown.map(r => {
                                const rc = RENT_COLORS[r.rentStatus];
                                return (
                                    <tr key={r.id} className="rd-table__row" onClick={() => setSelected(r)}>
                                        <td>
                                            <div className="rd-name-cell">
                                                <div className="rd-avatar"
                                                    style={{ background: `linear-gradient(135deg,${r.gradientFrom},${r.gradientTo})` }}>
                                                    {r.initials}
                                                </div>
                                                <div>
                                                    <p className="rd-name">{r.name}</p>
                                                    <p className="rd-email">{r.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="rd-room">{r.room}{r.bed ? ` · ${r.bed}` : ""}</td>
                                        <td className="rd-phone">{r.phone}</td>
                                        <td>
                                            <span className={`rd-aadhaar-badge rd-aadhaar-badge--${r.aadhaar.toLowerCase()}`}>
                                                <span className="rd-aadhaar-dot" />
                                                {r.aadhaar}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="rd-rent-badge" style={{ background: rc.bg, color: rc.text }}>
                                                {r.rentStatus}
                                            </span>
                                        </td>
                                        <td style={{ color: "var(--color-text-muted)", fontSize: 13 }}>{r.moveIn}</td>
                                        <td>
                                            <button className="rd-view-btn" onClick={ev => { ev.stopPropagation(); setSelected(r); }}>
                                                Details →
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="rd-pagination">
                    <p className="rd-pagination__info">Showing {shown.length} of {filtered.length} residents</p>
                    <div className="rd-pagination__pages">
                        <button className="rd-pg-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
                        {Array.from({ length: pages }, (_, i) => (
                            <button key={i} className={`rd-pg-btn${page === i + 1 ? " is-active" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
                        ))}
                        <button className="rd-pg-btn" disabled={page === pages} onClick={() => setPage(p => p + 1)}>›</button>
                    </div>
                </div>
            </div>

            {/* Detail modal */}
            {selected && <ResidentDetailModal resident={selected} onClose={() => setSelected(null)} />}
        </main>
    );
}
