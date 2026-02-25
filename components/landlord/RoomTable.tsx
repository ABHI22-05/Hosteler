export type RoomStatus = "Occupied" | "Vacant";
export type RoomType = "Single" | "Double" | "Single Deluxe" | "Double Deluxe" | "Dormitory";

export interface Room {
    id: string;
    roomNumber: string;
    type: RoomType;
    status: RoomStatus;
    resident: string | null;
}

interface RoomTableProps {
    rooms: Room[];
    onManage: (roomId: string) => void;
    onAllocate: (roomId: string) => void;
}

export default function RoomTable({ rooms, onManage, onAllocate }: RoomTableProps) {
    return (
        <div className="data-card">
            <div className="data-card__header">
                <div>
                    <h2 className="data-card__title">Room Allocation</h2>
                    <p className="data-card__sub">Overview of current occupancy and type</p>
                </div>
                <div className="data-card__actions">
                    <button className="btn-outline">Filter By Wing</button>
                    <button className="btn-outline">Sort By Room</button>
                </div>
            </div>

            <div className="data-table-wrap">
                <table className="data-table" aria-label="Room allocation table">
                    <thead>
                        <tr>
                            <th>Room #</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Resident</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rooms.map((room) => (
                            <tr key={room.id}>
                                <td style={{ fontWeight: 600 }}>{room.roomNumber}</td>
                                <td>{room.type}</td>
                                <td>
                                    <span className={`room-badge room-badge--${room.status.toLowerCase()}`}>
                                        {room.status}
                                    </span>
                                </td>
                                <td className={room.resident ? "" : "text-faint"}>
                                    {room.resident ?? "No allocation"}
                                </td>
                                <td>
                                    {room.status === "Occupied" ? (
                                        <button
                                            className="table-action table-action--manage"
                                            onClick={() => onManage(room.id)}
                                        >
                                            Manage
                                        </button>
                                    ) : (
                                        <button
                                            className="table-action table-action--allocate"
                                            onClick={() => onAllocate(room.id)}
                                        >
                                            Allocate
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
