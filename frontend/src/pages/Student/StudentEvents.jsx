import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import {
  Calendar, Clock, MapPin, Users, User, Tag, Filter,
  Search, ChevronRight, ChevronDown, Loader2, Plus,
  Heart, Share2, Bookmark, Bell, AlertCircle,
  CheckCircle, XCircle, Star, Award, Trophy,
  Music, Film, Code, BookOpen, Briefcase, Coffee,
  Gift, GraduationCap, Microscope, Paintbrush,
  Globe, Video, Camera, Settings, Download, Printer,
  ChevronLeft, ChevronRight as ChevronRightIcon,
  LayoutGrid, List, Grid3x3, Grid3x3 as GridIcon
} from 'lucide-react';
import { format,isSameDay } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchStudentEvents, unregisterFromEvent } from '../../features/student/studentSlice';

const StudentEvents = () => {
//   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { events, loading } = useSelector((state) => state.student || { events: [], loading: {} });
//   const { user } = useSelector((state) => state.auth || { user: null });

  // State management
  const [viewMode, setViewMode] = useState('grid'); // grid, list, calendar
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all'); // upcoming, past, registered
  const [dateRange, setDateRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [favoriteEvents, setFavoriteEvents] = useState([]);
//   const [calendarView, setCalendarView] = useState('month'); // week, month
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isRegistering, setIsRegistering] = useState(false);

  // Mock Events Data
  const mockEvents = [
    {
      id: 1,
      title: 'Annual Sports Day 2024',
      description: 'Join us for a day of exciting sports competitions, races, and athletic events. Students can participate in various sports including cricket, football, basketball, and athletics.',
      category: 'Sports',
      type: 'upcoming',
      date: '2024-04-15',
      time: '09:00 AM - 05:00 PM',
      location: 'School Sports Ground',
      organizer: 'Sports Department',
      contactEmail: 'sports@school.edu',
      contactPhone: '+1234567890',
      capacity: 500,
      registered: 245,
      image: 'https://via.placeholder.com/400x250?text=Sports+Day',
      tags: ['Sports', 'Competition', 'Outdoor'],
      isFree: true,
      price: 0,
      status: 'active',
      createdAt: '2024-02-01'
    },
    {
      id: 2,
      title: 'Science Exhibition 2024',
      description: 'Showcase your innovative science projects and models. Winners will receive certificates and prizes. Categories include Physics, Chemistry, Biology, and Computer Science.',
      category: 'Academic',
      type: 'upcoming',
      date: '2024-04-20',
      time: '10:00 AM - 04:00 PM',
      location: 'Science Block, Hall A',
      organizer: 'Science Club',
      contactEmail: 'science@school.edu',
      contactPhone: '+1234567891',
      capacity: 300,
      registered: 156,
      image: 'https://via.placeholder.com/400x250?text=Science+Exhibition',
      tags: ['Science', 'Exhibition', 'Innovation'],
      isFree: true,
      price: 0,
      status: 'active',
      createdAt: '2024-02-05'
    },
    {
      id: 3,
      title: 'Cultural Fest - Harmony 2024',
      description: 'Experience the vibrant cultural performances including dance, music, drama, and art exhibitions. Students can participate in various competitions.',
      category: 'Cultural',
      type: 'upcoming',
      date: '2024-05-05',
      time: '04:00 PM - 09:00 PM',
      location: 'School Auditorium',
      organizer: 'Cultural Committee',
      contactEmail: 'cultural@school.edu',
      contactPhone: '+1234567892',
      capacity: 800,
      registered: 423,
      image: 'https://via.placeholder.com/400x250?text=Cultural+Fest',
      tags: ['Cultural', 'Music', 'Dance', 'Drama'],
      isFree: true,
      price: 0,
      status: 'active',
      createdAt: '2024-02-10'
    },
    {
      id: 4,
      title: 'Tech Hackathon 2024',
      description: 'A 24-hour coding competition for tech enthusiasts. Build innovative solutions to real-world problems. Prizes worth $5000.',
      category: 'Technology',
      type: 'upcoming',
      date: '2024-05-10',
      time: '10:00 AM - 10:00 AM (Next Day)',
      location: 'Computer Science Lab',
      organizer: 'Tech Club',
      contactEmail: 'tech@school.edu',
      contactPhone: '+1234567893',
      capacity: 100,
      registered: 67,
      image: 'https://via.placeholder.com/400x250?text=Hackathon',
      tags: ['Coding', 'Hackathon', 'Technology'],
      isFree: true,
      price: 0,
      status: 'active',
      createdAt: '2024-02-15'
    },
    {
      id: 5,
      title: 'Career Guidance Seminar',
      description: 'Expert session on career options after high school. Learn about various career paths, entrance exams, and college admissions.',
      category: 'Academic',
      type: 'upcoming',
      date: '2024-04-25',
      time: '11:00 AM - 01:00 PM',
      location: 'Seminar Hall',
      organizer: 'Career Counseling Cell',
      contactEmail: 'career@school.edu',
      contactPhone: '+1234567894',
      capacity: 200,
      registered: 134,
      image: 'https://via.placeholder.com/400x250?text=Career+Seminar',
      tags: ['Career', 'Guidance', 'Seminar'],
      isFree: true,
      price: 0,
      status: 'active',
      createdAt: '2024-02-20'
    },
    {
      id: 6,
      title: 'Art & Craft Workshop',
      description: 'Learn various art techniques including painting, sketching, and craft making. All materials provided.',
      category: 'Workshop',
      type: 'upcoming',
      date: '2024-04-18',
      time: '02:00 PM - 05:00 PM',
      location: 'Art Room',
      organizer: 'Art Club',
      contactEmail: 'art@school.edu',
      contactPhone: '+1234567895',
      capacity: 50,
      registered: 38,
      image: 'https://via.placeholder.com/400x250?text=Art+Workshop',
      tags: ['Art', 'Craft', 'Workshop'],
      isFree: true,
      price: 50,
      status: 'active',
      createdAt: '2024-02-25'
    },
    {
      id: 7,
      title: 'Annual Day Celebration',
      description: 'Grand celebration of the academic year with cultural performances, award ceremony, and guest lecture.',
      category: 'Cultural',
      type: 'upcoming',
      date: '2024-06-01',
      time: '06:00 PM - 10:00 PM',
      location: 'Main Auditorium',
      organizer: 'School Management',
      contactEmail: 'events@school.edu',
      contactPhone: '+1234567896',
      capacity: 1000,
      registered: 678,
      image: 'https://via.placeholder.com/400x250?text=Annual+Day',
      tags: ['Annual', 'Celebration', 'Awards'],
      isFree: true,
      price: 0,
      status: 'active',
      createdAt: '2024-03-01'
    },
    {
      id: 8,
      title: 'Past Event - Science Quiz',
      description: 'Inter-school science quiz competition. Participants from various schools competed.',
      category: 'Academic',
      type: 'past',
      date: '2024-02-28',
      time: '09:00 AM - 12:00 PM',
      location: 'Seminar Hall',
      organizer: 'Science Department',
      contactEmail: 'science@school.edu',
      contactPhone: '+1234567897',
      capacity: 150,
      registered: 142,
      image: 'https://via.placeholder.com/400x250?text=Science+Quiz',
      tags: ['Quiz', 'Science', 'Competition'],
      isFree: true,
      price: 0,
      status: 'completed',
      createdAt: '2024-01-15'
    }
  ];

  const data = events && events.length > 0 ? events : mockEvents;

  useEffect(() => {
    dispatch(fetchStudentEvents());
    
    // Load registered events from localStorage
    const savedRegistered = localStorage.getItem('registeredEvents');
    if (savedRegistered) {
      setRegisteredEvents(JSON.parse(savedRegistered));
    }
    
    const savedFavorites = localStorage.getItem('favoriteEvents');
    if (savedFavorites) {
      setFavoriteEvents(JSON.parse(savedFavorites));
    }
  }, [dispatch]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('registeredEvents', JSON.stringify(registeredEvents));
  }, [registeredEvents]);

  useEffect(() => {
    localStorage.setItem('favoriteEvents', JSON.stringify(favoriteEvents));
  }, [favoriteEvents]);

  const handleRegister = async (event) => {
    setIsRegistering(true);
    try {
    //   const result = await dispatch(registerForEvent(event.id)).unwrap();
      setRegisteredEvents([...registeredEvents, event.id]);
      toast.success(`Successfully registered for ${event.title}!`);
      setShowRegisterModal(false);
    } catch (error) {
      toast.error(error.message || 'Failed to register. Please try again.');
    } finally {
      setIsRegistering(false);
    }
  };

  const handleUnregister = async (eventId) => {
    try {
      await dispatch(unregisterFromEvent(eventId)).unwrap();
      setRegisteredEvents(registeredEvents.filter(id => id !== eventId));
      toast.success('Successfully unregistered from event');
    } catch (error) {
      toast.error(error.message || 'Failed to unregister. Please try again.');
    }
  };

  const toggleFavorite = (eventId) => {
    if (favoriteEvents.includes(eventId)) {
      setFavoriteEvents(favoriteEvents.filter(id => id !== eventId));
      toast.success('Removed from favorites');
    } else {
      setFavoriteEvents([...favoriteEvents, eventId]);
      toast.success('Added to favorites');
    }
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Sports': return <Trophy className="w-5 h-5 text-green-500" />;
      case 'Academic': return <GraduationCap className="w-5 h-5 text-blue-500" />;
      case 'Cultural': return <Music className="w-5 h-5 text-purple-500" />;
      case 'Technology': return <Code className="w-5 h-5 text-indigo-500" />;
      case 'Workshop': return <Paintbrush className="w-5 h-5 text-orange-500" />;
      default: return <Calendar className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (event) => {
    const eventDate = new Date(event.date);
    const today = new Date();
    
    if (registeredEvents.includes(event.id)) {
      return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Registered</span>;
    }
    if (eventDate < today) {
      return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">Past Event</span>;
    }
    if (event.capacity && event.registered >= event.capacity) {
      return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">Full</span>;
    }
    return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">Upcoming</span>;
  };

  const filteredEvents = data.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
    
    const eventDate = new Date(event.date);
    const today = new Date();
    const matchesType = filterType === 'all' || 
                        (filterType === 'upcoming' && eventDate >= today) ||
                        (filterType === 'past' && eventDate < today) ||
                        (filterType === 'registered' && registeredEvents.includes(event.id));
    
    const matchesDate = dateRange === 'all' || 
                        (dateRange === 'week' && eventDate <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)) ||
                        (dateRange === 'month' && eventDate <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
    
    return matchesSearch && matchesCategory && matchesType && matchesDate;
  });

  const categories = [...new Set(data.map(e => e.category))];

  // Calendar generation
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    // Add previous month days
    const firstDayOfWeek = firstDay.getDay();
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({ date: prevDate, isCurrentMonth: false });
    }
    
    // Add current month days
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push({ date: new Date(year, month, i), isCurrentMonth: true });
    }
    
    // Add next month days
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
    }
    
    return days;
  };

  const getEventsForDate = (date) => {
    return filteredEvents.filter(event => isSameDay(new Date(event.date), date));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  if (loading.events && !data.length) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading events...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Events & Activities</h1>
          <p className="text-sm text-gray-500 mt-1">Discover and participate in school events, workshops, and activities</p>
          {events && events.length === 0 && (
            <p className="text-xs text-amber-600 mt-1">Showing demo events. Connect to backend for live event data.</p>
          )}
        </div>
        <div className="flex gap-2">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              title="Grid View"
            >
              <GridIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`p-2 rounded ${viewMode === 'calendar' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              title="Calendar View"
            >
              <Calendar className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print Calendar
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Events</span>
            <Calendar className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{data.length}</p>
          <p className="text-xs text-green-600 mt-1">+{data.filter(e => new Date(e.date) > new Date()).length} upcoming</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Registered Events</span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{registeredEvents.length}</p>
          <p className="text-xs text-gray-500 mt-1">Events you're attending</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Favorites</span>
            <Heart className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{favoriteEvents.length}</p>
          <p className="text-xs text-gray-500 mt-1">Saved events</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Categories</span>
            <Tag className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{categories.length}</p>
          <p className="text-xs text-gray-500 mt-1">Different event types</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search events by title, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter className="w-4 h-4" />
            Filters
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Events</option>
                <option value="upcoming">Upcoming</option>
                <option value="past">Past Events</option>
                <option value="registered">Registered Only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Time</option>
                <option value="week">Next 7 Days</option>
                <option value="month">Next 30 Days</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterCategory('all');
                  setFilterType('all');
                  setDateRange('all');
                  toast.success('All filters cleared');
                }}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">Found {filteredEvents.length} events</p>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="relative h-40 bg-gradient-to-r from-indigo-100 to-purple-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  {getCategoryIcon(event.category)}
                </div>
                <div className="absolute top-3 right-3 flex gap-1">
                  <button
                    onClick={() => toggleFavorite(event.id)}
                    className="p-1.5 bg-white/90 rounded-full hover:bg-white transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${favoriteEvents.includes(event.id) ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3">
                  {getStatusBadge(event)}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 line-clamp-1">{event.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {getCategoryIcon(event.category)}
                      <span className="text-xs text-gray-500">{event.category}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>{format(new Date(event.date), 'PPP')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                  {event.capacity && (
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Users className="w-3 h-3" />
                      <span>{event.registered}/{event.capacity} registered</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {event.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      setSelectedEvent(event);
                      setShowEventModal(true);
                    }}
                    className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm hover:bg-gray-100 transition-colors"
                  >
                    View Details
                  </button>
                  {new Date(event.date) > new Date() && !registeredEvents.includes(event.id) && (
                    <button
                      onClick={() => {
                        setSelectedEvent(event);
                        setShowRegisterModal(true);
                      }}
                      disabled={event.capacity && event.registered >= event.capacity}
                      className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Register
                    </button>
                  )}
                  {registeredEvents.includes(event.id) && (
                    <button
                      onClick={() => handleUnregister(event.id)}
                      className="flex-1 px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm hover:bg-red-100 transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Event</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Time</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Location</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-gray-800">{event.title}</p>
                        <p className="text-xs text-gray-500 line-clamp-1">{event.description.substring(0, 60)}...</p>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(event.category)}
                        <span className="text-sm text-gray-600">{event.category}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">
                      {format(new Date(event.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">{event.time}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{event.location}</td>
                    <td className="px-5 py-3">{getStatusBadge(event)}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedEvent(event);
                            setShowEventModal(true);
                          }}
                          className="text-indigo-600 hover:text-indigo-700"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => toggleFavorite(event.id)}
                          className="text-gray-400 hover:text-red-500"
                          title={favoriteEvents.includes(event.id) ? "Remove from favorites" : "Add to favorites"}
                        >
                          <Heart className={`w-4 h-4 ${favoriteEvents.includes(event.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Calendar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-xl font-bold text-gray-800">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRightIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              Today
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map(day => (
                <div key={day} className="text-center py-2 text-sm font-semibold text-gray-600">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {daysInMonth.map((day, index) => {
                const dayEvents = getEventsForDate(day.date);
                const isToday = isSameDay(day.date, new Date());
                const hasEvents = dayEvents.length > 0;
                
                return (
                  <div
                    key={index}
                    className={`min-h-[100px] p-2 border rounded-lg transition-colors ${
                      day.isCurrentMonth ? 'bg-white' : 'bg-gray-50'
                    } ${isToday ? 'border-indigo-500 bg-indigo-50' : 'border-gray-100'}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className={`text-sm font-medium ${
                        !day.isCurrentMonth ? 'text-gray-400' : 
                        isToday ? 'text-indigo-600 font-bold' : 'text-gray-700'
                      }`}>
                        {format(day.date, 'd')}
                      </span>
                      {hasEvents && (
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      )}
                    </div>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map(event => (
                        <button
                          key={event.id}
                          onClick={() => {
                            setSelectedEvent(event);
                            setShowEventModal(true);
                          }}
                          className="w-full text-left text-xs p-1 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100 transition-colors truncate"
                        >
                          {event.title}
                        </button>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-gray-500 text-center">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {showEventModal && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowEventModal(false)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-48 bg-gradient-to-r from-indigo-500 to-purple-600">
              <div className="absolute inset-0 flex items-center justify-center">
                {getCategoryIcon(selectedEvent.category)}
              </div>
              <button
                onClick={() => setShowEventModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              >
                <XCircle className="w-6 h-6 text-white" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-12rem)]">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedEvent.title}</h2>
                  <div className="flex items-center gap-2 mt-2">
                    {getCategoryIcon(selectedEvent.category)}
                    <span className="text-sm text-gray-500">{selectedEvent.category}</span>
                    {getStatusBadge(selectedEvent)}
                  </div>
                </div>
                <button
                  onClick={() => toggleFavorite(selectedEvent.id)}
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${favoriteEvents.includes(selectedEvent.id) ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Date</p>
                    <p className="text-sm text-gray-600">{format(new Date(selectedEvent.date), 'PPPP')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Time</p>
                    <p className="text-sm text-gray-600">{selectedEvent.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Location</p>
                    <p className="text-sm text-gray-600">{selectedEvent.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Users className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Capacity</p>
                    <p className="text-sm text-gray-600">{selectedEvent.registered}/{selectedEvent.capacity} registered</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{selectedEvent.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Organizer Details</h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600"><span className="font-medium">Organizer:</span> {selectedEvent.organizer}</p>
                  <p className="text-sm text-gray-600"><span className="font-medium">Email:</span> {selectedEvent.contactEmail}</p>
                  <p className="text-sm text-gray-600"><span className="font-medium">Phone:</span> {selectedEvent.contactPhone}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-gray-100">
              <button
                onClick={() => setShowEventModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              {new Date(selectedEvent.date) > new Date() && !registeredEvents.includes(selectedEvent.id) && (
                <button
                  onClick={() => {
                    setShowEventModal(false);
                    setShowRegisterModal(true);
                  }}
                  disabled={selectedEvent.capacity && selectedEvent.registered >= selectedEvent.capacity}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                  Register Now
                </button>
              )}
              {registeredEvents.includes(selectedEvent.id) && (
                <button
                  onClick={() => handleUnregister(selectedEvent.id)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Cancel Registration
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowRegisterModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">Confirm Registration</h2>
                <button onClick={() => setShowRegisterModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="mb-4">
                <p className="text-gray-600">Are you sure you want to register for:</p>
                <p className="font-semibold text-gray-800 mt-2">{selectedEvent.title}</p>
                <div className="mt-2 text-sm text-gray-500">
                  <p>{format(new Date(selectedEvent.date), 'PPP')}</p>
                  <p>{selectedEvent.time}</p>
                  <p>{selectedEvent.location}</p>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-3 mb-4">
                <div className="flex gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                  <p className="text-xs text-yellow-700">
                    Please ensure you can attend the event. If you're unable to attend, please cancel your registration in advance.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowRegisterModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleRegister(selectedEvent)}
                  disabled={isRegistering}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isRegistering ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                  Confirm Registration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import { Eye } from 'lucide-react';

export default StudentEvents;