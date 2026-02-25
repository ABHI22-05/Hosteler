export type AadhaarStatus = "verified" | "pending" | "rejected";
export type PaymentStatus = "Paid" | "Pending" | "Partial";
export type AvatarColor = "blue" | "purple" | "green" | "orange";

export interface Resident {
    id: string;
    initials: string;
    avatarColor: AvatarColor;
    name: string;
    contact: string;
    aadhaarStatus: AadhaarStatus;
    room: string;
    paymentStatus: PaymentStatus;
}

interface AadhaarIconProps { status: AadhaarStatus }

function AadhaarIcon({ status }: AadhaarIconProps) {
    if (status === "verified") {
        return (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#dcfce7" />
                <polyline points="9 12 11 14 15 10" stroke="#16a34a" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    if (status === "pending") {
        return (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#fef3c7" />
                <polyline points="12 8 12 12 14 14" stroke="#d97706" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#fee2e2" />
            <line x1="15" y1="9" x2="9" y2="15" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
            <line x1="9" y1="9" x2="15" y2="15" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

interface ResidentLogsProps {
    residents: Resident[];
}

export default function ResidentLogs({ residents }: ResidentLogsProps) {
    return (
        <div className="data-card">
            <div className="data-card__header">
                <div>
                    <h2 className="data-card__title">Recent Resident Logs</h2>
                    <p className="data-card__sub">Tracking Aadhaar verification and payments</p>
                </div>
            </div>

            <div className="data-table-wrap">
                <table className="data-table" aria-label="Resident logs table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Aadhaar Status</th>
                            <th>Room</th>
                            <th>Payment</th>
                        </tr>
                    </thead>
                    <tbody>
                        {residents.map((r) => (
                            <tr key={r.id}>
                                <td>
                                    <div className="res-cell">
                                        <div className={`res-avatar res-avatar--${r.avatarColor}`}>
                                            {r.initials}
                                        </div>
                                        <span className="res-name">{r.name}</span>
                                    </div>
                                </td>
                                <td style={{ color: "var(--color-text-muted)", fontSize: "13px" }}>
                                    {r.contact}
                                </td>
                                <td>
                                    <span className="aadhaar-icon">
                                        <AadhaarIcon status={r.aadhaarStatus} />
                                    </span>
                                </td>
                                <td style={{ fontWeight: 600 }}>{r.room}</td>
                                <td>
                                    <span className={`payment-badge payment-badge--${r.paymentStatus.toLowerCase()}`}>
                                        {r.paymentStatus}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
