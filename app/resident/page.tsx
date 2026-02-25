"use client";

const NOTICES = [
    { tag: "MAINTENANCE", tagColor: "#2563eb", tagBg: "#eff6ff", title: "Elevator Maintenance – Block A", time: "7h ago", body: "Regular maintenance scheduled for Elevator 2 from 2:00 PM to 4:00 PM today.", border: "#2563eb" },
    { tag: "COMMUNITY", tagColor: "#d97706", tagBg: "#fef3c7", title: "Rooftop BBQ Night", time: "1d ago", body: "Join your neighbours this Friday at 7 PM for the monthly community social gathering.", border: "#f59e0b" },
    { tag: "ADMIN", tagColor: "#16a34a", tagBg: "#dcfce7", title: "Updated Parking Rules", time: "3d ago", body: "Please review the updated visitor parking regulations effective from next week.", border: "#16a34a" },
];

const QUICK_ACTIONS = [
    { icon: "💳", label: "Pay Rent" },
    { icon: "🔧", label: "New Ticket" },
    { icon: "📅", label: "Book Amenity" },
    { icon: "👥", label: "Visitors" },
];

export default function ResidentDashboard() {
    return (
        <div className="rp-page">
            {/* Welcome */}
            <div className="rp-welcome">
                <h1 className="rp-welcome__title">Welcome Home, Alex 👋</h1>
                <p className="rp-welcome__sub">Unit 402, Building A &bull; Skyview Residences</p>
            </div>

            {/* Stat cards */}
            <div className="rp-stat-row">
                <div className="rp-stat-card">
                    <div className="rp-stat-card__top">
                        <p className="rp-stat-card__label">Current Balance</p>
                        <span className="rp-stat-card__icon rp-stat-card__icon--blue">💳</span>
                    </div>
                    <p className="rp-stat-card__val">₹12,500</p>
                    <span className="rp-stat-card__badge rp-stat-card__badge--orange">Due in 5 days</span>
                </div>
                <div className="rp-stat-card">
                    <div className="rp-stat-card__top">
                        <p className="rp-stat-card__label">Next Payment</p>
                        <span className="rp-stat-card__icon rp-stat-card__icon--purple">📅</span>
                    </div>
                    <p className="rp-stat-card__val">Dec 1st</p>
                    <p className="rp-stat-card__hint">Automatic payment enabled</p>
                </div>
                <div className="rp-stat-card">
                    <div className="rp-stat-card__top">
                        <p className="rp-stat-card__label">Open Requests</p>
                        <span className="rp-stat-card__icon rp-stat-card__icon--green">🔧</span>
                    </div>
                    <p className="rp-stat-card__val">1 Active</p>
                    <p className="rp-stat-card__hint" style={{ color: "#2563eb" }}>Kitchen Sink (In-Progress)</p>
                </div>
            </div>

            {/* Two-column main */}
            <div className="rp-main-grid">
                {/* Left */}
                <div className="rp-col">
                    {/* Quick Actions */}
                    <div className="rp-card">
                        <p className="rp-card__title">Quick Actions</p>
                        <div className="rp-quick-actions">
                            {QUICK_ACTIONS.map(a => (
                                <button key={a.label} className="rp-quick-btn">
                                    <span className="rp-quick-btn__icon">{a.icon}</span>
                                    <span className="rp-quick-btn__label">{a.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Room Details */}
                    <div className="rp-card">
                        <div className="rp-card__head">
                            <p className="rp-card__title">Room Details</p>
                            <button className="rp-link-btn">Edit Details</button>
                        </div>
                        <div className="rp-room-detail">
                            <div className="rp-room-detail__img">
                                <div className="rp-room-detail__thumb">🛋️</div>
                                <p className="rp-room-detail__img-label">Primary View: Living Area</p>
                            </div>
                            <div className="rp-room-detail__info">
                                {[
                                    { label: "Unit Type", value: "2 Bedroom Modern" },
                                    { label: "Floor Space", value: "1,120 sq ft" },
                                    { label: "Floor", value: "4th Floor (North Wing)" },
                                    { label: "Occupants", value: "2 Registered" },
                                ].map(r => (
                                    <div key={r.label} className="rp-room-detail__row">
                                        <span className="rp-room-detail__key">{r.label}</span>
                                        <span className="rp-room-detail__val">{r.value}</span>
                                    </div>
                                ))}
                                <div className="rp-wifi-badge">📶 Building Wi-Fi: SkyView_402_G</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className="rp-col">
                    {/* Recent Notices */}
                    <div className="rp-card">
                        <p className="rp-card__title">Recent Notices</p>
                        <div className="rp-notices">
                            {NOTICES.map(n => (
                                <div key={n.title} className="rp-notice" style={{ borderLeftColor: n.border }}>
                                    <div className="rp-notice__top">
                                        <span className="rp-notice__tag" style={{ background: n.tagBg, color: n.tagColor }}>{n.tag}</span>
                                        <span className="rp-notice__time">{n.time}</span>
                                    </div>
                                    <p className="rp-notice__title">{n.title}</p>
                                    <p className="rp-notice__body">{n.body}</p>
                                </div>
                            ))}
                        </div>
                        <button className="rp-outline-btn">View All Notices</button>
                    </div>

                    {/* Community Hub */}
                    <div className="rp-card">
                        <p className="rp-card__title">Community Hub</p>
                        <div className="rp-community-thumb">🗺️</div>
                        <div className="rp-status-row">
                            <span className="rp-status-dot rp-status-dot--green" />
                            <p className="rp-status-text">Pool Area: Open (7:00 AM – 10:00 PM)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
