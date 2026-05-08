import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Clock, BookOpen, User, MapPin, 
  ChevronLeft, ChevronRight, Filter, Download,
  Loader2, Grid3x3, LayoutGrid, List, Eye, X,
  Sun, Moon, Cloud, CloudRain, AlertCircle, Users
} from 'lucide-react';
import { format, addDays, subDays, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchStudentTimetable, updateTimetablePreference } from '../../features/student/studentSlice';

const StudentTimetable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { timetable, timetablePreferences, loading } = useSelector((state) => state.student);
  const [viewType, setViewType] = useState(timetablePreferences?.viewType || 'day');
  const [filterType, setFilterType] = useState(timetablePreferences?.filter || 'all');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedClass, setSelectedClass] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [viewMode, setViewMode] = useState('card');

  // Mock data (used when backend not ready)
  const mockTimetable = {
    subjects: [
      { id: 1, name: 'Mathematics', teacher: 'Mr. Sharma', teacherEmail: 'sharma@school.com', room: '101', color: '#3b82f6', credits: 4, duration: '60 min' },
      { id: 2, name: 'Science', teacher: 'Ms. Gupta', teacherEmail: 'gupta@school.com', room: '102', color: '#10b981', credits: 4, duration: '60 min' },
      { id: 3, name: 'English', teacher: 'Mrs. Verma', teacherEmail: 'verma@school.com', room: '103', color: '#f59e0b', credits: 4, duration: '60 min' },
      { id: 4, name: 'Social Studies', teacher: 'Mr. Kumar', teacherEmail: 'kumar@school.com', room: '104', color: '#8b5cf6', credits: 3, duration: '60 min' },
      { id: 5, name: 'Computer Science', teacher: 'Ms. Singh', teacherEmail: 'singh@school.com', room: 'Lab 1', color: '#ec489a', credits: 4, duration: '60 min' },
      { id: 6, name: 'Physical Education', teacher: 'Mr. Patel', teacherEmail: 'patel@school.com', room: 'Ground', color: '#14b8a6', credits: 2, duration: '45 min' }
    ],
    schedule: [
      { id: 1, day: 'Monday', time: '9:00-10:00', subjectId: 1, subject: 'Mathematics', teacher: 'Mr. Sharma', room: '101', color: '#3b82f6', topic: 'Algebra - Linear Equations', notes: 'Bring calculator' },
      { id: 2, day: 'Monday', time: '10:00-11:00', subjectId: 2, subject: 'Science', teacher: 'Ms. Gupta', room: '102', color: '#10b981', topic: 'Physics - Motion', notes: 'Complete lab report' },
      { id: 3, day: 'Monday', time: '11:00-12:00', subjectId: 3, subject: 'English', teacher: 'Mrs. Verma', room: '103', color: '#f59e0b', topic: 'Grammar - Tenses', notes: 'Practice exercises' },
      { id: 4, day: 'Tuesday', time: '9:00-10:00', subjectId: 4, subject: 'Social Studies', teacher: 'Mr. Kumar', room: '104', color: '#8b5cf6', topic: 'History - Ancient India', notes: 'Read chapter 5' },
      { id: 5, day: 'Tuesday', time: '10:00-11:00', subjectId: 5, subject: 'Computer Science', teacher: 'Ms. Singh', room: 'Lab 1', color: '#ec489a', topic: 'Python - Loops', notes: 'Bring laptop' },
      { id: 6, day: 'Tuesday', time: '11:00-12:00', subjectId: 1, subject: 'Mathematics', teacher: 'Mr. Sharma', room: '101', color: '#3b82f6', topic: 'Algebra - Quadratic Equations', notes: 'Homework due' },
      { id: 7, day: 'Wednesday', time: '9:00-10:00', subjectId: 2, subject: 'Science', teacher: 'Ms. Gupta', room: '102', color: '#10b981', topic: 'Chemistry - Periodic Table', notes: 'Memorize groups' },
      { id: 8, day: 'Wednesday', time: '10:00-11:00', subjectId: 3, subject: 'English', teacher: 'Mrs. Verma', room: '103', color: '#f59e0b', topic: 'Literature - Poetry', notes: 'Read the poem' },
      { id: 9, day: 'Wednesday', time: '11:00-12:00', subjectId: 4, subject: 'Social Studies', teacher: 'Mr. Kumar', room: '104', color: '#8b5cf6', topic: 'Geography - Climate', notes: 'Map work' },
      { id: 10, day: 'Thursday', time: '9:00-10:00', subjectId: 5, subject: 'Computer Science', teacher: 'Ms. Singh', room: 'Lab 1', color: '#ec489a', topic: 'Python - Functions', notes: 'Complete assignment' },
      { id: 11, day: 'Thursday', time: '10:00-11:00', subjectId: 1, subject: 'Mathematics', teacher: 'Mr. Sharma', room: '101', color: '#3b82f6', topic: 'Geometry - Triangles', notes: 'Practice problems' },
      { id: 12, day: 'Thursday', time: '11:00-12:00', subjectId: 2, subject: 'Science', teacher: 'Ms. Gupta', room: '102', color: '#10b981', topic: 'Biology - Cells', notes: 'Draw diagrams' },
      { id: 13, day: 'Friday', time: '9:00-10:00', subjectId: 3, subject: 'English', teacher: 'Mrs. Verma', room: '103', color: '#f59e0b', topic: 'Writing - Essay', notes: 'Submit draft' },
      { id: 14, day: 'Friday', time: '10:00-11:00', subjectId: 4, subject: 'Social Studies', teacher: 'Mr. Kumar', room: '104', color: '#8b5cf6', topic: 'Economics - Budget', notes: 'Project work' },
      { id: 15, day: 'Friday', time: '11:00-12:00', subjectId: 6, subject: 'Physical Education', teacher: 'Mr. Patel', room: 'Ground', color: '#14b8a6', topic: 'Sports - Basketball', notes: 'Wear sports shoes' }
    ],
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['9:00-10:00', '10:00-11:00', '11:00-12:00']
  };

  const data = timetable?.schedule ? timetable : mockTimetable;

  useEffect(() => {
    dispatch(fetchStudentTimetable());
  }, [dispatch]);

  const handlePrevWeek = () => {
    setSelectedDate(subDays(selectedDate, 7));
  };

  const handleNextWeek = () => {
    setSelectedDate(addDays(selectedDate, 7));
  };

  const handleViewTypeChange = async (newView) => {
    setViewType(newView);
    await dispatch(updateTimetablePreference({ viewType: newView, filter: filterType }));
  };

  const handleFilterChange = async (newFilter) => {
    setFilterType(newFilter);
    await dispatch(updateTimetablePreference({ viewType, filter: newFilter }));
  };

  const getWeekDays = () => {
    const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
    return Array.from({ length: 5 }, (_, i) => addDays(start, i));
  };

  const getDaySchedule = (day) => {
    const dayName = format(day, 'EEEE');
    return data.schedule.filter(item => item.day === dayName);
  };

  const getSubjectById = (id) => {
    return data.subjects?.find(s => s.id === id);
  };

  const handleClassClick = (classItem) => {
    const subjectDetails = getSubjectById(classItem.subjectId);
    setSelectedClass({
      ...classItem,
      subjectDetails: subjectDetails
    });
    setShowDetailsModal(true);
  };

  const handleExport = () => {
    const exportData = {
      timetable: data,
      exportDate: new Date().toISOString()
    };
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = `timetable_${format(new Date(), 'yyyy-MM-dd')}.json`;
    link.click();
    toast.success('Timetable exported');
  };

  if (loading.timetable && !data.schedule) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading timetable...</span>
      </div>
    );
  }

  // Filter schedule based on selected filter
  const filteredSchedule = data.schedule.filter(item => 
    filterType === 'all' || item.subject === filterType
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Class Timetable</h1>
          <p className="text-sm text-gray-500 mt-1">Your weekly class schedule</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded ${viewMode === 'card' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded ${viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
          </div>
          <button onClick={handleExport} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* View Controls */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => handleViewTypeChange('day')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewType === 'day' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Day View
          </button>
          <button
            onClick={() => handleViewTypeChange('week')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewType === 'week' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Week View
          </button>
          <button
            onClick={() => handleViewTypeChange('subject')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewType === 'subject' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Subject View
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handlePrevWeek} className="p-2 hover:bg-gray-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium">
            {viewType === 'week' ? `Week of ${format(selectedDate, 'dd MMM yyyy')}` : format(selectedDate, 'EEEE, dd MMM yyyy')}
          </span>
          <button onClick={handleNextWeek} className="p-2 hover:bg-gray-100 rounded-lg">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => handleFilterChange(e.target.value)}
            className="text-sm border rounded-lg px-3 py-1.5"
          >
            <option value="all">All Subjects</option>
            {data.subjects?.map(sub => (
              <option key={sub.id} value={sub.name}>{sub.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Day View */}
      {viewType === 'day' && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-5 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">{format(selectedDate, 'EEEE, dd MMM yyyy')}</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {getDaySchedule(selectedDate).filter(item => filterType === 'all' || item.subject === filterType).map((item, idx) => (
              <div key={idx} className="p-4 hover:bg-gray-50 transition-all cursor-pointer" onClick={() => handleClassClick(item)}>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4">
                    <div className="w-24">
                      <span className="text-sm font-medium text-gray-700">{item.time}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800" style={{ color: item.color }}>{item.subject}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {item.teacher}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.room}</span>
                      </div>
                      {item.topic && <p className="text-xs text-gray-400 mt-1">Topic: {item.topic}</p>}
                    </div>
                  </div>
                  <Eye className="w-4 h-4 text-gray-400 hover:text-indigo-600" />
                </div>
              </div>
            ))}
            {getDaySchedule(selectedDate).filter(item => filterType === 'all' || item.subject === filterType).length === 0 && (
              <div className="p-8 text-center text-gray-500">
                <Calendar className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <p>No classes scheduled for this day</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Week View - Grid Layout */}
      {viewType === 'week' && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-6 border-b border-gray-100">
                <div className="p-3 bg-gray-50 font-medium text-gray-600">Time</div>
                {getWeekDays().map(day => (
                  <div key={day.toString()} className="p-3 bg-gray-50 text-center font-medium text-gray-600">
                    {format(day, 'EEE')}<br />
                    <span className="text-xs text-gray-400">{format(day, 'dd MMM')}</span>
                  </div>
                ))}
              </div>
              {data.timeSlots.map(timeSlot => (
                <div key={timeSlot} className="grid grid-cols-6 border-b border-gray-100">
                  <div className="p-3 text-sm text-gray-600 border-r border-gray-100 bg-gray-50">{timeSlot}</div>
                  {getWeekDays().map(day => {
                    const dayName = format(day, 'EEEE');
                    const classItem = data.schedule.find(item => item.day === dayName && item.time === timeSlot);
                    if (!classItem) return <div key={day.toString()} className="p-3 border-r border-gray-100"></div>;
                    return (
                      <div key={day.toString()} className="p-3 border-r border-gray-100 cursor-pointer hover:bg-gray-50" onClick={() => handleClassClick(classItem)}>
                        <div className="text-sm font-medium" style={{ color: classItem.color }}>{classItem.subject}</div>
                        <div className="text-xs text-gray-500 mt-1">{classItem.teacher}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{classItem.room}</div>
                        {classItem.topic && <div className="text-xs text-gray-400 mt-1 line-clamp-1">{classItem.topic}</div>}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subject View */}
      {viewType === 'subject' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.subjects?.filter(sub => filterType === 'all' || sub.name === filterType).map(subject => {
            const subjectClasses = data.schedule.filter(item => item.subjectId === subject.id);
            return (
              <div key={subject.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer" onClick={() => handleClassClick(subject)}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${subject.color}20`, color: subject.color }}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-gray-400">{subjectClasses.length} classes/week</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{subject.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Teacher: {subject.teacher}</p>
                <p className="text-sm text-gray-500">Room: {subject.room}</p>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2">Schedule:</p>
                  <div className="space-y-1">
                    {subjectClasses.slice(0, 3).map((cls, idx) => (
                      <div key={idx} className="text-xs text-gray-600 flex justify-between">
                        <span>{cls.day}</span>
                        <span>{cls.time}</span>
                      </div>
                    ))}
                    {subjectClasses.length > 3 && (
                      <p className="text-xs text-indigo-600">+{subjectClasses.length - 3} more</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Class Details Modal */}
      {showDetailsModal && selectedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Class Details</h3>
              <button onClick={() => setShowDetailsModal(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {/* Subject Header */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${selectedClass.color}20`, color: selectedClass.color }}>
                  <BookOpen className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">{selectedClass.subject}</h2>
                <p className="text-sm text-gray-500 mt-1">Class ID: {selectedClass.id}</p>
              </div>

              {/* Schedule Info */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Day & Time</span>
                  <span className="text-sm font-medium text-gray-800">{selectedClass.day}, {selectedClass.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Duration</span>
                  <span className="text-sm font-medium text-gray-800">{selectedClass.subjectDetails?.duration || '60 min'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Credits</span>
                  <span className="text-sm font-medium text-gray-800">{selectedClass.subjectDetails?.credits || 4}</span>
                </div>
              </div>

              {/* Teacher Info */}
              <div className="bg-indigo-50 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{selectedClass.teacher}</p>
                    <p className="text-xs text-gray-500">{selectedClass.subjectDetails?.teacherEmail || 'teacher@school.com'}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-indigo-200">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-indigo-500" />
                    <span className="text-gray-700">Room: {selectedClass.room}</span>
                  </div>
                </div>
              </div>

              {/* Topic & Notes */}
              {selectedClass.topic && (
                <div className="bg-amber-50 rounded-xl p-4">
                  <p className="text-sm font-medium text-amber-800 mb-1">Today's Topic</p>
                  <p className="text-sm text-gray-700">{selectedClass.topic}</p>
                </div>
              )}
              {selectedClass.notes && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-sm font-medium text-blue-800 mb-1">Important Notes</p>
                  <p className="text-sm text-gray-700">{selectedClass.notes}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setShowDetailsModal(false)} 
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
                <button 
                  onClick={() => {
                    toast.success(`Opening materials for ${selectedClass.subject}`);
                    setShowDetailsModal(false);
                  }} 
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  View Materials
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentTimetable;