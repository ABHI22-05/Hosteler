export interface ChartBar {
    day: string;      // e.g. "M"
    value: number;    // 0–100 (percentage height)
    isActive?: boolean;
}

interface WeeklyChartProps {
    bars: ChartBar[];
    title?: string;
}

export default function WeeklyChart({
    bars,
    title = "Weekly Collection Trend",
}: WeeklyChartProps) {
    return (
        <div className="data-card">
            <div className="data-card__header">
                <h2 className="data-card__title">{title}</h2>
            </div>
            <div className="chart-container">
                <div className="chart-bars" role="img" aria-label="Weekly collection bar chart">
                    {bars.map((bar) => (
                        <div key={bar.day} className="chart-bar-col">
                            <div
                                className={`chart-bar${bar.isActive ? " is-active" : ""}`}
                                style={{ height: `${bar.value}%` }}
                                title={`${bar.day}: ${bar.value}%`}
                            />
                            <span className="chart-bar-label">{bar.day}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
