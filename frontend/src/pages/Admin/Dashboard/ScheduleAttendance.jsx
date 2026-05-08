import React, { useState } from 'react';
import { Calendar, Users, MapPin, ChevronRight, Plus, AlertCircle, UserX, Clock, Zap, X, Upload, Paperclip } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';

const EVENT_CATEGORIES = ['Academic', 'Exam', 'Meeting', 'Workshop', 'Holiday', 'Sports', 'Cultural', 'Other'];

const ScheduleAttendance = ({
  calendarDate,
  calendarDays,
  isSameDate,
  selectedDate,
  eventDateKeys,
  handlePreviousMonth,
  handleNextMonth,
  handleDateSelect,
  getFilteredEvents,
  addNotification,
  activeAttendanceTab,
  setActiveAttendanceTab,
  attendanceData,
  monthlyAttendanceData,
  quickLinks,
  handleQuickLinkClick,
  onAddEvent,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [attachmentName, setAttachmentName] = useState('');
  const [form, setForm] = useState({
    eventFor: 'All',
    title: '',
    category: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    message: '',
  });

  const handleFormChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleFileChange = (e) => {
    if (e.target.files[0]) setAttachmentName(e.target.files[0].name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.startDate || !form.startTime) return;
    const newEvent = {
      id: Date.now(),
      title: form.title,
      date: form.startDate,
      time: (() => {
        const [h, m] = form.startTime.split(':');
        const hr = parseInt(h);
        return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
      })(),
      location: form.category || 'TBD',
      priority: 'medium',
      participants: 0,
      avatars: [],
      eventFor: form.eventFor,
      message: form.message,
    };
    onAddEvent(newEvent);
    addNotification('New event added successfully', 'success');
    setShowForm(false);
    setForm({ eventFor: 'All', title: '', category: '', startDate: '', endDate: '', startTime: '', endTime: '', message: '' });
    setAttachmentName('');
  };

  return (
    <>
    {/* New Event Modal */}
    {showForm && (
      <div className="fixed inset-0 bg-black bg-opacity-40 z-[60] flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl">
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">New Event</h3>
            <button onClick={() => setShowForm(false)} className="p-1.5 rounded-full hover:bg-gray-100 transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
            {/* Event For */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event For</label>
              <div className="flex items-center gap-5">
                {['All', 'Students', 'Staffs'].map(opt => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                    <input
                      type="radio"
                      name="eventFor"
                      value={opt}
                      checked={form.eventFor === opt}
                      onChange={() => handleFormChange('eventFor', opt)}
                      className="accent-blue-600 w-4 h-4"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </div>

            {/* Event Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Event Title</label>
              <input
                required
                type="text"
                placeholder="Enter Title"
                value={form.title}
                onChange={e => handleFormChange('title', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Event Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Event Category</label>
              <div className="relative">
                <select
                  value={form.category}
                  onChange={e => handleFormChange('category', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                >
                  <option value="">Select</option>
                  {EVENT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date</label>
                <input
                  required
                  type="date"
                  value={form.startDate}
                  onChange={e => handleFormChange('startDate', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={e => handleFormChange('endDate', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Times */}
            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Time</label>
                <input
                  required
                  type="time"
                  value={form.startTime}
                  onChange={e => handleFormChange('startTime', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">End Time</label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={e => handleFormChange('endTime', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Attachment */}

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 mb-1">Attachment</p>
              <p className="text-xs text-gray-500 mb-3">Upload size of 4MB, Accepted Format PDF</p>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" />
                  Upload
                  <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                </label>
                {attachmentName && (
                  <span className="text-sm text-gray-600 flex items-center gap-1.5">
                    <Paperclip className="w-3.5 h-3.5 text-gray-400" />
                    {attachmentName}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
              <textarea
                rows={3}
                placeholder="Enter event description or message..."
                value={form.message}
                onChange={e => handleFormChange('message', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    )}

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Schedule Section */}
      <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-lg flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            Schedule
          </h3>
          <div className="flex items-center space-x-2">
            <button onClick={() => setShowForm(true)} className="text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
              <Plus className="w-4 h-4 mr-1" /> Add Schedule
            </button>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium">{calendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            <div className="flex space-x-2">
              <button onClick={handlePreviousMonth} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight className="w-4 h-4 transform rotate-180" />
              </button>
              <button onClick={handleNextMonth} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
              <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">{day}</div>
            ))}
            {calendarDays.map((dayDate, i) => {
              const isEmptyCell = !dayDate;
              const today = new Date();
              const isToday = dayDate ? isSameDate(dayDate, today) : false;
              const isSelected = dayDate ? isSameDate(dayDate, selectedDate) : false;
              const hasEvent = dayDate ? eventDateKeys.has(`${dayDate.getFullYear()}-${dayDate.getMonth()}-${dayDate.getDate()}`) : false;

              return (
//                   logic added
                <button key={i} onClick={() => dayDate && handleDateSelect(dayDate)} disabled={isEmptyCell}
                  className={`relative p-2 text-sm rounded-lg transition-all ${isEmptyCell ? 'text-gray-300 cursor-default' : 'hover:bg-gray-100 cursor-pointer'} ${isSelected && !isEmptyCell ? 'bg-blue-500 text-white hover:bg-blue-600' : ''} ${isToday && !isSelected ? 'border-2 border-blue-500' : ''} ${hasEvent && !isSelected && !isToday ? 'font-semibold' : ''}`}>
                  {dayDate ? dayDate.getDate() : ''}
                  {hasEvent && !isToday && <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>}
                </button>
              );
            })}
          </div>
        </div>

        <h4 className="font-medium mb-3 flex items-center justify-between">
          <span>Upcoming Events</span>
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">{getFilteredEvents().length} events</span>
        </h4>

        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {getFilteredEvents().map((event) => (
            <div key={event.id} className="group p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all cursor-pointer">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${event.priority === 'high' ? 'bg-red-500' : event.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                  <h5 className="font-medium group-hover:text-blue-600 transition-colors">{event.title}</h5>
                </div>
                <span className="text-xs text-gray-500 ml-2 whitespace-nowrap">{event.time}</span>
              </div>

              <div className="flex items-center space-x-1.5 text-xs text-blue-600 font-medium mb-2 ml-3.5">
                <Calendar className="w-3 h-3" />
                <span>{event.date ? new Date(event.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '—'}</span>
              </div>

              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span>{event.location}</span>
                </div>

                <div className="flex items-center -space-x-2">
                  {event.avatars.map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 border-2 border-white"></div>
                  ))}
                  <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium">
                    +{event.participants}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance Analytics */}
      <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow border border-gray-100">
        <div className="flex items-start justify-between mb-5">
          <h3 className="font-semibold text-lg flex items-center text-gray-900">
            <Users className="w-5 h-5 mr-2 text-blue-600" />
            Attendance Analytics
          </h3>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">Live</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-5 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
          {['Students', 'Teachers', 'Staff'].map(tab => (
            <button key={tab} onClick={() => setActiveAttendanceTab(tab)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${activeAttendanceTab === tab ? 'bg-white text-blue-700 shadow-sm ring-1 ring-blue-100' : 'text-gray-600 hover:text-gray-900 hover:bg-white/70'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Emergency', value: attendanceData[activeAttendanceTab].emergency, icon: AlertCircle, color: 'text-red-600', bg: 'from-red-50 to-white' },
            { label: 'Absent', value: attendanceData[activeAttendanceTab].absent, icon: UserX, color: 'text-orange-600', bg: 'from-orange-50 to-white' },
            { label: 'Late', value: attendanceData[activeAttendanceTab].late, icon: Clock, color: 'text-yellow-600', bg: 'from-yellow-50 to-white' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className={`bg-gradient-to-b ${stat.bg} rounded-xl p-3 text-center ring-1 ring-gray-100 hover:shadow-md transition-shadow`}>
                <Icon className={`w-4 h-4 ${stat.color} mx-auto mb-1.5`} />
                <p className={`text-lg font-bold ${stat.color} leading-none`}>{stat.value.toString().padStart(2, '0')}</p>
                <p className="text-[11px] text-gray-600 mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-slate-50 to-white p-4 mb-4">
          <div className="relative h-52 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={208}>
              <PieChart>
                <Pie data={[
                  { name: 'Present', value: attendanceData[activeAttendanceTab].percentage, color: '#2563eb' },
                  { name: 'Absent', value: 100 - attendanceData[activeAttendanceTab].percentage, color: '#e5e7eb' },
                ]} cx="50%" cy="50%" innerRadius={62} outerRadius={82} paddingAngle={2} dataKey="value">
                  {[{ color: '#2563eb' }, { color: '#e5e7eb' }].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-gray-900">{attendanceData[activeAttendanceTab].percentage}%</span>
              <span className="text-xs tracking-wide uppercase text-gray-500">Present</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-1 text-xs text-gray-600">
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span><span>Present</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span><span>Absent</span></div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 px-3 py-2">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs font-medium text-gray-600">Monthly Trend</p>
            <p className="text-xs text-green-600 font-medium">+1.2%</p>
          </div>
          <div className="h-14">
            <ResponsiveContainer width="100%" height={56}>
              <LineChart data={monthlyAttendanceData}>
                <Line type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow">
        <h3 className="font-semibold text-lg mb-6 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-yellow-500" />
          Quick Links
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {quickLinks.map((link, idx) => {
            const Icon = link.icon;
            return (
              <button key={idx} onClick={() => handleQuickLinkClick(link)} className="group relative p-5 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-1">
                <div className={`${link.color} p-3 rounded-xl mb-3 inline-block group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-gray-700 text-left">{link.label}</p>
                {link.count > 0 && (
                  <span className="absolute top-2 right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {link.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <h4 className="text-sm font-medium text-gray-500 mb-3">Recent Activity</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">New student enrolled</span>
              <span className="text-green-600">+3</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Fee payments</span>
              <span className="text-blue-600">12 today</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Pending approvals</span>
              <span className="text-orange-600">8</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default ScheduleAttendance;