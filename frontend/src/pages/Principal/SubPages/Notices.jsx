import React, { useState, useEffect } from 'react';
import { Plus, Eye, Edit2, Trash2, Pin, AlertTriangle, X } from 'lucide-react';

const Notices = () => {
  // Dummy data
  const noticesData = [
    {
      id: 1,
      title: "Urgent: Board Exams Rescheduled",
      category: "Urgent",
      audience: ["Teachers", "Parents", "Students"],
      content: "Due to weather conditions, the board examinations scheduled for this week have been postponed by two weeks. New date sheets will be shared shortly. All students are requested to check the portal regularly for updates.",
      description: "Board exam dates have been rescheduled. New dates coming soon...",
      publishedDate: "2026-03-19",
      expiryDate: "2026-04-19",
      status: "Published",
      viewCount: 124,
      pinned: true,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 2,
      title: "Important: Annual Sports Day Registration Closed",
      category: "Urgent",
      audience: ["Students"],
      content: "The registration deadline for the Annual Sports Day 2026 is now closed. Event will be held on March 30, 2026 at the school ground. Students already registered are requested to submit their sports kit by March 25th.",
      description: "Sports day registration deadline passed. Event on March 30...",
      publishedDate: "2026-03-15",
      expiryDate: "2026-03-30",
      status: "Published",
      viewCount: 89,
      pinned: true,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 3,
      title: "Summer Vacation Dates Announced",
      category: "Holiday",
      audience: ["Teachers", "Parents", "Students"],
      content: "Summer vacation will commence from May 20, 2026 and classes will resume on July 1, 2026. All students must submit their summer vacation assignments on the first day of class. Holiday homework details will be shared separately.",
      description: "Summer vacation starts May 20. Classes resume July 1...",
      publishedDate: "2026-03-18",
      expiryDate: "2026-05-19",
      status: "Published",
      viewCount: 256,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 4,
      title: "Science Fair 2026 - Call for Entries",
      category: "Academic",
      audience: ["Students"],
      content: "The school is organizing a Science Fair 2026 on April 15th. All students from Class 6-10 are invited to participate with their innovative projects. Project submission deadline: April 5th. Prizes for top 3 projects.",
      description: "Science fair entries now open. Deadline April 5...",
      publishedDate: "2026-03-16",
      expiryDate: "2026-04-15",
      status: "Published",
      viewCount: 145,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 5,
      title: "School Building Maintenance This Weekend",
      category: "Administrative",
      audience: ["Teachers", "Parents"],
      content: "The school building will be undergoing routine maintenance and repairs this weekend (March 21-22). No activities will be conducted during this period. The premises will be open on Monday as usual.",
      description: "Building maintenance scheduled this weekend...",
      publishedDate: "2026-03-17",
      expiryDate: "2026-03-22",
      status: "Published",
      viewCount: 67,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 6,
      title: "New Student Clubs Registration",
      category: "General",
      audience: ["Students"],
      content: "Registration for new student clubs is now open! Join clubs like Robotics Club, Debating Club, Photography Club, and more. Registration deadline: March 25th. Forms available in the office.",
      description: "Join school clubs - Registration deadline March 25...",
      publishedDate: "2026-03-14",
      expiryDate: "2026-03-25",
      status: "Published",
      viewCount: 198,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 7,
      title: "Draft: Parent Orientation Program",
      category: "General",
      audience: ["Parents"],
      content: "We are planning a parent orientation program for new parents. This is draft content waiting for review.",
      description: "Draft parent orientation notice...",
      publishedDate: "2026-03-19",
      expiryDate: "2026-04-30",
      status: "Draft",
      viewCount: 0,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 8,
      title: "Draft: Exam Schedule Update",
      category: "Exam",
      audience: ["Students", "Teachers"],
      content: "Draft exam schedule for next term. Pending principal approval.",
      description: "Draft exam schedule - pending approval...",
      publishedDate: "2026-03-19",
      expiryDate: "2026-05-31",
      status: "Draft",
      viewCount: 0,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 9,
      title: "Draft: Teacher Training Workshop",
      category: "Academic",
      audience: ["Teachers"],
      content: "Draft notice for upcoming teacher training workshop. Details to be finalized.",
      description: "Draft teacher training workshop notice...",
      publishedDate: "2026-03-19",
      expiryDate: "2026-04-30",
      status: "Draft",
      viewCount: 0,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 10,
      title: "Holiday: Easter Celebration",
      category: "Holiday",
      audience: ["Everyone"],
      content: "School will remain closed on April 14 for Easter celebration. Classes will resume on April 15.",
      description: "Easter holiday - School closed April 14...",
      publishedDate: "2026-02-15",
      expiryDate: "2026-04-14",
      status: "Expired",
      viewCount: 112,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 11,
      title: "Holiday: Holi Celebration",
      category: "Holiday",
      audience: ["Everyone"],
      content: "School will remain closed on March 14 and 15 for Holi celebrations. Happy Holi to all!",
      description: "Holi holiday - School closed March 14-15...",
      publishedDate: "2026-02-10",
      expiryDate: "2026-03-15",
      status: "Expired",
      viewCount: 201,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    },
    {
      id: 12,
      title: "Holiday: Women's Day Celebration",
      category: "Holiday",
      audience: ["Teachers", "Parents"],
      content: "Special assembly on March 8 for Women's Day. All are invited.",
      description: "Women's Day special assembly on March 8...",
      publishedDate: "2026-02-20",
      expiryDate: "2026-03-08",
      status: "Expired",
      viewCount: 156,
      pinned: false,
      publishedBy: "Dr. Rajesh Kumar"
    }
  ];

  const [notices, setNotices] = useState(noticesData);
  const [filteredNotices, setFilteredNotices] = useState(noticesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [audienceFilter, setAudienceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Academic',
    audience: [],
    content: '',
    expiryDate: '',
    pinned: false,
    status: 'Draft'
  });

  // TODO: fetch from /api/principal/notices?school_id=
  useEffect(() => {
    applyFilters();
  }, [searchTerm, categoryFilter, audienceFilter, statusFilter, dateFrom, dateTo, notices]);

  const applyFilters = () => {
    let filtered = notices;

    if (searchTerm) {
      filtered = filtered.filter(n => n.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (categoryFilter !== 'All') {
      filtered = filtered.filter(n => n.category === categoryFilter);
    }

    if (audienceFilter !== 'All') {
      filtered = filtered.filter(n => n.audience.includes(audienceFilter));
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(n => n.status === statusFilter);
    }

    if (dateFrom) {
      filtered = filtered.filter(n => new Date(n.publishedDate) >= new Date(dateFrom));
    }

    if (dateTo) {
      filtered = filtered.filter(n => new Date(n.publishedDate) <= new Date(dateTo));
    }

    setFilteredNotices(filtered);
  };

  const categoryColors = {
    Academic: 'bg-blue-100 text-blue-800 border-blue-300',
    Administrative: 'bg-grey-100 text-grey-800 border-grey-300',
    Exam: 'bg-purple-100 text-purple-800 border-purple-300',
    Holiday: 'bg-green-100 text-green-800 border-green-300',
    General: 'bg-teal-100 text-teal-800 border-teal-300',
    Urgent: 'bg-red-100 text-red-800 border-red-300'
  };

  const statusColors = {
    Published: 'bg-green-100 text-green-800',
    Draft: 'bg-grey-100 text-grey-800',
    Expired: 'bg-red-100 text-red-800'
  };

  const handleCreateClick = () => {
    setEditingId(null);
    setFormData({
      title: '',
      category: 'Academic',
      audience: [],
      content: '',
      expiryDate: '',
      pinned: false,
      status: 'Draft'
    });
    setShowCreateModal(true);
  };

  const handleEdit = (notice) => {
    setEditingId(notice.id);
    setFormData({
      title: notice.title,
      category: notice.category,
      audience: notice.audience,
      content: notice.content,
      expiryDate: notice.expiryDate,
      pinned: notice.pinned,
      status: notice.status
    });
    setShowCreateModal(true);
  };

  const handleSave = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill all required fields');
      return;
    }

    if (editingId) {
      // TODO: POST /api/principal/notices?school_id=
      setNotices(notices.map(n => 
        n.id === editingId 
          ? { ...n, ...formData, publishedDate: new Date().toISOString().split('T')[0] }
          : n
      ));
      alert('Notice updated successfully');
    } else {
      // TODO: POST /api/principal/notices?school_id=
      const newNotice = {
        id: Math.max(...notices.map(n => n.id)) + 1,
        ...formData,
        publishedDate: new Date().toISOString().split('T')[0],
        viewCount: 0,
        publishedBy: 'Dr. Rajesh Kumar'
      };
      setNotices([newNotice, ...notices]);
      alert(`Notice ${formData.status === 'Draft' ? 'saved as draft' : 'published'} successfully`);
    }

    setShowCreateModal(false);
  };

  const handleView = (notice) => {
    setSelectedNotice(notice);
    setShowViewModal(true);
  };

  const handleDelete = (notice) => {
    setSelectedNotice(notice);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setNotices(notices.filter(n => n.id !== selectedNotice.id));
    setShowDeleteConfirm(false);
    alert('Notice deleted successfully');
  };

  const togglePin = (notice) => {
    setNotices(notices.map(n => 
      n.id === notice.id ? { ...n, pinned: !n.pinned } : n
    ));
  };

  const pinnedNotices = filteredNotices.filter(n => n.pinned).slice(0, 2);
  const unpinnedNotices = filteredNotices.filter(n => !n.pinned);

  const totalNotices = notices.length;
  const publishedToday = notices.filter(n => n.status === 'Published' && n.publishedDate === new Date().toISOString().split('T')[0]).length;
  const activeNotices = notices.filter(n => n.status === 'Published' && new Date(n.expiryDate) >= new Date()).length;
  const expiredNotices = notices.filter(n => n.status === 'Expired').length;

  return (
    <div className="min-h-screen bg-grey-50">
      <main className="md:ml-64 mt-20 p-6">
        {/* Page Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-grey-900">Notices</h1>
            <p className="text-grey-600 mt-1">Publish and manage school notices</p>
          </div>
          <button
            onClick={handleCreateClick}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus size={20} />
            Create Notice
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
            <p className="text-grey-600 text-sm">Total Notices</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{totalNotices}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
            <p className="text-grey-600 text-sm">Published Today</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{publishedToday}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
            <p className="text-grey-600 text-sm">Active Notices</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{activeNotices}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
            <p className="text-grey-600 text-sm">Expired Notices</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{expiredNotices}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All</option>
              <option>Academic</option>
              <option>Administrative</option>
              <option>Exam</option>
              <option>Holiday</option>
              <option>General</option>
              <option>Urgent</option>
            </select>
            <select
              value={audienceFilter}
              onChange={(e) => setAudienceFilter(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All</option>
              <option>Teachers</option>
              <option>Parents</option>
              <option>Students</option>
              <option>Everyone</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All</option>
              <option>Published</option>
              <option>Draft</option>
              <option>Expired</option>
            </select>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="From date"
            />
          </div>
        </div>

        {/* Pinned Notices Section */}
        {pinnedNotices.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-grey-900 mb-4 flex items-center gap-2">
              <Pin size={20} className="text-yellow-500" />
              Pinned Notices
            </h2>
            <div className="space-y-4">
              {pinnedNotices.map(notice => (
                <div key={notice.id} className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 relative">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[notice.category]}`}>
                        {notice.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[notice.status]}`}>
                        {notice.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleView(notice)}
                        className="p-2 hover:bg-blue-100 rounded-lg transition"
                        title="View"
                      >
                        <Eye size={18} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleEdit(notice)}
                        className="p-2 hover:bg-blue-100 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit2 size={18} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => togglePin(notice)}
                        className="p-2 hover:bg-yellow-100 rounded-lg transition"
                        title="Unpin"
                      >
                        <Pin size={18} className="text-yellow-600 fill-yellow-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(notice)}
                        className="p-2 hover:bg-red-100 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-grey-900 mb-2">{notice.title}</h3>
                  <p className="text-grey-700 mb-3 line-clamp-2">{notice.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {notice.audience.map(aud => (
                      <span key={aud} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {aud}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm text-grey-600">
                    <span>Published: {new Date(notice.publishedDate).toLocaleDateString()}</span>
                    <span>Expires: {new Date(notice.expiryDate).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1">
                      <Eye size={16} /> {notice.viewCount} views
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notices List */}
        <div className="space-y-4">
          {unpinnedNotices.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <p className="text-grey-600">No notices found</p>
            </div>
          ) : (
            unpinnedNotices.map(notice => (
              <div key={notice.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[notice.category]}`}>
                      {notice.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[notice.status]}`}>
                      {notice.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleView(notice)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition"
                      title="View"
                    >
                      <Eye size={18} className="text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleEdit(notice)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition"
                      title="Edit"
                    >
                      <Edit2 size={18} className="text-blue-600" />
                    </button>
                    <button
                      onClick={() => togglePin(notice)}
                      className="p-2 hover:bg-yellow-100 rounded-lg transition"
                      title={notice.pinned ? 'Unpin' : 'Pin'}
                    >
                      <Pin size={18} className={notice.pinned ? 'text-yellow-600 fill-yellow-600' : 'text-grey-600'} />
                    </button>
                    <button
                      onClick={() => handleDelete(notice)}
                      className="p-2 hover:bg-red-100 rounded-lg transition"
                      title="Delete"
                    >
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-grey-900 mb-2">{notice.title}</h3>
                <p className="text-grey-700 mb-3 line-clamp-2">{notice.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {notice.audience.map(aud => (
                    <span key={aud} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {aud}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between text-sm text-grey-600">
                  <span>Published: {new Date(notice.publishedDate).toLocaleDateString()}</span>
                  <span>Expires: {new Date(notice.expiryDate).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1">
                    <Eye size={16} /> {notice.viewCount} views
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* View Notice Modal */}
      {showViewModal && selectedNotice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
              <h2 className="text-2xl font-bold text-grey-900">{selectedNotice.title}</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 hover:bg-grey-100 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[selectedNotice.category]}`}>
                  {selectedNotice.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[selectedNotice.status]}`}>
                  {selectedNotice.status}
                </span>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-grey-600 text-sm">Published by</p>
                  <p className="text-grey-900 font-semibold">{selectedNotice.publishedBy}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-grey-600 text-sm">Published Date</p>
                    <p className="text-grey-900 font-semibold">{new Date(selectedNotice.publishedDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-grey-600 text-sm">Expiry Date</p>
                    <p className="text-grey-900 font-semibold">{new Date(selectedNotice.expiryDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div>
                  <p className="text-grey-600 text-sm">Audience</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedNotice.audience.map(aud => (
                      <span key={aud} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded">
                        {aud}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-grey-600 text-sm mb-2">Content</p>
                <div className="bg-grey-50 p-4 rounded-lg text-grey-800 whitespace-pre-wrap">
                  {selectedNotice.content}
                </div>
              </div>

              <div className="bg-grey-50 p-4 rounded-lg">
                <p className="text-grey-600 text-sm">Attachments</p>
                <p className="text-grey-700 mt-2">No attachments</p>
              </div>
            </div>

            <div className="p-6 border-t border-grey-200 flex justify-end">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Notice Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
              <h2 className="text-2xl font-bold text-grey-900">
                {editingId ? 'Edit Notice' : 'Create Notice'}
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-grey-100 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Title <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Notice title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Category <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Academic</option>
                  <option>Administrative</option>
                  <option>Exam</option>
                  <option>Holiday</option>
                  <option>General</option>
                  <option>Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Audience <span className="text-red-600">*</span>
                </label>
                <div className="space-y-2">
                  {['Teachers', 'Parents', 'Students'].map(aud => (
                    <label key={aud} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.audience.includes(aud)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({ ...formData, audience: [...formData.audience, aud] });
                          } else {
                            setFormData({ ...formData, audience: formData.audience.filter(a => a !== aud) });
                          }
                        }}
                        className="rounded"
                      />
                      <span className="text-grey-700">{aud}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Notice Content <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                  placeholder="Full notice content"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Expiry Date
                </label>
                <input
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.pinned}
                  onChange={(e) => setFormData({ ...formData, pinned: e.target.checked })}
                  className="rounded"
                  id="pinned"
                />
                <label htmlFor="pinned" className="text-grey-700">Pin this notice</label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">
                  Status
                </label>
                <div className="space-y-2">
                  {['Draft', 'Published'].map(status => (
                    <label key={status} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="status"
                        value={status}
                        checked={formData.status === status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="rounded"
                      />
                      <span className="text-grey-700">{status}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {editingId ? 'Update Notice' : (formData.status === 'Draft' ? 'Save Draft' : 'Publish Notice')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedNotice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <AlertTriangle size={24} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-grey-900 mb-2">Delete Notice</h3>
              <p className="text-grey-700 mb-6">
                Are you sure you want to delete "{selectedNotice.title}"? This action cannot be undone.
              </p>
            </div>
            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notices;
