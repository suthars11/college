import { BookOpen, CalendarDays, Clock3, Layers, X } from 'lucide-react';
import AdminInput from '../ui/AdminInput';
import AdminModal from '../ui/AdminModal';
import LoadingButton from '../ui/LoadingButton';

const ExamFormModal = ({
  mode,
  form,
  setForm,
  onClose,
  onSubmit,
  classOptions,
  subjectOptions,
  submitting,
}) => {
  return (
    <AdminModal open onClose={onClose} widthClass="max-w-2xl">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{mode === 'edit' ? 'Edit Exam' : 'Add Exam'}</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AdminInput
            label="Exam Name"
            icon={BookOpen}
            value={form.examName}
            onChange={(e) => setForm((prev) => ({ ...prev, examName: e.target.value }))}
            placeholder="Midterm / Final"
          />
          <AdminInput
            label="Class"
            icon={Layers}
            as="select"
            value={form.className}
            onChange={(e) => setForm((prev) => ({ ...prev, className: e.target.value }))}
          >
              <option value="">Select class</option>
              {classOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </AdminInput>
          <AdminInput
            label="Subject"
            icon={BookOpen}
            as="select"
            value={form.subject}
            onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
          >
              <option value="">Select subject</option>
              {subjectOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </AdminInput>
          <AdminInput
            label="Exam Date"
            icon={CalendarDays}
            type="date"
            value={form.examDate}
            onChange={(e) => setForm((prev) => ({ ...prev, examDate: e.target.value }))}
          />
          <AdminInput
            label="Start Time"
            icon={Clock3}
            type="time"
            value={form.startTime}
            onChange={(e) => setForm((prev) => ({ ...prev, startTime: e.target.value }))}
          />
          <AdminInput
            label="End Time"
            icon={Clock3}
            type="time"
            value={form.endTime}
            onChange={(e) => setForm((prev) => ({ ...prev, endTime: e.target.value }))}
          />
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors duration-200">
            Cancel
          </button>
          <LoadingButton
            onClick={onSubmit}
            loading={submitting}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            {mode === 'edit' ? 'Update Exam' : 'Add Exam'}
          </LoadingButton>
        </div>
      </div>
    </AdminModal>
  );
};

export default ExamFormModal;
