import React, { useState, useEffect } from 'react';
import { Plus, Eye, Edit2, Trash2, CheckCircle, AlertTriangle, Clock, Users, X } from 'lucide-react';

const Meetings = () => {
  const meetingsData = [
    {
      id: 1,
      title: "PTM - Class 6",
      type: "PTM",
      date: "2026-04-02",
      startTime: "14:00",
      endTime: "17:00",
      venue: "School Building - Classrooms",
      participants: "All Teachers, Class 6 Parents",
      slotDuration: 15,
      status: "Upcoming",
      slots: [
        { time: "14:00-14:15", studentName: "Arjun Sharma", parentName: "Mr. Sharma", teacherName: "Ms. Priya", status: "Confirmed", remarks: "" },
        { time: "14:15-14:30", studentName: "Divya Kumar", parentName: "Mrs. Kumar", teacherName: "Ms. Priya", status: "Confirmed", remarks: "" },
        { time: "14:30-14:45", studentName: "Esha Singh", parentName: "Mr. Singh", teacherName: "Ms. Priya", status: "Pending", remarks: "" },
        { time: "14:45-15:00", studentName: "Farhan Ahmed", parentName: "Mrs. Ahmed", teacherName: "Mr. Raj", status: "Confirmed", remarks: "" },
        { time: "15:00-15:15", studentName: "Geeta Patel", parentName: "Mr. Patel", teacherName: "Mr. Raj", status: "Available", remarks: "" },
        { time: "15:15-15:30", studentName: "Hamid Khan", parentName: "Mrs. Khan", teacherName: "Mr. Raj", status: "Confirmed", remarks: "" },
        { time: "15:30-15:45", studentName: "Isha Verma", parentName: "Mr. Verma", teacherName: "Ms. Anjali", status: "Confirmed", remarks: "" },
        { time: "15:45-16:00", studentName: "Jyoti Desai", parentName: "Mrs. Desai", teacherName: "Ms. Anjali", status: "Pending", remarks: "" },
        { time: "16:00-16:15", studentName: "Krish Gupta", parentName: "Mr. Gupta", teacherName: "Ms. Anjali", status: "Available", remarks: "" },
        { time: "16:15-16:30", studentName: "Lena Nair", parentName: "Mrs. Nair", teacherName: "Mr. Vikram", status: "Confirmed", remarks: "" },
        { time: "16:30-16:45", studentName: "Maya Saxena", parentName: "Mr. Saxena", teacherName: "Mr. Vikram", status: "Available", remarks: "" },
        { time: "16:45-17:00", studentName: "Nikhil Reddy", parentName: "Mrs. Reddy", teacherName: "Mr. Vikram", status: "Confirmed", remarks: "" }
      ]
    },
    {
      id: 2,
      title: "PTM - Class 7",
      type: "PTM",
      date: "2026-04-03",
      startTime: "14:00",
      endTime: "17:00",
      venue: "School Building - Classrooms",
      participants: "All Teachers, Class 7 Parents",
      slotDuration: 15,
      status: "Upcoming",
      slots: [
        { time: "14:00-14:15", studentName: "Aiden James", parentName: "Mr. James", teacherName: "Ms. Rose", status: "Confirmed", remarks: "" },
        { time: "14:15-14:30", studentName: "Bella Chen", parentName: "Mrs. Chen", teacherName: "Ms. Rose", status: "Available", remarks: "" },
        { time: "14:30-14:45", studentName: "Chirag Mukherjee", parentName: "Mr. Mukherjee", teacherName: "Mr. Dev", status: "Confirmed", remarks: "" },
        { time: "14:45-15:00", studentName: "Diya Malhotra", parentName: "Mrs. Malhotra", teacherName: "Mr. Dev", status: "Pending", remarks: "" },
        { time: "15:00-15:15", studentName: "Ethan Smith", parentName: "Mr. Smith", teacherName: "Mr. Dev", status: "Available", remarks: "" },
        { time: "15:15-15:30", studentName: "Fiona Brown", parentName: "Mrs. Brown", teacherName: "Ms. Rita", status: "Confirmed", remarks: "" },
        { time: "15:30-15:45", studentName: "Gaurav Tiwari", parentName: "Mr. Tiwari", teacherName: "Ms. Rita", status: "Confirmed", remarks: "" },
        { time: "15:45-16:00", studentName: "Hannah Williams", parentName: "Mr. Williams", teacherName: "Ms. Rita", status: "Pending", remarks: "" },
        { time: "16:00-16:15", studentName: "Ian Taylor", parentName: "Mrs. Taylor", teacherName: "Mr. Arun", status: "Available", remarks: "" },
        { time: "16:15-16:30", studentName: "Jade Davis", parentName: "Mr. Davis", teacherName: "Mr. Arun", status: "Confirmed", remarks: "" },
        { time: "16:30-16:45", studentName: "Karan Singh", parentName: "Mrs. Singh", teacherName: "Mr. Arun", status: "Available", remarks: "" },
        { time: "16:45-17:00", studentName: "Laura Wilson", parentName: "Mr. Wilson", teacherName: "Ms. Neha", status: "Pending", remarks: "" }
      ]
    },
    {
      id: 3,
      title: "Staff Monthly Meeting",
      type: "Staff Meeting",
      date: "2026-03-25",
      startTime: "15:30",
      endTime: "17:00",
      venue: "Staff Room",
      participants: "All Teachers",
      slotDuration: null,
      status: "Upcoming",
      slots: []
    },
    {
      id: 4,
      title: "Board of Directors Meeting",
      type: "Board Meeting",
      date: "2026-04-15",
      startTime: "10:00",
      endTime: "12:00",
      venue: "Principal's Office",
      participants: "Board Members, Principal",
      slotDuration: null,
      status: "Upcoming",
      slots: []
    },
    {
      id: 5,
      title: "PTM - Class 9",
      type: "PTM",
      date: "2026-02-20",
      startTime: "14:00",
      endTime: "17:00",
      venue: "School Building - Classrooms",
      participants: "All Teachers, Class 9 Parents",
      slotDuration: 15,
      status: "Completed",
      slots: [
        { time: "14:00-14:15", studentName: "Aryan Kapoor", parentName: "Mr. Kapoor", teacherName: "Ms. Priya", status: "Confirmed", remarks: "Good academic progress" },
        { time: "14:15-14:30", studentName: "Bhuvi Nayak", parentName: "Mrs. Nayak", teacherName: "Ms. Priya", status: "Confirmed", remarks: "Needs improvement in Science" }
      ]
    },
    {
      id: 6,
      title: "Parent Orientation Program",
      type: "Parent Meeting",
      date: "2026-02-10",
      startTime: "18:00",
      endTime: "19:30",
      venue: "School Auditorium",
      participants: "New Parents",
      slotDuration: null,
      status: "Completed",
      slots: []
    }
  ];

  const [meetings, setMeetings] = useState(meetingsData);
  const [filteredMeetings, setFilteredMeetings] = useState(meetingsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showViewDrawer, setShowViewDrawer] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [attendanceData, setAttendanceData] = useState({});
  const [formData, setFormData] = useState({
    title: '',
    type: 'PTM',
    date: '',
    startTime: '14:00',
    endTime: '17:00',
    venue: '',
    participants: 'All Teachers, Class 6 Parents',
    slotDuration: '15',
    sendNotification: true
  });

  // TODO: fetch from /api/principal/meetings?school_id=
  useEffect(() => {
    applyFilters();
  }, [searchTerm, typeFilter, statusFilter, dateFrom, dateTo, meetings]);

  const applyFilters = () => {
    let filtered = meetings;

    if (searchTerm) {
      filtered = filtered.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (typeFilter !== 'All') {
      filtered = filtered.filter(m => m.type === typeFilter);
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(m => m.status === statusFilter);
    }

    if (dateFrom) {
      filtered = filtered.filter(m => new Date(m.date) >= new Date(dateFrom));
    }

    if (dateTo) {
      filtered = filtered.filter(m => new Date(m.date) <= new Date(dateTo));
    }

    setFilteredMeetings(filtered);
  };

  const typeColors = {
    PTM: 'bg-blue-100 text-blue-800 border-blue-300',
    'Staff Meeting': 'bg-purple-100 text-purple-800 border-purple-300',
    'Parent Meeting': 'bg-green-100 text-green-800 border-green-300',
    'Board Meeting': 'bg-orange-100 text-orange-800 border-orange-300'
  };

  const statusColors = {
    Upcoming: 'bg-yellow-100 text-yellow-800',
    Completed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800'
  };

  const handleScheduleClick = () => {
    setEditingId(null);
    setFormData({
      title: '',
      type: 'PTM',
      date: '',
      startTime: '14:00',
      endTime: '17:00',
      venue: '',
      participants: 'All Teachers, Class 6 Parents',
      slotDuration: '15',
      sendNotification: true
    });
    setShowScheduleModal(true);
  };

  const handleEdit = (meeting) => {
    setEditingId(meeting.id);
    setFormData({
      title: meeting.title,
      type: meeting.type,
      date: meeting.date,
      startTime: meeting.startTime,
      endTime: meeting.endTime,
      venue: meeting.venue,
      participants: meeting.participants,
      slotDuration: meeting.slotDuration ? meeting.slotDuration.toString() : '',
      sendNotification: true
    });
    setShowScheduleModal(true);
  };

  const handleSave = () => {
    if (!formData.title.trim() || !formData.date || !formData.venue.trim()) {
      alert('Please fill all required fields');
      return;
    }

    if (editingId) {
      // TODO: POST /api/principal/meetings?school_id=
      setMeetings(meetings.map(m => 
        m.id === editingId 
          ? { 
              ...m, 
              title: formData.title,
              type: formData.type,
              date: formData.date,
              startTime: formData.startTime,
              endTime: formData.endTime,
              venue: formData.venue,
              participants: formData.participants,
              slotDuration: formData.slotDuration ? parseInt(formData.slotDuration) : null
            }
          : m
      ));
      alert('Meeting updated successfully');
    } else {
      // TODO: POST /api/principal/meetings?school_id=
      const newMeeting = {
        id: Math.max(...meetings.map(m => m.id)) + 1,
        title: formData.title,
        type: formData.type,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        venue: formData.venue,
        participants: formData.participants,
        slotDuration: formData.slotDuration ? parseInt(formData.slotDuration) : null,
        status: 'Upcoming',
        slots: []
      };
      setMeetings([...meetings, newMeeting]);
      alert('Meeting scheduled successfully');
    }

    setShowScheduleModal(false);
  };

  const handleView = (meeting) => {
    setSelectedMeeting(meeting);
    setShowViewDrawer(true);
  };

  const handleViewAttendance = (meeting) => {
    setSelectedMeeting(meeting);
    const attendanceObj = {};
    const teachers = ['Ms. Priya', 'Mr. Raj', 'Ms. Anjali', 'Mr. Vikram', 'Mr. Dev', 'Ms. Rita', 'Mr. Arun', 'Ms. Neha'];
    teachers.forEach(teacher => {
      attendanceObj[teacher] = true;
    });
    setAttendanceData(attendanceObj);
    setShowAttendanceModal(true);
  };

  const handleDelete = (meeting) => {
    setSelectedMeeting(meeting);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setMeetings(meetings.filter(m => m.id !== selectedMeeting.id));
    setShowDeleteConfirm(false);
    alert('Meeting cancelled');
  };

  const saveAttendance = () => {
    alert('Attendance saved successfully');
    setShowAttendanceModal(false);
  };

  const totalMeetings = meetings.length;
  const upcomingMeetings = meetings.filter(m => m.status === 'Upcoming').length;
  const totalSlots = meetings.reduce((sum, m) => sum + (m.slots ? m.slots.length : 0), 0);
  const confirmedSlots = meetings.reduce((sum, m) => sum + (m.slots ? m.slots.filter(s => s.status === 'Confirmed').length : 0), 0);

  return (
    <div className="min-h-screen bg-grey-50">
      <main className="md:ml-64 mt-20 p-6">
        {/* Page Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-grey-900">Meeting Schedule</h1>
            <p className="text-grey-600 mt-1">Schedule and manage Parent Teacher Meetings</p>
          </div>
          <button
            onClick={handleScheduleClick}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus size={20} />
            Schedule Meeting
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
            <p className="text-grey-600 text-sm">Total Meetings Scheduled</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{totalMeetings}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
            <p className="text-grey-600 text-sm">Upcoming Meetings</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{upcomingMeetings}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
            <p className="text-grey-600 text-sm">Total Slots Available</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{totalSlots}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
            <p className="text-grey-600 text-sm">Confirmations Received</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{confirmedSlots}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All</option>
              <option>PTM</option>
              <option>Staff Meeting</option>
              <option>Parent Meeting</option>
              <option>Board Meeting</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All</option>
              <option>Upcoming</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Meetings List */}
        <div className="space-y-4">
          {filteredMeetings.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <p className="text-grey-600">No meetings found</p>
            </div>
          ) : (
            filteredMeetings.map(meeting => (
              <div key={meeting.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[meeting.type]}`}>
                      {meeting.type}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[meeting.status]}`}>
                      {meeting.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleView(meeting)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition"
                      title="View Details"
                    >
                      <Eye size={18} className="text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleEdit(meeting)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition"
                      title="Edit"
                    >
                      <Edit2 size={18} className="text-blue-600" />
                    </button>
                    {meeting.status === 'Completed' && (
                      <button
                        onClick={() => handleViewAttendance(meeting)}
                        className="p-2 hover:bg-green-100 rounded-lg transition"
                        title="View Attendance"
                      >
                        <CheckCircle size={18} className="text-green-600" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(meeting)}
                      className="p-2 hover:bg-red-100 rounded-lg transition"
                      title="Cancel"
                    >
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-grey-900 mb-3">{meeting.title}</h3>

                <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-grey-700">
                  <p>📅 {new Date(meeting.date).toLocaleDateString()}</p>
                  <p>🕐 {meeting.startTime} - {meeting.endTime}</p>
                  <p>📍 {meeting.venue}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-grey-600">
                  <span className="flex items-center gap-1">
                    <Users size={16} /> {meeting.participants}
                  </span>
                  {meeting.type === 'PTM' && meeting.slots && meeting.slots.length > 0 && (
                    <span>
                      {meeting.slots.length} slots • {meeting.slots.filter(s => s.status === 'Confirmed').length} confirmed • {meeting.slots.filter(s => s.status === 'Available').length} available
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* View Meeting Drawer */}
      {showViewDrawer && selectedMeeting && (
        <div className="fixed right-0 top-0 h-full w-full lg:w-96 bg-white shadow-lg overflow-y-auto z-50">
          <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
            <h2 className="text-xl font-bold text-grey-900">Meeting Details</h2>
            <button
              onClick={() => setShowViewDrawer(false)}
              className="p-2 hover:bg-grey-100 rounded-lg"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-3">{selectedMeeting.title}</h3>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[selectedMeeting.type]}`}>
                  {selectedMeeting.type}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[selectedMeeting.status]}`}>
                  {selectedMeeting.status}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-grey-700 text-sm">
              <p><span className="font-semibold">📅 Date:</span> {new Date(selectedMeeting.date).toLocaleDateString()}</p>
              <p><span className="font-semibold">🕐 Time:</span> {selectedMeeting.startTime} - {selectedMeeting.endTime}</p>
              <p><span className="font-semibold">📍 Venue:</span> {selectedMeeting.venue}</p>
              <p><span className="font-semibold">👥 Participants:</span> {selectedMeeting.participants}</p>
            </div>

            {selectedMeeting.type === 'PTM' && selectedMeeting.slots && selectedMeeting.slots.length > 0 && (
              <div>
                <p className="font-semibold text-grey-900 mb-3">PTM Slot Booking</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-grey-100">
                        <th className="border border-grey-300 px-2 py-2 text-left">Time</th>
                        <th className="border border-grey-300 px-2 py-2 text-left">Student</th>
                        <th className="border border-grey-300 px-2 py-2 text-left">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedMeeting.slots.map((slot, idx) => (
                        <tr key={idx} className="hover:bg-grey-50">
                          <td className="border border-grey-300 px-2 py-2">{slot.time}</td>
                          <td className="border border-grey-300 px-2 py-2">{slot.studentName}</td>
                          <td className="border border-grey-300 px-2 py-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              slot.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                              slot.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-grey-100 text-grey-800'
                            }`}>
                              {slot.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-3 text-sm text-grey-600">
                  <p>Total: {selectedMeeting.slots.length} | Confirmed: {selectedMeeting.slots.filter(s => s.status === 'Confirmed').length} | Pending: {selectedMeeting.slots.filter(s => s.status === 'Pending').length} | Available: {selectedMeeting.slots.filter(s => s.status === 'Available').length}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Schedule Meeting Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
              <h2 className="text-2xl font-bold text-grey-900">
                {editingId ? 'Edit Meeting' : 'Schedule Meeting'}
              </h2>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="p-2 hover:bg-grey-100 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Meeting Title <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. PTM - Class 6"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">
                    Meeting Type <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>PTM</option>
                    <option>Staff Meeting</option>
                    <option>Parent Meeting</option>
                    <option>Board Meeting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">
                    Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Start Time</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Venue <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Meeting venue or building location"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">Participants</label>
                <input
                  type="text"
                  value={formData.participants}
                  onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. All Teachers, Class 6 Parents"
                />
              </div>

              {formData.type === 'PTM' && (
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Slot Duration (minutes)</label>
                  <select
                    value={formData.slotDuration}
                    onChange={(e) => setFormData({ ...formData, slotDuration: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="10">10 min</option>
                    <option value="15">15 min</option>
                    <option value="20">20 min</option>
                    <option value="30">30 min</option>
                  </select>
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.sendNotification}
                  onChange={(e) => setFormData({ ...formData, sendNotification: e.target.checked })}
                  className="rounded"
                  id="sendNotification"
                />
                <label htmlFor="sendNotification" className="text-grey-700">Send notification to parents</label>
              </div>
            </div>

            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {editingId ? 'Update Meeting' : 'Schedule Meeting'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Attendance Modal */}
      {showAttendanceModal && selectedMeeting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
              <h2 className="text-lg font-bold text-grey-900">{selectedMeeting.title}</h2>
              <button
                onClick={() => setShowAttendanceModal(false)}
                className="p-2 hover:bg-grey-100 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm text-grey-600 mb-4">Mark teacher attendance</p>
              <div className="space-y-3">
                {Object.keys(attendanceData).map(teacher => (
                  <label key={teacher} className="flex items-center gap-3 p-3 border border-grey-200 rounded-lg hover:bg-grey-50">
                    <input
                      type="checkbox"
                      checked={attendanceData[teacher]}
                      onChange={(e) => setAttendanceData({ ...attendanceData, [teacher]: e.target.checked })}
                      className="rounded"
                    />
                    <span className="text-grey-900 flex-1">{teacher}</span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${attendanceData[teacher] ? 'bg-green-100 text-green-800' : 'bg-grey-100 text-grey-800'}`}>
                      {attendanceData[teacher] ? 'Present' : 'Absent'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowAttendanceModal(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={saveAttendance}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Save Attendance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedMeeting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <AlertTriangle size={24} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-grey-900 mb-2">Cancel Meeting</h3>
              <p className="text-grey-700 mb-6">
                Are you sure you want to cancel "{selectedMeeting.title}"? This action cannot be undone.
              </p>
            </div>
            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Keep Meeting
              </button>
              <button
                onClick={confirmDelete}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Cancel Meeting
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Meetings;
