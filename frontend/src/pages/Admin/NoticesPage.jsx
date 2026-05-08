import React, { useState, useMemo } from 'react';
import { Plus, Search } from 'lucide-react';
import NoticeCard from '../components/Notices/NoticeCard';
import NoticeModal from '../components/Notices/NoticeModal';
import NoticeFilters from '../components/Notices/NoticeFilters';
import Toast from '../components/common/Toast';
import { NoticeSkeleton } from '../components/common/LoadingSkeleton';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialNotices = [
  {
    id: '1',
    title: 'School Holiday on 15th April',
    description: 'On account of Ambedkar Jayanti, school remains closed for all classes.',
    audience: ['Students', 'Teachers'],
    postedDate: '2025-04-01',
    expiryDate: '2025-04-15',
    pinned: true,
    urgent: false,
    attachments: ['notice.pdf'],
    isNew: false
  },
  {
    id: '2',
    title: 'Parent-Teacher Meeting Schedule',
    description: 'PTM for grades 1-5 on 20th April, 9am-12pm. Attendance is mandatory.',
    audience: ['Teachers', 'Parents'],
    postedDate: '2025-03-28',
    expiryDate: '2025-04-20',
    pinned: false,
    urgent: true,
    attachments: [],
    isNew: true
  },
  {
    id: '3',
    title: 'Sports Day Registrations',
    description: 'Last date to register for annual sports meet is 10th April.',
    audience: ['Students'],
    postedDate: '2025-03-25',
    expiryDate: '2025-04-10',
    pinned: false,
    urgent: false,
    attachments: ['form.pdf'],
    isNew: false
  },
  {
    id: '4',
    title: 'Exam Fee Deadline Extension',
    description: 'Fee submission for annual exams extended till 25th April.',
    audience: ['Students', 'Parents'],
    postedDate: '2025-03-20',
    expiryDate: '2025-04-25',
    pinned: true,
    urgent: true,
    attachments: [],
    isNew: false
  },
  {
    id: '5',
    title: 'New Library Hours',
    description: 'Library will now remain open until 5 PM on weekdays.',
    audience: ['Students', 'Teachers'],
    postedDate: '2025-04-02',
    expiryDate: '2025-05-01',
    pinned: false,
    urgent: false,
    attachments: [],
    isNew: true
  }
];

const NoticesPage = () => {
  const [notices, setNotices] = useLocalStorage('notices', initialNotices);
  const [activeTab, setActiveTab] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredNotices = useMemo(() => {
    let filtered = notices;

    // Tab filtering
    if (activeTab === 'pinned') {
      filtered = filtered.filter(n => n.pinned);
    } else if (activeTab === 'recent') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      filtered = filtered.filter(n => new Date(n.postedDate) > weekAgo);
    } else if (activeTab === 'expired') {
      filtered = filtered.filter(n => new Date(n.expiryDate) < new Date());
    }

    // Search filtering
    if (searchQuery) {
      filtered = filtered.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Pinned notices come first
    return [...filtered].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }, [notices, activeTab, searchQuery]);

  const handleSaveNotice = (noticeData) => {
    if (editingNotice) {
      setNotices(prev => prev.map(n => n.id === noticeData.id ? noticeData : n));
      showToast('Notice updated successfully!', 'success');
    } else {
      setNotices(prev => [noticeData, ...prev]);
      showToast('Notice created successfully!', 'success');
    }
    setShowModal(false);
    setEditingNotice(null);
  };

  const handleDeleteNotice = (noticeId) => {
    setNotices(prev => prev.filter(n => n.id !== noticeId));
    showToast('Notice deleted successfully!', 'info');
  };

  const handlePinNotice = (noticeId) => {
    setNotices(prev => prev.map(n =>
      n.id === noticeId ? { ...n, pinned: !n.pinned } : n
    ));
    const notice = notices.find(n => n.id === noticeId);
    showToast(notice?.pinned ? 'Notice unpinned' : 'Notice pinned', 'info');
  };

  const handleEditNotice = (notice) => {
    setEditingNotice(notice);
    setShowModal(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <div className="flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Notice Board
        </h1>
        <button
          onClick={() => {
            setEditingNotice(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-all hover:shadow-md"
        >
          <Plus size={18} />
          Create Notice
        </button>
      </div>

      <NoticeFilters
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search notices..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map(i => <NoticeSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotices.map(notice => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              onPin={handlePinNotice}
              onDelete={handleDeleteNotice}
              onEdit={handleEditNotice}
            />
          ))}
          {filteredNotices.length === 0 && (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 dark:text-gray-500">
                <p className="text-lg font-medium">No notices found</p>
                <p className="text-sm mt-1">Create your first notice to get started</p>
              </div>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <NoticeModal
          notice={editingNotice}
          onClose={() => {
            setShowModal(false);
            setEditingNotice(null);
          }}
          onSave={handleSaveNotice}
        />
      )}
    </div>
  );
};

export default NoticesPage;