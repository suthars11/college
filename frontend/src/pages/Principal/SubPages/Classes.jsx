import React, { useState, useMemo } from 'react';
import { Plus, Edit2, X, Book, Users, ChevronRight } from 'lucide-react';

// Dummy Teachers List
const DUMMY_TEACHERS = [
  { id: 'T001', name: 'Rajesh Kumar', subject: 'Mathematics' },
  { id: 'T002', name: 'Priya Sharma', subject: 'English' },
  { id: 'T003', name: 'Amit Patel', subject: 'Science' },
  { id: 'T004', name: 'Neha Singh', subject: 'Hindi' },
  { id: 'T005', name: 'Vikram Verma', subject: 'Social Studies' },
  { id: 'T006', name: 'Anjali Gupta', subject: 'Computer Science' },
  { id: 'T007', name: 'Rohan Nair', subject: 'Physics' },
  { id: 'T008', name: 'Pooja Desai', subject: 'Chemistry' },
];

// Dummy Classes and Sections Data
const DUMMY_CLASSES_DATA = [
  {
    id: 'C001',
    name: 'Class 1',
    order: 1,
    description: 'Foundational learning year',
    active: true,
    sections: [
      { id: 'S001', name: 'A', teacherId: 'T001', teacherName: 'Rajesh Kumar', roomNumber: '101', capacity: 35, students: 32 },
      { id: 'S002', name: 'B', teacherId: 'T002', teacherName: 'Priya Sharma', roomNumber: '102', capacity: 35, students: 30 },
      { id: 'S003', name: 'C', teacherId: 'T003', teacherName: 'Amit Patel', roomNumber: '103', capacity: 35, students: 28 },
    ]
  },
  {
    id: 'C002',
    name: 'Class 2',
    order: 2,
    description: 'Early primary education',
    active: true,
    sections: [
      { id: 'S004', name: 'A', teacherId: 'T004', teacherName: 'Neha Singh', roomNumber: '104', capacity: 35, students: 33 },
      { id: 'S005', name: 'B', teacherId: 'T005', teacherName: 'Vikram Verma', roomNumber: '105', capacity: 35, students: 31 },
    ]
  },
  {
    id: 'C003',
    name: 'Class 3',
    order: 3,
    description: 'Primary education',
    active: true,
    sections: [
      { id: 'S006', name: 'A', teacherId: 'T006', teacherName: 'Anjali Gupta', roomNumber: '201', capacity: 35, students: 29 },
      { id: 'S007', name: 'B', teacherId: 'T007', teacherName: 'Rohan Nair', roomNumber: '202', capacity: 35, students: 27 },
      { id: 'S008', name: 'C', teacherId: 'T008', teacherName: 'Pooja Desai', roomNumber: '203', capacity: 35, students: 25 },
    ]
  },
  {
    id: 'C004',
    name: 'Class 4',
    order: 4,
    description: 'Upper primary education',
    active: true,
    sections: [
      { id: 'S009', name: 'A', teacherId: 'T001', teacherName: 'Rajesh Kumar', roomNumber: '204', capacity: 35, students: 34 },
      { id: 'S010', name: 'B', teacherId: 'T002', teacherName: 'Priya Sharma', roomNumber: '205', capacity: 35, students: 32 },
    ]
  },
  {
    id: 'C005',
    name: 'Class 5',
    order: 5,
    description: 'Upper primary education',
    active: true,
    sections: [
      { id: 'S011', name: 'A', teacherId: 'T003', teacherName: 'Amit Patel', roomNumber: '206', capacity: 35, students: 30 },
      { id: 'S012', name: 'B', teacherId: 'T004', teacherName: 'Neha Singh', roomNumber: '207', capacity: 35, students: 28 },
      { id: 'S013', name: 'C', teacherId: 'T005', teacherName: 'Vikram Verma', roomNumber: '208', capacity: 35, students: 26 },
    ]
  },
  {
    id: 'C006',
    name: 'Class 6',
    order: 6,
    description: 'Secondary education',
    active: true,
    sections: [
      { id: 'S014', name: 'A', teacherId: 'T006', teacherName: 'Anjali Gupta', roomNumber: '301', capacity: 40, students: 35 },
      { id: 'S015', name: 'B', teacherId: 'T007', teacherName: 'Rohan Nair', roomNumber: '302', capacity: 40, students: 33 },
    ]
  },
  {
    id: 'C007',
    name: 'Class 7',
    order: 7,
    description: 'Secondary education',
    active: true,
    sections: [
      { id: 'S016', name: 'A', teacherId: 'T008', teacherName: 'Pooja Desai', roomNumber: '303', capacity: 40, students: 36 },
      { id: 'S017', name: 'B', teacherId: 'T001', teacherName: 'Rajesh Kumar', roomNumber: '304', capacity: 40, students: 34 },
      { id: 'S018', name: 'C', teacherId: 'T002', teacherName: 'Priya Sharma', roomNumber: '305', capacity: 40, students: 32 },
    ]
  },
  {
    id: 'C008',
    name: 'Class 8',
    order: 8,
    description: 'Secondary education',
    active: true,
    sections: [
      { id: 'S019', name: 'A', teacherId: 'T003', teacherName: 'Amit Patel', roomNumber: '306', capacity: 40, students: 31 },
      { id: 'S020', name: 'B', teacherId: 'T004', teacherName: 'Neha Singh', roomNumber: '307', capacity: 40, students: 29 },
    ]
  },
  {
    id: 'C009',
    name: 'Class 9',
    order: 9,
    description: 'Higher secondary education',
    active: true,
    sections: [
      { id: 'S021', name: 'A', teacherId: 'T005', teacherName: 'Vikram Verma', roomNumber: '401', capacity: 40, students: 28 },
      { id: 'S022', name: 'B', teacherId: 'T006', teacherName: 'Anjali Gupta', roomNumber: '402', capacity: 40, students: 26 },
      { id: 'S023', name: 'C', teacherId: 'T007', teacherName: 'Rohan Nair', roomNumber: '403', capacity: 40, students: 24 },
    ]
  },
  {
    id: 'C010',
    name: 'Class 10',
    order: 10,
    description: 'Higher secondary education',
    active: true,
    sections: [
      { id: 'S024', name: 'A', teacherId: 'T008', teacherName: 'Pooja Desai', roomNumber: '404', capacity: 40, students: 25 },
      { id: 'S025', name: 'B', teacherId: 'T001', teacherName: 'Rajesh Kumar', roomNumber: '405', capacity: 40, students: 23 },
    ]
  },
];

