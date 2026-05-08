import React, { useState, useEffect } from 'react';
import { Plus, Eye, Edit2, Trash2, Calendar, List, ChevronLeft, ChevronRight, X, AlertTriangle } from 'lucide-react';

const Events = () => {
  const eventsData = [
    {
      id: 1,
      name: "Annual Sports Day",
      category: "Sports",
      date: "2026-03-30",
      startTime: "08:00",
      endTime: "14:00",
      venue: "School Ground",
      participants: "All Students",
      status: "Upcoming",
      description: "Grand sports day featuring various track and field events, team competitions, and parade.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 2,
      name: "Science Exhibition",
      category: "Academic",
      date: "2026-04-05",
      startTime: "09:00",
      endTime: "12:00",
      venue: "School Auditorium",
      participants: "Class 6-10",
      status: "Upcoming",
      description: "Students showcase innovative science projects and experiments.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 3,
      name: "Republic Day Celebration",
      category: "Cultural",
      date: "2026-01-26",
      startTime: "10:00",
      endTime: "11:30",
      venue: "School Ground",
      participants: "Everyone",
      status: "Completed",
      description: "Special assembly with flag hoisting, national anthem, and cultural performances.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 4,
      name: "Parent Teacher Meeting",
      category: "Academic",
      date: "2026-04-10",
      startTime: "14:00",
      endTime: "17:00",
      venue: "School Building",
      participants: "All Teachers, Parents",
      status: "Upcoming",
      description: "Quarterly parent-teacher meetings to discuss student progress.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 5,
      name: "School Trip to Museum",
      category: "Trip",
      date: "2026-04-20",
      startTime: "08:00",
      endTime: "16:00",
      venue: "City Museum",
      participants: "Class 8-10",
      status: "Upcoming",
      description: "Educational trip to explore history and museum exhibits.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 6,
      name: "Teachers Workshop",
      category: "Workshop",
      date: "2026-02-15",
      startTime: "09:00",
      endTime: "13:00",
      venue: "Staff Room",
      participants: "All Teachers",
      status: "Completed",
      description: "Professional development workshop on modern teaching methodologies.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 7,
      name: "Cultural Fest",
      category: "Cultural",
      date: "2026-04-25",
      startTime: "17:00",
      endTime: "21:00",
      venue: "School Auditorium",
      participants: "All Students",
      status: "Upcoming",
      description: "Evening celebration of diverse cultures with performances and food.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 8,
      name: "Summer Holiday",
      category: "Holiday",
      date: "2026-05-20",
      startTime: "00:00",
      endTime: "23:59",
      venue: "School Closed",
      participants: "Everyone",
      status: "Upcoming",
      description: "School holiday period starts.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 9,
      name: "Math Olympiad",
      category: "Academic",
      date: "2026-04-12",
      startTime: "10:00",
      endTime: "12:00",
      venue: "School Building",
      participants: "Class 6-10",
      status: "Upcoming",
      description: "Inter-school mathematics competition.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    },
    {
      id: 10,
      name: "Independence Day Celebration",
      category: "Cultural",
      date: "2026-08-15",
      startTime: "07:00",
      endTime: "08:30",
      venue: "School Ground",
      participants: "Everyone",
      status: "Completed",
      description: "Flag hoisting and special assembly for Independence Day.",
      organizer: "Dr. Rajesh Kumar",
      photos: []
    }
  ];

  const categoryColors = {
    Sports: 'bg-green-100',
    Cultural: 'bg-purple-100',
    Academic: 'bg-blue-100',
    Holiday: 'bg-yellow-100',
    Workshop: 'bg-orange-100',
    Trip: 'bg-pink-100',
    Other: 'bg-grey-100'
  };

  const categoryBadges = {
    Sports: 'bg-green-100 text-green-800 border-green-300',
    Cultural: 'bg-purple-100 text-purple-800 border-purple-300',
    Academic: 'bg-blue-100 text-blue-800 border-blue-300',
    Holiday: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Workshop: 'bg-orange-100 text-orange-800 border-orange-300',
    Trip: 'bg-pink-100 text-pink-800 border-pink-300',
    Other: 'bg-grey-100 text-grey-800 border-grey-300'
  };

  const statusColors = {
    Upcoming: 'bg-yellow-100 text-yellow-800',
    Ongoing: 'bg-blue-100 text-blue-800',
    Completed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800'
  };

  const [events, setEvents] = useState(eventsData);
  const [filteredEvents, setFilteredEvents] = useState(eventsData);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2)); // March 2026
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewDrawer, setShowViewDrawer] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedDateEvents, setSelectedDateEvents] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Academic',
    date: '',
    startTime: '09:00',
    endTime: '12:00',
    venue: '',
    participants: 'All Students',
    status: 'Upcoming',
    description: ''
  });

  // TODO: fetch from /api/principal/events?school_id=
  useEffect(() => {
    applyFilters();
  }, [searchTerm, categoryFilter, statusFilter, dateFrom, dateTo, events]);

  const applyFilters = () => {
    let filtered = events;

    if (searchTerm) {
      filtered = filtered.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (categoryFilter !== 'All') {
      filtered = filtered.filter(e => e.category === categoryFilter);
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(e => e.status === statusFilter);
    }

    if (dateFrom) {
      filtered = filtered.filter(e => new Date(e.date) >= new Date(dateFrom));
    }

    if (dateTo) {
      filtered = filtered.filter(e => new Date(e.date) <= new Date(dateTo));
    }

    setFilteredEvents(filtered);
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(e => e.date === dateStr);
  };

  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);

  const totalEvents = events.length;
  const upcomingEvents = events.filter(e => e.status === 'Upcoming').length;
  const ongoingEvents = events.filter(e => e.status === 'Ongoing').length;
  const completedEvents = events.filter(e => e.status === 'Completed').length;

  const handleCreateClick = () => {
    setEditingId(null);
    setFormData({
      name: '',
      category: 'Academic',
      date: '',
      startTime: '09:00',
      endTime: '12:00',
      venue: '',
      participants: 'All Students',
      status: 'Upcoming',
      description: ''
    });
    setShowCreateModal(true);
  };

  const handleEdit = (event) => {
    setEditingId(event.id);
    setFormData({
      name: event.name,
      category: event.category,
      date: event.date,
      startTime: event.startTime,
      endTime: event.endTime,
      venue: event.venue,
      participants: event.participants,
      status: event.status,
      description: event.description
    });
    setShowCreateModal(true);
  };

  const handleSave = () => {
    if (!formData.name.trim() || !formData.date || !formData.venue.trim()) {
      alert('Please fill all required fields');
      return;
    }

    if (editingId) {
      // TODO: POST /api/principal/events?school_id=
      setEvents(events.map(e => 
        e.id === editingId 
          ? { ...e, ...formData }
          : e
      ));
      alert('Event updated successfully');
    } else {
      // TODO: POST /api/principal/events?school_id=
      const newEvent = {
        id: Math.max(...events.map(e => e.id)) + 1,
        ...formData,
        photos: []
      };
      setEvents([...events, newEvent]);
      alert('Event created successfully');
    }

    setShowCreateModal(false);
  };

  const handleView = (event) => {
    setSelectedEvent(event);
    setShowViewDrawer(true);
  };

  const handleDelete = (event) => {
    setSelectedEvent(event);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setEvents(events.filter(e => e.id !== selectedEvent.id));
    setShowDeleteConfirm(false);
    alert('Event deleted successfully');
  };

  const handleAddPhotos = (event) => {
    setSelectedEvent(event);
    setShowPhotoModal(true);
  };

  return (
    <div className="min-h-screen bg-grey-50">
      <main className="md:ml-64 mt-20 p-6">
        {/* Page Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-grey-900">Events & Activities</h1>
            <p className="text-grey-600 mt-1">Manage school events and activities</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-grey-900 border border-grey-300'}`}
            >
              <List size={20} />
              List View
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${viewMode === 'calendar' ? 'bg-blue-600 text-white' : 'bg-white text-grey-900 border border-grey-300'}`}
            >
              <Calendar size={20} />
              Calendar
            </button>
            <button
              onClick={handleCreateClick}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus size={20} />
              Create Event
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
            <p className="text-grey-600 text-sm">Total Events</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{totalEvents}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
            <p className="text-grey-600 text-sm">Upcoming Events</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{upcomingEvents}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
            <p className="text-grey-600 text-sm">Ongoing Events</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{ongoingEvents}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
            <p className="text-grey-600 text-sm">Completed Events</p>
            <p className="text-3xl font-bold text-grey-900 mt-2">{completedEvents}</p>
          </div>
        </div>

        {viewMode === 'list' ? (
          <>
            {/* Filter Bar */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Search by event name..."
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
                  <option>Sports</option>
                  <option>Cultural</option>
                  <option>Academic</option>
                  <option>Holiday</option>
                  <option>Workshop</option>
                  <option>Trip</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All</option>
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="border border-grey-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredEvents.map(event => (
                <div key={event.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
                  <div className={`h-32 ${categoryColors[event.category]} flex items-center justify-center`}>
                    <span className="text-grey-400 text-sm font-semibold">{event.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryBadges[event.category]}`}>
                        {event.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[event.status]}`}>
                        {event.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-grey-900 mb-3">{event.name}</h3>
                    <div className="space-y-2 mb-4 text-sm text-grey-600">
                      <p>📅 {new Date(event.date).toLocaleDateString()} • {event.startTime} - {event.endTime}</p>
                      <p>📍 {event.venue}</p>
                      <p>👥 {event.participants}</p>
                    </div>
                    <div className="flex gap-2 pt-4 border-t border-grey-200">
                      <button
                        onClick={() => handleView(event)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-blue-50 text-blue-600 rounded-lg transition text-sm font-semibold"
                      >
                        <Eye size={16} /> View Details
                      </button>
                      <button
                        onClick={() => handleEdit(event)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-blue-50 text-blue-600 rounded-lg transition text-sm font-semibold"
                      >
                        <Edit2 size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleAddPhotos(event)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-blue-50 text-blue-600 rounded-lg transition text-sm font-semibold"
                      >
                        📷 Photos
                      </button>
                      <button
                        onClick={() => handleDelete(event)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-red-50 text-red-600 rounded-lg transition text-sm font-semibold"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Calendar View */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-grey-900">{monthName}</h2>
                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="p-2 hover:bg-grey-100 rounded-lg transition"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="p-2 hover:bg-grey-100 rounded-lg transition"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-0 border border-grey-300 rounded-lg overflow-hidden">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="bg-grey-100 p-3 text-center text-sm font-bold text-grey-900 border-r border-grey-300 last:border-r-0">
                    {day}
                  </div>
                ))}

                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="bg-grey-50 p-3 border-r border-b border-grey-300 last:border-r-0"></div>
                ))}

                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i + 1);
                  const dayEvents = getEventsForDate(date);
                  const isToday = date.toISOString().split('T')[0] === new Date().toISOString().split('T')[0];

                  return (
                    <div
                      key={i + 1}
                      className={`p-3 border-r border-b border-grey-300 last:border-r-0 min-h-[100px] cursor-pointer hover:bg-blue-50 transition ${isToday ? 'bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`text-sm font-bold mb-2 ${isToday ? 'text-blue-600 text-base' : 'text-grey-900'}`}>
                        {i + 1}
                      </div>
                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map(event => (
                          <button
                            key={event.id}
                            onClick={() => {
                              setSelectedDateEvents({ date, events: dayEvents });
                            }}
                            className="text-xs bg-blue-500 text-white px-2 py-1 rounded w-full truncate hover:bg-blue-600 text-left"
                          >
                            {event.name}
                          </button>
                        ))}
                        {dayEvents.length > 2 && (
                          <button
                            onClick={() => {
                              setSelectedDateEvents({ date, events: dayEvents });
                            }}
                            className="text-xs text-blue-600 font-semibold hover:underline"
                          >
                            +{dayEvents.length - 2} more
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Date Selection Popover */}
            {selectedDateEvents && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-grey-900">
                    Events on {selectedDateEvents.date.toLocaleDateString()}
                  </h3>
                  <button
                    onClick={() => setSelectedDateEvents(null)}
                    className="p-1 hover:bg-grey-100 rounded"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-3">
                  {selectedDateEvents.events.map(event => (
                    <div key={event.id} className="flex justify-between items-center p-4 border border-grey-200 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-grey-900">{event.name}</h4>
                        <p className="text-sm text-grey-600">{event.startTime} - {event.endTime} • {event.venue}</p>
                        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[event.status]}`}>
                          {event.status}
                        </span>
                      </div>
                      <button
                        onClick={() => handleView(event)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                      >
                        View
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* View Event Drawer */}
      {showViewDrawer && selectedEvent && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg overflow-y-auto z-50">
          <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
            <h2 className="text-xl font-bold text-grey-900">Event Details</h2>
            <button
              onClick={() => setShowViewDrawer(false)}
              className="p-2 hover:bg-grey-100 rounded-lg"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-3">{selectedEvent.name}</h3>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryBadges[selectedEvent.category]}`}>
                  {selectedEvent.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[selectedEvent.status]}`}>
                  {selectedEvent.status}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-grey-700">
              <p><span className="font-semibold">📅 Date:</span> {new Date(selectedEvent.date).toLocaleDateString()}</p>
              <p><span className="font-semibold">🕐 Time:</span> {selectedEvent.startTime} - {selectedEvent.endTime}</p>
              <p><span className="font-semibold">📍 Venue:</span> {selectedEvent.venue}</p>
              <p><span className="font-semibold">👥 Participants:</span> {selectedEvent.participants}</p>
              <p><span className="font-semibold">Organizer:</span> {selectedEvent.organizer}</p>
            </div>

            <div>
              <p className="font-semibold text-grey-900 mb-2">Description</p>
              <p className="text-grey-700 text-sm">{selectedEvent.description}</p>
            </div>

            <div>
              <p className="font-semibold text-grey-900 mb-2">Photos</p>
              {selectedEvent.photos && selectedEvent.photos.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {selectedEvent.photos.map((photo, idx) => (
                    <img key={idx} src={photo} alt={`Event ${idx}`} className="w-full h-20 object-cover rounded-lg" />
                  ))}
                </div>
              ) : (
                <p className="text-grey-600 text-sm">No photos added yet</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
              <h2 className="text-2xl font-bold text-grey-900">
                {editingId ? 'Edit Event' : 'Create Event'}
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
                <label className="block text-sm font-semibold text-grey-900 mb-2">Event Name <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Event name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Category <span className="text-red-600">*</span></label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Sports</option>
                    <option>Cultural</option>
                    <option>Academic</option>
                    <option>Holiday</option>
                    <option>Workshop</option>
                    <option>Trip</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Event Date <span className="text-red-600">*</span></label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Start Time</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-grey-900 mb-2">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">Venue <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Event venue or location"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">Participants</label>
                <input
                  type="text"
                  value={formData.participants}
                  onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. All Students / Class 6-8"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                  placeholder="Event description"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-grey-900 mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border border-grey-300 rounded-lg px-4 py-2 text-grey-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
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
                {editingId ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Photos Modal */}
      {showPhotoModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-grey-200">
              <h2 className="text-lg font-bold text-grey-900">{selectedEvent.name}</h2>
              <button
                onClick={() => setShowPhotoModal(false)}
                className="p-2 hover:bg-grey-100 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="border-2 border-dashed border-grey-300 rounded-lg p-8 text-center hover:border-blue-500 transition cursor-pointer">
                <p className="text-grey-600 text-sm mb-2">Drag & drop images or click to upload</p>
                <p className="text-grey-500 text-xs">PNG, JPG up to 10MB</p>
              </div>
              <p className="text-centre text-grey-600 text-sm mt-4">Placeholder for photo upload</p>
            </div>

            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowPhotoModal(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowPhotoModal(false);
                  alert('Photos added successfully');
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Save Photos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <AlertTriangle size={24} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-grey-900 mb-2">Cancel Event</h3>
              <p className="text-grey-700 mb-6">
                Are you sure you want to delete "{selectedEvent.name}"? This action cannot be undone.
              </p>
            </div>
            <div className="p-6 border-t border-grey-200 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-6 py-2 bg-grey-200 text-grey-900 rounded-lg hover:bg-grey-300 transition"
              >
                Keep Event
              </button>
              <button
                onClick={confirmDelete}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
