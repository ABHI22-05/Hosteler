"use client";

import { useRef, useState } from "react";
import { SearchIcon, ExportIcon, WrenchIcon, PlusIcon } from "@/components/landlord/DashboardIcons";
import Image from "next/image";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
type RoomStatus = "Occupied" | "Vacant" | "Booked" | "Maintenance";
type RoomCategory = "Single" | "Sharing" | "Studio" | "Deluxe";

interface Bed {
    id: string; label: string; occupied: boolean; resident?: string;
}
interface Room {
    id: string; number: string; wing: string; category: RoomCategory;
    status: RoomStatus; resident: string | null; rate: number; floor: number;
    serviceNote?: string; beds: Bed[]; facilities: string[]; area: string;
    bookedBy?: string; photo?: string; // data-URL or placeholder
}

/* ─────────────────────────────────────────────
   MOCK DATA
───────────────────────────────────────────── */
const SEED_ROOMS: Room[] = [
    { id: "r1", number: "101-A", wing: "Wing A", category: "Single", floor: 1, status: "Occupied", resident: "Alex Thompson", rate: 8500, area: "180 sq ft", facilities: ["AC", "WiFi", "Attached Bathroom", "Wardrobe", "Study Table"], beds: [{ id: "b1", label: "Bed 1", occupied: true, resident: "Alex Thompson" }] },
    { id: "r2", number: "102-A", wing: "Wing A", category: "Sharing", floor: 1, status: "Occupied", resident: "Sharing", rate: 5500, area: "280 sq ft", facilities: ["AC", "WiFi", "Common Bathroom", "Lockers", "Study Table"], beds: [{ id: "b1", label: "Bed 1", occupied: true, resident: "Rahul Sharma" }, { id: "b2", label: "Bed 2", occupied: false }, { id: "b3", label: "Bed 3", occupied: false }] },
    { id: "r3", number: "201-B", wing: "Wing B", category: "Single", floor: 2, status: "Maintenance", resident: null, rate: 8500, area: "180 sq ft", facilities: ["WiFi", "Attached Bathroom", "Wardrobe"], serviceNote: "AC repair in progress", beds: [{ id: "b1", label: "Bed 1", occupied: false }] },
    { id: "r4", number: "205-C", wing: "Wing C", category: "Studio", floor: 2, status: "Occupied", resident: "Sarah Jenkins", rate: 14000, area: "320 sq ft", facilities: ["AC", "WiFi", "Attached Bathroom", "Kitchenette", "Wardrobe", "TV"], beds: [{ id: "b1", label: "Bed 1", occupied: true, resident: "Sarah Jenkins" }] },
    { id: "r5", number: "302-B", wing: "Wing B", category: "Sharing", floor: 3, status: "Vacant", resident: null, rate: 5000, area: "300 sq ft", facilities: ["AC", "WiFi", "Common Bathroom", "Lockers"], beds: [{ id: "b1", label: "Bed 1", occupied: false }, { id: "b2", label: "Bed 2", occupied: false }, { id: "b3", label: "Bed 3", occupied: false }] },
    { id: "r6", number: "105-A", wing: "Wing A", category: "Deluxe", floor: 1, status: "Occupied", resident: "David Chen", rate: 11000, area: "240 sq ft", facilities: ["AC", "WiFi", "Attached Bathroom", "Wardrobe", "TV", "Mini Fridge"], beds: [{ id: "b1", label: "Bed 1", occupied: true, resident: "David Chen" }] },
    { id: "r7", number: "401-C", wing: "Wing C", category: "Studio", floor: 4, status: "Booked", resident: null, rate: 14000, area: "320 sq ft", facilities: ["AC", "WiFi", "Attached Bathroom", "Kitchenette", "Wardrobe", "TV"], bookedBy: "Priya Mehta", beds: [{ id: "b1", label: "Bed 1", occupied: false }] },
    { id: "r8", number: "301-B", wing: "Wing B", category: "Single", floor: 3, status: "Occupied", resident: "Priya Sharma", rate: 8500, area: "180 sq ft", facilities: ["WiFi", "Attached Bathroom", "Wardrobe", "Study Table"], beds: [{ id: "b1", label: "Bed 1", occupied: true, resident: "Priya Sharma" }] },
    { id: "r9", number: "404-C", wing: "Wing C", category: "Sharing", floor: 4, status: "Occupied", resident: "Sharing", rate: 5200, area: "360 sq ft", facilities: ["AC", "WiFi", "Common Bathroom", "Lockers", "Study Table"], beds: [{ id: "b1", label: "Bed 1", occupied: true, resident: "Arun Patel" }, { id: "b2", label: "Bed 2", occupied: true, resident: "Kiran Rao" }, { id: "b3", label: "Bed 3", occupied: false }, { id: "b4", label: "Bed 4", occupied: false }] },
    { id: "r10", number: "202-A", wing: "Wing A", category: "Deluxe", floor: 2, status: "Vacant", resident: null, rate: 11000, area: "240 sq ft", facilities: ["AC", "WiFi", "Attached Bathroom", "Wardrobe", "TV", "Mini Fridge"], beds: [{ id: "b1", label: "Bed 1", occupied: false }] },
];

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const STATUS_CONFIG: Record<RoomStatus, { bg: string; text: string; dot: string }> = {
    Occupied: { bg: "#dbeafe", text: "#1d4ed8", dot: "#3b82f6" },
    Vacant: { bg: "#dcfce7", text: "#15803d", dot: "#22c55e" },
    Booked: { bg: "#fef3c7", text: "#b45309", dot: "#f59e0b" },
    Maintenance: { bg: "#fee2e2", text: "#dc2626", dot: "#ef4444" },
};
const CAT_ICON: Record<RoomCategory, string> = { Single: "🛏️", Sharing: "👥", Studio: "🌟", Deluxe: "💎" };
const FAC_ICON: Record<string, string> = {
    "AC": "❄️", "WiFi": "📶", "TV": "📺", "Wardrobe": "🚪",
    "Attached Bathroom": "🚿", "Common Bathroom": "🚿", "Study Table": "📚",
    "Kitchenette": "🍳", "Mini Fridge": "🧊", "Lockers": "🔒",
};
const WINGS = ["Wing A", "Wing B", "Wing C"];
const FLOORS = [1, 2, 3, 4];
const CATS: RoomCategory[] = ["Single", "Sharing", "Studio", "Deluxe"];
const ALL_FACILITIES = ["AC", "WiFi", "TV", "Wardrobe", "Attached Bathroom", "Common Bathroom", "Study Table", "Kitchenette", "Mini Fridge", "Lockers"];

