"use client";

import { useState } from "react";

const REQUESTS = [
    {
        id: "MR-84920", title: "Leaking Kitchen Faucet", status: "IN REVIEW",
        statusBg: "#fef3c7", statusColor: "#b45309",
        date: "Submitted Oct 24, 2024",
        body: "The kitchen faucet is dripping constantly even when turned off tightly.",
        icon: "🚰", iconBg: "#fef3c7",
    },
    {
        id: "MR-84711", title: "AC Filter Replacement", status: "SCHEDULED",
        statusBg: "#dbeafe", statusColor: "#1d4ed8",
        date: "Scheduled for Oct 28, 9:00 AM",
        body: null, assignee: "Mike Thompson (Maintenance Team)",
        icon: "❄️", iconBg: "#dbeafe",
    },
    {
        id: "MR-83200", title: "Bedroom Light Flicker", status: "COMPLETED",
        statusBg: "#dcfce7", statusColor: "#15803d",
        date: "Completed Oct 12, 2024",
        body: '"Issue resolved. Loose wiring in the fixture was tightened."',
        icon: "💡", iconBg: "#dcfce7",
    },
];

const CATEGORIES = ["Plumbing", "Electrical", "HVAC / AC", "Carpentry", "Pest Control", "Other"];

export default function MaintenancePage() {
    const [category, setCategory] = useState("");
    const [priority, setPriority] = useState("MEDIUM");
    const [description, setDescription] = useState("");
    const [permission, setPermission] = useState(false);
    const [filter, setFilter] = useState("All");

    const filtered = REQUESTS.filter(r => {
        if (filter === "Active") return r.status !== "COMPLETED";
        if (filter === "Completed") return r.status === "COMPLETED";
        return true;
    });

    return (
        <div className="rp-page">
            <div>
                <h1 className="rp-welcome__title">Maintenance Requests</h1>
                <p className="rp-welcome__sub">Manage your repairs, report issues, and track progress.</p>
            </div>

            <div className="rp-maint-grid">
                {/* Left: Submit form */}
                <div className="rp-card">
                    <p className="rp-form-section-title">
                        <span className="rp-form-section-icon">+</span>
                        Submit New Request
                    </p>

                    <div className="rp-form-group">
                        <label className="rp-form-label">Category</label>
                        <select className="rp-form-select" value={category} onChange={e => setCategory(e.target.value)}>
                            <option value="">Select a category</option>
                            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="rp-form-group">
                        <label className="rp-form-label">Priority Level</label>
                        <div className="rp-priority-toggle">
                            {["LOW", "MEDIUM", "URGENT"].map(p => (
                                <button
                                    key={p}
                                    className={`rp-priority-btn${priority === p ? " is-active" : ""}`}
                                    onClick={() => setPriority(p)}
                                >{p}</button>
                            ))}
                        </div>
                    </div>

                    <div className="rp-form-group">
                        <label className="rp-form-label">Description</label>
                        <textarea
                            className="rp-form-textarea"
                            rows={4}
                            placeholder="Explain the issue in detail..."
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="rp-form-group">
                        <label className="rp-form-label">Upload Photos (Optional)</label>
                        <div className="rp-upload-box">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                                <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" />
                                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                            </svg>
                            <p className="rp-upload-box__label">Drag images or click to upload</p>
                        </div>
                    </div>

                    <label className="rp-checkbox-row">
                        <input type="checkbox" checked={permission} onChange={e => setPermission(e.target.checked)} style={{ accentColor: "#7c3aed" }} />
                        <span className="rp-checkbox-label">Permission to enter if I&apos;m not home</span>
                    </label>

                    <button className="rp-submit-btn">Submit Request</button>
                </div>

                {/* Right: Request history */}
                <div className="rp-col">
                    <div className="rp-section-head">
                        <p className="rp-section-title">Request History</p>
                        <div className="rp-filter-tabs">
                            {["All", "Active", "Completed"].map(f => (
                                <button
                                    key={f}
                                    className={`rp-filter-tab${filter === f ? " is-active" : ""}`}
                                    onClick={() => setFilter(f)}
                                >{f}</button>
                            ))}
                        </div>
                    </div>

                    <div className="rp-request-list">
                        {filtered.map(r => (
                            <div key={r.id} className="rp-request-card">
                                <div className="rp-request-card__inner">
                                    <div className="rp-request-card__icon-wrap" style={{ background: r.iconBg }}>
                                        {r.icon}
                                    </div>
                                    <div className="rp-request-card__body">
                                        <div className="rp-request-card__top">
                                            <p className="rp-request-card__title">{r.title}</p>
                                            <span className="rp-badge" style={{ background: r.statusBg, color: r.statusColor }}>
                                                {r.status}
                                            </span>
                                        </div>
                                        <p className="rp-request-card__meta">#{r.id} &bull; {r.date}</p>
                                        {r.body && <p className="rp-request-card__desc">{r.body}</p>}
                                        {r.assignee && (
                                            <div className="rp-assignee-row">
                                                <div className="rp-assignee-dot" />
                                                <p className="rp-assignee-name">Assigned: {r.assignee}</p>
                                            </div>
                                        )}
                                    </div>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" style={{ flexShrink: 0, marginTop: 3 }}>
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="rp-outline-btn">View All Past Requests</button>

                    {/* Bottom cards */}
                    <div className="rp-maint-bottom">
                        <div className="rp-emergency-card">
                            <div className="rp-emergency-card__icon">🚨</div>
                            <div>
                                <p className="rp-emergency-card__label">EMERGENCY 24/7</p>
                                <p className="rp-emergency-card__phone">(555) 012-3456</p>
                            </div>
                        </div>
                        <div className="rp-wiki-card">
                            <div className="rp-wiki-card__icon">📖</div>
                            <div>
                                <p className="rp-wiki-card__label">DIY HELP</p>
                                <p className="rp-wiki-card__title">Browse Maintenance Wiki</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
