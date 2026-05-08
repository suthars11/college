import React, { useEffect, useMemo, useState } from "react";
import {
    Eye,
    Calendar,
    Filter,
    ArrowUpDown,
    Search,
    CheckCircle,
    XCircle,
    MoreVertical,
    ChevronLeft,
    CalendarPlus
} from "lucide-react";
import { useNavigate } from "react-router-dom";
const Leaves = () => {
    const [leaves, setLeaves] = useState([]);
    const [search, setSearch] = useState("");
    const [entries, setEntries] = useState(10);
    const [selectedLeave, setSelectedLeave] = useState(null);
    const [sortAsc, setSortAsc] = useState(true);
    const [sortDateDesc, setSortDateDesc] = useState(true);
    const [openMenuId, setOpenMenuId] = useState(null);
    const [reasonModal, setReasonModal] = useState(null);
    const [reasonText, setReasonText] = useState("");
    const navigate = useNavigate()
    // Sample Data
    const sampleData = [
        { _id: "1", submittedBy: "James Deckar (9004)", leaveType: "Medical Leave", role: "Student", leaveDate: "05 May 2024 - 07 May 2024", days: 3, appliedOn: "04 May 2024", authority: "Jacquelin", status: "Approved", reason: "" },
        { _id: "2", submittedBy: "Richard (2145)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "07 May 2024 - 07 May 2024", days: 1, appliedOn: "07 May 2024", authority: "Elizabeth", status: "Approved", reason: "" },
        { _id: "3", submittedBy: "Susan (4147)", leaveType: "Maternity Leave", role: "Admin", leaveDate: "08 May 2024 - 19 May 2024", days: 12, appliedOn: "02 May 2024", authority: "Teresa", status: "Approved", reason: "" },
        { _id: "4", submittedBy: "Lisa (2146)", leaveType: "Sick Leave", role: "Librarian", leaveDate: "05 May 2024 - 06 May 2024", days: 2, appliedOn: "04 May 2024", authority: "Edward", status: "Approved", reason: "" },
        { _id: "5", submittedBy: "Janet (1457)", leaveType: "Paternity Leave", role: "Driver", leaveDate: "07 May 2024 - 08 May 2024", days: 2, appliedOn: "06 May 2024", authority: "Daniel", status: "Disapproved", reason: "" },
        { _id: "6", submittedBy: "Ryan (9784)", leaveType: "Special Leave", role: "Student", leaveDate: "08 May 2024 - 10 May 2024", days: 3, appliedOn: "07 May 2024", authority: "Hellana", status: "Pending", reason: "" },
        { _id: "7", submittedBy: "Gifford (7457)", leaveType: "Medical Leave", role: "Student", leaveDate: "07 May 2024 - 09 May 2024", days: 3, appliedOn: "04 May 2024", authority: "Erickson", status: "Pending", reason: "" },
        { _id: "8", submittedBy: "Julie (4655)", leaveType: "Casual Leave", role: "Student", leaveDate: "05 May 2024 - 05 May 2024", days: 1, appliedOn: "04 May 2024", authority: "Raul", status: "Approved", reason: "" },
        { _id: "9", submittedBy: "Mark (5566)", leaveType: "Medical Leave", role: "Teacher", leaveDate: "10 May 2024 - 12 May 2024", days: 3, appliedOn: "09 May 2024", authority: "Sophia", status: "Approved", reason: "" },
        { _id: "10", submittedBy: "Nina (6677)", leaveType: "Casual Leave", role: "Admin", leaveDate: "11 May 2024 - 11 May 2024", days: 1, appliedOn: "10 May 2024", authority: "Olivia", status: "Pending", reason: "" },
        { _id: "11", submittedBy: "Arjun (1001)", leaveType: "Sick Leave", role: "Student", leaveDate: "12 May 2024 - 13 May 2024", days: 2, appliedOn: "11 May 2024", authority: "Kiran", status: "Approved", reason: "" },
        { _id: "12", submittedBy: "Ravi (1002)", leaveType: "Medical Leave", role: "Driver", leaveDate: "13 May 2024 - 15 May 2024", days: 3, appliedOn: "12 May 2024", authority: "Manoj", status: "Pending", reason: "" },
        { _id: "13", submittedBy: "Priya (1003)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "14 May 2024 - 14 May 2024", days: 1, appliedOn: "13 May 2024", authority: "Sneha", status: "Approved", reason: "" },
        { _id: "14", submittedBy: "Amit (1004)", leaveType: "Special Leave", role: "Admin", leaveDate: "15 May 2024 - 18 May 2024", days: 4, appliedOn: "14 May 2024", authority: "Rohit", status: "Disapproved", reason: "" },
        { _id: "15", submittedBy: "Neha (1005)", leaveType: "Maternity Leave", role: "Teacher", leaveDate: "01 May 2024 - 30 May 2024", days: 30, appliedOn: "25 Apr 2024", authority: "Kavita", status: "Approved", reason: "" },
        { _id: "16", submittedBy: "Kunal (1006)", leaveType: "Casual Leave", role: "Student", leaveDate: "16 May 2024 - 16 May 2024", days: 1, appliedOn: "15 May 2024", authority: "Ajay", status: "Approved", reason: "" },
        { _id: "17", submittedBy: "Simran (1007)", leaveType: "Medical Leave", role: "Student", leaveDate: "17 May 2024 - 19 May 2024", days: 3, appliedOn: "16 May 2024", authority: "Pooja", status: "Pending", reason: "" },
        { _id: "18", submittedBy: "Rahul (1008)", leaveType: "Sick Leave", role: "Driver", leaveDate: "18 May 2024 - 18 May 2024", days: 1, appliedOn: "17 May 2024", authority: "Deepak", status: "Approved", reason: "" },
        { _id: "19", submittedBy: "Anjali (1009)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "19 May 2024 - 20 May 2024", days: 2, appliedOn: "18 May 2024", authority: "Meena", status: "Approved", reason: "" },
        { _id: "20", submittedBy: "Vikas (1010)", leaveType: "Special Leave", role: "Admin", leaveDate: "20 May 2024 - 22 May 2024", days: 3, appliedOn: "19 May 2024", authority: "Raj", status: "Pending", reason: "" },
        { _id: "21", submittedBy: "Pooja (1011)", leaveType: "Medical Leave", role: "Student", leaveDate: "21 May 2024 - 23 May 2024", days: 3, appliedOn: "20 May 2024", authority: "Seema", status: "Approved", reason: "" },
        { _id: "22", submittedBy: "Rohit (1012)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "22 May 2024 - 22 May 2024", days: 1, appliedOn: "21 May 2024", authority: "Asha", status: "Approved", reason: "" },
        { _id: "23", submittedBy: "Sneha (1013)", leaveType: "Sick Leave", role: "Admin", leaveDate: "23 May 2024 - 24 May 2024", days: 2, appliedOn: "22 May 2024", authority: "Ramesh", status: "Pending", reason: "" },
        { _id: "24", submittedBy: "Ajay (1014)", leaveType: "Special Leave", role: "Driver", leaveDate: "24 May 2024 - 26 May 2024", days: 3, appliedOn: "23 May 2024", authority: "Suresh", status: "Approved", reason: "" },
        { _id: "25", submittedBy: "Kavita (1015)", leaveType: "Maternity Leave", role: "Teacher", leaveDate: "01 Jun 2024 - 30 Jun 2024", days: 30, appliedOn: "20 May 2024", authority: "Anita", status: "Approved", reason: "" },
        { _id: "26", submittedBy: "Deepak (1016)", leaveType: "Medical Leave", role: "Student", leaveDate: "25 May 2024 - 27 May 2024", days: 3, appliedOn: "24 May 2024", authority: "Vinay", status: "Pending", reason: "" },
        { _id: "27", submittedBy: "Meena (1017)", leaveType: "Casual Leave", role: "Admin", leaveDate: "26 May 2024 - 26 May 2024", days: 1, appliedOn: "25 May 2024", authority: "Ritu", status: "Approved", reason: "" },
        { _id: "28", submittedBy: "Raj (1018)", leaveType: "Sick Leave", role: "Driver", leaveDate: "27 May 2024 - 28 May 2024", days: 2, appliedOn: "26 May 2024", authority: "Mukesh", status: "Approved", reason: "" },
        { _id: "29", submittedBy: "Anita (1019)", leaveType: "Special Leave", role: "Teacher", leaveDate: "28 May 2024 - 30 May 2024", days: 3, appliedOn: "27 May 2024", authority: "Sanjay", status: "Disapproved", reason: "" },
        { _id: "30", submittedBy: "Suresh (1020)", leaveType: "Medical Leave", role: "Student", leaveDate: "29 May 2024 - 31 May 2024", days: 3, appliedOn: "28 May 2024", authority: "Geeta", status: "Approved", reason: "" },
        { _id: "31", submittedBy: "Geeta (1021)", leaveType: "Casual Leave", role: "Student", leaveDate: "30 May 2024 - 30 May 2024", days: 1, appliedOn: "29 May 2024", authority: "Ravi", status: "Approved", reason: "" },
        { _id: "32", submittedBy: "Mukesh (1022)", leaveType: "Sick Leave", role: "Teacher", leaveDate: "31 May 2024 - 01 Jun 2024", days: 2, appliedOn: "30 May 2024", authority: "Anil", status: "Pending", reason: "" },
        { _id: "33", submittedBy: "Ritu (1023)", leaveType: "Medical Leave", role: "Admin", leaveDate: "01 Jun 2024 - 03 Jun 2024", days: 3, appliedOn: "31 May 2024", authority: "Pankaj", status: "Approved", reason: "" },
        { _id: "34", submittedBy: "Vinay (1024)", leaveType: "Special Leave", role: "Driver", leaveDate: "02 Jun 2024 - 04 Jun 2024", days: 3, appliedOn: "01 Jun 2024", authority: "Alok", status: "Approved", reason: "" },
        { _id: "35", submittedBy: "Sanjay (1025)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "03 Jun 2024 - 03 Jun 2024", days: 1, appliedOn: "02 Jun 2024", authority: "Neeraj", status: "Approved", reason: "" },
        { _id: "36", submittedBy: "Pankaj (1026)", leaveType: "Sick Leave", role: "Student", leaveDate: "04 Jun 2024 - 05 Jun 2024", days: 2, appliedOn: "03 Jun 2024", authority: "Komal", status: "Pending", reason: "" },
        { _id: "37", submittedBy: "Alok (1027)", leaveType: "Medical Leave", role: "Driver", leaveDate: "05 Jun 2024 - 07 Jun 2024", days: 3, appliedOn: "04 Jun 2024", authority: "Rakesh", status: "Approved", reason: "" },
        { _id: "38", submittedBy: "Neeraj (1028)", leaveType: "Casual Leave", role: "Admin", leaveDate: "06 Jun 2024 - 06 Jun 2024", days: 1, appliedOn: "05 Jun 2024", authority: "Sunita", status: "Approved", reason: "" },
        { _id: "39", submittedBy: "Komal (1029)", leaveType: "Special Leave", role: "Teacher", leaveDate: "07 Jun 2024 - 09 Jun 2024", days: 3, appliedOn: "06 Jun 2024", authority: "Ashok", status: "Disapproved", reason: "" },
        { _id: "40", submittedBy: "Rakesh (1030)", leaveType: "Medical Leave", role: "Student", leaveDate: "08 Jun 2024 - 10 Jun 2024", days: 3, appliedOn: "07 Jun 2024", authority: "Lata", status: "Approved", reason: "" },
        { _id: "41", submittedBy: "Sunita (1031)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "09 Jun 2024 - 09 Jun 2024", days: 1, appliedOn: "08 Jun 2024", authority: "Gopal", status: "Approved", reason: "" },
        { _id: "42", submittedBy: "Ashok (1032)", leaveType: "Sick Leave", role: "Admin", leaveDate: "10 Jun 2024 - 11 Jun 2024", days: 2, appliedOn: "09 Jun 2024", authority: "Rekha", status: "Pending", reason: "" },
        { _id: "43", submittedBy: "Lata (1033)", leaveType: "Medical Leave", role: "Driver", leaveDate: "11 Jun 2024 - 13 Jun 2024", days: 3, appliedOn: "10 Jun 2024", authority: "Mahesh", status: "Approved", reason: "" },
        { _id: "44", submittedBy: "Gopal (1034)", leaveType: "Special Leave", role: "Teacher", leaveDate: "12 Jun 2024 - 14 Jun 2024", days: 3, appliedOn: "11 Jun 2024", authority: "Sita", status: "Approved", reason: "" },
        { _id: "45", submittedBy: "Rekha (1035)", leaveType: "Casual Leave", role: "Student", leaveDate: "13 Jun 2024 - 13 Jun 2024", days: 1, appliedOn: "12 Jun 2024", authority: "Hari", status: "Approved", reason: "" },
        { _id: "46", submittedBy: "Mahesh (1036)", leaveType: "Sick Leave", role: "Driver", leaveDate: "14 Jun 2024 - 15 Jun 2024", days: 2, appliedOn: "13 Jun 2024", authority: "Kiran", status: "Pending", reason: "" },
        { _id: "47", submittedBy: "Sita (1037)", leaveType: "Medical Leave", role: "Admin", leaveDate: "15 Jun 2024 - 17 Jun 2024", days: 3, appliedOn: "14 Jun 2024", authority: "Ravi", status: "Approved", reason: "" },
        { _id: "48", submittedBy: "Hari (1038)", leaveType: "Casual Leave", role: "Teacher", leaveDate: "16 Jun 2024 - 16 Jun 2024", days: 1, appliedOn: "15 Jun 2024", authority: "Pooja", status: "Approved", reason: "" },
        { _id: "49", submittedBy: "Kiran (1039)", leaveType: "Special Leave", role: "Student", leaveDate: "17 Jun 2024 - 19 Jun 2024", days: 3, appliedOn: "16 Jun 2024", authority: "Ajay", status: "Disapproved", reason: "" },
        { _id: "50", submittedBy: "Ravi (1040)", leaveType: "Medical Leave", role: "Teacher", leaveDate: "18 Jun 2024 - 20 Jun 2024", days: 3, appliedOn: "17 Jun 2024", authority: "Neha", status: "Approved", reason: "" },
    ];

    useEffect(() => {
        setLeaves([...sampleData].reverse());
    }, []);

    // 🔍 Search
    const filteredLeaves = useMemo(() => {
        return leaves
            .filter((leave) =>
                Object.values(leave)
                    .join(" ")
                    .toLowerCase()
                    .includes(search.toLowerCase())
            )
            .slice(0, entries);
    }, [leaves, search, entries]);

    // 🔤 Sort A-Z
    const handleSort = () => {
        const sorted = [...leaves].sort((a, b) =>
            sortAsc
                ? a.submittedBy.localeCompare(b.submittedBy)
                : b.submittedBy.localeCompare(a.submittedBy)
        );
        setLeaves(sorted);
        setSortAsc(!sortAsc);
    };

    // 📅 Date Sort
    const parseAppliedDate = (dateStr) => {
        const [day, month, year] = dateStr.split(" ");
        return new Date(`${day} ${month} ${year}`);
    };
    const handleDateSort = () => {
        const sorted = [...leaves].sort((a, b) =>
            sortDateDesc
                ? parseAppliedDate(b.appliedOn) - parseAppliedDate(a.appliedOn) // 🔥 latest first
                : parseAppliedDate(a.appliedOn) - parseAppliedDate(b.appliedOn)
        );

        setLeaves(sorted);
        setSortDateDesc(!sortDateDesc);
    };

    // ✅ Update Status
    const updateStatus = (id, newStatus) => {
        const updated = leaves.map((leave) =>
            leave._id === id ? { ...leave, status: newStatus } : leave
        );
        setLeaves(updated);
    };

    // 🎨 Status Style
    const getStatusStyle = (status) => {
        switch (status) {
            case "Approved":
                return "bg-green-100 text-green-600";
            case "Pending":
                return "bg-yellow-100 text-yellow-600";
            case "Disapproved":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // ❌ Open Disapprove Modal
    const openDisapproveModal = (leave) => {
        setReasonModal(leave);
        setReasonText("");
        setOpenMenuId(null);
    };

    // ❌ Submit Disapprove Reason
    const submitReason = () => {
        const updated = leaves.map((leave) =>
            leave._id === reasonModal._id
                ? { ...leave, status: "Disapproved", reason: reasonText }
                : leave
        );

        setLeaves(updated);
        setReasonModal(null);
        setReasonText("");
    };

    return (
        <div className="grid-bg p-6">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-5 flex-wrap gap-3 bg-white/70 backdrop-blur-md border border-white/40 shadow-lg rounded-xl ">
                <div className="flex items-center gap-4 m-5 text-sm text-gray-600">

                    {/* 🔙 Back Button */}
                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="flex items-center gap-1 hover:text-blue-600 font-medium transition"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back to Dashboard
                    </button>

                    {/* Divider */}
                    <span className="text-gray-400">|</span>

                    {/* Current Page */}
                    <div className="flex items-center gap-2 text-blue-600 font-semibold text-base">
                        <span className="text-lg"> <CalendarPlus className="w-5 h-5" /></span>
                        Approved Leave Request List
                    </div>
                </div>

                <div className="flex gap-3 flex-wrap">
                    <div className="flex items-center gap-2 border bg-white px-3 py-1.5 rounded-md text-sm">
                        <Calendar size={16} />
                        03/11/2026 - 03/17/2026
                    </div>

                    

                    <button
                        onClick={handleSort}
                        className="flex items-center gap-2 border bg-white px-3 py-1.5 rounded-md text-sm"
                    >
                        <ArrowUpDown size={16} />
                        Sort A-Z
                    </button>

                    <button
                        onClick={handleDateSort}
                        className="flex items-center gap-2 border bg-white px-3 py-1.5 rounded-md text-sm"
                    >
                        <Calendar size={16} />
                        Sort by Date
                    </button>
                </div>
            </div>

            {/* CONTROLS */}
            <div className="flex justify-between items-center mb-3 flex-wrap gap-3 bg-white/70 backdrop-blur-md p-3 rounded-xl shadow">                <div className="flex items-center gap-2 text-sm">
                <span>Row Per Page</span>
                <select
                    value={entries}
                    onChange={(e) => setEntries(Number(e.target.value))}
                    className="border rounded-md px-2 py-1 bg-white"
                >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                </select>
            </div>

                <div className="relative">
                    <Search size={16} className="absolute left-2 top-2.5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-8 pr-3 py-1.5 border rounded-md text-sm"
                    />
                </div>
            </div>

            {/* TABLE */}
            <div className="bg-white/80 backdrop-blur-md rounded-xl shadow overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100 text-xs uppercase text-gray-600">
                        <tr>
                            <th className="px-4 py-3 text-left">Submitted By</th>
                            <th className="px-4 py-3 text-left">Leave Type</th>
                            <th className="px-4 py-3 text-left">Role</th>
                            <th className="px-4 py-3 text-left">Leave Date</th>
                            <th className="px-4 py-3 text-left">Days</th>
                            <th className="px-4 py-3 text-left">Applied On</th>
                            <th className="px-4 py-3 text-left">Authority</th>
                            <th className="px-4 py-3 text-left">Status</th>
                            <th className="px-4 py-3 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredLeaves.map((leave) => (
                            <tr key={leave._id} className="border-b hover:bg-gray-50">
                                <td className="px-4 py-3">{leave.submittedBy}</td>
                                <td className="px-4 py-3">{leave.leaveType}</td>
                                <td className="px-4 py-3">{leave.role}</td>
                                <td className="px-4 py-3">{leave.leaveDate}</td>
                                <td className="px-4 py-3">{leave.days}</td>
                                <td className="px-4 py-3">{leave.appliedOn}</td>
                                <td className="px-4 py-3">{leave.authority}</td>

                                <td className="px-4 py-3">
                                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusStyle(leave.status)}`}>
                                        {leave.status}
                                    </span>
                                </td>

                                <td className="px-4 py-3 text-center relative">
                                    <button
                                        onClick={() =>
                                            setOpenMenuId(openMenuId === leave._id ? null : leave._id)
                                        }
                                        className="p-1 rounded hover:bg-gray-200"
                                    >
                                        <MoreVertical size={18} />
                                    </button>

                                    {openMenuId === leave._id && (
                                        <div className="absolute right-4 mt-2 w-36 bg-white border rounded-md shadow-lg z-50 text-sm">
                                            <button
                                                onClick={() => {
                                                    setSelectedLeave(leave);
                                                    setOpenMenuId(null);
                                                }}
                                                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full"
                                            >
                                                <Eye size={16} /> View
                                            </button>

                                            {leave.status === "Pending" && (
                                                <>
                                                    <button
                                                        onClick={() => {
                                                            updateStatus(leave._id, "Approved");
                                                            setOpenMenuId(null);
                                                        }}
                                                        className="flex items-center gap-2 px-3 py-2 text-green-600 hover:bg-gray-100 w-full"
                                                    >
                                                        <CheckCircle size={16} /> Approve
                                                    </button>

                                                    <button
                                                        onClick={() => openDisapproveModal(leave)}
                                                        className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-gray-100 w-full"
                                                    >
                                                        <XCircle size={16} /> Disapprove
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* VIEW MODAL */}
            {selectedLeave && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white p-5 rounded-lg w-96">
                        <h3 className="font-semibold mb-3">Leave Details</h3>

                        <p><b>{selectedLeave.submittedBy}</b></p>
                        <p>{selectedLeave.leaveType}</p>
                        <p>{selectedLeave.leaveDate}</p>
                        <p>Status: {selectedLeave.status}</p>

                        {selectedLeave.status === "Disapproved" && (
                            <p className="mt-2 text-red-600">
                                <b>Reason:</b> {selectedLeave.reason || "No reason provided"}
                            </p>
                        )}

                        <button
                            onClick={() => setSelectedLeave(null)}
                            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* DISAPPROVE MODAL */}
            {reasonModal && (
                <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
                    <div className="bg-white p-5 rounded w-96">
                        <h3 className="font-semibold mb-2 text-red-600">
                            Disapprove Reason
                        </h3>

                        <textarea
                            className="w-full border rounded p-2"
                            rows="3"
                            placeholder="Enter reason..."
                            value={reasonText}
                            onChange={(e) => setReasonText(e.target.value)}
                        />

                        <div className="flex gap-2 mt-3">
                            <button
                                onClick={submitReason}
                                disabled={!reasonText.trim()}
                                className="bg-red-600 text-white px-3 py-1 rounded disabled:opacity-50"
                            >
                                Submit
                            </button>

                            <button
                                onClick={() => setReasonModal(null)}
                                className="border px-3 py-1 rounded"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Leaves;