// Dummy Students Data for Sections
const DUMMY_SECTION_STUDENTS = {
  'S001': [
    { id: 'STU001', name: 'Aaryan Sharma', admissionNo: 'ADM001' },
    { id: 'STU002', name: 'Aditya Patel', admissionNo: 'ADM002' },
    { id: 'STU003', name: 'Bhavna Singh', admissionNo: 'ADM003' },
    { id: 'STU004', name: 'Charu Desai', admissionNo: 'ADM004' },
    { id: 'STU005', name: 'Darsh Verma', admissionNo: 'ADM005' },
  ],
  'S002': [
    { id: 'STU006', name: 'Esha Gupta', admissionNo: 'ADM006' },
    { id: 'STU007', name: 'Fahim Khan', admissionNo: 'ADM007' },
    { id: 'STU008', name: 'Gita Nair', admissionNo: 'ADM008' },
    { id: 'STU009', name: 'Hina Reddy', admissionNo: 'ADM009' },
    { id: 'STU010', name: 'Ishaan Malhotra', admissionNo: 'ADM010' },
  ],
  'S003': [
    { id: 'STU011', name: 'Jiya Kapoor', admissionNo: 'ADM011' },
    { id: 'STU012', name: 'Karan Arora', admissionNo: 'ADM012' },
    { id: 'STU013', name: 'Leena Saxena', admissionNo: 'ADM013' },
    { id: 'STU014', name: 'Mridul Singh', admissionNo: 'ADM014' },
    { id: 'STU015', name: 'Nisha Banerjee', admissionNo: 'ADM015' },
  ],
};

