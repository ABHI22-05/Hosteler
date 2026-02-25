"use client";

import StatsCard from "@/components/landlord/StatsCard";
import RoomTable, { type Room } from "@/components/landlord/RoomTable";
import ResidentLogs, { type Resident } from "@/components/landlord/ResidentLogs";
import RecentRent, { type RentEntry } from "@/components/landlord/RecentRent";
import WeeklyChart, { type ChartBar } from "@/components/landlord/WeeklyChart";
import QuickLinks from "@/components/landlord/QuickLinks";
import {
    UsersIcon, BedIcon, AlertCircleIcon, WalletIcon,
} from "@/components/landlord/DashboardIcons";

/* ══════════════════════════════════════════════════════════════
   MOCK DATA (replace with API calls)
══════════════════════════════════════════════════════════════ */

const ROOMS: Room[] = [
    { id: "r1", roomNumber: "101-A", type: "Single", status: "Occupied", resident: "Aditya Sharma" },
    { id: "r2", roomNumber: "102-B", type: "Double", status: "Vacant", resident: null },
    { id: "r3", roomNumber: "103-A", type: "Single Deluxe", status: "Occupied", resident: "Rahul Varma" },
    { id: "r4", roomNumber: "201-C", type: "Double Deluxe", status: "Occupied", resident: "Priya Mehta" },
    { id: "r5", roomNumber: "202-A", type: "Dormitory", status: "Vacant", resident: null },
];

const RESIDENTS: Resident[] = [
    {
        id: "res1", initials: "MS", avatarColor: "blue",
        name: "Mohit Singh", contact: "+91 98765 43210",
        aadhaarStatus: "verified", room: "105-B", paymentStatus: "Paid",
    },
    {
        id: "res2", initials: "AS", avatarColor: "purple",
        name: "Anjali Singh", contact: "+91 91234 56789",
        aadhaarStatus: "pending", room: "204-A", paymentStatus: "Pending",
    },
    {
        id: "res3", initials: "RV", avatarColor: "green",
        name: "Rahul Varma", contact: "+91 98001 23456",
        aadhaarStatus: "verified", room: "103-A", paymentStatus: "Paid",
    },
];

const RENT_ENTRIES: RentEntry[] = [
    {
        id: "re1", title: "Room 101 Rent", meta: "via UPI • 2 mins ago",
        amount: "+₹8,500", status: "Completed", iconVariant: "green",
    },
    {
        id: "re2", title: "Room 302 Deposit", meta: "via Cash • 1 hour ago",
        amount: "+₹15,000", status: "Completed", iconVariant: "green",
    },
    {
        id: "re3", title: "Room 205 Rent", meta: "Internet Banking • 3 hours ago",
        amount: "₹7,200", status: "Processing", iconVariant: "orange",
    },
];

const CHART_BARS: ChartBar[] = [
    { day: "Mo", value: 40 },
    { day: "Tu", value: 55 },
    { day: "We", value: 70 },
    { day: "Th", value: 90, isActive: true },
    { day: "Fr", value: 50 },
    { day: "Sa", value: 35 },
    { day: "Su", value: 25 },
];

/* ══════════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function LandlordDashboard() {
    function handleManageRoom(roomId: string) { console.log("Manage room:", roomId); }
    function handleAllocateRoom(roomId: string) { console.log("Allocate room:", roomId); }

    return (
        <main className="dash-content" id="dashboard-content">
            {/* ── Stats Row ── */}
            <div className="stats-grid">
                <StatsCard icon={<UsersIcon />} iconBg="#eff6ff" iconColor="#2563eb"
                    label="Total Residents" value="142" badge="+2.4%" badgeVariant="green" />
                <StatsCard icon={<BedIcon />} iconBg="#f0fdf4" iconColor="#16a34a"
                    label="Rooms Available" value="58 / 200" badge="Capacity: 200" badgeVariant="gray" subText="58 vacant rooms" />
                <StatsCard icon={<AlertCircleIcon />} iconBg="#fef2f2" iconColor="#dc2626"
                    label="Pending Rent" value="₹45,200" badge="12 Users" badgeVariant="red" />
                <StatsCard icon={<WalletIcon />} iconBg="#f0fdf4" iconColor="#16a34a"
                    label="Total Collected (Nov)" value="₹3,85,000" badge="85% Target" badgeVariant="orange" />
            </div>

            {/* ── Two-column layout ── */}
            <div className="dash-columns">
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <RoomTable rooms={ROOMS} onManage={handleManageRoom} onAllocate={handleAllocateRoom} />
                    <ResidentLogs residents={RESIDENTS} />
                </div>
                <div className="right-col">
                    <RecentRent entries={RENT_ENTRIES} />
                    <WeeklyChart bars={CHART_BARS} />
                    <QuickLinks />
                </div>
            </div>
        </main>
    );
}
