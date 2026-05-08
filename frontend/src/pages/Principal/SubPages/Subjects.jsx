import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Eye, Trash2, X, AlertCircle } from 'lucide-react';

// Dummy Subjects Data
const DUMMY_SUBJECTS = [
  {
    id: 'SUB001',
    name: 'Mathematics',
    code: 'MATH-01',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: 'Fundamental mathematical concepts and problem solving',
    status: 'Active',
    assignedClasses: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 1': 'Rajesh Kumar',
      'Class 2': 'Priya Sharma',
      'Class 3': 'Amit Patel',
      'Class 4': 'Neha Singh',
      'Class 5': 'Vikram Verma',
      'Class 6': 'Anjali Gupta',
      'Class 7': 'Rohan Nair',
      'Class 8': 'Pooja Desai',
      'Class 9': 'Rajesh Kumar',
      'Class 10': 'Priya Sharma',
    }
  },
  {
    id: 'SUB002',
    name: 'English',
    code: 'ENG-01',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: 'English language skills and literature',
    status: 'Active',
    assignedClasses: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 1': 'Priya Sharma',
      'Class 2': 'Rajesh Kumar',
      'Class 3': 'Neha Singh',
      'Class 4': 'Amit Patel',
      'Class 5': 'Anjali Gupta',
      'Class 6': 'Vikram Verma',
      'Class 7': 'Pooja Desai',
      'Class 8': 'Rohan Nair',
      'Class 9': 'Priya Sharma',
      'Class 10': 'Amit Patel',
    }
  },
  {
    id: 'SUB003',
    name: 'Science',
    code: 'SCI-01',
    type: 'Both',
    theoryMarks: 80,
    practicalMarks: 20,
    passMarks: 33,
    description: 'Physics, Chemistry, Biology concepts',
    status: 'Active',
    assignedClasses: ['Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 5': 'Amit Patel',
      'Class 6': 'Anjali Gupta',
      'Class 7': 'Rohan Nair',
      'Class 8': 'Pooja Desai',
      'Class 9': 'Vikram Verma',
      'Class 10': 'Rajesh Kumar',
    }
  },
  {
    id: 'SUB004',
    name: 'Hindi',
    code: 'HIN-01',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: 'Hindi language and literature',
    status: 'Active',
    assignedClasses: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 1': 'Neha Singh',
      'Class 2': 'Priya Sharma',
      'Class 3': 'Vikram Verma',
      'Class 4': 'Rajesh Kumar',
      'Class 5': 'Pooja Desai',
      'Class 6': 'Amit Patel',
      'Class 7': 'Anjali Gupta',
      'Class 8': 'Rohan Nair',
      'Class 9': 'Neha Singh',
      'Class 10': 'Vikram Verma',
    }
  },
  {
    id: 'SUB005',
    name: 'Social Studies',
    code: 'SOC-01',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: 'Geography, History, and Civics',
    status: 'Active',
    assignedClasses: ['Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 5': 'Vikram Verma',
      'Class 6': 'Pooja Desai',
      'Class 7': 'Amit Patel',
      'Class 8': 'Anjali Gupta',
      'Class 9': 'Rohan Nair',
      'Class 10': 'Neha Singh',
    }
  },
  {
    id: 'SUB006',
    name: 'Computer Science',
    code: 'CS-01',
    type: 'Both',
    theoryMarks: 70,
    practicalMarks: 30,
    passMarks: 35,
    description: 'Programming and computer fundamentals',
    status: 'Active',
    assignedClasses: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 6': 'Anjali Gupta',
      'Class 7': 'Not Assigned',
      'Class 8': 'Rohan Nair',
      'Class 9': 'Pooja Desai',
      'Class 10': 'Amit Patel',
    }
  },
  {
    id: 'SUB007',
    name: 'Physical Education',
    code: 'PE-01',
    type: 'Practical',
    theoryMarks: 0,
    practicalMarks: 100,
    passMarks: 40,
    description: 'Sports and fitness education',
    status: 'Active',
    assignedClasses: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 1': 'Rohan Nair',
      'Class 2': 'Not Assigned',
      'Class 3': 'Pooja Desai',
      'Class 4': 'Rajesh Kumar',
      'Class 5': 'Priya Sharma',
      'Class 6': 'Vikram Verma',
      'Class 7': 'Neha Singh',
      'Class 8': 'Amit Patel',
      'Class 9': 'Anjali Gupta',
      'Class 10': 'Rohan Nair',
    }
  },
  {
    id: 'SUB008',
    name: 'Art & Craft',
    code: 'ART-01',
    type: 'Practical',
    theoryMarks: 0,
    practicalMarks: 100,
    passMarks: 35,
    description: 'Creative arts and craft activities',
    status: 'Active',
    assignedClasses: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'],
    assignedTeachers: {
      'Class 1': 'Pooja Desai',
      'Class 2': 'Anjali Gupta',
      'Class 3': 'Not Assigned',
      'Class 4': 'Neha Singh',
      'Class 5': 'Vikram Verma',
    }
  },
  {
    id: 'SUB009',
    name: 'Sanskrit',
    code: 'SKT-01',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: 'Sanskrit language studies',
    status: 'Inactive',
    assignedClasses: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 6': 'Not Assigned',
      'Class 7': 'Not Assigned',
      'Class 8': 'Not Assigned',
      'Class 9': 'Not Assigned',
      'Class 10': 'Not Assigned',
    }
  },
  {
    id: 'SUB010',
    name: 'Geography',
    code: 'GEO-01',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: 'World and India geography',
    status: 'Active',
    assignedClasses: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 6': 'Vikram Verma',
      'Class 7': 'Pooja Desai',
      'Class 8': 'Not Assigned',
      'Class 9': 'Amit Patel',
      'Class 10': 'Anjali Gupta',
    }
  },
  {
    id: 'SUB011',
    name: 'Chemistry',
    code: 'CHEM-01',
    type: 'Both',
    theoryMarks: 70,
    practicalMarks: 30,
    passMarks: 35,
    description: 'Chemical reactions and periodic table',
    status: 'Active',
    assignedClasses: ['Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 9': 'Rohan Nair',
      'Class 10': 'Pooja Desai',
    }
  },
  {
    id: 'SUB012',
    name: 'Physics',
    code: 'PHYS-01',
    type: 'Both',
    theoryMarks: 70,
    practicalMarks: 30,
    passMarks: 35,
    description: 'Motion, force, and energy concepts',
    status: 'Active',
    assignedClasses: ['Class 9', 'Class 10'],
    assignedTeachers: {
      'Class 9': 'Anjali Gupta',
      'Class 10': 'Rajesh Kumar',
    }
  },
];

