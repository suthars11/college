import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Clock, 
  BookOpen,
  Eye,
  UserCheck,
  FileText,
  Search,
  Filter,
  Grid,
  List
} from 'lucide-react';
import Card from '../../components/teacher/Card';

const TeacherClasses = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const classes = [
    {
      id: 1,
      name: 'Grade 10 - A',
      subject: 'Mathematics',
      students: 42,
      nextClass: 'Today 09:00 AM',
      progress: 65,
      assignments: 8,
      averageGrade: '82%',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      name: 'Grade 11 - B',
      subject: 'Physics',
      students: 38,
      nextClass: 'Today 11:00 AM',
      progress: 45,
      assignments: 6,
      averageGrade: '78%',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      name: 'Grade 12 - A',
      subject: 'Chemistry',
      students: 35,
      nextClass: 'Today 02:00 PM',
      progress: 80,
      assignments: 10,
      averageGrade: '88%',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      name: 'Grade 9 - C',
      subject: 'Biology',
      students: 40,
      nextClass: 'Tomorrow 10:00 AM',
      progress: 30,
      assignments: 5,
      averageGrade: '75%',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      id: 5,
      name: 'Grade 10 - B',
      subject: 'Mathematics',
      students: 39,
      nextClass: 'Tomorrow 01:00 PM',
      progress: 55,
      assignments: 7,
      averageGrade: '80%',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      id: 6,
      name: 'Grade 11 - A',
      subject: 'Physics',
      students: 41,
      nextClass: 'Wed 09:00 AM',
      progress: 70,
      assignments: 9,
      averageGrade: '85%',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ];

  const filteredClasses = classes.filter(cls => 
    cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
          <p className="mt-1 text-gray-500">Manage your assigned classes and track progress</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search classes or subjects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-gray-700
              focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="flex items-center rounded-lg border border-gray-200 px-4 py-2 hover:bg-gray-50 
          transition-colors">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </button>
      </div>

      {/* Classes Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((classItem) => (
            <Card key={classItem.id} hover={true}>
              {/* Gradient Header */}
              <div className={`h-24 bg-gradient-to-r ${classItem.gradient} p-4 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mt-8 -mr-8" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -mb-8 -ml-8" />
                <h3 className="text-white text-xl font-bold relative z-10">{classItem.name}</h3>
                <p className="text-white/80 relative z-10">{classItem.subject}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <Users className="mx-auto mb-1 h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">{classItem.students}</span>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <FileText className="mx-auto mb-1 h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">{classItem.assignments}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="mb-2 flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>Next: {classItem.nextClass}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <BookOpen className="w-4 h-4 mr-2" />
                    <span>Avg. Grade: {classItem.averageGrade}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Course Progress</span>
                    <span className="text-gray-700">{classItem.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div 
                      className={`bg-gradient-to-r ${classItem.gradient} rounded-full h-2 transition-all duration-500`}
                      style={{ width: `${classItem.progress}%` }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <Link to={`/teacher/dashboard/class/${classItem.id}`} className="col-span-1">
                    <button className="group flex w-full items-center justify-center rounded-lg bg-gray-100 p-2 hover:bg-gray-200 transition-colors">
                      <Eye className="w-4 h-4 group-hover:text-blue-500 transition-colors" />
                    </button>
                  </Link>
                  <button className="group flex w-full items-center justify-center rounded-lg bg-gray-100 p-2 hover:bg-gray-200 transition-colors">
                    <UserCheck className="w-4 h-4 group-hover:text-green-500 transition-colors" />
                  </button>
                  <button className="group flex w-full items-center justify-center rounded-lg bg-gray-100 p-2 hover:bg-gray-200 transition-colors">
                    <FileText className="w-4 h-4 group-hover:text-purple-500 transition-colors" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="p-6">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-gray-600">Class</th>
                  <th className="px-4 py-3 text-left text-gray-600">Subject</th>
                  <th className="px-4 py-3 text-left text-gray-600">Students</th>
                  <th className="px-4 py-3 text-left text-gray-600">Progress</th>
                  <th className="px-4 py-3 text-left text-gray-600">Next Class</th>
                  <th className="px-4 py-3 text-left text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClasses.map((classItem) => (
                  <tr key={classItem.id} className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{classItem.name}</td>
                    <td className="px-4 py-3 text-gray-700">{classItem.subject}</td>
                    <td className="px-4 py-3 text-gray-700">{classItem.students}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <div className="mr-2 h-2 w-24 rounded-full bg-gray-200">
                          <div 
                            className={`bg-gradient-to-r ${classItem.gradient} rounded-full h-2`}
                            style={{ width: `${classItem.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-700">{classItem.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{classItem.nextClass}</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Link to={`/teacher/dashboard/class/${classItem.id}`}>
                          <button className="rounded p-1 hover:bg-gray-200">
                            <Eye className="w-4 h-4" />
                          </button>
                        </Link>
                        <button className="rounded p-1 hover:bg-gray-200">
                          <UserCheck className="w-4 h-4" />
                        </button>
                        <button className="rounded p-1 hover:bg-gray-200">
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default TeacherClasses;
