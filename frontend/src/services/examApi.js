import api from './api';

export const createExam = async (payload) => {
  const response = await api.post('/exams/create', payload);
  return response.data;
};

export const fetchExams = async (params = {}) => {
  const response = await api.get('/exams/all', { params });
  return response.data;
};

export const updateExam = async (id, payload) => {
  const response = await api.put(`/exams/update/${id}`, payload);
  return response.data;
};

export const deleteExam = async (id) => {
  const response = await api.delete(`/exams/delete/${id}`);
  return response.data;
};

export const exportExamTimetableAsPdf = (rows = []) => {
  if (!rows.length) {
    return;
  }

  const htmlRows = rows
    .map(
      (row) => `
      <tr>
        <td>${row.examName}</td>
        <td>${row.className}</td>
        <td>${row.subject}</td>
        <td>${new Date(row.examDate).toLocaleDateString()}</td>
        <td>${row.startTime} - ${row.endTime}</td>
      </tr>`
    )
    .join('');

  const popup = window.open('', '_blank', 'width=900,height=700');
  if (!popup) {
    return;
  }

  popup.document.write(`
    <html>
      <head>
        <title>Exam Timetable</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; color: #1f2937; }
          h1 { margin-bottom: 16px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #d1d5db; padding: 10px; text-align: left; }
          th { background: #eff6ff; }
        </style>
      </head>
      <body>
        <h1>Exam Timetable</h1>
        <table>
          <thead>
            <tr>
              <th>Exam Name</th>
              <th>Class</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            ${htmlRows}
          </tbody>
        </table>
      </body>
    </html>
  `);

  popup.document.close();
  popup.focus();
  popup.print();
};