const ALL_CLASSES = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
const SUBJECT_TYPES = ['Theory', 'Practical', 'Both'];

const Subjects = () => {
  // TODO: fetch from /api/principal/subjects?school_id=
  const [subjects, setSubjects] = useState(DUMMY_SUBJECTS);

  // Modal/Drawer States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewDrawer, setShowViewDrawer] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Form States
  const [addForm, setAddForm] = useState({
    name: '',
    code: '',
    type: 'Theory',
    theoryMarks: 80,
    practicalMarks: 0,
    passMarks: 33,
    description: '',
    status: 'Active',
    assignedClasses: []
  });

  const [editForm, setEditForm] = useState(null);

  // Filter States
  const [filterClass, setFilterClass] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Items
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [subjectToDelete, setSubjectToDelete] = useState(null);

  // Loading States
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);

  // Handle Add Subject
  const handleAddSubject = () => {
    if (!addForm.name.trim() || !addForm.code.trim()) {
      alert('Please fill required fields');
      return;
    }

    const assignedTeachers = {};
    addForm.assignedClasses.forEach(cls => {
      assignedTeachers[cls] = 'Not Assigned';
    });

    setLoadingAdd(true);

    // TODO: POST /api/principal/subjects?school_id=
    setTimeout(() => {
      const newSubject = {
        id: `SUB${String(subjects.length + 1).padStart(3, '0')}`,
        name: addForm.name,
        code: addForm.code,
        type: addForm.type,
        theoryMarks: addForm.theoryMarks,
        practicalMarks: addForm.type === 'Theory' ? 0 : addForm.practicalMarks,
        passMarks: addForm.passMarks,
        description: addForm.description,
        status: addForm.status,
        assignedClasses: addForm.assignedClasses,
        assignedTeachers: assignedTeachers
      };

      setSubjects([...subjects, newSubject]);
      setLoadingAdd(false);
      setShowAddModal(false);
      setAddForm({
        name: '',
        code: '',
        type: 'Theory',
        theoryMarks: 80,
        practicalMarks: 0,
        passMarks: 33,
        description: '',
        status: 'Active',
        assignedClasses: []
      });

      // Toast
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Subject added successfully
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 800);
  };

  // Handle Edit Subject
  const handleEditSubject = () => {
    if (!editForm.name.trim() || !editForm.code.trim()) {
      alert('Please fill required fields');
      return;
    }

    setLoadingEdit(true);

    // TODO: PATCH /api/principal/subjects/:id?school_id=
    setTimeout(() => {
      const updatedSubjects = subjects.map(sub => {
        if (sub.id === editForm.id) {
          return {
            ...sub,
            name: editForm.name,
            code: editForm.code,
            type: editForm.type,
            theoryMarks: editForm.theoryMarks,
            practicalMarks: editForm.type === 'Theory' ? 0 : editForm.practicalMarks,
            passMarks: editForm.passMarks,
            description: editForm.description,
            status: editForm.status,
            assignedClasses: editForm.assignedClasses
          };
        }
        return sub;
      });

      setSubjects(updatedSubjects);
      setLoadingEdit(false);
      setShowEditModal(false);
      setEditForm(null);

      // Toast
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Subject updated successfully
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 800);
  };

  // Handle Delete Subject
  const handleDeleteSubject = () => {
    setLoadingEdit(true);

    // TODO: DELETE /api/principal/subjects/:id?school_id=
    setTimeout(() => {
      setSubjects(subjects.filter(sub => sub.id !== subjectToDelete.id));
      setLoadingEdit(false);
      setShowDeleteModal(false);
      setSubjectToDelete(null);

      // Toast
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Subject deleted successfully
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 800);
  };

  // Open Edit Modal
  const openEditModal = (subject) => {
    setEditForm({...subject});
    setShowEditModal(true);
  };

  // Filtered Subjects
  const filteredSubjects = useMemo(() => {
    return subjects.filter(sub => {
      const matchesSearch = sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           sub.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'All' || sub.type === filterType;
      const matchesClass = filterClass === 'All' || sub.assignedClasses.includes(filterClass);

      return matchesSearch && matchesType && matchesClass;
    });
  }, [subjects, searchQuery, filterType, filterClass]);

  const getTypeColor = (type) => {
    switch (type) {
      case 'Theory': return 'bg-blue-100 text-blue-700';
      case 'Practical': return 'bg-purple-100 text-purple-700';
      case 'Both': return 'bg-indigo-100 text-indigo-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Subjects</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Manage subjects assigned to each class</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="hidden sm:inline">Add Subject</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Search */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Subject name or code..."
                className="w-full px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter by Class */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Class</label>
              <select
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="w-full px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Classes</option>
                {ALL_CLASSES.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            {/* Filter by Type */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Types</option>
                <option value="Theory">Theory</option>
                <option value="Practical">Practical</option>
                <option value="Both">Both</option>
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-end">
              <div className="text-xs sm:text-sm text-gray-600">
                <span className="font-medium">{filteredSubjects.length}</span> results
              </div>
            </div>
          </div>
        </div>

        {/* Subjects Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 whitespace-nowrap">Code</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 hidden sm:table-cell">Name</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 hidden md:table-cell">Type</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 hidden lg:table-cell">Classes</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 hidden xl:table-cell">Teacher</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 hidden lg:table-cell">Max Marks</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 hidden lg:table-cell">Pass</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600">Status</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubjects.map((subject) => (
                  <tr key={subject.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 sm:px-6 py-3 text-xs sm:text-sm font-medium text-gray-800">{subject.code}</td>
                    <td className="px-4 sm:px-6 py-3 text-xs sm:text-sm text-gray-800 hidden sm:table-cell">{subject.name}</td>
                    <td className="px-4 sm:px-6 py-3 hidden md:table-cell">
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(subject.type)}`}>
                        {subject.type}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3 hidden lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {subject.assignedClasses.slice(0, 2).map(cls => (
                          <span key={cls} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                            {cls.split(' ')[1]}
                          </span>
                        ))}
                        {subject.assignedClasses.length > 2 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            +{subject.assignedClasses.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3 text-xs sm:text-sm hidden xl:table-cell">
                      <span className={subject.assignedTeachers[subject.assignedClasses[0]] === 'Not Assigned' ? 'text-gray-500' : 'text-gray-800'}>
                        {subject.assignedTeachers[subject.assignedClasses[0]] || '-'}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3 text-xs sm:text-sm text-gray-800 hidden lg:table-cell">
                      {subject.type === 'Practical' ? `${subject.practicalMarks}` : `${subject.theoryMarks} + ${subject.practicalMarks}`}
                    </td>
                    <td className="px-4 sm:px-6 py-3 text-xs sm:text-sm text-gray-800 hidden lg:table-cell">{subject.passMarks}</td>
                    <td className="px-4 sm:px-6 py-3">
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(subject.status)}`}>
                        {subject.status}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <button
                          onClick={() => openEditModal(subject)}
                          className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSubject(subject);
                            setShowViewDrawer(true);
                          }}
                          className="p-1.5 sm:p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSubjectToDelete(subject);
                            setShowDeleteModal(true);
                          }}
                          className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredSubjects.length === 0 && (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600 font-medium">No subjects found</p>
              </div>
            )}
          </div>
        </div>

        {/* ADD SUBJECT MODAL */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Add Subject</h2>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setAddForm({
                      name: '',
                      code: '',
                      type: 'Theory',
                      theoryMarks: 80,
                      practicalMarks: 0,
                      passMarks: 33,
                      description: '',
                      status: 'Active',
                      assignedClasses: []
                    });
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Subject Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={addForm.name}
                      onChange={(e) => setAddForm({...addForm, name: e.target.value})}
                      placeholder="e.g. Mathematics"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Subject Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={addForm.code}
                      onChange={(e) => setAddForm({...addForm, code: e.target.value})}
                      placeholder="e.g. MATH-01"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Subject Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={addForm.type}
                      onChange={(e) => setAddForm({...addForm, type: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {SUBJECT_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Pass Marks <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={addForm.passMarks}
                      onChange={(e) => setAddForm({...addForm, passMarks: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Theory Max Marks
                    </label>
                    <input
                      type="number"
                      value={addForm.theoryMarks}
                      onChange={(e) => setAddForm({...addForm, theoryMarks: parseInt(e.target.value) || 0})}
                      disabled={addForm.type === 'Practical'}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                    />
                  </div>

                  {(addForm.type === 'Practical' || addForm.type === 'Both') && (
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Practical Max Marks
                      </label>
                      <input
                        type="number"
                        value={addForm.practicalMarks}
                        onChange={(e) => setAddForm({...addForm, practicalMarks: parseInt(e.target.value) || 0})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
                    Assign to Classes
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {ALL_CLASSES.map(cls => (
                      <label key={cls} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={addForm.assignedClasses.includes(cls)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setAddForm({...addForm, assignedClasses: [...addForm.assignedClasses, cls]});
                            } else {
                              setAddForm({...addForm, assignedClasses: addForm.assignedClasses.filter(c => c !== cls)});
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-xs sm:text-sm text-gray-700">{cls}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={addForm.description}
                    onChange={(e) => setAddForm({...addForm, description: e.target.value})}
                    placeholder="Brief description of the subject"
                    rows="3"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="addStatus"
                    checked={addForm.status === 'Active'}
                    onChange={(e) => setAddForm({...addForm, status: e.target.checked ? 'Active' : 'Inactive'})}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="addStatus" className="text-xs sm:text-sm font-medium text-gray-700 cursor-pointer">
                    Mark as Active
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setAddForm({
                      name: '',
                      code: '',
                      type: 'Theory',
                      theoryMarks: 80,
                      practicalMarks: 0,
                      passMarks: 33,
                      description: '',
                      status: 'Active',
                      assignedClasses: []
                    });
                  }}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSubject}
                  disabled={loadingAdd}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                    loadingAdd
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {loadingAdd ? 'Adding...' : 'Add Subject'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EDIT/VIEW/DELETE MODALS - Continue in next part... */}

        {/* EDIT SUBJECT MODAL */}
        {showEditModal && editForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">Edit Subject</h2>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditForm(null);
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Subject Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Subject Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editForm.code}
                      onChange={(e) => setEditForm({...editForm, code: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Subject Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editForm.type}
                      onChange={(e) => setEditForm({...editForm, type: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {SUBJECT_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Pass Marks <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={editForm.passMarks}
                      onChange={(e) => setEditForm({...editForm, passMarks: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Theory Max Marks
                    </label>
                    <input
                      type="number"
                      value={editForm.theoryMarks}
                      onChange={(e) => setEditForm({...editForm, theoryMarks: parseInt(e.target.value) || 0})}
                      disabled={editForm.type === 'Practical'}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                    />
                  </div>

                  {(editForm.type === 'Practical' || editForm.type === 'Both') && (
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Practical Max Marks
                      </label>
                      <input
                        type="number"
                        value={editForm.practicalMarks}
                        onChange={(e) => setEditForm({...editForm, practicalMarks: parseInt(e.target.value) || 0})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
                    Assign to Classes
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {ALL_CLASSES.map(cls => (
                      <label key={cls} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editForm.assignedClasses.includes(cls)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setEditForm({...editForm, assignedClasses: [...editForm.assignedClasses, cls]});
                            } else {
                              setEditForm({...editForm, assignedClasses: editForm.assignedClasses.filter(c => c !== cls)});
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-xs sm:text-sm text-gray-700">{cls}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                    rows="3"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="editStatus"
                    checked={editForm.status === 'Active'}
                    onChange={(e) => setEditForm({...editForm, status: e.target.checked ? 'Active' : 'Inactive'})}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="editStatus" className="text-xs sm:text-sm font-medium text-gray-700 cursor-pointer">
                    Mark as Active
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditForm(null);
                  }}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditSubject}
                  disabled={loadingEdit}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                    loadingEdit
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {loadingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW SUBJECT DRAWER */}
        {showViewDrawer && selectedSubject && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black bg-opacity-50"
              onClick={() => {
                setShowViewDrawer(false);
                setSelectedSubject(null);
              }}
            />

            {/* Drawer */}
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-lg flex flex-col">
              {/* Drawer Header */}
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800">{selectedSubject.name}</h2>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">{selectedSubject.code}</p>
                </div>
                <button
                  onClick={() => {
                    setShowViewDrawer(false);
                    setSelectedSubject(null);
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
                {/* Basic Info */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Subject Information</p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Type</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(selectedSubject.type)}`}>
                        {selectedSubject.type}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedSubject.status)}`}>
                        {selectedSubject.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Description</p>
                      <p className="text-sm text-gray-800 mt-1">{selectedSubject.description || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Max Marks */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Mark Distribution</p>
                  <div className="space-y-2 p-3 bg-gray-50 rounded-lg">
                    {selectedSubject.theoryMarks > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">Theory Marks:</span>
                        <span className="font-medium text-gray-800">{selectedSubject.theoryMarks}</span>
                      </div>
                    )}
                    {selectedSubject.practicalMarks > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">Practical Marks:</span>
                        <span className="font-medium text-gray-800">{selectedSubject.practicalMarks}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
                      <span className="text-gray-700">Pass Marks:</span>
                      <span className="font-medium text-gray-800">{selectedSubject.passMarks}</span>
                    </div>
                  </div>
                </div>

                {/* Assigned Classes */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Assigned to</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSubject.assignedClasses.map(cls => (
                      <span key={cls} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Teacher Assignments */}
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-3">Class Teachers</p>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="max-h-64 overflow-y-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                          <tr>
                            <th className="px-3 py-2 sm:px-4 sm:py-3 text-left text-xs font-medium text-gray-600">Class</th>
                            <th className="px-3 py-2 sm:px-4 sm:py-3 text-left text-xs font-medium text-gray-600">Teacher</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedSubject.assignedClasses.map((cls) => (
                            <tr key={cls} className="border-b border-gray-200 hover:bg-gray-50">
                              <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm text-gray-800 font-medium">{cls}</td>
                              <td className={`px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm ${selectedSubject.assignedTeachers[cls] === 'Not Assigned' ? 'text-gray-500' : 'text-gray-800'}`}>
                                {selectedSubject.assignedTeachers[cls]}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
                <button
                  onClick={() => {
                    openEditModal(selectedSubject);
                    setShowViewDrawer(false);
                  }}
                  className="w-full px-4 py-2 text-sm bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Edit Subject
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DELETE CONFIRM MODAL */}
        {showDeleteModal && subjectToDelete && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
              {/* Modal Header */}
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800">Delete Subject?</h2>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-4">
                <p className="text-sm sm:text-base text-gray-700">
                  Are you sure you want to delete <span className="font-bold">{subjectToDelete.name}</span>?
                </p>
                <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-xs sm:text-sm text-red-700">
                    <span className="font-medium">Warning:</span> This will remove the subject from all {subjectToDelete.assignedClasses.length} assigned classes.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSubjectToDelete(null);
                  }}
                  className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteSubject}
                  disabled={loadingEdit}
                  className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                    loadingEdit
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {loadingEdit ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Subjects;
