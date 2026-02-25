"use client";

const EVENTS = [
    { title: "Rooftop BBQ Night", date: "Fri, Dec 6 • 7:00 PM", tag: "Social", tagBg: "#fef3c7", tagColor: "#b45309", icon: "🍖" },
    { title: "Yoga in the Garden", date: "Sat, Dec 7 • 8:00 AM", tag: "Wellness", tagBg: "#dcfce7", tagColor: "#15803d", icon: "🧘" },
    { title: "Board Game Night", date: "Sun, Dec 8 • 6:00 PM", tag: "Fun", tagBg: "#ede9fe", tagColor: "#7c3aed", icon: "🎲" },
    { title: "Residents' Forum", date: "Mon, Dec 9 • 5:00 PM", tag: "Meeting", tagBg: "#eff6ff", tagColor: "#2563eb", icon: "📢" },
];

const AMENITIES = [
    { name: "Swimming Pool", hours: "6 AM – 10 PM", status: "Open", icon: "🏊", color: "#eff6ff" },
    { name: "Fitness Center", hours: "5 AM – 11 PM", status: "Open", icon: "💪", color: "#dcfce7" },
    { name: "Co-Working Space", hours: "8 AM – 9 PM", status: "Open", icon: "💻", color: "#ede9fe" },
    { name: "Game Room", hours: "Closed today", status: "Closed", icon: "🎮", color: "#fee2e2" },
];

const POSTS = [
    { author: "Priya S.", time: "2h ago", text: "Has anyone else noticed water pressure issues in Block C?", initials: "PS", bg: "#fce7f3" },
    { author: "Raj M.", time: "5h ago", text: "Great BBQ last Friday! Thanks to everyone who came 🙌", initials: "RM", bg: "#dcfce7" },
    { author: "Admin", time: "1d ago", text: "Parking permits renewal deadline is December 15th. Visit the office.", initials: "AD", bg: "#eff6ff" },
];

const CONTACTS = [
    { label: "Reception", phone: "555-010-0001", icon: "🏢" },
    { label: "Security", phone: "555-010-0002", icon: "🔒" },
    { label: "Maintenance", phone: "555-010-0003", icon: "🔧" },
    { label: "Emergency", phone: "555-012-3456", icon: "🚨" },
];

export default function CommunityPage() {
    return (
        <div className="rp-page">
            <div>
                <h1 className="rp-welcome__title">Community Hub</h1>
                <p className="rp-welcome__sub">Stay informed, connect with neighbours, and explore amenities.</p>
            </div>

            <div className="rp-main-grid">
                {/* Left */}
                <div className="rp-col">
                    {/* Upcoming Events */}
                    <div className="rp-card">
                        <p className="rp-card__title">Upcoming Events</p>
                        {EVENTS.map(e => (
                            <div key={e.title} className="rp-event-row">
                                <div className="rp-event-icon" style={{ background: e.tagBg }}>{e.icon}</div>
                                <div className="rp-event-info">
                                    <p className="rp-event-title">{e.title}</p>
                                    <p className="rp-event-date">{e.date}</p>
                                </div>
                                <span className="rp-badge" style={{ background: e.tagBg, color: e.tagColor }}>{e.tag}</span>
                            </div>
                        ))}
                        <button className="rp-outline-btn">View All Events</button>
                    </div>

                    {/* Amenity Status */}
                    <div className="rp-card">
                        <p className="rp-card__title">Amenity Status</p>
                        <div className="rp-amenity-grid">
                            {AMENITIES.map(a => (
                                <div key={a.name} className="rp-amenity-card" style={{ borderColor: a.status === "Closed" ? "#fecaca" : "#e2e8f0" }}>
                                    <div className="rp-amenity-icon" style={{ background: a.color }}>{a.icon}</div>
                                    <p className="rp-amenity-name">{a.name}</p>
                                    <p className="rp-amenity-hours">{a.hours}</p>
                                    <span className="rp-badge" style={{
                                        background: a.status === "Open" ? "#dcfce7" : "#fee2e2",
                                        color: a.status === "Open" ? "#15803d" : "#dc2626",
                                        marginTop: 8, display: "inline-block"
                                    }}>● {a.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className="rp-col">
                    {/* Community Board */}
                    <div className="rp-card">
                        <div className="rp-card__head">
                            <p className="rp-card__title">Community Board</p>
                            <button className="rp-primary-btn" style={{ padding: "6px 14px", fontSize: 13 }}>
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                                Post
                            </button>
                        </div>
                        <div className="rp-posts">
                            {POSTS.map(p => (
                                <div key={p.author + p.time} className="rp-post">
                                    <div className="rp-post__avatar" style={{ background: p.bg }}>{p.initials}</div>
                                    <div className="rp-post__body">
                                        <div className="rp-post__head">
                                            <p className="rp-post__author">{p.author}</p>
                                            <p className="rp-post__time">{p.time}</p>
                                        </div>
                                        <p className="rp-post__text">{p.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Building Contacts */}
                    <div className="rp-dark-card">
                        <p className="rp-dark-card__title">Building Contacts</p>
                        {CONTACTS.map(c => (
                            <div key={c.label} className="rp-contact-row">
                                <div className="rp-contact-row__left">
                                    <span className="rp-contact-icon">{c.icon}</span>
                                    <p className="rp-contact-label">{c.label}</p>
                                </div>
                                <p className="rp-contact-phone">{c.phone}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
