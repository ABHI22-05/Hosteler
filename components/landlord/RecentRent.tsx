export type RentEntryStatus = "Completed" | "Processing" | "Failed";
export type RentIconVariant = "green" | "orange";

export interface RentEntry {
    id: string;
    title: string;
    meta: string;     // e.g. "via UPI • 2 mins ago"
    amount: string;   // e.g. "+₹8,500"
    status: RentEntryStatus;
    iconVariant: RentIconVariant;
}

interface RecentRentProps {
    entries: RentEntry[];
}

function RentIconSvg({ variant }: { variant: RentIconVariant }) {
    if (variant === "green") {
        return (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
            </svg>
        );
    }
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    );
}

export default function RecentRent({ entries }: RecentRentProps) {
    return (
        <div className="data-card">
            <div className="data-card__header">
                <div>
                    <h2 className="data-card__title">Recent Rent</h2>
                </div>
                <a href="#" className="view-all-link">View All</a>
            </div>

            <div className="rent-list">
                {entries.map((entry) => (
                    <div key={entry.id} className="rent-item">
                        <div className={`rent-icon rent-icon--${entry.iconVariant}`}>
                            <RentIconSvg variant={entry.iconVariant} />
                        </div>
                        <div className="rent-item__body">
                            <p className="rent-item__title">{entry.title}</p>
                            <p className="rent-item__meta">{entry.meta}</p>
                        </div>
                        <div className="rent-item__right">
                            <p className="rent-amount">{entry.amount}</p>
                            <span className={`rent-status rent-status--${entry.status.toLowerCase()}`}>
                                {entry.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
