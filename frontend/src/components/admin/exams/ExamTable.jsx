import { Pencil, Trash2 } from 'lucide-react';

const ExamTable = ({ rows, onEdit, onDelete }) => {
  if (!rows.length) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center text-gray-500">
        No exam schedules found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto max-h-[560px]">
      <table className="w-full">
        <thead className="sticky top-0 z-10 bg-blue-600 text-white text-left text-sm shadow-sm">
          <tr>
            <th className="px-4 py-3 font-semibold">Exam Name</th>
            <th className="px-4 py-3 font-semibold">Class</th>
            <th className="px-4 py-3 font-semibold">Subject</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Time</th>
            <th className="px-4 py-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((exam, index) => (
            <tr
              key={exam._id}
              className={`border-b border-gray-100 last:border-b-0 transition-colors duration-150 hover:bg-blue-50/50 ${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-50/70'
              }`}
            >
              <td className="px-4 py-3 text-sm text-gray-800">{exam.examName}</td>
              <td className="px-4 py-3 text-sm text-gray-800">{exam.className}</td>
              <td className="px-4 py-3 text-sm text-gray-800">{exam.subject}</td>
              <td className="px-4 py-3 text-sm text-gray-800">{new Date(exam.examDate).toLocaleDateString()}</td>
              <td className="px-4 py-3 text-sm text-gray-800">{exam.startTime} - {exam.endTime}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    title="Edit exam"
                    onClick={() => onEdit(exam)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs text-blue-600 hover:bg-blue-100 transition-colors duration-150"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    title="Delete exam"
                    onClick={() => onDelete(exam)}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-100 transition-colors duration-150"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamTable;