const Classes = () => {
  // TODO: fetch from /api/principal/classes?school_id=
  const [classes, setClasses] = useState(DUMMY_CLASSES_DATA);
  
  // Modal States
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [showAddSectionModal, setShowAddSectionModal] = useState(false);
  const [showEditClassModal, setShowEditClassModal] = useState(false);
  const [showSectionDrawer, setShowSectionDrawer] = useState(false);

  // Form States
  const [addClassForm, setAddClassForm] = useState({ name: '', order: '', description: '' });
  const [addSectionForm, setAddSectionForm] = useState({ name: '', teacherId: '', roomNumber: '', capacity: '' });
  const [editClassForm, setEditClassForm] = useState({ name: '', order: '', description: '', active: true });

  // Selected Items
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);

  // Loading States
  const [loadingAddClass, setLoadingAddClass] = useState(false);
  const [loadingAddSection, setLoadingAddSection] = useState(false);
  const [loadingEditClass, setLoadingEditClass] = useState(false);

  // Handle Add Class
  const handleAddClass = () => {
    if (!addClassForm.name.trim()) {
      alert('Please enter class name');
      return;
    }

    setLoadingAddClass(true);
    
    // TODO: POST /api/principal/classes?school_id=
    setTimeout(() => {
      const newClass = {
        id: `C${String(classes.length + 1).padStart(3, '0')}`,
        name: addClassForm.name,
        order: parseInt(addClassForm.order) || classes.length + 1,
        description: addClassForm.description,
        active: true,
        sections: []
      };

      setClasses([...classes, newClass]);
      setLoadingAddClass(false);
      setShowAddClassModal(false);
      setAddClassForm({ name: '', order: '', description: '' });

      // Success toast
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Class added successfully
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 800);
  };

  // Handle Add Section
  const handleAddSection = () => {
    if (!addSectionForm.name.trim() || !addSectionForm.teacherId) {
      alert('Please fill all required fields');
      return;
    }

    setLoadingAddSection(true);

    // TODO: POST /api/principal/classes/:id/sections?school_id=
    setTimeout(() => {
      const updatedClasses = classes.map(cls => {
        if (cls.id === selectedClass.id) {
          const teacher = DUMMY_TEACHERS.find(t => t.id === addSectionForm.teacherId);
          const newSection = {
            id: `S${String(Math.floor(Math.random() * 100000)).padStart(3, '0')}`,
            name: addSectionForm.name,
            teacherId: addSectionForm.teacherId,
            teacherName: teacher?.name || '',
            roomNumber: addSectionForm.roomNumber,
            capacity: parseInt(addSectionForm.capacity) || 35,
            students: Math.floor(Math.random() * 15) + 20
          };
          return {
            ...cls,
            sections: [...cls.sections, newSection]
          };
        }
        return cls;
      });

      setClasses(updatedClasses);
      setLoadingAddSection(false);
      setShowAddSectionModal(false);
      setAddSectionForm({ name: '', teacherId: '', roomNumber: '', capacity: '' });
      setSelectedClass(null);

      // Success toast
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Section added successfully
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 800);
  };

  // Handle Edit Class
  const handleEditClass = () => {
    if (!editClassForm.name.trim()) {
      alert('Please enter class name');
      return;
    }

    setLoadingEditClass(true);

    setTimeout(() => {
      const updatedClasses = classes.map(cls => {
        if (cls.id === selectedClass.id) {
          return {
            ...cls,
            name: editClassForm.name,
            order: parseInt(editClassForm.order) || cls.order,
            description: editClassForm.description,
            active: editClassForm.active
          };
        }
        return cls;
      });

      setClasses(updatedClasses);
      setLoadingEditClass(false);
      setShowEditClassModal(false);
      setSelectedClass(null);

      // Success toast
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Class updated successfully
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 800);
  };

  // Open Edit Class Modal
  const openEditClassModal = (classItem) => {
    setSelectedClass(classItem);
    setEditClassForm({
      name: classItem.name,
      order: classItem.order,
      description: classItem.description,
      active: classItem.active
    });
    setShowEditClassModal(true);
  };

  // Open Add Section Modal
  const openAddSectionModal = (classItem) => {
    setSelectedClass(classItem);
    setShowAddSectionModal(true);
  };

  // Open Section Detail Drawer
  const openSectionDrawer = (section, classItem) => {
    setSelectedSection({ ...section, className: classItem.name });
    setShowSectionDrawer(true);
  };

  // Get total students in a class
  const getTotalStudents = (classItem) => {
    return classItem.sections.reduce((sum, section) => sum + section.students, 0);
  };

  // Sorted classes
  const sortedClasses = useMemo(() => {
    return [...classes].sort((a, b) => a.order - b.order);
  }, [classes]);

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Classes & Sections</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Manage classes and their sections for the current academic year</p>
          </div>
          <button
            onClick={() => setShowAddClassModal(true)}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="hidden sm:inline">Add Class</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>

        {/* Academic Year Badge */}
        <div className="mb-6 flex items-center gap-2">
          <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium">
            Academic Year: 2024-25
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {sortedClasses.map((classItem) => (
            <div key={classItem.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
              {/* Card Header */}
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">{classItem.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">{classItem.description}</p>
                  </div>
                  {!classItem.active && (
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs font-medium rounded">Inactive</span>
                  )}
                </div>

                {/* Students Count */}
                <div className="flex items-center gap-2 text-sm sm:text-base text-gray-700 font-medium">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>{getTotalStudents(classItem)} Students</span>
                </div>
              </div>

              {/* Sections */}
              <div className="p-4 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Sections</p>
                <div className="space-y-2 mb-4">
                  {classItem.sections.map((section) => (
                    <div key={section.id} className="flex items-center justify-between">
                      <button
                        onClick={() => openSectionDrawer(section, classItem)}
                        className="flex-1 flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors text-left group"
                      >
                        <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 bg-blue-100 text-blue-700 rounded-full font-medium text-xs sm:text-sm group-hover:bg-blue-200">
                          {section.name}
                        </span>
                        <span className="text-xs sm:text-sm text-gray-700 font-medium">{section.teacherName}</span>
                        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 ml-auto" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex gap-2 p-4 sm:p-6 bg-gray-50 border-t border-gray-200">
                <button
                  onClick={() => openEditClassModal(classItem)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors text-xs sm:text-sm"
                >
                  <Edit2 className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
                <button
                  onClick={() => openAddSectionModal(classItem)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors text-xs sm:text-sm"
                >
                  <Plus className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  <span className="hidden sm:inline">Add Section</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ADD CLASS MODAL */}
        {showAddClassModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Add New Class</h2>
                <button
                  onClick={() => {
                    setShowAddClassModal(false);
                    setAddClassForm({ name: '', order: '', description: '' });
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Class Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addClassForm.name}
                    onChange={(e) => setAddClassForm({...addClassForm, name: e.target.value})}
                    placeholder="e.g. Class 1"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Class Order (Numeric)
                  </label>
                  <input
                    type="number"
                    value={addClassForm.order}
                    onChange={(e) => setAddClassForm({...addClassForm, order: e.target.value})}
                    placeholder="1, 2, 3..."
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={addClassForm.description}
                    onChange={(e) => setAddClassForm({...addClassForm, description: e.target.value})}
                    placeholder="Brief description of this class"
                    rows="3"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={() => {
                    setShowAddClassModal(false);
                    setAddClassForm({ name: '', order: '', description: '' });
                  }}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddClass}
                  disabled={loadingAddClass}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                    loadingAddClass
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {loadingAddClass ? 'Adding...' : 'Add Class'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EDIT CLASS MODAL */}
        {showEditClassModal && selectedClass && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Edit Class</h2>
                <button
                  onClick={() => {
                    setShowEditClassModal(false);
                    setSelectedClass(null);
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Class Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editClassForm.name}
                    onChange={(e) => setEditClassForm({...editClassForm, name: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Class Order (Numeric)
                  </label>
                  <input
                    type="number"
                    value={editClassForm.order}
                    onChange={(e) => setEditClassForm({...editClassForm, order: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={editClassForm.description}
                    onChange={(e) => setEditClassForm({...editClassForm, description: e.target.value})}
                    rows="3"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="activeStatus"
                    checked={editClassForm.active}
                    onChange={(e) => setEditClassForm({...editClassForm, active: e.target.checked})}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="activeStatus" className="text-xs sm:text-sm font-medium text-gray-700 cursor-pointer">
                    Mark as Active
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={() => {
                    setShowEditClassModal(false);
                    setSelectedClass(null);
                  }}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditClass}
                  disabled={loadingEditClass}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                    loadingEditClass
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {loadingEditClass ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ADD SECTION MODAL */}
        {showAddSectionModal && selectedClass && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Add Section to {selectedClass.name}</h2>
                <button
                  onClick={() => {
                    setShowAddSectionModal(false);
                    setAddSectionForm({ name: '', teacherId: '', roomNumber: '', capacity: '' });
                    setSelectedClass(null);
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Section Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addSectionForm.name}
                    onChange={(e) => setAddSectionForm({...addSectionForm, name: e.target.value})}
                    placeholder="e.g. A, B, C"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Class Teacher <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={addSectionForm.teacherId}
                    onChange={(e) => setAddSectionForm({...addSectionForm, teacherId: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a teacher</option>
                    {DUMMY_TEACHERS.map(teacher => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.name} - {teacher.subject}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Room Number
                  </label>
                  <input
                    type="text"
                    value={addSectionForm.roomNumber}
                    onChange={(e) => setAddSectionForm({...addSectionForm, roomNumber: e.target.value})}
                    placeholder="e.g. 101, 102"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Max Student Capacity
                  </label>
                  <input
                    type="number"
                    value={addSectionForm.capacity}
                    onChange={(e) => setAddSectionForm({...addSectionForm, capacity: e.target.value})}
                    placeholder="35"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={() => {
                    setShowAddSectionModal(false);
                    setAddSectionForm({ name: '', teacherId: '', roomNumber: '', capacity: '' });
                    setSelectedClass(null);
                  }}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSection}
                  disabled={loadingAddSection}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                    loadingAddSection
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {loadingAddSection ? 'Adding...' : 'Add Section'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION DETAIL DRAWER */}
        {showSectionDrawer && selectedSection && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black bg-opacity-50"
              onClick={() => {
                setShowSectionDrawer(false);
                setSelectedSection(null);
              }}
            />

            {/* Drawer */}
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-lg flex flex-col">
              {/* Drawer Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800">{selectedSection.className} - Section {selectedSection.name}</h2>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">Section Details</p>
                </div>
                <button
                  onClick={() => {
                    setShowSectionDrawer(false);
                    setSelectedSection(null);
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
                {/* Section Info */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Section Information</p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Class Teacher</p>
                      <p className="text-sm sm:text-base font-medium text-gray-800">{selectedSection.teacherName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Room Number</p>
                      <p className="text-sm sm:text-base font-medium text-gray-800">{selectedSection.roomNumber || 'Not assigned'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Total Students</p>
                      <p className="text-sm sm:text-base font-medium text-gray-800">{selectedSection.students}/{selectedSection.capacity}</p>
                    </div>
                  </div>
                </div>

                {/* Students List */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Enrolled Students</p>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="max-h-64 overflow-y-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                          <tr>
                            <th className="px-3 py-2 sm:px-4 sm:py-3 text-left text-xs font-medium text-gray-600">Name</th>
                            <th className="px-3 py-2 sm:px-4 sm:py-3 text-left text-xs font-medium text-gray-600">Adm No</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(DUMMY_SECTION_STUDENTS[selectedSection.id] || []).map((student, idx) => (
                            <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                              <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm text-gray-800 font-medium truncate">{student.name}</td>
                              <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm text-gray-600">{student.admissionNo}</td>
                            </tr>
                          ))}
                          {(!DUMMY_SECTION_STUDENTS[selectedSection.id] || DUMMY_SECTION_STUDENTS[selectedSection.id].length === 0) && (
                            <tr>
                              <td colSpan="2" className="px-3 py-4 text-center text-xs sm:text-sm text-gray-500">
                                No students enrolled
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
                <button
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Edit Section
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Classes;
