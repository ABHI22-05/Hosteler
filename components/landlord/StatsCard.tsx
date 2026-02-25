interface StatsCardProps {
    icon: React.ReactNode;
    iconBg: string;   // e.g. "#eff6ff"
    iconColor: string;
    label: string;
    value: string;
    badge?: string;
    badgeVariant?: "green" | "blue" | "red" | "orange" | "gray";
    subText?: string;
}

export default function StatsCard({
    icon,
    iconBg,
    iconColor,
    label,
    value,
    badge,
    badgeVariant = "gray",
    subText,
}: StatsCardProps) {
    return (
        <div className="stats-card">
            <div className="stats-card__top">
                <div
                    className="stats-card__icon"
                    style={{ background: iconBg, color: iconColor }}
                >
                    {icon}
                </div>
                {badge && (
                    <span className={`stats-card__badge badge--${badgeVariant}`}>
                        {badge}
                    </span>
                )}
            </div>
            <div>
                <p className="stats-card__label">{label}</p>
                <p className="stats-card__value">{value}</p>
                {subText && <p className="stats-card__sub">{subText}</p>}
            </div>
        </div>
    );
}
