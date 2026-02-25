/* Unique SVG gradient IDs are passed via the `id` prop to avoid DOM conflicts */

export function WiggleShape({ id, opacity = 0.25 }: { id: string; opacity?: number }) {
    return (
        <svg width="110" height="90" viewBox="0 0 110 90" fill="none" opacity={opacity}>
            <path
                d="M10 45 C10 25, 35 15, 45 35 C55 55, 30 70, 45 80 C60 90, 80 75, 85 55 C90 35, 75 15, 95 10"
                stroke={`url(#wg1_${id})`} strokeWidth="14" strokeLinecap="round" fill="none"
            />
            <path
                d="M20 60 C20 40, 45 30, 55 50 C65 70, 40 85, 55 95"
                stroke={`url(#wg2_${id})`} strokeWidth="10" strokeLinecap="round" fill="none" opacity={0.6}
            />
            <defs>
                <linearGradient id={`wg1_${id}`} x1="10" y1="10" x2="95" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" /><stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id={`wg2_${id}`} x1="20" y1="30" x2="65" y2="95" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#bfdbfe" /><stop offset="1" stopColor="#60a5fa" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export function RingShape({ id, opacity = 0.2 }: { id: string; opacity?: number }) {
    return (
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" opacity={opacity}>
            <ellipse cx="60" cy="60" rx="50" ry="50" stroke={`url(#rg1_${id})`} strokeWidth="16" fill="none" />
            <ellipse cx="60" cy="60" rx="50" ry="18" stroke={`url(#rg2_${id})`} strokeWidth="6" fill="none" />
            <defs>
                <linearGradient id={`rg1_${id}`} x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#60a5fa" /><stop offset="0.5" stopColor="#1d4ed8" /><stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id={`rg2_${id}`} x1="10" y1="42" x2="110" y2="78" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" stopOpacity="0.8" /><stop offset="1" stopColor="#3b82f6" stopOpacity="0.3" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export function BlobShape({ id, opacity = 0.15 }: { id: string; opacity?: number }) {
    return (
        <svg width="140" height="100" viewBox="0 0 140 100" fill="none" opacity={opacity}>
            <path d="M20 50 C20 20, 60 5, 90 20 C120 35, 130 65, 110 80 C90 95, 50 95, 30 78 C10 61, 20 80, 20 50Z" fill={`url(#bg1_${id})`} />
            <path d="M40 50 C40 30, 70 20, 95 35 C120 50, 110 75, 90 80 C70 85, 45 75, 40 60Z" fill={`url(#bg2_${id})`} opacity={0.5} />
            <defs>
                <linearGradient id={`bg1_${id}`} x1="0" y1="0" x2="140" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" /><stop offset="1" stopColor="#1d4ed8" />
                </linearGradient>
                <linearGradient id={`bg2_${id}`} x1="40" y1="20" x2="120" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#bfdbfe" /><stop offset="1" stopColor="#60a5fa" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export function SquiggleShape({ id, opacity = 0.22 }: { id: string; opacity?: number }) {
    return (
        <svg width="90" height="80" viewBox="0 0 90 80" fill="none" opacity={opacity}>
            <path d="M10 20 Q30 5, 50 20 Q70 35, 80 20" stroke={`url(#sg1_${id})`} strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M10 50 Q30 35, 50 50 Q70 65, 80 50" stroke={`url(#sg2_${id})`} strokeWidth="12" strokeLinecap="round" fill="none" />
            <defs>
                <linearGradient id={`sg1_${id}`} x1="10" y1="5" x2="80" y2="35" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#60a5fa" /><stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id={`sg2_${id}`} x1="10" y1="35" x2="80" y2="65" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" /><stop offset="1" stopColor="#60a5fa" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export function MiniWave({ id, opacity = 0.3 }: { id: string; opacity?: number }) {
    return (
        <svg width="60" height="40" viewBox="0 0 60 40" fill="none" opacity={opacity}>
            <path d="M5 20 Q18 5, 30 20 Q42 35, 55 20" stroke={`url(#mg1_${id})`} strokeWidth="10" strokeLinecap="round" fill="none" />
            <defs>
                <linearGradient id={`mg1_${id}`} x1="5" y1="5" x2="55" y2="35" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" /><stop offset="1" stopColor="#60a5fa" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export function GhostLetter({ char, opacity = 0.08 }: { char: string; opacity?: number }) {
    return (
        <svg width="160" height="180" viewBox="0 0 160 180" fill="none" opacity={opacity}>
            <text
                x="50%" y="75%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontFamily="Arial Black, sans-serif"
                fontWeight="900"
                fontSize="160"
                fill="url(#ltg1)"
            >{char}</text>
            <defs>
                <linearGradient id="ltg1" x1="0" y1="0" x2="160" y2="180" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" /><stop offset="1" stopColor="#1d4ed8" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export function SwooshShape({ opacity = 0.2 }: { opacity?: number }) {
    return (
        <svg width="130" height="260" viewBox="0 0 130 260" fill="none" opacity={opacity}>
            <path
                d="M100 10 C130 30, 130 80, 100 100 C70 120, 30 100, 30 130 C30 160, 70 160, 80 190 C90 220, 60 245, 40 255"
                stroke="url(#sw_auth)" strokeWidth="18" strokeLinecap="round" fill="none"
            />
            <defs>
                <linearGradient id="sw_auth" x1="30" y1="10" x2="100" y2="255" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#93c5fd" /><stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
            </defs>
        </svg>
    );
}