/* ─────────────────────────────────────────────
   PHOTO PLACEHOLDER (gradient by category)
───────────────────────────────────────────── */
const CAT_GRADIENTS: Record<RoomCategory, string> = {
    Single: "linear-gradient(135deg,#dbeafe,#bfdbfe)",
    Sharing: "linear-gradient(135deg,#dcfce7,#bbf7d0)",
    Studio: "linear-gradient(135deg,#fef3c7,#fde68a)",
    Deluxe: "linear-gradient(135deg,#ede9fe,#ddd6fe)",
};

/* ─────────────────────────────────────────────
   ADD-ROOM MODAL
───────────────────────────────────────────── */
function AddRoomModal({ onClose, onAdd }: { onClose: () => void; onAdd: (r: Room) => void }) {
    const [number, setNumber] = useState("");
    const [wing, setWing] = useState("Wing A");
    const [floor, setFloor] = useState(1);
    const [category, setCategory] = useState<RoomCategory>("Single");
    const [rate, setRate] = useState("");
    const [area, setArea] = useState("");
    const [facs, setFacs] = useState<string[]>(["WiFi"]);
    const [beds, setBeds] = useState(2);
    const [photo, setPhoto] = useState<string | undefined>();
    const [error, setError] = useState("");
    const fileRef = useRef<HTMLInputElement>(null);

    const toggleFac = (f: string) =>
        setFacs(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);

    const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => setPhoto(ev.target?.result as string);
        reader.readAsDataURL(file);
    };

    const handleSubmit = () => {
        if (!number.trim()) { setError("Room number is required."); return; }
        if (!rate || isNaN(Number(rate))) { setError("Enter a valid monthly rate."); return; }
        const bedCount = category === "Sharing" ? beds : 1;
        onAdd({
            id: `r${Date.now()}`, number: number.trim(), wing, floor, category,
            status: "Vacant", resident: null, rate: Number(rate),
            area: area || "—", facilities: facs, photo,
            beds: Array.from({ length: bedCount }, (_, i) => ({ id: `b${i + 1}`, label: `Bed ${i + 1}`, occupied: false })),
        });
        onClose();
    };

    return (
        <div className="rm-modal-overlay" onClick={onClose}>
            <div className="rm-modal rm-modal--add" onClick={e => e.stopPropagation()}>
                <div className="rm-modal__header">
                    <div className="rm-modal__header-left">
                        <div className="rm-modal__room-icon">🏠</div>
                        <div>
                            <h2 className="rm-modal__room-num">Add New Room</h2>
                            <p className="rm-modal__room-meta">Fill in the details below</p>
                        </div>
                    </div>
                    <button className="rm-modal__close" onClick={onClose}>✕</button>
                </div>

                <div className="rm-modal__body">
                    {error && <div className="rm-form-error">⚠️ {error}</div>}

                    {/* Photo upload */}
                    <div className="rm-form-field">
                        <label className="rm-form-label">Room Photo</label>
                        <div className="rm-photo-upload" onClick={() => fileRef.current?.click()} style={photo ? { padding: 0, border: "none" } : {}}>
                            {photo
                                ? <img src={photo} alt="Room" className="rm-photo-upload__preview" />
                                : <>
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
                                    <span className="rm-photo-upload__label">Click to upload photo</span>
                                    <span className="rm-photo-upload__sub">JPG, PNG up to 5MB</span>
                                </>
                            }
                        </div>
                        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
                        {photo && <button className="rm-photo-remove" onClick={() => setPhoto(undefined)}>✕ Remove photo</button>}
                    </div>

                    <div className="rm-form-row rm-form-row--2">
                        <div className="rm-form-field">
                            <label className="rm-form-label">Room Number *</label>
                            <input className="rm-form-input" placeholder="e.g. 501-A" value={number} onChange={e => setNumber(e.target.value)} />
                        </div>
                        <div className="rm-form-field">
                            <label className="rm-form-label">Wing</label>
                            <select className="rm-form-select" value={wing} onChange={e => setWing(e.target.value)}>
                                {WINGS.map(w => <option key={w}>{w}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="rm-form-row rm-form-row--2">
                        <div className="rm-form-field">
                            <label className="rm-form-label">Floor</label>
                            <select className="rm-form-select" value={floor} onChange={e => setFloor(Number(e.target.value))}>
                                {FLOORS.map(f => <option key={f} value={f}>Floor {f}</option>)}
                            </select>
                        </div>
                        <div className="rm-form-field">
                            <label className="rm-form-label">Room Area</label>
                            <input className="rm-form-input" placeholder="e.g. 200 sq ft" value={area} onChange={e => setArea(e.target.value)} />
                        </div>
                    </div>
                    <div className="rm-form-field">
                        <label className="rm-form-label">Room Type</label>
                        <div className="rm-form-cat-row">
                            {CATS.map(c => (
                                <button key={c} className={`rm-form-cat-btn${category === c ? " is-active" : ""}`} onClick={() => setCategory(c)}>
                                    {CAT_ICON[c]} {c}
                                </button>
                            ))}
                        </div>
                    </div>
                    {category === "Sharing" && (
                        <div className="rm-form-field">
                            <label className="rm-form-label">Number of Beds</label>
                            <div className="rm-form-stepper">
                                <button className="rm-form-stepper__btn" onClick={() => setBeds(b => Math.max(2, b - 1))}>−</button>
                                <span className="rm-form-stepper__val">{beds}</span>
                                <button className="rm-form-stepper__btn" onClick={() => setBeds(b => Math.min(8, b + 1))}>+</button>
                            </div>
                        </div>
                    )}
                    <div className="rm-form-field">
                        <label className="rm-form-label">Monthly Rent (₹) *</label>
                        <input className="rm-form-input" placeholder="e.g. 8500" type="number" min="0" value={rate} onChange={e => setRate(e.target.value)} />
                    </div>
                    <div className="rm-form-field">
                        <label className="rm-form-label">Facilities</label>
                        <div className="rm-form-fac-grid">
                            {ALL_FACILITIES.map(f => (
                                <button key={f} className={`rm-form-fac-btn${facs.includes(f) ? " is-active" : ""}`} onClick={() => toggleFac(f)}>
                                    {FAC_ICON[f] ?? ""} {f}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="rm-modal__footer">
                    <button className="rm-modal__btn rm-modal__btn--outline" onClick={onClose}>Cancel</button>
                    <button className="rm-modal__btn rm-modal__btn--primary" onClick={handleSubmit}>✓ Add Room</button>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   ROOM DETAIL MODAL  (with bed selector)
───────────────────────────────────────────── */
function RoomDetailModal({ room, onClose, onToggleMaintenance, onUpdatePhoto }: {
    room: Room; onClose: () => void;
    onToggleMaintenance: (id: string) => void;
    onUpdatePhoto: (id: string, photo: string) => void;
}) {
    const sc = STATUS_CONFIG[room.status];
    const occupied = room.beds.filter(b => b.occupied).length;
    const [selectedBed, setSelectedBed] = useState<string | null>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => onUpdatePhoto(room.id, ev.target?.result as string);
        reader.readAsDataURL(file);
    };

    return (
        <div className="rm-modal-overlay" onClick={onClose}>
            <div className="rm-modal" onClick={e => e.stopPropagation()} role="dialog">

                {/* Header */}
                <div className="rm-modal__header">
                    <div className="rm-modal__header-left">
                        <div className="rm-modal__room-icon">{CAT_ICON[room.category]}</div>
                        <div>
                            <h2 className="rm-modal__room-num">Room {room.number}</h2>
                            <p className="rm-modal__room-meta">{room.wing} · Floor {room.floor} · {room.area}</p>
                        </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                        <span className="rm-modal__status-badge" style={{ background: sc.bg, color: sc.text }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: sc.dot, display: "inline-block", marginRight: 5 }} />
                            {room.status}
                        </span>
                        <button className="rm-modal__close" onClick={onClose}>✕</button>
                    </div>
                </div>

                <div className="rm-modal__body">
                    {/* Room photo */}
                    <div className="rm-detail-photo-wrap">
                        {room.photo
                            ? <img src={room.photo} alt={`Room ${room.number}`} className="rm-detail-photo" />
                            : (
                                <div className="rm-detail-photo rm-detail-photo--placeholder"
                                    style={{ background: CAT_GRADIENTS[room.category] }}>
                                    <span style={{ fontSize: 32 }}>{CAT_ICON[room.category]}</span>
                                    <span style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>No photo</span>
                                </div>
                            )
                        }
                        <button className="rm-photo-btn" onClick={() => fileRef.current?.click()}>
                            📷 {room.photo ? "Change Photo" : "Add Photo"}
                        </button>
                        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
                    </div>

                    {/* Info row */}
                    <div className="rm-modal__info-row">
                        <div className="rm-modal__info-box">
                            <p className="rm-modal__info-label">Category</p>
                            <p className="rm-modal__info-val">{CAT_ICON[room.category]} {room.category}</p>
                        </div>
                        <div className="rm-modal__info-box">
                            <p className="rm-modal__info-label">Monthly Rent</p>
                            <p className="rm-modal__info-val" style={{ color: "var(--color-primary)" }}>₹{room.rate.toLocaleString()}</p>
                        </div>
                        {room.category === "Sharing" && (
                            <div className="rm-modal__info-box">
                                <p className="rm-modal__info-label">Beds</p>
                                <p className="rm-modal__info-val">{occupied}/{room.beds.length} occupied</p>
                            </div>
                        )}
                        {room.bookedBy && (
                            <div className="rm-modal__info-box">
                                <p className="rm-modal__info-label">Booked By</p>
                                <p className="rm-modal__info-val">{room.bookedBy}</p>
                            </div>
                        )}
                    </div>

                    {/* Maintenance alert */}
                    {room.status === "Maintenance" && room.serviceNote && (
                        <div className="rm-maint-alert">
                            <span>🔧</span>
                            <div>
                                <p style={{ fontWeight: 600, fontSize: 13 }}>Under Maintenance</p>
                                <p style={{ fontSize: 12, color: "#9a3412", marginTop: 2 }}>{room.serviceNote}</p>
                            </div>
                        </div>
                    )}

                    {/* Sharing beds — interactive selector */}
                    {room.category === "Sharing" ? (
                        <div className="rm-modal__section">
                            <h3 className="rm-modal__section-title">
                                Bed Selection
                                <span style={{ fontSize: 11, fontWeight: 400, color: "var(--color-text-muted)", marginLeft: 8 }}>
                                    Click an available bed to select/assign
                                </span>
                            </h3>
                            <div className="rm-bed-selector">
                                {room.beds.map(bed => {
                                    const isOccupied = bed.occupied;
                                    const isSelected = selectedBed === bed.id;
                                    return (
                                        <button
                                            key={bed.id}
                                            disabled={isOccupied}
                                            onClick={() => setSelectedBed(isSelected ? null : bed.id)}
                                            className={`rm-bed-btn ${isOccupied ? "rm-bed-btn--occupied" : isSelected ? "rm-bed-btn--selected" : "rm-bed-btn--available"}`}
                                            title={isOccupied ? `Occupied by ${bed.resident}` : "Available — click to select"}
                                        >
                                            <div className="rm-bed-btn__icon">
                                                {isOccupied
                                                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                                                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 14h20" /></svg>
                                                }
                                            </div>
                                            <p className="rm-bed-btn__label">{bed.label}</p>
                                            <p className="rm-bed-btn__status">
                                                {isOccupied ? bed.resident : isSelected ? "✓ Selected" : "Available"}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                            {selectedBed && (
                                <div className="rm-bed-selected-note">
                                    <span>🛏️</span>
                                    <span><strong>{room.beds.find(b => b.id === selectedBed)?.label}</strong> selected — click "Assign Resident" to proceed.</span>
                                </div>
                            )}
                        </div>
                    ) : room.status === "Occupied" && room.resident ? (
                        <div className="rm-modal__section">
                            <h3 className="rm-modal__section-title">Current Resident</h3>
                            <div className="rm-modal__resident-row">
                                <div className="rm-modal__res-avatar">{room.resident[0]}</div>
                                <div>
                                    <p className="rm-modal__res-name">{room.resident}</p>
                                    <p className="rm-modal__res-sub">Current Occupant</p>
                                </div>
                            </div>
                        </div>
                    ) : null}

                    {/* Facilities */}
                    <div className="rm-modal__section">
                        <h3 className="rm-modal__section-title">Room Facilities</h3>
                        <div className="rm-modal__facilities">
                            {room.facilities.map(f => (
                                <span key={f} className="rm-facility-chip">{FAC_ICON[f] ?? ""} {f}</span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="rm-modal__footer">
                    {room.status === "Maintenance"
                        ? <button className="rm-modal__btn rm-modal__btn--success" onClick={() => { onToggleMaintenance(room.id); onClose(); }}>✓ Mark Available</button>
                        : room.status === "Vacant" || room.status === "Booked"
                            ? <>
                                <button className="rm-modal__btn rm-modal__btn--primary"
                                    disabled={room.category === "Sharing" && !selectedBed}
                                    title={room.category === "Sharing" && !selectedBed ? "Select a bed first" : ""}>
                                    {room.category === "Sharing" ? "Assign to Bed" : "Assign Resident"}
                                </button>
                                <button className="rm-modal__btn rm-modal__btn--warn" onClick={() => { onToggleMaintenance(room.id); onClose(); }}>🔧 Maintenance</button>
                            </>
                            : <>
                                <button className="rm-modal__btn rm-modal__btn--outline">Edit Details</button>
                                <button className="rm-modal__btn rm-modal__btn--warn" onClick={() => { onToggleMaintenance(room.id); onClose(); }}>🔧 Maintenance</button>
                            </>
                    }
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   ROOM CARD
───────────────────────────────────────────── */
function RoomCard({ room, onSelect }: { room: Room; onSelect: () => void }) {
    const sc = STATUS_CONFIG[room.status];
    const occupied = room.beds.filter(b => b.occupied).length;
    return (
        <div className="rmc" onClick={onSelect} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && onSelect()}>
            {/* Photo strip */}
            <div className="rmc__photo">
                {room.photo
                    ? <img src={room.photo} alt={`Room ${room.number}`} className="rmc__photo-img" />
                    : <div className="rmc__photo-placeholder" style={{ background: CAT_GRADIENTS[room.category] }}>
                        <span style={{ fontSize: 24 }}>{CAT_ICON[room.category]}</span>
                    </div>
                }
                <span className="rmc__badge rmc__badge--overlay" style={{ background: sc.bg, color: sc.text }}>
                    <span className="rmc__badge-dot" style={{ background: sc.dot }} />
                    {room.status}
                </span>
            </div>

            <div className="rmc__info">
                <div className="rmc__top">
                    <div>
                        <p className="rmc__number">Room {room.number}</p>
                        <p className="rmc__meta">{room.wing} · Floor {room.floor}</p>
                    </div>
                </div>
                <div className="rmc__body">
                    {room.status === "Maintenance"
                        ? <p className="rmc__body-value" style={{ color: "#ef4444", fontSize: 12 }}>🔧 {room.serviceNote ?? ""}</p>
                        : room.category === "Sharing"
                            ? <div>
                                <p className="rmc__body-label">{room.beds.length}-Bed Sharing</p>
                                <div className="rmc__beds">
                                    {room.beds.map(b => (
                                        <span key={b.id} className={`rmc__bed-dot${b.occupied ? " rmc__bed-dot--on" : ""}`} title={b.occupied ? b.resident : "Empty"} />
                                    ))}
                                    <span className="rmc__beds-txt">{occupied}/{room.beds.length}</span>
                                </div>
                            </div>
                            : room.status === "Booked"
                                ? <p className="rmc__body-value">{room.bookedBy}</p>
                                : room.resident
                                    ? <p className="rmc__body-value">{room.resident}</p>
                                    : <p className="rmc__body-value" style={{ color: "#15803d" }}>Ready to Assign</p>
                    }
                </div>
                <div className="rmc__footer">
                    <div>
                        <p className="rmc__rate-lbl">Monthly Rate</p>
                        <p className="rmc__rate">₹{room.rate.toLocaleString()}<span>/mo</span></p>
                    </div>
                    <span className="rmc__cta">View →</span>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   STATS BAR
───────────────────────────────────────────── */
function StatsBar({ rooms }: { rooms: Room[] }) {
    const count = (s: RoomStatus) => rooms.filter(r => r.status === s).length;
    return (
        <div className="rm-stats">
            {[
                { label: "Total", val: rooms.length, cls: "total" },
                { label: "Occupied", val: count("Occupied"), cls: "occupied" },
                { label: "Vacant", val: count("Vacant"), cls: "vacant" },
                { label: "Booked", val: count("Booked"), cls: "booked" },
                { label: "Maintenance", val: count("Maintenance"), cls: "maint" },
            ].map(p => (
                <div key={p.label} className={`rm-stat rm-stat--${p.cls}`}>
                    <span className="rm-stat__num">{p.val}</span>
                    <span className="rm-stat__lbl">{p.label}</span>
                </div>
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function RoomsPage() {
    const [rooms, setRooms] = useState<Room[]>(SEED_ROOMS);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [showAdd, setShowAdd] = useState(false);
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [wingFilter, setWingFilter] = useState("All Wings");
    const [statusFilter, setStatusFilter] = useState("All Status");
    const [catFilter, setCatFilter] = useState("All Types");
    const [search, setSearch] = useState("");

    const filtered = rooms.filter(r => {
        const mW = wingFilter === "All Wings" || r.wing === wingFilter;
        const mS = statusFilter === "All Status" || r.status === statusFilter;
        const mC = catFilter === "All Types" || r.category === catFilter;
        const q = search.toLowerCase();
        const mQ = !q || r.number.toLowerCase().includes(q)
            || (r.resident ?? "").toLowerCase().includes(q)
            || r.beds.some(b => (b.resident ?? "").toLowerCase().includes(q));
        return mW && mS && mC && mQ;
    });

    const toggleMaintenance = (id: string) =>
        setRooms(prev => prev.map(r => r.id !== id ? r : {
            ...r,
            status: r.status === "Maintenance" ? "Vacant" : "Maintenance" as RoomStatus,
            serviceNote: r.status !== "Maintenance" ? "Sent for maintenance" : undefined,
        }));

    const updatePhoto = (id: string, photo: string) =>
        setRooms(prev => prev.map(r => r.id === id ? { ...r, photo } : r));

    const CAT_FILTERS = [{ v: "All Types", icon: "🏠" }, { v: "Single", icon: "🛏️" }, { v: "Sharing", icon: "👥" }, { v: "Studio", icon: "🌟" }, { v: "Deluxe", icon: "💎" }];

    return (
        <>
            <div className="rm-page">
                {/* Page header */}
                <div className="rm-header">
                    <div>
                        <h1 className="rm-header__title">Room Management</h1>
                        <p className="rm-header__sub">Track availability, bookings &amp; maintenance across all rooms.</p>
                    </div>
                    <div className="rm-header__actions">
                        <button className="rm-btn rm-btn--ghost"><ExportIcon size={13} /> Export</button>
                        <button className="rm-btn rm-btn--primary" onClick={() => setShowAdd(true)}><PlusIcon size={14} /> Add Room</button>
                    </div>
                </div>

                {/* Stats */}
                <StatsBar rooms={rooms} />

                {/* Category chips */}
                <div className="rm-cats">
                    {CAT_FILTERS.map(f => (
                        <button key={f.v} className={`rm-cat-chip${catFilter === f.v ? " is-active" : ""}`} onClick={() => setCatFilter(f.v)}>
                            {f.icon} {f.v}
                        </button>
                    ))}
                </div>

                {/* Toolbar */}
                <div className="rm-toolbar">
                    <div className="rm-search-wrap">
                        <span className="rm-search-icon"><SearchIcon size={13} /></span>
                        <input className="rm-search-input" type="search" placeholder="Search room, resident…"
                            value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="rm-toolbar__right">
                        <div className="rm-view-btns">
                            <button className={`rm-view-btn${viewMode === "grid" ? " is-active" : ""}`} onClick={() => setViewMode("grid")} title="Grid view">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
                                Grid
                            </button>
                            <button className={`rm-view-btn${viewMode === "list" ? " is-active" : ""}`} onClick={() => setViewMode("list")} title="List view">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                                List
                            </button>
                        </div>
                        <select className="rm-select" value={wingFilter} onChange={e => setWingFilter(e.target.value)}>
                            <option>All Wings</option>
                            {WINGS.map(w => <option key={w}>{w}</option>)}
                        </select>
                        <select className="rm-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                            <option>All Status</option>
                            <option>Occupied</option><option>Vacant</option><option>Booked</option><option>Maintenance</option>
                        </select>
                    </div>
                </div>

                <p className="rm-count">Showing <strong>{filtered.length}</strong> of <strong>{rooms.length}</strong> rooms</p>

                {/* Grid / List */}
                {filtered.length === 0 ? (
                    <div className="rm-empty">
                        <div className="rm-empty__icon">🔍</div>
                        <p className="rm-empty__text">No rooms match your filters.</p>
                        <button className="rm-empty__reset" onClick={() => { setSearch(""); setWingFilter("All Wings"); setStatusFilter("All Status"); setCatFilter("All Types"); }}>Clear Filters</button>
                    </div>
                ) : viewMode === "grid" ? (
                    <div className="rm-grid">
                        {filtered.map(r => <RoomCard key={r.id} room={r} onSelect={() => setSelectedRoom(r)} />)}
                        <div className="rmc rmc--add" onClick={() => setShowAdd(true)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && setShowAdd(true)}>
                            <div className="rmc__add-inner">
                                <div className="rmc__add-icon">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                                </div>
                                <p className="rmc__add-label">Add New Room</p>
                                <p className="rmc__add-sub">Click to create</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="rm-list-wrap">
                        <table className="rm-table">
                            <thead><tr><th>Photo</th><th>Room</th><th>Type</th><th>Wing</th><th>Status</th><th>Resident(s)</th><th>Beds</th><th>Rate/mo</th><th></th></tr></thead>
                            <tbody>
                                {filtered.map(r => {
                                    const sc = STATUS_CONFIG[r.status];
                                    const occ = r.beds.filter(b => b.occupied).length;
                                    return (
                                        <tr key={r.id} className="rm-table__row" onClick={() => setSelectedRoom(r)}>
                                            <td>
                                                <div className="rm-table__thumb">
                                                    {r.photo
                                                        ? <img src={r.photo} alt="" className="rm-table__thumb-img" />
                                                        : <div className="rm-table__thumb-ph" style={{ background: CAT_GRADIENTS[r.category] }}>{CAT_ICON[r.category]}</div>
                                                    }
                                                </div>
                                            </td>
                                            <td><strong>{r.number}</strong></td>
                                            <td>{CAT_ICON[r.category]} {r.category}</td>
                                            <td>{r.wing}</td>
                                            <td><span className="rm-table__badge" style={{ background: sc.bg, color: sc.text }}>{r.status}</span></td>
                                            <td style={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                                {r.status === "Maintenance" ? "—" : r.category === "Sharing" ? `${occ} resident${occ !== 1 ? "s" : ""}` : r.resident ?? "—"}
                                            </td>
                                            <td><span style={{ fontWeight: 700, color: occ === r.beds.length ? "#dc2626" : "#16a34a" }}>{occ}/{r.beds.length}</span></td>
                                            <td style={{ fontWeight: 700 }}>₹{r.rate.toLocaleString()}</td>
                                            <td><button className="rm-table__view-btn" onClick={ev => { ev.stopPropagation(); setSelectedRoom(r); }}>View →</button></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {showAdd && <AddRoomModal onClose={() => setShowAdd(false)} onAdd={r => setRooms(prev => [...prev, r])} />}
            {selectedRoom && (
                <RoomDetailModal
                    room={rooms.find(r => r.id === selectedRoom.id) ?? selectedRoom}
                    onClose={() => setSelectedRoom(null)}
                    onToggleMaintenance={toggleMaintenance}
                    onUpdatePhoto={updatePhoto}
                />
            )}
        </>
    );
}
