import React, { useState } from 'react';
import { Calendar, AlertCircle } from 'lucide-react';

const TeacherSchedule = () => {
  // TODO: fetch from /api/principal/teachers/schedule?school_id=&teacher=&week=
  const teachers = [
    { id: 1, name: 'Rajesh Kumar', empId: 'EMP-001' },
    { id: 2, name: 'Priya Sharma', empId: 'EMP-002' },
    { id: 3, name: 'Amit Patel', empId: 'EMP-003' },
    { id: 4, name: 'Neha Gupta', empId: 'EMP-004' },
    { id: 5, name: 'Vikram Singh', empId: 'EMP-005' },
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const periods = Array.from({ length: 8 }, (_, i) => `Period ${i + 1}`);
  const breakTimes = [3]; // Break after Period 3

  const getClassColor = (classNum) => {
    const colors = {
      '6': 'bg-blue-100 text-blue-800',
      '7': 'bg-green-100 text-green-800',
      '8': 'bg-purple-100 text-purple-800',
      '9': 'bg-orange-100 text-orange-800',
      '10': 'bg-teal-100 text-teal-800',
    };
    return colors[classNum] || 'bg-gray-100 text-gray-800';
  };

  // Dummy schedule for selected teacher
  const scheduleData = {
    teacher: teachers[0],
    totalPeriods: 28,
    freePeriods: 4,
    classes: ['Class 6-A'],
    schedule: {
      'Monday': [
        { period: 1, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 2, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 3, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 4, isBreak: true },
        { period: 5, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 6, isFree: true },
        { period: 7, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 8, subject: 'Hindi', class: '6', section: 'A', room: '101' },
      ],
      'Tuesday': [
        { period: 1, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 2, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 3, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 4, isBreak: true },
        { period: 5, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 6, isFree: true },
        { period: 7, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 8, subject: 'English', class: '6', section: 'A', room: '101' },
      ],
      'Wednesday': [
        { period: 1, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 2, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 3, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 4, isBreak: true },
        { period: 5, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 6, isFree: true },
        { period: 7, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 8, isFree: true },
      ],
      'Thursday': [
        { period: 1, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 2, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 3, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 4, isBreak: true },
        { period: 5, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 6, isFree: true },
        { period: 7, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 8, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
      ],
      'Friday': [
        { period: 1, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 2, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 3, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 4, isBreak: true },
        { period: 5, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 6, isFree: true },
        { period: 7, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 8, isFree: true },
      ],
      'Saturday': [
        { period: 1, subject: 'Mathematics', class: '6', section: 'A', room: '101' },
        { period: 2, subject: 'English', class: '6', section: 'A', room: '101' },
        { period: 3, subject: 'Science', class: '6', section: 'A', room: '102' },
        { period: 4, isBreak: true },
        { period: 5, isFree: true },
        { period: 6, isFree: true },
        { period: 7, subject: 'Hindi', class: '6', section: 'A', room: '101' },
        { period: 8, subject: 'English', class: '6', section: 'A', room: '101' },
      ],
    }
  };

  const [selectedTeacher, setSelectedTeacher] = useState(teachers[0].id);
  const [showSchedule, setShowSchedule] = useState(true);

  const weeklySummary = [
    { day: 'Monday', total: 8, free: 1, classes: 1, firstPeriod: '9:00 AM', lastPeriod: '3:30 PM' },
    { day: 'Tuesday', total: 8, free: 1, classes: 1, firstPeriod: '9:00 AM', lastPeriod: '3:30 PM' },
    { day: 'Wednesday', total: 8, free: 2, classes: 1, firstPeriod: '9:00 AM', lastPeriod: '3:30 PM' },
    { day: 'Thursday', total: 8, free: 1, classes: 1, firstPeriod: '9:00 AM', lastPeriod: '3:30 PM' },
    { day: 'Friday', total: 8, free: 2, classes: 1, firstPeriod: '9:00 AM', lastPeriod: '3:30 PM' },
    { day: 'Saturday', total: 8, free: 2, classes: 1, firstPeriod: '9:00 AM', lastPeriod: '3:30 PM' },
  ];

  const renderScheduleCell = (daySchedule, periodNum) => {
    const slot = daySchedule.find(s => s.period === periodNum);
    
    if (!slot) return null;
    if (slot.isBreak) return <div className="bg-red-200 text-red-900 font-bold flex items-center justify-center">BREAK</div>;
    if (slot.isFree) return <div className="bg-gray-100 text-gray-600 flex items-center justify-center text-sm">Free</div>;
    
    return (
      <div className={`${getClassColor(slot.class)} p-2 rounded flex flex-col justify-center text-center text-xs font-semibold`}>
        <p>{slot.subject}</p>
        <p>Class {slot.class}-{slot.section}</p>
        <p className="text-xs opacity-75">Room {slot.room}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Teacher Schedule</h1>
            <p className="text-gray-600 mt-2">View weekly schedule for each teacher</p>
          </div>

          {/* Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Select Teacher *</label>
                <select
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.empId})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Week</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  defaultValue="2026-03-15"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => setShowSchedule(true)}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  <Calendar className="w-4 h-4" />
                  Load Schedule
                </button>
              </div>
            </div>
          </div>

          {showSchedule && (
            <>
              {/* Teacher Info Card */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {scheduleData.teacher.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Teacher</p>
                      <p className="text-lg font-bold text-gray-900">{scheduleData.teacher.name}</p>
                      <p className="text-xs text-gray-600">{scheduleData.teacher.empId}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Periods</p>
                    <p className="text-2xl font-bold text-blue-600">{scheduleData.totalPeriods}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Free Periods</p>
                    <p className="text-2xl font-bold text-green-600">{scheduleData.freePeriods}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Classes Assigned</p>
                    <p className="text-2xl font-bold text-purple-600">{scheduleData.classes.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Workload</p>
                    <p className="text-2xl font-bold text-orange-600">Manageable</p>
                  </div>
                </div>
              </div>

              {/* Weekly Schedule Grid */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6 overflow-x-auto">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Weekly Schedule</h2>
                <table className="w-full border border-gray-300">
                  <thead>
                    <tr>
                      <th className="bg-gray-100 p-3 border border-gray-300 text-left font-bold text-gray-900 text-sm">Period</th>
                      {days.map(day => (
                        <th key={day} className="bg-gray-100 p-3 border border-gray-300 text-center font-bold text-gray-900 text-sm">{day}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {periods.map((period, idx) => (
                      <tr key={idx}>
                        <td className="bg-gray-50 p-3 border border-gray-300 font-semibold text-gray-900 text-sm">{period}</td>
                        {days.map(day => (
                          <td key={day} className="p-3 border border-gray-300 h-24" style={{minWidth: '120px'}}>
                            {renderScheduleCell(scheduleData.schedule[day], idx + 1)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Weekly Summary Table */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6 overflow-x-auto">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Weekly Summary</h2>
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-bold text-gray-900">Day</th>
                      <th className="px-6 py-3 text-left font-bold text-gray-900">Total Periods</th>
                      <th className="px-6 py-3 text-left font-bold text-gray-900">Free Periods</th>
                      <th className="px-6 py-3 text-left font-bold text-gray-900">Classes Covered</th>
                      <th className="px-6 py-3 text-left font-bold text-gray-900">First Period</th>
                      <th className="px-6 py-3 text-left font-bold text-gray-900">Last Period</th>
                    </tr>
                  </thead>
                  <tbody>
                    {weeklySummary.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-6 py-3 font-semibold text-gray-900">{row.day}</td>
                        <td className="px-6 py-3 text-gray-900">{row.total}</td>
                        <td className="px-6 py-3 text-gray-900">{row.free}</td>
                        <td className="px-6 py-3 text-gray-900">{row.classes}</td>
                        <td className="px-6 py-3 text-gray-900">{row.firstPeriod}</td>
                        <td className="px-6 py-3 text-gray-900">{row.lastPeriod}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Substitution Section */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Substitution Requests</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">Class 6-A • Period 2 • Hindi</p>
                      <p className="text-sm text-gray-600 mt-1">Teacher on leave. Substitute needed.</p>
                      <button className="mt-3 bg-yellow-600 text-white px-4 py-1.5 rounded text-sm hover:bg-yellow-700 transition">
                        Assign Substitute
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default TeacherSchedule;
