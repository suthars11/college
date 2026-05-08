import React, { useState } from 'react';
import { X, Lock, Archive, Eye, Edit2, Plus, Trash2, Calendar, ChevronDown } from 'lucide-react';

const AcademicYear = () => {
  // Dummy data for academic years
  const [academicYears, setAcademicYears] = useState([
    {
      id: 1,
      name: '2022-23',
      startDate: '2022-04-01',
      endDate: '2023-03-31',
      status: 'Archived',
      workingDays: 220,
      totalStudents: 420,
      totalExams: 8,
      holidays: [
        { date: '2023-01-26', name: 'Republic Day', type: 'National' },
        { date: '2023-03-08', name: 'Holi', type: 'Religious' },
      ],
      terms: [
        { id: 1, name: 'First Term', startDate: '2022-04-01', endDate: '2022-09-30' },
        { id: 2, name: 'Second Term', startDate: '2022-10-01', endDate: '2023-03-31' },
      ]
    },
    {
      id: 2,
      name: '2023-24',
      startDate: '2023-04-01',
      endDate: '2024-03-31',
      status: 'Locked',
      workingDays: 225,
      totalStudents: 450,
      totalExams: 8,
      holidays: [
        { date: '2024-01-26', name: 'Republic Day', type: 'National' },
        { date: '2024-03-25', name: 'Holi', type: 'Religious' },
      ],
      terms: [
        { id: 1, name: 'First Term', startDate: '2023-04-01', endDate: '2023-09-30' },
        { id: 2, name: 'Second Term', startDate: '2023-10-01', endDate: '2024-03-31' },
      ]
    },
    {
      id: 3,
      name: '2024-25',
      startDate: '2024-04-01',
      endDate: '2025-03-31',
      status: 'Active',
      workingDays: 228,
      totalStudents: 480,
      totalExams: 8,
      holidays: [
        { date: '2025-01-26', name: 'Republic Day', type: 'National' },
        { date: '2025-03-14', name: 'Holi', type: 'Religious' },
        { date: '2025-04-18', name: 'Good Friday', type: 'Religious' },
        { date: '2025-08-15', name: 'Independence Day', type: 'National' },
        { date: '2025-10-02', name: 'Gandhi Jayanti', type: 'National' },
        { date: '2025-10-12', name: 'Dussehra', type: 'Religious' },
        { date: '2025-11-01', name: 'Diwali', type: 'Religious' },
        { date: '2025-12-25', name: 'Christmas', type: 'National' },
        { date: '2025-01-01', name: 'New Year', type: 'National' },
        { date: '2024-05-01', name: 'Summer Break Start', type: 'School' },
      ],
      terms: [
        { id: 1, name: 'First Term', startDate: '2024-04-01', endDate: '2024-09-30' },
        { id: 2, name: 'Second Term', startDate: '2024-10-01', endDate: '2025-03-31' },
      ]
    },
    {
      id: 4,
      name: '2025-26',
      startDate: '2025-04-01',
      endDate: '2026-03-31',
      status: 'Upcoming',
      workingDays: 226,
      totalStudents: 0,
      totalExams: 0,
      holidays: [],
      terms: []
    },
  ]);

  const currentYear = academicYears.find(y => y.status === 'Active');
  const daysRemaining = 142;

  // State management
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLockModal, setShowLockModal] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);
  const [lockConfirm, setLockConfirm] = useState('');
  const [archiveConfirm, setArchiveConfirm] = useState('');
  const [showTermModal, setShowTermModal] = useState(false);
  const [selectedYearForTerms, setSelectedYearForTerms] = useState(currentYear);

  // Create form state
  const [newYear, setNewYear] = useState({
    name: '',
    startDate: '',
    endDate: '',
    workingDays: 0,
    description: '',
    holidays: [],
    workingDaysConfig: {
      Monday: true,
      Tuesday: true,
      Wednesday: true,
      Thursday: true,
      Friday: true,
      Saturday: false,
      Sunday: false
    }
  });

  const [newHoliday, setNewHoliday] = useState({
    name: '',
    date: '',
    type: 'National'
  });

  const [newTerm, setNewTerm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  const handleCreateYear = () => {
    const year = {
      id: Math.max(...academicYears.map(y => y.id), 0) + 1,
      ...newYear,
      status: 'Upcoming',
      totalStudents: 0,
      totalExams: 0,
      terms: []
    };
    setAcademicYears([...academicYears, year]);
    setShowCreateModal(false);
    setNewYear({
      name: '',
      startDate: '',
      endDate: '',
      workingDays: 0,
      description: '',
      holidays: [],
      workingDaysConfig: {
        Monday: true,
        Tuesday: true,
        Wednesday: true,
        Thursday: true,
        Friday: true,
        Saturday: false,
        Sunday: false
      }
    });
    // TODO: POST /api/principal/settings/academic-years?school_id=
  };

  const handleAddHoliday = () => {
    if (newHoliday.name && newHoliday.date) {
      setNewYear({
        ...newYear,
        holidays: [...newYear.holidays, { ...newHoliday }]
      });
      setNewHoliday({ name: '', date: '', type: 'National' });
    }
  };

  const handleRemoveHoliday = (index) => {
    setNewYear({
      ...newYear,
      holidays: newYear.holidays.filter((_, i) => i !== index)
    });
  };

  const handleLockYear = (year) => {
    setSelectedYear(year);
    setShowLockModal(true);
    setLockConfirm('');
  };

  const handleConfirmLock = () => {
    if (lockConfirm === 'LOCK') {
      setAcademicYears(academicYears.map(y => 
        y.id === selectedYear.id ? { ...y, status: 'Locked' } : y
      ));
      setShowLockModal(false);
      setSelectedYear(null);
      setLockConfirm('');
    }
  };

  const handleArchiveYear = (year) => {
    setSelectedYear(year);
    setShowArchiveModal(true);
    setArchiveConfirm('');
  };

  const handleConfirmArchive = () => {
    if (archiveConfirm === 'ARCHIVE') {
      setAcademicYears(academicYears.map(y => 
        y.id === selectedYear.id ? { ...y, status: 'Archived' } : y
      ));
      setShowArchiveModal(false);
      setSelectedYear(null);
      setArchiveConfirm('');
    }
  };

  const handleAddTerm = () => {
    if (newTerm.name && newTerm.startDate && newTerm.endDate) {
      const updatedYears = academicYears.map(y => {
        if (y.id === selectedYearForTerms.id) {
          return {
            ...y,
            terms: [...(y.terms || []), { id: Math.random(), ...newTerm }]
          };
        }
        return y;
      });
      setAcademicYears(updatedYears);
      setSelectedYearForTerms(selectedYearForTerms.id ? updatedYears.find(y => y.id === selectedYearForTerms.id) : updatedYears[2]);
      setNewTerm({ name: '', startDate: '', endDate: '', description: '' });
      setShowTermModal(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-700';
      case 'Locked': return 'bg-red-100 text-red-700';
      case 'Upcoming': return 'bg-yellow-100 text-yellow-700';
      case 'Archived': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const calculateDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Academic Year Settings</h1>
            <p className="text-gray-600 mt-1">Manage academic years and session configuration</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
          >
            <Plus size={20} />
            Create Academic Year
          </button>
        </div>

        {/* Current Academic Year Banner */}
        {currentYear && (
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">📅 Current Academic Year</p>
                <h2 className="text-2xl font-bold text-gray-900">{currentYear.name}</h2>
                <p className="text-gray-600 mt-1">
                  {new Date(currentYear.startDate).toLocaleDateString()} - {new Date(currentYear.endDate).toLocaleDateString()}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <span className={`inline-block px-4 py-2 rounded-full font-medium text-sm ${getStatusColor(currentYear.status)} w-fit`}>
                  {currentYear.status}
                </span>
                <p className="text-gray-700 font-medium">{daysRemaining} days remaining</p>
              </div>
            </div>
          </div>
        )}

        {/* Academic Years List */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Academic Years</h2>
          <div className="space-y-4">
            {academicYears.map((year) => (
              <div key={year.id} className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{year.name}</h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {new Date(year.startDate).toLocaleDateString()} - {new Date(year.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`inline-block px-4 py-2 rounded-full font-medium text-sm ${getStatusColor(year.status)} w-fit`}>
                    {year.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600 text-sm">Working Days</p>
                    <p className="text-2xl font-bold text-gray-900">{year.workingDays}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600 text-sm">Total Students</p>
                    <p className="text-2xl font-bold text-gray-900">{year.totalStudents}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600 text-sm">Total Exams</p>
                    <p className="text-2xl font-bold text-gray-900">{year.totalExams}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600 text-sm">Holidays</p>
                    <p className="text-2xl font-bold text-gray-900">{year.holidays.length}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {year.status === 'Active' && (
                    <button
                      onClick={() => handleLockYear(year)}
                      className="flex items-center gap-2 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium transition text-sm"
                    >
                      <Lock size={16} />
                      Lock Year
                    </button>
                  )}
                  {year.status === 'Locked' && (
                    <button
                      onClick={() => handleArchiveYear(year)}
                      className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition text-sm"
                    >
                      <Archive size={16} />
                      Archive
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSelectedYear(year);
                      setShowDetailDrawer(true);
                    }}
                    className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg font-medium transition text-sm"
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                  {(year.status === 'Active' || year.status === 'Upcoming') && (
                    <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition text-sm">
                      <Edit2 size={16} />
                      Edit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Term Configuration */}
        {selectedYearForTerms && (
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Term Configuration for {selectedYearForTerms.name}</h2>
              </div>
              <button
                onClick={() => setShowTermModal(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition text-sm w-fit"
              >
                <Plus size={18} />
                Add Term
              </button>
            </div>

            {selectedYearForTerms.terms && selectedYearForTerms.terms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedYearForTerms.terms.map((term) => (
                  <div key={term.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{term.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-medium">Start Date:</span> {new Date(term.startDate).toLocaleDateString()}</p>
                      <p><span className="font-medium">End Date:</span> {new Date(term.endDate).toLocaleDateString()}</p>
                      <p><span className="font-medium">Duration:</span> {calculateDays(term.startDate, term.endDate)} days</p>
                    </div>
                    <button className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Edit Term
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No terms configured yet. Add a term to get started.</p>
            )}
          </div>
        )}

        {/* Create Academic Year Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Create Academic Year</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Basic Information</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year Name *</label>
                    <input
                      type="text"
                      placeholder="e.g., 2025-26"
                      value={newYear.name}
                      onChange={(e) => setNewYear({ ...newYear, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                      <input
                        type="date"
                        value={newYear.startDate}
                        onChange={(e) => setNewYear({ ...newYear, startDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">End Date *</label>
                      <input
                        type="date"
                        value={newYear.endDate}
                        onChange={(e) => setNewYear({ ...newYear, endDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Working Days</label>
                    <input
                      type="number"
                      value={newYear.workingDays}
                      onChange={(e) => setNewYear({ ...newYear, workingDays: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
                    <textarea
                      placeholder="Add any additional notes..."
                      value={newYear.description}
                      onChange={(e) => setNewYear({ ...newYear, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Working Days Configuration */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Working Days Configuration</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(newYear.workingDaysConfig).map(([day, isWorking]) => (
                      <label key={day} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isWorking}
                          disabled={day === 'Sunday'}
                          onChange={(e) => setNewYear({
                            ...newYear,
                            workingDaysConfig: { ...newYear.workingDaysConfig, [day]: e.target.checked }
                          })}
                          className="w-5 h-5 rounded"
                        />
                        <span className="text-gray-700 font-medium">{day}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Holidays Configuration */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Configure Holidays</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Holiday Name"
                        value={newHoliday.name}
                        onChange={(e) => setNewHoliday({ ...newHoliday, name: e.target.value })}
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="date"
                        value={newHoliday.date}
                        onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex gap-3">
                      <select
                        value={newHoliday.type}
                        onChange={(e) => setNewHoliday({ ...newHoliday, type: e.target.value })}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option>National</option>
                        <option>Religious</option>
                        <option>School</option>
                        <option>Summer Break</option>
                        <option>Winter Break</option>
                      </select>
                      <button
                        onClick={handleAddHoliday}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {newYear.holidays.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {newYear.holidays.map((holiday, index) => (
                        <div
                          key={index}
                          className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full flex items-center gap-2 text-sm"
                        >
                          <span>{holiday.name} ({new Date(holiday.date).toLocaleDateString()})</span>
                          <button
                            onClick={() => handleRemoveHoliday(index)}
                            className="hover:text-blue-900"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateYear}
                    className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
                  >
                    Create Academic Year
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lock Confirmation Modal */}
        {showLockModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900">Lock Academic Year</h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-gray-900 font-medium mb-3">
                    Are you sure you want to lock {selectedYear?.name}?
                  </p>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p className="flex items-center gap-2"><span className="text-red-600">✗</span> No new admissions can be added</p>
                    <p className="flex items-center gap-2"><span className="text-red-600">✗</span> Marks cannot be edited</p>
                    <p className="flex items-center gap-2"><span className="text-red-600">✗</span> Fee structure cannot be changed</p>
                    <p className="flex items-center gap-2"><span className="text-green-600">✓</span> Data will be preserved for records</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type "LOCK" to confirm
                  </label>
                  <input
                    type="text"
                    value={lockConfirm}
                    onChange={(e) => setLockConfirm(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Type LOCK"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowLockModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmLock}
                    disabled={lockConfirm !== 'LOCK'}
                    className={`flex-1 px-6 py-3 font-medium rounded-lg transition ${
                      lockConfirm === 'LOCK'
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Lock Year
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Archive Confirmation Modal */}
        {showArchiveModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900">Archive Academic Year</h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-gray-900 font-medium">
                    Are you sure you want to archive {selectedYear?.name}?
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    This academic year will be moved to archived records and will not appear in active lists.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type "ARCHIVE" to confirm
                  </label>
                  <input
                    type="text"
                    value={archiveConfirm}
                    onChange={(e) => setArchiveConfirm(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Type ARCHIVE"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowArchiveModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmArchive}
                    disabled={archiveConfirm !== 'ARCHIVE'}
                    className={`flex-1 px-6 py-3 font-medium rounded-lg transition ${
                      archiveConfirm === 'ARCHIVE'
                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Archive Year
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Term Modal */}
        {showTermModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
              <div className="border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Add Term</h2>
                <button
                  onClick={() => setShowTermModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Term Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., First Term"
                    value={newTerm.name}
                    onChange={(e) => setNewTerm({ ...newTerm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                    <input
                      type="date"
                      value={newTerm.startDate}
                      onChange={(e) => setNewTerm({ ...newTerm, startDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date *</label>
                    <input
                      type="date"
                      value={newTerm.endDate}
                      onChange={(e) => setNewTerm({ ...newTerm, endDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
                  <textarea
                    placeholder="Add notes..."
                    value={newTerm.description}
                    onChange={(e) => setNewTerm({ ...newTerm, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowTermModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddTerm}
                    className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
                  >
                    Add Term
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View Details Drawer */}
        {showDetailDrawer && selectedYear && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="absolute right-0 top-0 bottom-0 w-full md:w-96 bg-white shadow-xl overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">{selectedYear.name}</h2>
                <button
                  onClick={() => setShowDetailDrawer(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-3">Session Details</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-gray-600 text-sm">Start Date</p>
                      <p className="text-gray-900 font-medium">{new Date(selectedYear.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">End Date</p>
                      <p className="text-gray-900 font-medium">{new Date(selectedYear.endDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full font-medium text-sm ${getStatusColor(selectedYear.status)} mt-1`}>
                        {selectedYear.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Statistics */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-3">Statistics</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <p className="text-gray-600">Working Days</p>
                      <p className="text-gray-900 font-medium">{selectedYear.workingDays}</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-600">Total Students</p>
                      <p className="text-gray-900 font-medium">{selectedYear.totalStudents}</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-600">Total Exams</p>
                      <p className="text-gray-900 font-medium">{selectedYear.totalExams}</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-600">Total Teachers</p>
                      <p className="text-gray-900 font-medium">42</p>
                    </div>
                  </div>
                </div>

                {/* Holidays */}
                {selectedYear.holidays && selectedYear.holidays.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-3">Holidays ({selectedYear.holidays.length})</h3>
                    <div className="space-y-2 max-h-80 overflow-y-auto">
                      {selectedYear.holidays.map((holiday, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <p className="text-gray-900 font-medium text-sm">{holiday.name}</p>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {holiday.type}
                            </span>
                          </div>
                          <p className="text-gray-600 text-xs mt-1">{new Date(holiday.date).toLocaleDateString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Terms */}
                {selectedYear.terms && selectedYear.terms.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-3">Terms ({selectedYear.terms.length})</h3>
                    <div className="space-y-2">
                      {selectedYear.terms.map((term) => (
                        <div key={term.id} className="bg-gray-50 rounded-lg p-3">
                          <p className="text-gray-900 font-medium text-sm">{term.name}</p>
                          <p className="text-gray-600 text-xs mt-1">
                            {new Date(term.startDate).toLocaleDateString()} - {new Date(term.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AcademicYear;
