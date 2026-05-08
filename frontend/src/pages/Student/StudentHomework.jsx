import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, Download, Upload, Clock, Calendar, 
  CheckCircle, XCircle, AlertCircle, Filter, 
  Search, ChevronDown, ChevronUp, Loader2,
  FileText, Paperclip, Eye, Trash2
} from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchStudentHomework, submitHomework } from '../../features/student/studentSlice';

const StudentHomework = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { homework, loading } = useSelector((state) => state.student);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all, pending, submitted, overdue
  const [filterPriority, setFilterPriority] = useState('all'); // high, medium, low
  const [sortBy, setSortBy] = useState('dueDate'); // dueDate, subject, priority
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedHomework, setSelectedHomework] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch homework on mount
  useEffect(() => {
    dispatch(fetchStudentHomework());
  }, [dispatch]);

  // Filter and sort homework
  const filteredHomework = homework.filter(item => {
    // Search by title or subject
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.subject.toLowerCase().includes(searchTerm.toLowerCase());
    // Status filter
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    // Priority filter
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  }).sort((a, b) => {
    let compareA, compareB;
    switch (sortBy) {
      case 'dueDate':
        compareA = new Date(a.dueDate);
        compareB = new Date(b.dueDate);
        break;
      case 'subject':
        compareA = a.subject;
        compareB = b.subject;
        break;
      case 'priority':
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        compareA = priorityOrder[a.priority];
        compareB = priorityOrder[b.priority];
        break;
      default:
        compareA = a.title;
        compareB = b.title;
    }
    if (sortOrder === 'asc') return compareA > compareB ? 1 : -1;
    else return compareA < compareB ? 1 : -1;
  });

  const handleDownload = (homework) => {
    // Mock download - replace with actual file URL from backend
    toast.success(`Downloading ${homework.title}`);
    // Simulate download
    const link = document.createElement('a');
    link.href = homework.fileUrl || '#';
    link.download = `${homework.title}.pdf`;
    link.click();
  };

  const handleUploadClick = (homework) => {
    setSelectedHomework(homework);
    setShowUploadModal(true);
  };

  const handleFileChange = (e) => {
    setUploadFile(e.target.files[0]);
  };

  const handleSubmitUpload = async () => {
    if (!uploadFile) {
      toast.error('Please select a file');
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast.success(`Submitted ${selectedHomework.title}`);
      setShowUploadModal(false);
      setUploadFile(null);
      setIsSubmitting(false);
      // Optionally refresh homework list
      dispatch(fetchStudentHomework());
    }, 1000);
    // In real implementation:
    // const formData = new FormData();
    // formData.append('file', uploadFile);
    // await dispatch(submitHomework({ id: selectedHomework.id, file: formData }));
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-100 text-red-800 border-red-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    };
    return <span className={`px-2 py-0.5 text-xs rounded-full border ${styles[priority]}`}>{priority}</span>;
  };

  const getStatusBadge = (status) => {
    const config = {
      pending: { icon: Clock, text: 'Pending', color: 'text-yellow-700 bg-yellow-50' },
      submitted: { icon: CheckCircle, text: 'Submitted', color: 'text-green-700 bg-green-50' },
      overdue: { icon: AlertCircle, text: 'Overdue', color: 'text-red-700 bg-red-50' }
    };
    const { icon: Icon, text, color } = config[status] || config.pending;
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>
        <Icon className="w-3 h-3 mr-1" /> {text}
      </span>
    );
  };

  if (loading.homework && !homework.length) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading homework...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Homework</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and submit your assignments</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search homework..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center gap-3">
        <Filter className="w-4 h-4 text-gray-500" />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="text-sm border rounded-lg px-3 py-1.5"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="submitted">Submitted</option>
          <option value="overdue">Overdue</option>
        </select>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="text-sm border rounded-lg px-3 py-1.5"
        >
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <div className="flex items-center gap-1 ml-auto">
          <span className="text-sm text-gray-500">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border rounded-lg px-3 py-1.5"
          >
            <option value="dueDate">Due Date</option>
            <option value="subject">Subject</option>
            <option value="priority">Priority</option>
          </select>
          <button
            onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
            className="p-1.5 hover:bg-gray-100 rounded"
          >
            {sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Homework List */}
      {filteredHomework.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
          <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No homework found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your filters or check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredHomework.map((hw) => (
            <div key={hw.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-semibold text-gray-800">{hw.title}</h3>
                </div>
                {getPriorityBadge(hw.priority)}
              </div>
              <p className="text-sm text-gray-600 mb-3">{hw.description}</p>
              <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                <div className="flex items-center gap-1 text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>Due: {format(new Date(hw.dueDate), 'dd MMM yyyy')}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500">
                  <BookOpen className="w-4 h-4" />
                  <span>{hw.subject}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>{formatDistanceToNow(new Date(hw.dueDate), { addSuffix: true })}</span>
                </div>
                <div className="flex items-center gap-1">
                  {getStatusBadge(hw.status)}
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                <button
                  onClick={() => handleDownload(hw)}
                  className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
                {hw.status !== 'submitted' && (
                  <button
                    onClick={() => handleUploadClick(hw)}
                    className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700"
                  >
                    <Upload className="w-4 h-4" /> Submit
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && selectedHomework && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Submit Homework</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="font-medium text-gray-800">{selectedHomework.title}</p>
                <p className="text-sm text-gray-500 mt-1">{selectedHomework.subject}</p>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  id="homework-upload"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <label htmlFor="homework-upload" className="cursor-pointer block">
                  <Upload className="w-10 h-10 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    {uploadFile ? uploadFile.name : 'Click to select a file'}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOC, or ZIP (max 10MB)</p>
                </label>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitUpload}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentHomework;