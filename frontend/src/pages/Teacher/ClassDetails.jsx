import React from 'react';
import { useParams } from 'react-router-dom';
import { Users, BookOpen, Calendar, Clock } from 'lucide-react';
import Card from '../../components/teacher/Card';

const ClassDetails = () => {
  const { id } = useParams();

  const classData = {
    id: id,
    name: 'Grade 10 - A',
    subject: 'Mathematics',
    teacher: 'Mr. John Smith',
    schedule: 'Monday, Wednesday, Friday - 09:00 AM',
    room: 'Room 101',
    totalStudents: 42,
    academicYear: '2024-2025'
  };

  const students = [
    { id: 1, name: 'John Doe', rollNo: '1001', email: 'john@school.com', attendance: 95, performance: 'A' },
    { id: 2, name: 'Jane Smith', rollNo: '1002', email: 'jane@school.com', attendance: 92, performance: 'A' },
    { id: 3, name: 'Mike Johnson', rollNo: '1003', email: 'mike@school.com', attendance: 88, performance: 'B' },
    { id: 4, name: 'Sarah Williams', rollNo: '1004', email: 'sarah@school.com', attendance: 96, performance: 'A' },
    { id: 5, name: 'Tom Brown', rollNo: '1005', email: 'tom@school.com', attendance: 78, performance: 'C' },
  ];

  const announcements = [
    {
      id: 1,
      title: 'Upcoming Test',
      description: 'Chapter 5 test next week. Start preparing.',
      date: '2024-01-20',
      attachments: ['syllabus.pdf']
    },
    {
      id: 2,
      title: 'Assignment Deadline',
      description: 'Homework problems 1-10 due Friday.',
      date: '2024-01-18',
      attachments: []
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{classData.name}</h1>
        <p className="mt-1 text-gray-500">{classData.subject}</p>
      </div>

      {/* Class Info Card */}
      <Card>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-500">Subject</p>
                <p className="font-medium text-gray-900">{classData.subject}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-sm text-gray-500">Total Students</p>
                <p className="font-medium text-gray-900">{classData.totalStudents}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-gray-500">Schedule</p>
                <p className="font-medium text-gray-900">{classData.schedule}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-gray-500">Room</p>
                <p className="font-medium text-gray-900">{classData.room}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Students List */}
      <Card>
        <div className="p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Students</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4">Roll No</th>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Attendance</th>
                  <th className="text-left py-3 px-4">Performance</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100">
                    <td className="py-3 px-4">{student.rollNo}</td>
                    <td className="py-3 px-4 font-medium">{student.name}</td>
                    <td className="py-3 px-4">{student.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        student.attendance >= 90 ? 'bg-green-100 text-green-700' :
                        student.attendance >= 75 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {student.attendance}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        student.performance === 'A' ? 'bg-green-100 text-green-700' :
                        student.performance === 'B' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {student.performance}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-blue-500 hover:text-blue-600">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Announcements */}
      <Card>
        <div className="p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Class Announcements</h2>
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="rounded-lg bg-gray-50 p-4">
                <h3 className="font-semibold text-gray-900">{announcement.title}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {announcement.description}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">
                    {new Date(announcement.date).toLocaleDateString()}
                  </span>
                  {announcement.attachments.length > 0 && (
                    <span className="text-xs text-blue-500">📎 {announcement.attachments.length} files</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ClassDetails;
