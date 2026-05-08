// src/pages/Teacher/AssignmentSubmissions.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { Download, CheckCircle, XCircle } from 'lucide-react';
import Card from '../../components/teacher/Card';

const AssignmentSubmissions = () => {
  const { id } = useParams();

  const submissions = [
    { id: 1, student: 'John Doe', rollNo: '1001', submittedDate: '2024-01-15', status: 'submitted', grade: '' },
    { id: 2, student: 'Jane Smith', rollNo: '1002', submittedDate: '2024-01-14', status: 'graded', grade: 'A' },
    { id: 3, student: 'Mike Johnson', rollNo: '1003', submittedDate: '2024-01-16', status: 'submitted', grade: '' },
    { id: 4, student: 'Sarah Williams', rollNo: '1004', submittedDate: '2024-01-13', status: 'graded', grade: 'A+' },
    { id: 5, student: 'Tom Brown', rollNo: '1005', submittedDate: '', status: 'pending', grade: '' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Assignment Submissions</h1>
        <p className="mt-1 text-gray-500">Algebra Problem Set - Grade 10-A</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-2xl font-bold text-gray-900">42</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-500">Submitted</p>
            <p className="text-2xl font-bold text-green-600">38</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">4</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-500">Graded</p>
            <p className="text-2xl font-bold text-blue-600">32</p>
          </div>
        </Card>
      </div>

      {/* Submissions Table */}
      <Card>
        <div className="p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Student Submissions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4">Roll No</th>
                  <th className="text-left py-3 px-4">Student Name</th>
                  <th className="text-left py-3 px-4">Submission Date</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Grade</th>
                  <th className="text-left py-3 px-4">Feedback</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id} className="border-b border-gray-100">
                    <td className="py-3 px-4">{sub.rollNo}</td>
                    <td className="py-3 px-4 font-medium">{sub.student}</td>
                    <td className="py-3 px-4">
                      {sub.submittedDate ? new Date(sub.submittedDate).toLocaleDateString() : '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs flex items-center w-fit ${
                        sub.status === 'graded' ? 'bg-green-100 text-green-700' :
                        sub.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {sub.status === 'graded' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {sub.status === 'pending' && <XCircle className="w-3 h-3 mr-1" />}
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {sub.status === 'graded' ? (
                        <span className="font-semibold">{sub.grade}</span>
                      ) : (
                        <input 
                          type="text" 
                          placeholder="Grade"
                          className="w-16 rounded border border-gray-200 bg-white p-1 text-sm text-gray-700"
                        />
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <input 
                        type="text" 
                        placeholder="Add feedback"
                        className="w-full rounded border border-gray-200 bg-white p-1 text-sm text-gray-700"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 
              text-white rounded-lg hover:shadow-lg transition-all">
              Save Grades
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AssignmentSubmissions;
