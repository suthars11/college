import { useState, useEffect } from 'react';
import { CalendarCheck, Clock, MapPin, User, ChevronDown, ChevronUp, Check, X } from 'lucide-react';

export default function ParentMeetings() {
  const [meetings, setMeetings] = useState([]);
  const [responses, setResponses] = useState({});
  const [bookedSlots, setBookedSlots] = useState({});
  const [showPastMeetings, setShowPastMeetings] = useState(false);
  const [showSlotModal, setShowSlotModal] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [toast, setToast] = useState(null);

  // Dummy data
  const upcomingMeetings = [
    {
      id: 1,
      type: 'PTM',
      title: 'PTM for Class 6',
      date: 'March 30, 2026',
      time: '9:00 - 11:00 AM',
      venue: 'Room 12',
      teacher: 'Mrs. Sharma',
      availableSlots: ['9:00 AM', '9:15 AM', '9:30 AM', '9:45 AM', '10:00 AM', '10:15 AM', '10:30 AM']
    },
    {
      id: 2,
      type: 'PTM',
      title: 'PTM for Class 6 Science',
      date: 'April 5, 2026',
      time: '2:00 - 3:00 PM',
      venue: 'Lab 2',
      teacher: 'Mr. Patel',
      availableSlots: ['2:00 PM', '2:15 PM', '2:30 PM', '2:45 PM', '3:00 PM']
    },
    {
      id: 3,
      type: 'Orientation',
      title: 'Parent Orientation',
      date: 'April 10, 2026',
      time: '10:00 - 11:30 AM',
      venue: 'School Auditorium',
      teacher: 'Principal Office',
      availableSlots: []
    }
  ];

  const pastMeetings = [
    {
      id: 101,
      title: 'PTM December 2025',
      date: 'December 15, 2025',
      teacher: 'Mrs. Sharma',
      attendance: true,
      remarks: 'Discussed improvement areas'
    },
    {
      id: 102,
      title: 'PTM September 2025',
      date: 'September 20, 2025',
      teacher: 'Mr. Patel',
      attendance: false,
      remarks: '-'
    },
    {
      id: 103,
      title: 'Annual Day Meeting',
      date: 'February 28, 2026',
      teacher: 'Principal Office',
      attendance: true,
      remarks: 'Discussed event roles'
    }
  ];

  useEffect(() => {
    // TODO: fetch from /api/parent/meetings?school_id=&student_id= on page load
    setMeetings(upcomingMeetings);
  }, []);

  const handleResponse = (meetingId, response) => {
    // TODO: PATCH /api/parent/meetings/:id/respond?school_id= on attendance response
    setResponses(prev => ({
      ...prev,
      [meetingId]: response
    }));
    const responseText = response === 'yes' ? 'Attending' : 'Not Attending';
    showToast(`${responseText} recorded for this meeting`);
  };

  const handleBookSlot = (meeting) => {
    setSelectedMeeting(meeting);
    setShowSlotModal(true);
    setSelectedSlot(null);
  };

  const handleConfirmSlot = () => {
    if (!selectedSlot) return;
    
    // TODO: POST /api/parent/meetings/:id/book-slot?school_id= on Confirm Slot
    setBookedSlots(prev => ({
      ...prev,
      [selectedMeeting.id]: selectedSlot
    }));
    showToast(`Slot booked for ${selectedSlot}. See you at the meeting!`);
    setShowSlotModal(false);
    setSelectedMeeting(null);
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  const getTypeColor = (type) => {
    switch(type) {
      case 'PTM': return 'bg-blue-100 text-blue-600';
      case 'Staff': return 'bg-purple-100 text-purple-600';
      case 'Orientation': return 'bg-emerald-100 text-emerald-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'PTM': return 'bg-blue-50';
      case 'Staff': return 'bg-purple-50';
      case 'Orientation': return 'bg-emerald-50';
      default: return 'bg-slate-50';
    }
  };

  const summaryCards = [
    {
      label: 'Upcoming Meetings',
      value: upcomingMeetings.length,
      icon: CalendarCheck,
      bg: 'bg-blue-50',
      color: 'text-blue-600'
    },
    {
      label: 'Slot Booked',
      value: Object.keys(bookedSlots).length,
      icon: Check,
      bg: 'bg-emerald-50',
      color: 'text-emerald-600'
    },
    {
      label: 'Pending Response',
      value: upcomingMeetings.length - Object.keys(responses).length,
      icon: Clock,
      bg: 'bg-rose-50',
      color: 'text-rose-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className={`${getTypeIcon('PTM')} p-4 rounded-2xl`}>
              <CalendarCheck className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800">Meetings & PTM</h1>
              <p className="text-slate-400 mt-2">Schedule slots and respond to meeting invites</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Live: March 2026</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{card.label}</p>
                <h3 className="text-4xl font-black text-slate-800">{card.value}</h3>
              </div>
              <div className={`${card.bg} p-3 rounded-2xl`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Meetings */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Upcoming Meetings</h2>
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <div key={meeting.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8">
              <div className="flex items-start justify-between gap-8">
                {/* Left Side */}
                <div className="flex-1">
                  <div className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 ${getTypeColor(meeting.type)}`}>
                    {meeting.type}
                  </div>
                  <h3 className="text-lg font-black text-slate-800 mb-4">{meeting.title}</h3>
                  
                  <div className="space-y-2 text-slate-600">
                    <div className="flex items-center gap-3">
                      <CalendarCheck className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-semibold">{meeting.date} • {meeting.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-semibold">{meeting.venue}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-semibold">{meeting.teacher}</span>
                    </div>
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-col items-end gap-4 min-w-max">
                  {/* Response Buttons or Badge */}
                  {responses[meeting.id] ? (
                    <div className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      responses[meeting.id] === 'yes' 
                        ? 'bg-emerald-100 text-emerald-600' 
                        : 'bg-rose-100 text-rose-600'
                    }`}>
                      {responses[meeting.id] === 'yes' ? '✓ Attending' : '✗ Not Attending'}
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleResponse(meeting.id, 'yes')}
                        className="flex items-center gap-2 px-4 py-2 border-2 border-emerald-600 text-emerald-600 font-bold rounded-2xl hover:bg-emerald-50 transition-all"
                      >
                        <Check className="w-4 h-4" />
                        Will Attend
                      </button>
                      <button
                        onClick={() => handleResponse(meeting.id, 'no')}
                        className="flex items-center gap-2 px-4 py-2 border-2 border-rose-600 text-rose-600 font-bold rounded-2xl hover:bg-rose-50 transition-all"
                      >
                        <X className="w-4 h-4" />
                        Cannot Attend
                      </button>
                    </div>
                  )}

                  {/* Booked Slot or Book Slot Button */}
                  {bookedSlots[meeting.id] ? (
                    <div className="px-4 py-2 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-600 uppercase tracking-widest">
                      Slot: {bookedSlots[meeting.id]} ✓
                    </div>
                  ) : meeting.type === 'PTM' ? (
                    <button
                      onClick={() => handleBookSlot(meeting)}
                      className="px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                    >
                      Book Slot
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Meetings */}
      <div className="mb-10">
        <button
          onClick={() => setShowPastMeetings(!showPastMeetings)}
          className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-6 hover:text-blue-600 transition-colors"
        >
          Past Meetings
          {showPastMeetings ? (
            <ChevronUp className="w-6 h-6" />
          ) : (
            <ChevronDown className="w-6 h-6" />
          )}
        </button>

        {showPastMeetings && (
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Meeting Name</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Teacher</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pastMeetings.map((meeting) => (
                    <tr key={meeting.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-800">{meeting.title}</td>
                      <td className="px-6 py-4 text-slate-600">{meeting.date}</td>
                      <td className="px-6 py-4 text-slate-600">{meeting.teacher}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          meeting.attendance 
                            ? 'bg-emerald-100 text-emerald-600' 
                            : 'bg-rose-100 text-rose-600'
                        }`}>
                          {meeting.attendance ? 'Attended' : 'Not Attended'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{meeting.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Slot Booking Modal */}
      {showSlotModal && selectedMeeting && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-black text-slate-800 mb-2">Book Your Slot</h2>
            
            <div className="bg-slate-50 rounded-2xl p-4 mb-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Meeting</p>
              <p className="font-bold text-slate-800">{selectedMeeting.title}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-2">Teacher</p>
              <p className="font-bold text-slate-800">{selectedMeeting.teacher}</p>
            </div>

            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Available Slots</p>
            <div className="grid grid-cols-4 gap-2 mb-6">
              {selectedMeeting.availableSlots.map((slot, idx) => {
                const isBooked = idx === 3; // 9:45 AM is booked
                return (
                  <button
                    key={idx}
                    onClick={() => !isBooked && setSelectedSlot(slot)}
                    disabled={isBooked}
                    className={`py-2 px-1 rounded-lg font-semibold text-[10px] transition-all ${
                      isBooked
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : selectedSlot === slot
                        ? 'bg-blue-600 text-white'
                        : 'border-2 border-slate-200 text-slate-600 hover:border-blue-600'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowSlotModal(false);
                  setSelectedMeeting(null);
                }}
                className="flex-1 px-6 py-3 border-2 border-slate-200 text-slate-800 font-bold rounded-2xl hover:border-slate-300 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSlot}
                disabled={!selectedSlot}
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Slot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-4 rounded-2xl shadow-2xl z-40 animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-sm">
          <p className="font-semibold">{toast}</p>
        </div>
      )}
    </div>
  );
}
