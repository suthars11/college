import React, { useState } from 'react';
import { Plus, X, AlertCircle, Trash2 } from 'lucide-react';

const AssignSubjects = () => {
  // TODO: fetch from /api/principal/teachers/assignments?school_id=
  const teachersData = [
    { id: 1, name: 'Rajesh Kumar', empId: 'EMP-001', status: 'Active', currentSubjects: 2 },
    { id: 2, name: 'Priya Sharma', empId: 'EMP-002', status: 'Active', currentSubjects: 1 },
    { id: 3, name: 'Amit Patel', empId: 'EMP-003', status: 'Active', currentSubjects: 2 },
    { id: 4, name: 'Neha Gupta', empId: 'EMP-004', status: 'Active', currentSubjects: 2 },
    { id: 5, name: 'Vikram Singh', empId: 'EMP-005', status: 'Active', currentSubjects: 2 },
    { id: 6, name: 'Anjali Verma', empId: 'EMP-006', status: 'Active', currentSubjects: 2 },
    { id: 7, name: 'Sanjay Das', empId: 'EMP-007', status: 'Active', currentSubjects: 1 },
    { id: 8, name: 'Divya Nair', empId: 'EMP-008', status: 'Active', currentSubjects: 2 },
    { id: 9, name: 'Rohit Malhotra', empId: 'EMP-009', status: 'Active', currentSubjects: 2 },
    { id: 10, name: 'Shreya Kapoor', empId: 'EMP-010', status: 'Active', currentSubjects: 1 },
    { id: 11, name: 'Anil Chandra', empId: 'EMP-011', status: 'Active', currentSubjects: 4 },
    { id: 12, name: 'Pooja Singh', empId: 'EMP-012', status: 'Inactive', currentSubjects: 0 },
    { id: 13, name: 'Manoj Kumar', empId: 'EMP-013', status: 'Active', currentSubjects: 1 },
    { id: 14, name: 'Kavya Reddy', empId: 'EMP-014', status: 'Active', currentSubjects: 2 },
    { id: 15, name: 'Suresh Iyer', empId: 'EMP-015', status: 'Active', currentSubjects: 1 },
  ];

  const allSubjects = ['English', 'Hindi', 'Sanskrit', 'Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'History', 'Social Studies', 'Computer Science', 'Art & Craft', 'Physical Education'];
  const allClasses = Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`);
  const sections = ['A', 'B'];

  const [teacherSearch, setTeacherSearch] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [assignments, setAssignments] = useState({
    1: [{ id: 1, subject: 'English', class: 'Class 6', section: 'A' }, { id: 2, subject: 'Hindi', class: 'Class 6', section: 'A' }],
    2: [{ id: 3, subject: 'Chemistry', class: 'Class 8', section: 'A' }],
  });
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [conflictWarning, setConflictWarning] = useState(null);

  const filteredTeachers = teachersData.filter(t =>
    t.name.toLowerCase().includes(teacherSearch.toLowerCase()) &&
    t.status === 'Active'
  );

  const getSubjectsForClass = () => {
    // In a real app, this would filter subjects by class
    return allSubjects;
  };

  const handleAddAssignment = () => {
    if (!selectedClass || !selectedSection || !selectedSubject || !selectedTeacher) {
      alert('Please fill all fields');
      return;
    }

    // Check for conflicts
    const existingAssignment = Object.values(assignments)
      .flat()
      .find(a => a.class === selectedClass && a.section === selectedSection && a.subject === selectedSubject);

    if (existingAssignment) {
      const conflictTeacher = teachersData.find(t => assignments[t.id]?.some(a => a.id === existingAssignment.id));
      setConflictWarning(`${selectedSubject} for ${selectedClass} Section ${selectedSection} is already assigned to ${conflictTeacher?.name}. Reassigning will remove previous assignment.`);
      return;
    }

    // Add assignment
    const newAssignment = {
      id: Date.now(),
      subject: selectedSubject,
      class: selectedClass,
      section: selectedSection
    };

    setAssignments(prev => ({
      ...prev,
      [selectedTeacher.id]: [...(prev[selectedTeacher.id] || []), newAssignment]
    }));

    alert('Subject assigned successfully');
    setSelectedClass('');
    setSelectedSection('');
    setSelectedSubject('');
    setConflictWarning(null);
  };

  const handleRemoveAssignment = (assignmentId) => {
    setAssignments(prev => ({
      ...prev,
      [selectedTeacher.id]: prev[selectedTeacher.id].filter(a => a.id !== assignmentId)
    }));
    alert('Assignment removed');
  };

  const getWorkloadColor = (count) => {
    const periodsPerWeek = count * 4; // Approximate
    if (periodsPerWeek < 20) return 'text-green-600';
    if (periodsPerWeek < 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Assign Subjects</h1>
            <p className="text-gray-600 mt-2">Map teachers to subjects and classes</p>
          </div>

          {/* Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Teachers List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 sticky top-24">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Teachers</h2>
                  <input
                    type="text"
                    placeholder="Search teachers..."
                    value={teacherSearch}
                    onChange={(e) => setTeacherSearch(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                  {filteredTeachers.map(teacher => (
                    <button
                      key={teacher.id}
                      onClick={() => setSelectedTeacher(teacher)}
                      className={`w-full text-left p-4 hover:bg-gray-50 transition ${
                        selectedTeacher?.id === teacher.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                      }`}
                    >
                      <p className="font-semibold text-gray-900">{teacher.name}</p>
                      <p className="text-xs text-gray-600">Subjects: {teacher.currentSubjects}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Panel - Assignment Form */}
            <div className="lg:col-span-2">
              {selectedTeacher ? (
                <div className="space-y-6">
                  {/* Teacher Info Header */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedTeacher.name}</h2>
                    <p className="text-gray-600">{selectedTeacher.empId}</p>
                  </div>

                  {/* Current Assignments */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Current Assignments</h3>
                    {(assignments[selectedTeacher.id] && assignments[selectedTeacher.id].length > 0) ? (
                      <div className="overflow-x-auto mb-6">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left font-semibold text-gray-900">Subject</th>
                              <th className="px-4 py-2 text-left font-semibold text-gray-900">Class</th>
                              <th className="px-4 py-2 text-left font-semibold text-gray-900">Section</th>
                              <th className="px-4 py-2 text-center font-semibold text-gray-900">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {assignments[selectedTeacher.id].map(assignment => (
                              <tr key={assignment.id} className="border-t border-gray-100">
                                <td className="px-4 py-2 text-gray-900">{assignment.subject}</td>
                                <td className="px-4 py-2 text-gray-900">{assignment.class}</td>
                                <td className="px-4 py-2 text-gray-900">{assignment.section}</td>
                                <td className="px-4 py-2 text-center">
                                  <button
                                    onClick={() => handleRemoveAssignment(assignment.id)}
                                    className="text-red-600 hover:bg-red-50 p-2 rounded transition"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-gray-600 text-sm mb-6">No assignments yet</p>
                    )}

                    {/* Workload Indicator */}
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm">
                        <span className="text-gray-600">Current Workload: </span>
                        <span className={`font-bold ${getWorkloadColor((assignments[selectedTeacher.id]?.length || 0))}`}>
                          {(assignments[selectedTeacher.id]?.length || 0) * 4} periods per week
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Add New Assignment */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Assignment</h3>
                    
                    {conflictWarning && (
                      <div className="flex gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-yellow-800">⚠ {conflictWarning}</p>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Class *</label>
                          <select
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select Class</option>
                            {allClasses.map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Section *</label>
                          <select
                            value={selectedSection}
                            onChange={(e) => setSelectedSection(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select Section</option>
                            {sections.map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Subject *</label>
                          <select
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select Subject</option>
                            {getSubjectsForClass().map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={handleAddAssignment}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                      >
                        <Plus className="w-4 h-4" />
                        Add Assignment
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-12 text-center">
                  <p className="text-gray-600">Select a teacher from the list to manage their subject assignments</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AssignSubjects;
