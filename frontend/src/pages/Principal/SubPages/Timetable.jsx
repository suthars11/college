import React, { useState, useMemo } from 'react';
import { Plus, Printer, X, AlertCircle, Clock } from 'lucide-react';

// Constants
const ALL_CLASSES = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
const ALL_SECTIONS = ['A', 'B', 'C'];

const TIME_SLOTS = [
  { period: 1, start: '8:00', end: '8:45' },
  { period: 2, start: '8:45', end: '9:30' },
  // Short Break: 9:30 - 9:45
  { period: 3, start: '9:45', end: '10:30' },
  { period: 4, start: '10:30', end: '11:15' },
  { period: 5, start: '11:15', end: '12:00' },
  // Lunch Break: 12:00 - 12:45
  { period: 6, start: '12:45', end: '1:30' },
  { period: 7, start: '1:30', end: '2:15' },
  { period: 8, start: '2:15', end: '3:00' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const SUBJECTS_LIST = [
  { id: 1, name: 'Mathematics', code: 'MATH-01', type: 'Theory' },
  { id: 2, name: 'English', code: 'ENG-01', type: 'Theory' },
  { id: 3, name: 'Science', code: 'SCI-01', type: 'Both' },
  { id: 4, name: 'Hindi', code: 'HIN-01', type: 'Theory' },
  { id: 5, name: 'Social Studies', code: 'SOC-01', type: 'Theory' },
  { id: 6, name: 'Computer Science', code: 'CS-01', type: 'Both' },
  { id: 7, name: 'Physical Education', code: 'PE-01', type: 'Practical' },
  { id: 8, name: 'Art & Craft', code: 'ART-01', type: 'Practical' },
  { id: 9, name: 'Sanskrit', code: 'SKT-01', type: 'Theory' },
  { id: 10, name: 'Geography', code: 'GEO-01', type: 'Theory' },
  { id: 11, name: 'Chemistry', code: 'CHEM-01', type: 'Both' },
  { id: 12, name: 'Physics', code: 'PHYS-01', type: 'Both' },
];

const TEACHERS = [
  { id: 1, name: 'Rajesh Kumar' },
  { id: 2, name: 'Priya Sharma' },
  { id: 3, name: 'Amit Patel' },
  { id: 4, name: 'Deepa Singh' },
  { id: 5, name: 'Vikram Desai' },
  { id: 6, name: 'Anjali Verma' },
  { id: 7, name: 'Suresh Nair' },
  { id: 8, name: 'Fatima Khan' },
  { id: 9, name: 'Arjun Gupta' },
  { id: 10, name: 'Neha Malhotra' },
];

// Subject to color mapping
const getSubjectColor = (subjectName) => {
  const colorMap = {
    'Mathematics': 'bg-blue-100 text-blue-800 border-blue-300',
    'English': 'bg-green-100 text-green-800 border-green-300',
    'Science': 'bg-purple-100 text-purple-800 border-purple-300',
    'Hindi': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Physical Education': 'bg-orange-100 text-orange-800 border-orange-300',
    'Computer Science': 'bg-indigo-100 text-indigo-800 border-indigo-300',
    'Art & Craft': 'bg-pink-100 text-pink-800 border-pink-300',
    'Social Studies': 'bg-cyan-100 text-cyan-800 border-cyan-300',
    'Sanskrit': 'bg-rose-100 text-rose-800 border-rose-300',
    'Geography': 'bg-teal-100 text-teal-800 border-teal-300',
    'Chemistry': 'bg-amber-100 text-amber-800 border-amber-300',
    'Physics': 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
  };
  return colorMap[subjectName] || 'bg-gray-100 text-gray-800 border-gray-300';
};

// Dummy timetable data for Class 6 Section A
const DUMMY_TIMETABLE = {
  'Monday': [
    { period: 1, subject: 'Mathematics', teacher: 'Rajesh Kumar', room: '6-A1' },
    { period: 2, subject: 'English', teacher: 'Priya Sharma', room: '6-A2' },
    { period: 3, subject: 'Free' },
    { period: 4, subject: 'Science', teacher: 'Amit Patel', room: '6-Lab' },
    { period: 5, subject: 'Hindi', teacher: 'Deepa Singh', room: '6-A1' },
    { period: 6, subject: 'Computer Science', teacher: 'Vikram Desai', room: '6-Comp' },
    { period: 7, subject: 'Physical Education', teacher: 'Suresh Nair', room: 'Ground' },
    { period: 8, subject: 'Art & Craft', teacher: 'Fatima Khan', room: '6-Art' },
  ],
  'Tuesday': [
    { period: 1, subject: 'English', teacher: 'Priya Sharma', room: '6-A2' },
    { period: 2, subject: 'Mathematics', teacher: 'Rajesh Kumar', room: '6-A1' },
    { period: 3, subject: 'Science', teacher: 'Amit Patel', room: '6-Lab' },
    { period: 4, subject: 'Free' },
    { period: 5, subject: 'Social Studies', teacher: 'Arjun Gupta', room: '6-A3' },
    { period: 6, subject: 'Geography', teacher: 'Neha Malhotra', room: '6-A4' },
    { period: 7, subject: 'Hindi', teacher: 'Deepa Singh', room: '6-A1' },
    { period: 8, subject: 'Computer Science', teacher: 'Vikram Desai', room: '6-Comp' },
  ],
  'Wednesday': [
    { period: 1, subject: 'Science', teacher: 'Amit Patel', room: '6-Lab' },
    { period: 2, subject: 'Mathematics', teacher: 'Rajesh Kumar', room: '6-A1' },
    { period: 3, subject: 'English', teacher: 'Priya Sharma', room: '6-A2' },
    { period: 4, subject: 'Hindi', teacher: 'Deepa Singh', room: '6-A1' },
    { period: 5, subject: 'Free' },
    { period: 6, subject: 'Physical Education', teacher: 'Suresh Nair', room: 'Ground' },
    { period: 7, subject: 'Art & Craft', teacher: 'Fatima Khan', room: '6-Art' },
    { period: 8, subject: 'Sanskrit', teacher: 'Anjali Verma', room: '6-A5' },
  ],
  'Thursday': [
    { period: 1, subject: 'Hindi', teacher: 'Deepa Singh', room: '6-A1' },
    { period: 2, subject: 'Computer Science', teacher: 'Vikram Desai', room: '6-Comp' },
    { period: 3, subject: 'Mathematics', teacher: 'Rajesh Kumar', room: '6-A1' },
    { period: 4, subject: 'English', teacher: 'Priya Sharma', room: '6-A2' },
    { period: 5, subject: 'Science', teacher: 'Amit Patel', room: '6-Lab' },
    { period: 6, subject: 'Geography', teacher: 'Neha Malhotra', room: '6-A4' },
    { period: 7, subject: 'Free' },
    { period: 8, subject: 'Physical Education', teacher: 'Suresh Nair', room: 'Ground' },
  ],
  'Friday': [
    { period: 1, subject: 'Computer Science', teacher: 'Vikram Desai', room: '6-Comp' },
    { period: 2, subject: 'English', teacher: 'Priya Sharma', room: '6-A2' },
    { period: 3, subject: 'Free' },
    { period: 4, subject: 'Mathematics', teacher: 'Rajesh Kumar', room: '6-A1' },
    { period: 5, subject: 'Social Studies', teacher: 'Arjun Gupta', room: '6-A3' },
    { period: 6, subject: 'Science', teacher: 'Amit Patel', room: '6-Lab' },
    { period: 7, subject: 'Art & Craft', teacher: 'Fatima Khan', room: '6-Art' },
    { period: 8, subject: 'Hindi', teacher: 'Deepa Singh', room: '6-A1' },
  ],
  'Saturday': [
    { period: 1, subject: 'Mathematics', teacher: 'Rajesh Kumar', room: '6-A1' },
    { period: 2, subject: 'Science', teacher: 'Amit Patel', room: '6-Lab' },
    { period: 3, subject: 'English', teacher: 'Priya Sharma', room: '6-A2' },
    { period: 4, subject: 'Free' },
    { period: 5, subject: 'Physical Education', teacher: 'Suresh Nair', room: 'Ground' },
    { period: 6, subject: 'Latin', teacher: 'Rajesh Kumar', room: '6-A1' }, // Teacher conflict (Rajesh also in Period 1)
    { period: 7, subject: 'Free' },
    { period: 8, subject: 'Computer Science', teacher: 'Vikram Desai', room: '6-Comp' },
  ],
};

const Timetable = () => {
  const [selectedClass, setSelectedClass] = useState('Class 6');
  const [selectedSection, setSelectedSection] = useState('A');
  const [timetableData, setTimetableData] = useState(DUMMY_TIMETABLE);

  // Modal states
  const [showAddPeriodModal, setShowAddPeriodModal] = useState(false);
  const [showEditPeriodModal, setShowEditPeriodModal] = useState(false);
  const [showCreateTimetableModal, setShowCreateTimetableModal] = useState(false);

  // Form states
  const [periodForm, setPeriodForm] = useState({
    day: '',
    period: null,
    subject: '',
    teacher: '',
    room: '',
  });

  const [createForm, setCreateForm] = useState({
    class: 'Class 1',
    section: 'A',
    periodsPerDay: 8,
    startTime: '08:00',
    periodDuration: 45,
    breaksAfter: '2,4',
    breakDurations: '15,45',
  });

  const [loadingEdit, setLoadingEdit] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Get teachers for selected subject
  const getTeachersForSubject = (subjectName) => {
    if (subjectName === 'Mathematics' || subjectName === 'Latin') return [{ id: 1, name: 'Rajesh Kumar' }, { id: 9, name: 'Arjun Gupta' }];
    if (subjectName === 'English') return [{ id: 2, name: 'Priya Sharma' }];
    if (subjectName === 'Science') return [{ id: 3, name: 'Amit Patel' }, { id: 5, name: 'Vikram Desai' }];
    if (subjectName === 'Hindi') return [{ id: 4, name: 'Deepa Singh' }];
    if (subjectName === 'Social Studies') return [{ id: 9, name: 'Arjun Gupta' }];
    if (subjectName === 'Computer Science') return [{ id: 5, name: 'Vikram Desai' }];
    if (subjectName === 'Physical Education') return [{ id: 7, name: 'Suresh Nair' }];
    if (subjectName === 'Art & Craft') return [{ id: 8, name: 'Fatima Khan' }];
    if (subjectName === 'Sanskrit') return [{ id: 6, name: 'Anjali Verma' }];
    if (subjectName === 'Geography') return [{ id: 10, name: 'Neha Malhotra' }];
    if (subjectName === 'Chemistry') return [{ id: 3, name: 'Amit Patel' }];
    if (subjectName === 'Physics') return [{ id: 5, name: 'Vikram Desai' }];
    return TEACHERS;
  };

  // Detect teacher conflicts
  const detectConflict = (day, period, teacher) => {
    const dayData = timetableData[day];
    if (!dayData) return false;

    for (let i = 0; i < dayData.length; i++) {
      if (dayData[i].period !== period && dayData[i].teacher === teacher && dayData[i].subject !== 'Free') {
        return true;
      }
    }
    return false;
  };

  // Handle Add Period
  const handleAddPeriod = async () => {
    if (!periodForm.subject || !periodForm.teacher) {
      setToastMessage('Please fill all required fields');
      setTimeout(() => setToastMessage(''), 3000);
      return;
    }

    setLoadingEdit(true);

    // TODO: POST /api/principal/timetable/:id/period?school_id=
    setTimeout(() => {
      const updatedTimetable = { ...timetableData };
      const dayData = updatedTimetable[periodForm.day];
      const periodIndex = dayData.findIndex(p => p.period === periodForm.period);

      dayData[periodIndex] = {
        period: periodForm.period,
        subject: periodForm.subject,
        teacher: periodForm.teacher,
        room: periodForm.room,
      };

      setTimetableData(updatedTimetable);
      setShowAddPeriodModal(false);
      setLoadingEdit(false);
      setToastMessage('Period added successfully');
      setTimeout(() => setToastMessage(''), 3000);
    }, 800);
  };

  // Handle Edit Period
  const handleEditPeriod = async () => {
    if (!periodForm.subject || !periodForm.teacher) {
      setToastMessage('Please fill all required fields');
      setTimeout(() => setToastMessage(''), 3000);
      return;
    }

    setLoadingEdit(true);

    // TODO: PATCH /api/principal/timetable/:id?school_id=
    setTimeout(() => {
      const updatedTimetable = { ...timetableData };
      const dayData = updatedTimetable[periodForm.day];
      const periodIndex = dayData.findIndex(p => p.period === periodForm.period);

      dayData[periodIndex] = {
        period: periodForm.period,
        subject: periodForm.subject,
        teacher: periodForm.teacher,
        room: periodForm.room,
      };

      setTimetableData(updatedTimetable);
      setShowEditPeriodModal(false);
      setLoadingEdit(false);
      setToastMessage('Period updated successfully');
      setTimeout(() => setToastMessage(''), 3000);
    }, 800);
  };

  // Handle Create Timetable
  const handleCreateTimetable = async () => {
    setLoadingEdit(true);

    // TODO: POST /api/principal/timetable?school_id=
    setTimeout(() => {
      const emptyTimetable = {};
      DAYS.forEach(day => {
        emptyTimetable[day] = TIME_SLOTS.map(slot => ({
          period: slot.period,
          subject: 'Free',
        }));
      });

      setTimetableData(emptyTimetable);
      setSelectedClass(createForm.class);
      setSelectedSection(createForm.section);
      setShowCreateTimetableModal(false);
      setLoadingEdit(false);
      setToastMessage(`Timetable created for ${createForm.class} - Section ${createForm.section}`);
      setTimeout(() => setToastMessage(''), 3000);
    }, 800);
  };

  // Handle Print
  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    const timetableHTML = document.getElementById('timetable-grid').innerHTML;

    printWindow.document.write(`
      <html>
        <head>
          <title>Timetable - ${selectedClass} Section ${selectedSection}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h2 { text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: center; }
            th { background-color: #f5f5f5; font-weight: bold; }
            .subject { font-weight: bold; }
            .teacher { font-size: 0.85em; color: #666; }
          </style>
        </head>
        <body>
          <h2>Timetable - ${selectedClass} Section ${selectedSection}</h2>
          ${timetableHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // Handle cell click
  const handleCellClick = (day, period) => {
    const dayData = timetableData[day];
    const cell = dayData.find(p => p.period === period);

    if (cell && cell.subject !== 'Free') {
      // Edit existing period
      setPeriodForm({
        day,
        period,
        subject: cell.subject,
        teacher: cell.teacher,
        room: cell.room || '',
      });
      setShowEditPeriodModal(true);
    } else {
      // Add new period
      setPeriodForm({
        day,
        period,
        subject: '',
        teacher: '',
        room: '',
      });
      setShowAddPeriodModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Timetable</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">View and manage class timetables</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              <Printer className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Print</span>
            </button>
            <button
              onClick={() => setShowCreateTimetableModal(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Create Timetable</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Select Class <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  // TODO: fetch from /api/principal/timetable?school_id=&class=&section=
                }}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {ALL_CLASSES.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Select Section <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedSection}
                onChange={(e) => {
                  setSelectedSection(e.target.value);
                  // TODO: fetch from /api/principal/timetable?school_id=&class=&section=
                }}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {ALL_SECTIONS.map(section => (
                  <option key={section} value={section}>{section}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Timetable Grid */}
        <div className="bg-white rounded-lg shadow-sm overflow-x-auto" id="timetable-grid">
          <table className="w-full text-xs sm:text-sm">
            {/* Header Row with Time Slots */}
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th className="px-2 sm:px-4 py-3 text-left font-bold text-gray-700 min-w-20 sm:min-w-24 bg-gray-50 sticky left-0 z-10">Day</th>
                {TIME_SLOTS.map((slot) => (
                  <th
                    key={slot.period}
                    className="px-2 sm:px-3 py-3 text-center font-bold text-gray-700 border-r border-gray-200 min-w-24 sm:min-w-32"
                  >
                    <div className="text-xs sm:text-sm font-bold">Period {slot.period}</div>
                    <div className="text-xs text-gray-600">{slot.start} - {slot.end}</div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {DAYS.map((day, dayIndex) => (
                <React.Fragment key={day}>
                  {/* Main Period Row */}
                  <tr className="border-b border-gray-200">
                    <td className="px-2 sm:px-4 py-3 font-bold text-gray-800 bg-gray-50 sticky left-0 z-10 border-r border-gray-300">
                      {day}
                    </td>
                    {timetableData[day].map((cell) => {
                      const conflict = cell.subject !== 'Free' && detectConflict(day, cell.period, cell.teacher);
                      const colorClass = getSubjectColor(cell.subject);

                      return (
                        <td
                          key={`${day}-${cell.period}`}
                          onClick={() => handleCellClick(day, cell.period)}
                          className={`px-2 sm:px-3 py-3 text-center border-r border-gray-200 min-h-20 sm:min-h-24 cursor-pointer hover:opacity-80 transition-opacity ${cell.subject === 'Free'
                              ? 'bg-gray-100 text-gray-600'
                              : colorClass
                            } border-l border-gray-200`}
                        >
                          <div className="font-semibold text-xs sm:text-sm">{cell.subject}</div>
                          <div className="text-xs text-gray-700 mt-1">{cell.teacher}</div>
                          {cell.room && <div className="text-xs text-gray-600 mt-1 hidden sm:block">Rm: {cell.room}</div>}
                          {conflict && (
                            <div className="flex items-center justify-center gap-1 mt-2 text-yellow-700 bg-yellow-50 px-1 py-0.5 rounded text-xs">
                              <AlertCircle className="w-3 h-3" />
                              Conflict
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Short Break after Period 2 */}
                  {dayIndex % 1 === 0 && (
                    <tr className="bg-amber-50 border-b border-amber-300">
                      <td className="px-2 sm:px-4 py-2 font-bold text-amber-800 bg-amber-100 sticky left-0 z-10 border-r border-amber-300">
                        Break
                      </td>
                      <td colSpan="2" className="px-2 sm:px-3 py-2 text-center font-semibold text-amber-800 border-r border-amber-300">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Short Break: 9:30 - 9:45
                      </td>
                      <td colSpan={TIME_SLOTS.length - 2} className="px-2 sm:px-3 py-2 text-center text-amber-700"></td>
                    </tr>
                  )}

                  {/* Lunch Break after Period 4 */}
                  {dayIndex % 1 === 0 && (
                    <tr className="bg-red-50 border-b border-red-300">
                      <td className="px-2 sm:px-4 py-2 font-bold text-red-800 bg-red-100 sticky left-0 z-10 border-r border-red-300">
                        Lunch
                      </td>
                      <td colSpan="4" className="px-2 sm:px-3 py-2 text-center font-semibold text-red-800 border-r border-red-300">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Lunch Break: 12:00 - 12:45
                      </td>
                      <td colSpan={TIME_SLOTS.length - 4} className="px-2 sm:px-3 py-2 text-center text-red-700"></td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-4 sm:p-6">
          <p className="text-xs sm:text-sm font-bold text-gray-700 mb-3">Legend:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {['Mathematics', 'English', 'Science', 'Physical Education'].map(subject => (
              <div key={subject} className={`px-3 py-2 rounded text-xs sm:text-sm font-medium text-center ${getSubjectColor(subject)}`}>
                {subject}
              </div>
            ))}
          </div>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg text-sm sm:text-base font-medium z-50">
            {toastMessage}
          </div>
        )}

        {/* ADD PERIOD MODAL */}
        {showAddPeriodModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Add Period</h2>
                <button
                  onClick={() => setShowAddPeriodModal(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Day (Read-only)
                  </label>
                  <input
                    type="text"
                    value={periodForm.day}
                    disabled
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Period (Read-only)
                  </label>
                  <input
                    type="text"
                    value={periodForm.period ? `Period ${periodForm.period}` : ''}
                    disabled
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={periodForm.subject}
                    onChange={(e) => {
                      setPeriodForm({ ...periodForm, subject: e.target.value, teacher: '' });
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Subject</option>
                    {SUBJECTS_LIST.map(subject => (
                      <option key={subject.id} value={subject.name}>{subject.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Teacher <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={periodForm.teacher}
                    onChange={(e) => setPeriodForm({ ...periodForm, teacher: e.target.value })}
                    disabled={!periodForm.subject}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                  >
                    <option value="">Select Teacher</option>
                    {periodForm.subject && getTeachersForSubject(periodForm.subject).map(teacher => (
                      <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Room Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={periodForm.room}
                    onChange={(e) => setPeriodForm({ ...periodForm, room: e.target.value })}
                    placeholder="e.g., 6-A1"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
                <button
                  onClick={() => setShowAddPeriodModal(false)}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPeriod}
                  disabled={loadingEdit}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${loadingEdit
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                  {loadingEdit ? 'Adding...' : 'Add Period'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EDIT PERIOD MODAL */}
        {showEditPeriodModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Edit Period</h2>
                <button
                  onClick={() => setShowEditPeriodModal(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Day (Read-only)
                  </label>
                  <input
                    type="text"
                    value={periodForm.day}
                    disabled
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Period (Read-only)
                  </label>
                  <input
                    type="text"
                    value={periodForm.period ? `Period ${periodForm.period}` : ''}
                    disabled
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={periodForm.subject}
                    onChange={(e) => {
                      setPeriodForm({ ...periodForm, subject: e.target.value, teacher: '' });
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Subject</option>
                    {SUBJECTS_LIST.map(subject => (
                      <option key={subject.id} value={subject.name}>{subject.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Teacher <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={periodForm.teacher}
                    onChange={(e) => setPeriodForm({ ...periodForm, teacher: e.target.value })}
                    disabled={!periodForm.subject}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                  >
                    <option value="">Select Teacher</option>
                    {periodForm.subject && getTeachersForSubject(periodForm.subject).map(teacher => (
                      <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Room Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={periodForm.room}
                    onChange={(e) => setPeriodForm({ ...periodForm, room: e.target.value })}
                    placeholder="e.g., 6-A1"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
                <button
                  onClick={() => setShowEditPeriodModal(false)}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditPeriod}
                  disabled={loadingEdit}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${loadingEdit
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                  {loadingEdit ? 'Updating...' : 'Update Period'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CREATE TIMETABLE MODAL */}
        {showCreateTimetableModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Create Timetable</h2>
                <button
                  onClick={() => setShowCreateTimetableModal(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Class <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={createForm.class}
                    onChange={(e) => setCreateForm({ ...createForm, class: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {ALL_CLASSES.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Section <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={createForm.section}
                    onChange={(e) => setCreateForm({ ...createForm, section: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {ALL_SECTIONS.map(section => (
                      <option key={section} value={section}>{section}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Number of Periods per Day
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={createForm.periodsPerDay}
                    onChange={(e) => setCreateForm({ ...createForm, periodsPerDay: parseInt(e.target.value) || 8 })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    School Start Time
                  </label>
                  <input
                    type="time"
                    value={createForm.startTime}
                    onChange={(e) => setCreateForm({ ...createForm, startTime: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Period Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="15"
                    max="90"
                    value={createForm.periodDuration}
                    onChange={(e) => setCreateForm({ ...createForm, periodDuration: parseInt(e.target.value) || 45 })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Break after Periods (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={createForm.breaksAfter}
                    onChange={(e) => setCreateForm({ ...createForm, breaksAfter: e.target.value })}
                    placeholder="e.g., 2,4"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Break Durations (minutes, comma-separated)
                  </label>
                  <input
                    type="text"
                    value={createForm.breakDurations}
                    onChange={(e) => setCreateForm({ ...createForm, breakDurations: e.target.value })}
                    placeholder="e.g., 15,45"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
                <button
                  onClick={() => setShowCreateTimetableModal(false)}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTimetable}
                  disabled={loadingEdit}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${loadingEdit
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                  {loadingEdit ? 'Creating...' : 'Generate Empty Timetable'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Timetable;
