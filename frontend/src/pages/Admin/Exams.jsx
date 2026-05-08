import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CalendarRange, FileDown, Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ExamFormModal from '../../components/admin/exams/ExamFormModal';
import ExamTable from '../../components/admin/exams/ExamTable';
import AdminToast from '../../components/admin/AdminToast';
import AdminCard from '../../components/admin/ui/AdminCard';
import AdminInput from '../../components/admin/ui/AdminInput';
import AdminModal from '../../components/admin/ui/AdminModal';
import LoadingButton from '../../components/admin/ui/LoadingButton';
import {
  createExam,
  deleteExam,
  exportExamTimetableAsPdf,
  fetchExams,
  updateExam,
} from '../../services/examApi';

const emptyForm = {
  examName: '',
  className: '',
  subject: '',
  examDate: '',
  startTime: '',
  endTime: '',
};

const Exams = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit: 8, totalPages: 1, total: 0 });
  const [options, setOptions] = useState({ classes: [], subjects: [] });

  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [calendarView, setCalendarView] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState('create');
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState(emptyForm);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const darkMode = localStorage.getItem('adminDarkMode') === 'true';

  const classOptions = useMemo(() => {
    const localClasses = JSON.parse(localStorage.getItem('classes') || '[]')
      .map((item) => `${item.className}${item.section ? ` - ${item.section}` : ''}`)
      .filter(Boolean);
    return Array.from(new Set([...(options.classes || []), ...localClasses]));
  }, [options.classes]);

  const subjectOptions = useMemo(() => {
    const localSubjects = JSON.parse(localStorage.getItem('subjects') || '[]')
      .map((item) => item.subjectName)
      .filter(Boolean);
    return Array.from(new Set([...(options.subjects || []), ...localSubjects]));
  }, [options.subjects]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3000);
  };

  const loadExams = async (page = 1) => {
    setLoading(true);
    try {
      const response = await fetchExams({
        page,
        limit: meta.limit,
        search,
        className: classFilter,
      });
      setRows(response.data || []);
      setMeta(response.meta || { page: 1, limit: 8, totalPages: 1, total: 0 });
      setOptions(response.options || { classes: [], subjects: [] });
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to fetch exams', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }
    loadExams(1);
  }, []);

  const openCreateModal = () => {
    setMode('create');
    setEditingId('');
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setMode('edit');
    setEditingId(item._id);
    setForm({
      examName: item.examName,
      className: item.className,
      subject: item.subject,
      examDate: new Date(item.examDate).toISOString().slice(0, 10),
      startTime: item.startTime,
      endTime: item.endTime,
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.examName || !form.className || !form.subject || !form.examDate || !form.startTime || !form.endTime) {
      showToast('Please fill all fields', 'error');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'edit' && editingId) {
        await updateExam(editingId, form);
        showToast('Exam updated successfully');
      } else {
        await createExam(form);
        showToast('Exam created successfully');
      }
      setIsModalOpen(false);
      setForm(emptyForm);
      loadExams(meta.page);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to save exam', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget?._id) {
      return;
    }

    setDeleting(true);
    try {
      await deleteExam(deleteTarget._id);
      showToast('Exam deleted successfully');
      setDeleteTarget(null);
      loadExams(meta.page);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to delete exam', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const groupedByDate = useMemo(() => {
    const filtered = rows.filter((item) => (subjectFilter ? item.subject === subjectFilter : true));
    return filtered.reduce((acc, row) => {
      const key = new Date(row.examDate).toLocaleDateString();
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(row);
      return acc;
    }, {});
  }, [rows, subjectFilter]);

  const filteredRows = useMemo(
    () => rows.filter((item) => (subjectFilter ? item.subject === subjectFilter : true)),
    [rows, subjectFilter]
  );

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-8 ${darkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      <AdminToast toast={toast} onClose={() => setToast(null)} />

      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors duration-200 ${
              darkMode
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <div className="flex items-center gap-2">
            <LoadingButton
              onClick={() => exportExamTimetableAsPdf(rows)}
              className={`border ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <FileDown className="w-4 h-4" /> Export PDF
            </LoadingButton>
            <LoadingButton
              onClick={openCreateModal}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" /> Add Exam
            </LoadingButton>
          </div>
        </div>

        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Exam Schedule</h1>
          <p className={`mt-1 text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
            Create, manage, and review exam timetables by class and subject.
          </p>
        </div>

        <AdminCard className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
          <div className="flex flex-col md:flex-row md:items-end gap-3">
            <AdminInput
              className="flex-1"
              label="Search"
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search exam or subject"
            />
            <AdminInput
              label="Class"
              as="select"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="md:min-w-44"
            >
              <option value="">All Classes</option>
              {classOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </AdminInput>
            <AdminInput
              label="Subject"
              as="select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="md:min-w-44"
            >
              <option value="">All Subjects</option>
              {subjectOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </AdminInput>
            <LoadingButton
            onClick={() => loadExams(1)}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            Apply
          </LoadingButton>
          <button
            onClick={() => setCalendarView((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors duration-200 ${
              darkMode ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <CalendarRange className="w-4 h-4" /> {calendarView ? 'Table View' : 'Calendar View'}
          </button>
          </div>
        </AdminCard>

        {loading ? (
          <div className={`rounded-2xl border p-10 text-center ${
            darkMode ? 'border-slate-700 bg-slate-800 text-slate-300' : 'border-gray-100 bg-white text-gray-500'
          }`}>
            Loading exams...
          </div>
        ) : calendarView ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(groupedByDate).length === 0 ? (
              <div className={`col-span-full rounded-2xl border p-10 text-center ${
                darkMode ? 'border-slate-700 bg-slate-800 text-slate-300' : 'border-gray-100 bg-white text-gray-500'
              }`}>
                No exam schedules found.
              </div>
            ) : (
              Object.entries(groupedByDate).map(([dateKey, items]) => (
                <AdminCard key={dateKey} className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                  <h3 className={`mb-3 text-sm font-semibold ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>{dateKey}</h3>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <button
                        key={item._id}
                        className={`w-full rounded-xl p-3 text-left transition-colors duration-200 ${
                          darkMode ? 'bg-slate-700 text-slate-100 hover:bg-slate-600' : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                        onClick={() => openEditModal(item)}
                      >
                        <p className={`text-sm font-semibold ${darkMode ? 'text-slate-100' : 'text-gray-900'}`}>{item.examName}</p>
                        <p className={`mt-1 text-xs ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                          {item.className} | {item.subject} | {item.startTime} - {item.endTime}
                        </p>
                      </button>
                    ))}
                  </div>
                </AdminCard>
              ))
            )}
          </div>
        ) : (
          <ExamTable rows={filteredRows} onEdit={openEditModal} onDelete={setDeleteTarget} />
        )}

        <div className="flex items-center justify-between">
          <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}>Total exams: {meta.total || 0}</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadExams(Math.max((meta.page || 1) - 1, 1))}
              disabled={(meta.page || 1) <= 1}
              className={`rounded-xl border px-3 py-1.5 text-sm disabled:opacity-50 ${
                darkMode ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-gray-200 bg-white'
              }`}
            >
              Previous
            </button>
            <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>Page {meta.page || 1} of {meta.totalPages || 1}</span>
            <button
              onClick={() => loadExams(Math.min((meta.page || 1) + 1, meta.totalPages || 1))}
              disabled={(meta.page || 1) >= (meta.totalPages || 1)}
              className={`rounded-xl border px-3 py-1.5 text-sm disabled:opacity-50 ${
                darkMode ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-gray-200 bg-white'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ExamFormModal
          mode={mode}
          form={form}
          setForm={setForm}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSave}
          classOptions={classOptions}
          subjectOptions={subjectOptions}
          submitting={submitting}
        />
      )}

      {deleteTarget && (
        <AdminModal open onClose={() => setDeleteTarget(null)} widthClass="max-w-md">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Delete Exam</h3>
            <p className="text-sm text-gray-600 mt-2">
              Are you sure you want to delete {deleteTarget.examName} for {deleteTarget.className}?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <LoadingButton
                onClick={handleDelete}
                loading={deleting}
                className="bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </LoadingButton>
            </div>
          </div>
        </AdminModal>
      )}
    </div>
  );
};

export default Exams;
