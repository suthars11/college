import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, Download, Eye, Filter, Search, Loader2,
  FileText, Video, File, Image, Music, Archive, Code,
  Calendar, User, ChevronRight, X, CheckCircle,
  AlertCircle, TrendingUp, Star, Award, Clock,
  Grid3x3, List, LayoutGrid, BookMarked, Heart,
  SortAsc, SortDesc, FilterX, ChevronDown, ChevronUp,
  Globe, Youtube, ExternalLink, Play, Book, Layers
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchStudentStudyMaterial } from '../../features/student/studentSlice';

const StudentStudyMaterial = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { studyMaterial, loading } = useSelector((state) => state.student);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [filterRating, setFilterRating] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Enhanced Mock Data (will only be used when backend data is empty)
  const mockStudyMaterial = [
    {
      id: 1,
      title: 'Mathematics - Algebra Complete Guide',
      subject: 'Mathematics',
      type: 'PDF',
      format: 'Document',
      size: '4.2 MB',
      pages: 128,
      duration: null,
      downloadCount: 1245,
      views: 3450,
      rating: 4.8,
      uploadedBy: 'Dr. Sharma',
      uploadDate: '2024-03-20',
      description: 'Comprehensive guide covering all algebra topics including linear equations, quadratic equations, polynomials, and algebraic expressions with solved examples.',
      difficulty: 'Intermediate',
      tags: ['Algebra', 'Equations', 'Polynomials', 'Practice Problems'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Algebra',
      fileUrl: '#',
      previewUrl: '#',
      isNew: true,
      isPopular: true,
      isRecommended: true
    },
    {
      id: 2,
      title: 'Physics - Motion & Force',
      subject: 'Science',
      type: 'Video',
      format: 'Video Tutorial',
      size: '156 MB',
      pages: null,
      duration: '2h 45min',
      downloadCount: 892,
      views: 4560,
      rating: 4.9,
      uploadedBy: 'Prof. Gupta',
      uploadDate: '2024-03-18',
      description: 'Detailed video explanation of motion, speed, velocity, acceleration, Newton\'s laws of motion, and force with real-life examples.',
      difficulty: 'Beginner',
      tags: ['Physics', 'Motion', 'Force', 'Newton\'s Laws'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Physics',
      fileUrl: '#',
      previewUrl: '#',
      isNew: true,
      isPopular: true,
      isRecommended: true
    },
    {
      id: 3,
      title: 'English Grammar Masterclass',
      subject: 'English',
      type: 'PDF',
      format: 'Document',
      size: '5.6 MB',
      pages: 245,
      duration: null,
      downloadCount: 2156,
      views: 6780,
      rating: 4.9,
      uploadedBy: 'Mrs. Verma',
      uploadDate: '2024-03-15',
      description: 'Complete English grammar guide covering tenses, parts of speech, sentence structure, writing skills, and comprehensive exercises.',
      difficulty: 'All Levels',
      tags: ['Grammar', 'Writing', 'Tenses', 'Vocabulary'],
      thumbnail: 'https://via.placeholder.com/400x250?text=English',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: true,
      isRecommended: true
    },
    {
      id: 4,
      title: 'Python Programming for Beginners',
      subject: 'Computer Science',
      type: 'Video',
      format: 'Course',
      size: '2.1 GB',
      pages: null,
      duration: '8h 30min',
      downloadCount: 3456,
      views: 12450,
      rating: 4.9,
      uploadedBy: 'Ms. Singh',
      uploadDate: '2024-03-12',
      description: 'Complete Python programming course covering basics to advanced concepts including loops, functions, OOP, and projects.',
      difficulty: 'Beginner',
      tags: ['Python', 'Programming', 'Coding', 'Beginners'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Python',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: true,
      isRecommended: true
    },
    {
      id: 5,
      title: 'World History - Ancient Civilizations',
      subject: 'Social Studies',
      type: 'PDF',
      format: 'Document',
      size: '8.3 MB',
      pages: 186,
      duration: null,
      downloadCount: 678,
      views: 2340,
      rating: 4.6,
      uploadedBy: 'Dr. Kumar',
      uploadDate: '2024-03-10',
      description: 'Detailed study of ancient civilizations including Mesopotamia, Egypt, Indus Valley, Greek, and Roman civilizations with timelines and maps.',
      difficulty: 'Intermediate',
      tags: ['History', 'Ancient', 'Civilizations', 'Timeline'],
      thumbnail: 'https://via.placeholder.com/400x250?text=History',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: false,
      isRecommended: false
    },
    {
      id: 6,
      title: 'Chemistry - Periodic Table Explorer',
      subject: 'Science',
      type: 'Interactive',
      format: 'Web App',
      size: '12 MB',
      pages: null,
      duration: null,
      downloadCount: 1234,
      views: 4560,
      rating: 4.8,
      uploadedBy: 'Dr. Gupta',
      uploadDate: '2024-03-08',
      description: 'Interactive periodic table with detailed information about each element, properties, trends, and quizzes.',
      difficulty: 'All Levels',
      tags: ['Chemistry', 'Periodic Table', 'Elements', 'Interactive'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Chemistry',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: true,
      isRecommended: true
    },
    {
      id: 7,
      title: 'Geometry Problem Solver',
      subject: 'Mathematics',
      type: 'PDF',
      format: 'Workbook',
      size: '3.8 MB',
      pages: 98,
      duration: null,
      downloadCount: 2345,
      views: 5670,
      rating: 4.7,
      uploadedBy: 'Mr. Sharma',
      uploadDate: '2024-03-05',
      description: '500+ geometry problems with solutions covering triangles, circles, quadrilaterals, coordinate geometry, and 3D geometry.',
      difficulty: 'Advanced',
      tags: ['Geometry', 'Problems', 'Solutions', 'Practice'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Geometry',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: true,
      isRecommended: false
    },
    {
      id: 8,
      title: 'Web Development Bootcamp',
      subject: 'Computer Science',
      type: 'Video',
      format: 'Course',
      size: '4.8 GB',
      pages: null,
      duration: '12h',
      downloadCount: 4567,
      views: 18900,
      rating: 4.9,
      uploadedBy: 'Ms. Singh',
      uploadDate: '2024-03-01',
      description: 'Complete web development course covering HTML, CSS, JavaScript, React, Node.js, and MongoDB.',
      difficulty: 'Intermediate',
      tags: ['Web Dev', 'HTML', 'CSS', 'JavaScript', 'React'],
      thumbnail: 'https://via.placeholder.com/400x250?text=WebDev',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: true,
      isRecommended: true
    },
    {
      id: 9,
      title: 'Environmental Science Notes',
      subject: 'Science',
      type: 'PDF',
      format: 'Notes',
      size: '2.1 MB',
      pages: 67,
      duration: null,
      downloadCount: 456,
      views: 1230,
      rating: 4.4,
      uploadedBy: 'Ms. Gupta',
      uploadDate: '2024-02-28',
      description: 'Concise notes on environmental science including ecosystems, biodiversity, pollution, climate change, and conservation.',
      difficulty: 'Beginner',
      tags: ['Environment', 'Ecology', 'Pollution', 'Climate'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Environment',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: false,
      isRecommended: false
    },
    {
      id: 10,
      title: 'Literature - Shakespeare Analysis',
      subject: 'English',
      type: 'PDF',
      format: 'Analysis',
      size: '3.4 MB',
      pages: 112,
      duration: null,
      downloadCount: 789,
      views: 2450,
      rating: 4.7,
      uploadedBy: 'Mrs. Verma',
      uploadDate: '2024-02-25',
      description: 'In-depth analysis of Shakespeare\'s plays including Hamlet, Macbeth, Romeo and Juliet with character analysis and themes.',
      difficulty: 'Advanced',
      tags: ['Literature', 'Shakespeare', 'Plays', 'Analysis'],
      thumbnail: 'https://via.placeholder.com/400x250?text=Literature',
      fileUrl: '#',
      previewUrl: '#',
      isNew: false,
      isPopular: false,
      isRecommended: false
    }
  ];

  // Use backend data if available, otherwise use mock data
  const data = studyMaterial && studyMaterial.length > 0 ? studyMaterial : mockStudyMaterial;

  useEffect(() => {
    // Fetch study material from backend
    dispatch(fetchStudentStudyMaterial());
    
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('studyMaterialFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    
    // Load recently viewed from localStorage
    const savedRecentlyViewed = localStorage.getItem('studyMaterialRecentlyViewed');
    if (savedRecentlyViewed) {
      setRecentlyViewed(JSON.parse(savedRecentlyViewed));
    }
  }, [dispatch]);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('studyMaterialFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save recently viewed to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('studyMaterialRecentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const handleDownload = async (material) => {
    setIsDownloading(true);
    try {
      // If backend URL is available, use it
      if (material.fileUrl && material.fileUrl !== '#') {
        const link = document.createElement('a');
        link.href = material.fileUrl;
        link.download = `${material.title}.${material.type.toLowerCase()}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success(`Downloading ${material.title} started!`);
      } else {
        // Simulate download for mock data
        setTimeout(() => {
          toast.success(`Downloading ${material.title} started!`);
        }, 800);
      }
    } catch (error) {
      toast.error('Failed to download. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePreview = (material) => {
    setSelectedMaterial(material);
    setShowPreview(true);
    
    // Update recently viewed
    const updatedRecentlyViewed = [material, ...recentlyViewed.filter(m => m.id !== material.id)].slice(0, 5);
    setRecentlyViewed(updatedRecentlyViewed);
  };

  const toggleFavorite = (materialId) => {
    if (favorites.includes(materialId)) {
      setFavorites(favorites.filter(id => id !== materialId));
      toast.success('Removed from favorites');
    } else {
      setFavorites([...favorites, materialId]);
      toast.success('Added to favorites');
    }
  };

  const getFileIcon = (type) => {
    switch(type) {
      case 'PDF': return <FileText className="w-5 h-5 text-red-500" />;
      case 'Video': return <Video className="w-5 h-5 text-blue-500" />;
      case 'Interactive': return <Globe className="w-5 h-5 text-green-500" />;
      case 'Audio': return <Music className="w-5 h-5 text-purple-500" />;
      case 'Image': return <Image className="w-5 h-5 text-pink-500" />;
      case 'Archive': return <Archive className="w-5 h-5 text-orange-500" />;
      case 'Code': return <Code className="w-5 h-5 text-gray-700" />;
      default: return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const getDifficultyBadge = (difficulty) => {
    const config = {
      Beginner: 'bg-green-100 text-green-700',
      Intermediate: 'bg-yellow-100 text-yellow-700',
      Advanced: 'bg-red-100 text-red-700',
      'All Levels': 'bg-blue-100 text-blue-700'
    };
    return <span className={`px-2 py-0.5 rounded-full text-xs ${config[difficulty] || 'bg-gray-100 text-gray-700'}`}>{difficulty}</span>;
  };

  const getRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-3 h-3 ${i < fullStars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
        ))}
        {hasHalfStar && <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" style={{ clipPath: 'inset(0 50% 0 0)' }} />}
        <span className="text-xs text-gray-500 ml-1">({rating})</span>
      </div>
    );
  };

  // Filter and Sort Logic
  const filteredMaterials = data.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          material.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (material.tags && material.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesSubject = filterSubject === 'all' || material.subject === filterSubject;
    const matchesType = filterType === 'all' || material.type === filterType;
    const matchesDifficulty = filterDifficulty === 'all' || material.difficulty === filterDifficulty;
    const matchesRating = filterRating === 'all' || material.rating >= parseFloat(filterRating);
    const matchesDate = filterDate === 'all' || 
                        (filterDate === 'week' && new Date(material.uploadDate) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) ||
                        (filterDate === 'month' && new Date(material.uploadDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
    const matchesFavorites = !showFavoritesOnly || favorites.includes(material.id);
    return matchesSearch && matchesSubject && matchesType && matchesDifficulty && matchesRating && matchesDate && matchesFavorites;
  }).sort((a, b) => {
    let comparison = 0;
    switch(sortBy) {
      case 'newest':
        comparison = new Date(b.uploadDate) - new Date(a.uploadDate);
        break;
      case 'oldest':
        comparison = new Date(a.uploadDate) - new Date(b.uploadDate);
        break;
      case 'popular':
        comparison = b.downloadCount - a.downloadCount;
        break;
      case 'rating':
        comparison = b.rating - a.rating;
        break;
      case 'name':
        comparison = a.title.localeCompare(b.title);
        break;
      default:
        comparison = 0;
    }
    return sortOrder === 'desc' ? comparison : -comparison;
  });

  const subjects = [...new Set(data.map(m => m.subject))];
  const types = [...new Set(data.map(m => m.type))];
  const difficulties = [...new Set(data.map(m => m.difficulty))];

  const clearAllFilters = () => {
    setSearchTerm('');
    setFilterSubject('all');
    setFilterType('all');
    setFilterDifficulty('all');
    setFilterRating('all');
    setFilterDate('all');
    setSortBy('newest');
    setSortOrder('desc');
    setShowFavoritesOnly(false);
    toast.success('All filters cleared');
  };

  if (loading.studyMaterial && !data.length) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading study material...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Study Material Library</h1>
          <p className="text-sm text-gray-500 mt-1">Access notes, videos, interactive content, and learning resources</p>
          {studyMaterial && studyMaterial.length === 0 && (
            <p className="text-xs text-amber-600 mt-1">Showing demo content. Connect to backend for live data.</p>
          )}
        </div>
        <div className="flex gap-2">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Resources</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{data.length}</p>
          <p className="text-xs text-green-600 mt-1">+{data.filter(m => m.isNew).length} new this week</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Downloads</span>
            <Download className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{data.reduce((sum, m) => sum + (m.downloadCount || 0), 0).toLocaleString()}</p>
          <p className="text-xs text-green-600 mt-1">+12% from last month</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Favorites</span>
            <Heart className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{favorites.length}</p>
          <p className="text-xs text-gray-500 mt-1">Saved resources</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Avg. Rating</span>
            <Star className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{(data.reduce((sum, m) => sum + (m.rating || 0), 0) / data.length).toFixed(1)}</p>
          <p className="text-xs text-gray-500 mt-1">out of 5</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Recently Viewed</span>
            <Clock className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{recentlyViewed.length}</p>
          <p className="text-xs text-gray-500 mt-1">Last 5 resources</p>
        </div>
      </div>

      {/* Search and Filters Toggle */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, subject, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FilterX className="w-4 h-4" />
            Clear All
          </button>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">All Subjects</option>
                {subjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                {types.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
              <select
                value={filterDifficulty}
                onChange={(e) => setFilterDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                {difficulties.map(diff => <option key={diff} value={diff}>{diff}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">Any Rating</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.8">4.8+ Stars</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Date</label>
              <select
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">Any Time</option>
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSortOrder('desc')}
                  className={`flex-1 px-3 py-2 rounded-lg border transition-colors ${sortOrder === 'desc' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-300 hover:bg-gray-50'}`}
                >
                  <SortDesc className="w-4 h-4 inline mr-1" /> Descending
                </button>
                <button
                  onClick={() => setSortOrder('asc')}
                  className={`flex-1 px-3 py-2 rounded-lg border transition-colors ${sortOrder === 'asc' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-300 hover:bg-gray-50'}`}
                >
                  <SortAsc className="w-4 h-4 inline mr-1" /> Ascending
                </button>
              </div>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFavoritesOnly}
                  onChange={(e) => setShowFavoritesOnly(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                />
                <span className="text-sm text-gray-700">Show only favorites</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">Found {filteredMaterials.length} resources</p>
        {filteredMaterials.length === 0 && (
          <button onClick={clearAllFilters} className="text-sm text-indigo-600 hover:text-indigo-700">
            Clear all filters
          </button>
        )}
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMaterials.map((material) => (
            <div key={material.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="relative h-40 bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                {getFileIcon(material.type)}
                {material.isNew && (
                  <span className="absolute top-3 right-3 px-2 py-1 bg-green-500 text-white text-xs rounded-full">New</span>
                )}
                {material.isPopular && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-yellow-500 text-white text-xs rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" /> Popular
                  </span>
                )}
                {material.isRecommended && (
                  <span className="absolute bottom-3 right-3 px-2 py-1 bg-purple-500 text-white text-xs rounded-full">Recommended</span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 line-clamp-1">{material.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{material.subject} • {material.type}</p>
                  </div>
                  <button 
                    onClick={() => toggleFavorite(material.id)} 
                    className="text-gray-400 hover:text-red-500 ml-2 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(material.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  {getDifficultyBadge(material.difficulty)}
                  {getRatingStars(material.rating)}
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{material.description}</p>
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {material.size}</span>
                  <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {material.downloadCount}</span>
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {material.views}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handlePreview(material)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <Eye className="w-4 h-4" /> Preview
                  </button>
                  <button
                    onClick={() => handleDownload(material)}
                    disabled={isDownloading}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="w-4 h-4" /> Download
                  </button>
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
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Title</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Subject</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Difficulty</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Rating</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Downloads</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMaterials.map((material) => (
                  <tr key={material.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {getFileIcon(material.type)}
                        <span className="text-sm font-medium text-gray-800">{material.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">{material.subject}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{material.type}</td>
                    <td className="px-5 py-3">{getDifficultyBadge(material.difficulty)}</td>
                    <td className="px-5 py-3">{getRatingStars(material.rating)}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{material.downloadCount}</td>
                    <td className="px-5 py-3 text-sm">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handlePreview(material)} 
                          className="text-indigo-600 hover:text-indigo-700 transition-colors"
                          title="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDownload(material)} 
                          className="text-green-600 hover:text-green-700 transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => toggleFavorite(material.id)} 
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          title={favorites.includes(material.id) ? "Remove from favorites" : "Add to favorites"}
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(material.id) ? 'fill-red-500 text-red-500' : ''}`} />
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

      {/* Recently Viewed Section */}
      {recentlyViewed.length > 0 && (
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recently Viewed</h3>
          <div className="flex flex-wrap gap-3">
            {recentlyViewed.map((material) => (
              <div key={material.id} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all cursor-pointer" onClick={() => handlePreview(material)}>
                {getFileIcon(material.type)}
                <span className="text-sm text-gray-700">{material.title}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePreview(material);
                  }} 
                  className="text-indigo-600 hover:text-indigo-700"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && selectedMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowPreview(false)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                {getFileIcon(selectedMaterial.type)}
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{selectedMaterial.title}</h2>
                  <p className="text-sm text-gray-500">{selectedMaterial.subject} • {selectedMaterial.type} • {selectedMaterial.size}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-5 overflow-y-auto max-h-[calc(90vh-80px)]">
              {/* Preview Content */}
              <div className="bg-gray-50 rounded-xl p-8 mb-5 flex items-center justify-center min-h-[300px]">
                {selectedMaterial.type === 'PDF' && (
                  <div className="text-center">
                    <FileText className="w-20 h-20 text-red-500 mx-auto mb-4" />
                    <p className="text-gray-600">PDF Document - {selectedMaterial.pages} pages</p>
                    <p className="text-sm text-gray-500 mt-2">Preview not available. Please download to view.</p>
                  </div>
                )}
                {selectedMaterial.type === 'Video' && (
                  <div className="text-center">
                    <Play className="w-20 h-20 text-blue-500 mx-auto mb-4" />
                    <p className="text-gray-600">Video Tutorial - {selectedMaterial.duration}</p>
                    <p className="text-sm text-gray-500 mt-2">Video preview will be available after download.</p>
                  </div>
                )}
                {selectedMaterial.type === 'Interactive' && (
                  <div className="text-center">
                    <Globe className="w-20 h-20 text-green-500 mx-auto mb-4" />
                    <p className="text-gray-600">Interactive Content</p>
                    <p className="text-sm text-gray-500 mt-2">Open in browser for interactive experience.</p>
                  </div>
                )}
              </div>
              
              {/* Material Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                  <p className="text-gray-600">{selectedMaterial.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Details</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><span className="font-medium">Uploaded by:</span> {selectedMaterial.uploadedBy}</p>
                      <p><span className="font-medium">Upload Date:</span> {format(new Date(selectedMaterial.uploadDate), 'PPP')}</p>
                      <p><span className="font-medium">Downloads:</span> {selectedMaterial.downloadCount.toLocaleString()}</p>
                      <p><span className="font-medium">Views:</span> {selectedMaterial.views.toLocaleString()}</p>
                      <p><span className="font-medium">Rating:</span> {selectedMaterial.rating} / 5</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedMaterial.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100">
              <button
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleDownload(selectedMaterial);
                  setShowPreview(false);
                }}
                disabled={isDownloading}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentStudyMaterial;