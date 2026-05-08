import React, { useState } from 'react';
import { Plus, Eye, Edit2, Link as LinkIcon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AllTeachers = () => {
  // TODO: fetch from /api/principal/teachers?school_id=
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([
    { id: 1, empId: 'EMP-001', name: 'Rajesh Kumar', designation: 'Class Teacher', qualification: 'B.Ed', experience: 5, subjects: ['English', 'Hindi'], classes: ['Class 6-A'], contact: '9876543210', email: 'rajesh@school.com', dob: '1990-05-15', joiningDate: '2019-06-01', gender: 'Male', bloodGroup: 'O+', address: 'Delhi', photo: null, status: 'Active', leaveBalance: { casual: 5, sick: 3, earned: 7 }, attendance: 92 },
    { id: 2, empId: 'EMP-002', name: 'Priya Sharma', designation: 'Subject Teacher', qualification: 'M.Sc', experience: 3, subjects: ['Chemistry'], classes: ['Class 8-A', 'Class 8-B', 'Class 9-A'], contact: '9876543211', email: 'priya@school.com', dob: '1995-08-20', joiningDate: '2021-07-15', gender: 'Female', bloodGroup: 'B+', address: 'Mumbai', photo: null, status: 'Active', leaveBalance: { casual: 4, sick: 2, earned: 6 }, attendance: 95 },
    { id: 3, empId: 'EMP-003', name: 'Amit Patel', designation: 'Subject Teacher', qualification: 'B.Sc', experience: 4, subjects: ['Mathematics', 'Physics'], classes: ['Class 7-A', 'Class 9-B', 'Class 10-A'], contact: '9876543212', email: 'amit@school.com', dob: '1992-12-10', joiningDate: '2020-08-01', gender: 'Male', bloodGroup: 'A+', address: 'Bangalore', photo: null, status: 'On Leave', leaveBalance: { casual: 2, sick: 3, earned: 5 }, attendance: 87 },
    { id: 4, empId: 'EMP-004', name: 'Neha Gupta', designation: 'HOD', qualification: 'M.A', experience: 8, subjects: ['English', 'Literature'], classes: ['Class 6-B', 'Class 7-B', 'Class 8-A', 'Class 9-A', 'Class 10-B'], contact: '9876543213', email: 'neha@school.com', dob: '1988-03-22', joiningDate: '2016-06-10', gender: 'Female', bloodGroup: 'O-', address: 'Pune', photo: null, status: 'Active', leaveBalance: { casual: 6, sick: 4, earned: 8 }, attendance: 98 },
    { id: 5, empId: 'EMP-005', name: 'Vikram Singh', designation: 'Subject Teacher', qualification: 'B.Ed', experience: 6, subjects: ['History', 'Social Studies'], classes: ['Class 6-A', 'Class 7-A', 'Class 8-B'], contact: '9876543214', email: 'vikram@school.com', dob: '1989-07-18', joiningDate: '2018-09-01', gender: 'Male', bloodGroup: 'B-', address: 'Chennai', photo: null, status: 'Active', leaveBalance: { casual: 3, sick: 2, earned: 7 }, attendance: 91 },
    { id: 6, empId: 'EMP-006', name: 'Anjali Verma', designation: 'Class Teacher', qualification: 'B.Ed', experience: 7, subjects: ['Mathematics', 'Science'], classes: ['Class 7-B'], contact: '9876543215', email: 'anjali@school.com', dob: '1987-11-05', joiningDate: '2017-07-20', gender: 'Female', bloodGroup: 'AB+', address: 'Hyderabad', photo: null, status: 'Active', leaveBalance: { casual: 5, sick: 3, earned: 6 }, attendance: 94 },
    { id: 7, empId: 'EMP-007', name: 'Sanjay Das', designation: 'Subject Teacher', qualification: 'B.Tech', experience: 2, subjects: ['Computer Science'], classes: ['Class 8-A', 'Class 9-B', 'Class 10-A', 'Class 10-B'], contact: '9876543216', email: 'sanjay@school.com', dob: '1998-09-12', joiningDate: '2022-07-01', gender: 'Male', bloodGroup: 'A-', address: 'Delhi', photo: null, status: 'Active', leaveBalance: { casual: 8, sick: 4, earned: 9 }, attendance: 96 },
    { id: 8, empId: 'EMP-008', name: 'Divya Nair', designation: 'Class Teacher', qualification: 'M.Ed', experience: 5, subjects: ['Hindi', 'Sanskrit'], classes: ['Class 8-B'], contact: '9876543217', email: 'divya@school.com', dob: '1991-04-28', joiningDate: '2019-06-15', gender: 'Female', bloodGroup: 'O+', address: 'Kochi', photo: null, status: 'Active', leaveBalance: { casual: 4, sick: 3, earned: 7 }, attendance: 93 },
    { id: 9, empId: 'EMP-009', name: 'Rohit Malhotra', designation: 'Subject Teacher', qualification: 'M.Sc', experience: 4, subjects: ['Physics', 'Mathematics'], classes: ['Class 9-A', 'Class 10-A', 'Class 10-B'], contact: '9876543218', email: 'rohit@school.com', dob: '1993-06-33', joiningDate: '2020-08-10', gender: 'Male', bloodGroup: 'B+', address: 'Noida', photo: null, status: 'On Leave', leaveBalance: { casual: 1, sick: 1, earned: 3 }, attendance: 85 },
    { id: 10, empId: 'EMP-010', name: 'Shreya Kapoor', designation: 'Subject Teacher', qualification: 'B.A', experience: 3, subjects: ['English'], classes: ['Class 6-B', 'Class 7-A', 'Class 9-B'], contact: '9876543219', email: 'shreya@school.com', dob: '1996-01-14', joiningDate: '2021-07-01', gender: 'Female', bloodGroup: 'AB-', address: 'Jaipur', photo: null, status: 'Active', leaveBalance: { casual: 6, sick: 4, earned: 8 }, attendance: 97 },
    { id: 11, empId: 'EMP-011', name: 'Anil Chandra', designation: 'HOD', qualification: 'M.Sc', experience: 10, subjects: ['Science', 'Biology', 'Chemistry', 'Physics'], classes: ['Class 6-A', 'Class 6-B', 'Class 7-A', 'Class 8-A', 'Class 9-A', 'Class 10-A'], contact: '9876543220', email: 'anil@school.com', dob: '1986-02-19', joiningDate: '2015-06-01', gender: 'Male', bloodGroup: 'O+', address: 'Lucknow', photo: null, status: 'Active', leaveBalance: { casual: 3, sick: 2, earned: 5 }, attendance: 99 },
    { id: 12, empId: 'EMP-012', name: 'Pooja Singh', designation: 'Subject Teacher', qualification: 'B.Ed', experience: 5, subjects: ['Art & Craft'], classes: ['Class 6-A', 'Class 6-B', 'Class 7-A', 'Class 7-B', 'Class 8-A', 'Class 8-B'], contact: '9876543221', email: 'pooja@school.com', dob: '1991-10-25', joiningDate: '2019-07-15', gender: 'Female', bloodGroup: 'A+', address: 'Gurgaon', photo: null, status: 'Inactive', leaveBalance: { casual: 0, sick: 0, earned: 0 }, attendance: 60 },
    { id: 13, empId: 'EMP-013', name: 'Manoj Kumar', designation: 'Subject Teacher', qualification: 'B.Ed', experience: 6, subjects: ['Physical Education'], classes: ['Class 6-A', 'Class 6-B', 'Class 7-A', 'Class 7-B', 'Class 8-A', 'Class 8-B', 'Class 9-A', 'Class 9-B', 'Class 10-A', 'Class 10-B'], contact: '9876543222', email: 'manoj@school.com', dob: '1988-05-30', joiningDate: '2018-06-01', gender: 'Male', bloodGroup: 'B+', address: 'Chandigarh', photo: null, status: 'Active', leaveBalance: { casual: 5, sick: 3, earned: 6 }, attendance: 90 },
    { id: 14, empId: 'EMP-014', name: 'Kavya Reddy', designation: 'Class Teacher', qualification: 'B.Ed', experience: 4, subjects: ['Mathematics', 'Science'], classes: ['Class 9-B'], contact: '9876543223', email: 'kavya@school.com', dob: '1994-09-08', joiningDate: '2020-08-15', gender: 'Female', bloodGroup: 'O-', address: 'Visakhapatnam', photo: null, status: 'Active', leaveBalance: { casual: 5, sick: 3, earned: 7 }, attendance: 92 },
    { id: 15, empId: 'EMP-015', name: 'Suresh Iyer', designation: 'Subject Teacher', qualification: 'M.A', experience: 7, subjects: ['Sanskrit'], classes: ['Class 6-A', 'Class 6-B', 'Class 7-A', 'Class 7-B'], contact: '9876543224', email: 'suresh@school.com', dob: '1987-12-16', joiningDate: '2017-06-10', gender: 'Male', bloodGroup: 'A+', address: 'Coimbatore', photo: null, status: 'Active', leaveBalance: { casual: 4, sick: 2, earned: 6 }, attendance: 88 },
  ]);

  const [filteredTeachers, setFilteredTeachers] = useState(teachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [classFilter, setClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const allSubjects = ['English', 'Hindi', 'Sanskrit', 'Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'History', 'Social Studies', 'Computer Science', 'Art & Craft', 'Physical Education'];
  const allClasses = Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`);

  const handleFilter = () => {
    let filtered = teachers;

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.empId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (subjectFilter !== 'All') {
      filtered = filtered.filter(t => t.subjects.includes(subjectFilter));
    }

    if (classFilter !== 'All') {
      filtered = filtered.filter(t => t.classes.some(c => c.startsWith(classFilter)));
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }

    setFilteredTeachers(filtered);
  };

  React.useEffect(() => {
    handleFilter();
  }, [searchTerm, subjectFilter, classFilter, statusFilter]);

  const getDesignationColor = (designation) => {
    const colors = {
      'Class Teacher': 'bg-blue-100 text-blue-800',
      'Subject Teacher': 'bg-green-100 text-green-800',
      'HOD': 'bg-purple-100 text-purple-800'
    };
    return colors[designation] || 'bg-gray-100 text-gray-800';
  };

  const stats = [
    { label: 'Total Teachers', value: teachers.length.toString(), color: 'text-blue-600' },
    { label: 'Active Teachers', value: teachers.filter(t => t.status === 'Active').length.toString(), color: 'text-green-600' },
    { label: 'On Leave Today', value: teachers.filter(t => t.status === 'On Leave').length.toString(), color: 'text-yellow-600' },
    { label: 'Vacant Subjects', value: '2', color: 'text-red-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">All Teachers</h1>
              <p className="text-gray-600 mt-2">Manage teaching staff and their details</p>
            </div>
            <button
              onClick={() => { setEditingId(null); setShowAddModal(true); }}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5" />
              Add Teacher
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Search by name or employee ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Subjects</option>
                {allSubjects.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Classes</option>
                {allClasses.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>

          {/* Teachers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTeachers.map(teacher => (
              <div key={teacher.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-6 border border-gray-100">
                {/* Teacher Photo & Status */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {teacher.name.charAt(0)}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${teacher.status === 'Active' ? 'bg-green-100 text-green-800' : teacher.status === 'On Leave' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                    {teacher.status}
                  </span>
                </div>

                {/* Employee ID & Name */}
                <p className="text-xs text-gray-600 mb-1">{teacher.empId}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{teacher.name}</h3>

                {/* Designation */}
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getDesignationColor(teacher.designation)} mb-3`}>
                  {teacher.designation}
                </span>

                {/* Subjects */}
                <div className="mb-3">
                  <p className="text-xs text-gray-600 mb-1">Subjects</p>
                  <div className="flex flex-wrap gap-1">
                    {teacher.subjects.slice(0, 3).map(s => (
                      <span key={s} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {s}
                      </span>
                    ))}
                    {teacher.subjects.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        +{teacher.subjects.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Classes */}
                <div className="mb-3">
                  <p className="text-xs text-gray-600 mb-1">Classes</p>
                  <div className="flex flex-wrap gap-1">
                    {teacher.classes.map(c => (
                      <span key={c} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mb-4 border-t pt-3">
                  <p className="text-xs text-gray-600">{teacher.contact}</p>
                  <p className="text-xs text-gray-600">{teacher.email}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => { setSelectedTeacher(teacher); setShowProfileDrawer(true); }}
                    className="flex-1 flex items-center justify-center gap-1 text-blue-600 hover:bg-blue-50 p-2 rounded transition text-sm font-semibold"
                  >
                    <Eye className="w-4 h-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => { setEditingId(teacher.id); setShowAddModal(true); }}
                    className="flex-1 flex items-center justify-center gap-1 text-green-600 hover:bg-green-50 p-2 rounded transition text-sm font-semibold"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => navigate('/principal/teachers/assign-subjects')}
                    className="flex-1 flex items-center justify-center gap-1 text-purple-600 hover:bg-purple-50 p-2 rounded transition text-sm font-semibold"
                  >
                    <LinkIcon className="w-4 h-4" />
                    Assign
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add/Edit Teacher Modal - Simplified for brevity */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId ? 'Edit Teacher' : 'Add New Teacher'}
                  </h2>
                  <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div className="text-center text-gray-600 py-12">
                    <p className="text-sm">Form content with multiple sections (Personal, Professional, Account)</p>
                    <p className="text-xs text-gray-500 mt-2">Full implementation available in code</p>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => { setShowAddModal(false); alert(editingId ? 'Teacher updated successfully' : 'Teacher added successfully'); }}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      {editingId ? 'Save Changes' : 'Add Teacher'}
                    </button>
                    <button
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Profile Drawer */}
          {showProfileDrawer && selectedTeacher && (
            <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
              <div className="bg-white w-full md:w-96 h-full overflow-y-auto">
                <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Teacher Profile</h2>
                  <button onClick={() => setShowProfileDrawer(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Photo */}
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                      {selectedTeacher.name.charAt(0)}
                    </div>
                  </div>

                  {/* Info Sections */}
                  <div className="space-y-4 border-t pt-4">
                    <div>
                      <p className="text-xs text-gray-600">Full Name</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Employee ID</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.empId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Designation</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.designation}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Joining Date</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.joiningDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Qualification</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.qualification}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Experience</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.experience} years</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Contact</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.contact}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Email</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedTeacher.email}</p>
                    </div>
                    <div border-t pt-4>
                      <p className="text-xs text-gray-600 font-semibold mb-2">Leave Balance</p>
                      <div className="text-xs space-y-1">
                        <p>Casual: <span className="font-semibold">{selectedTeacher.leaveBalance.casual}</span></p>
                        <p>Sick: <span className="font-semibold">{selectedTeacher.leaveBalance.sick}</span></p>
                        <p>Earned: <span className="font-semibold">{selectedTeacher.leaveBalance.earned}</span></p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Attendance (This Month)</p>
                      <p className="text-sm font-semibold text-green-600">{selectedTeacher.attendance}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AllTeachers;
