import { InvoiceIcon, WrenchIcon, NoticeIcon, ExportIcon } from "./DashboardIcons";

interface QuickLink {
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick?: () => void;
}

const DEFAULT_LINKS: QuickLink[] = [
    { id: "invoice", label: "Invoice", icon: <InvoiceIcon /> },
    { id: "maint", label: "Maint. Ticket", icon: <WrenchIcon /> },
    { id: "notice", label: "Notice", icon: <NoticeIcon /> },
    { id: "export", label: "Export Data", icon: <ExportIcon /> },
];

interface QuickLinksProps {
    links?: QuickLink[];
}

export default function QuickLinks({ links = DEFAULT_LINKS }: QuickLinksProps) {
    return (
        <div className="data-card quick-links-card">
            <p className="quick-links-title">QUICK LINKS</p>
            <div className="quick-links-grid">
                {links.map((link) => (
                    <button
                        key={link.id}
                        id={`quick-link-${link.id}`}
                        className="quick-link-item"
                        onClick={link.onClick}
                        type="button"
                    >
                        <div className="quick-link-icon">{link.icon}</div>
                        <span className="quick-link-label">{link.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
