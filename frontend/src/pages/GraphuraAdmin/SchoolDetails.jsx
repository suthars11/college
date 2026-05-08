import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  School, ArrowLeft, Mail, Phone, MapPin, Calendar, Users,
  BookOpen, Award, CheckCircle, XCircle, Edit, Save,
  Building2, Globe, CreditCard, Clock, UserCheck,
  Download, Printer, RefreshCw, AlertCircle, Star,
  TrendingUp, DollarSign, FileText, Upload, Camera,
  Trash2, Plus, ExternalLink, Copy, Share2, Settings,
  BarChart3, Activity, Target, Zap, Flame, ChevronDown
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import * as api from '../../services/api/graphuraApi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, BarChart, 
  Bar, PieChart, Pie, Cell 
} from 'recharts';

const SchoolDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [school, setSchool] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [activeTab, setActiveTab] = useState('overview');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [suspendReason, setSuspendReason] = useState('');
  const [showRenewModal, setShowRenewModal] = useState(false);
  const [renewData, setRenewData] = useState({ duration: '1year' });
  const [organizations, setOrganizations] = useState([]);
  const [loadingOrgs, setLoadingOrgs] = useState(false);

  // Mock school data with enhanced details
  const mockSchool = {
    id: 1,
    schoolName: 'Delhi Public School',
    registrationNumber: 'SCH-2023-001',
    email: 'admin@dps.edu',
    phone: '+91 9876543212',
    alternatePhone: '+91 9876543213',
    address: '123 Education District, Sector 12, Dwarka, New Delhi - 110075',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110075',
    website: 'www.dps.edu',
    establishedYear: 2000,
    board: 'CBSE',
    principalName: 'Dr. Rajesh Sharma',
    principalEmail: 'principal@dps.edu',
    principalPhone: '+91 9876543214',
    vicePrincipalName: 'Mrs. Neha Gupta',
    vicePrincipalEmail: 'vp@dps.edu',
    vicePrincipalPhone: '+91 9876543215',
    studentCount: 2500,
    teacherCount: 150,
    staffCount: 280,
    status: 'active',
    subscriptionPlan: 'Premium',
    subscriptionAmount: 4999,
    subscriptionValidFrom: '2024-04-01',
    subscriptionValidUntil: '2025-03-31',
    joinedDate: '2023-01-15',
    lastActive: '2024-03-28',
    about: 'Delhi Public School is one of the premier educational institutions in Delhi, providing quality education since 2000. The school has consistently produced excellent academic results and has state-of-the-art infrastructure.',
    facilities: ['Library', 'Computer Lab', 'Science Lab', 'Sports Complex', 'Auditorium', 'Swimming Pool', 'Cafeteria', 'Medical Room', 'Transport Facility'],
    achievements: [
      'Best School Award 2023',
      'CBSE Excellence Award',
      'National Sports Championship Winner',
      'Green School Certificate',
      'Digital Learning Award'
    ],
    performanceData: [
      { year: '2020', passPercentage: 92, avgScore: 78, students: 2100 },
      { year: '2021', passPercentage: 94, avgScore: 81, students: 2250 },
      { year: '2022', passPercentage: 96, avgScore: 84, students: 2380 },
      { year: '2023', passPercentage: 98, avgScore: 87, students: 2500 },
      { year: '2024', passPercentage: 99, avgScore: 89, students: 2650 }
    ],
    monthlyStats: [
      { month: 'Jan', newStudents: 45, leaves: 12, events: 3 },
      { month: 'Feb', newStudents: 38, leaves: 8, events: 2 },
      { month: 'Mar', newStudents: 52, leaves: 15, events: 4 },
      { month: 'Apr', newStudents: 68, leaves: 10, events: 5 },
      { month: 'May', newStudents: 42, leaves: 22, events: 3 },
      { month: 'Jun', newStudents: 35, leaves: 18, events: 2 }
    ],
    recentActivities: [
      { id: 1, action: 'Student enrollment', details: '45 new students joined', date: '2024-03-28', type: 'success' },
      { id: 2, action: 'Teacher recruitment', details: '5 new teachers hired', date: '2024-03-25', type: 'info' },
      { id: 3, action: 'Sports event', details: 'Annual Sports Day organized', date: '2024-03-20', type: 'warning' },
      { id: 4, action: 'Subscription renewed', details: 'Premium plan renewed', date: '2024-03-15', type: 'success' }
    ],
    documents: [
      { id: 1, name: 'Registration Certificate', type: 'pdf', size: '2.4 MB', date: '2023-01-15' },
      { id: 2, name: 'Affiliation Certificate', type: 'pdf', size: '1.8 MB', date: '2023-01-15' },
      { id: 3, name: 'School Logo', type: 'image', size: '0.5 MB', date: '2023-02-10' },
      { id: 4, name: 'Annual Report 2023', type: 'pdf', size: '5.2 MB', date: '2024-01-20' }
    ],
    fees: {
      registration: 5000,
      tuition: 85000,
      transport: 15000,
      other: 5000,
      total: 110000
    }
  };

  useEffect(() => {
    fetchSchoolDetails();
  }, [id]);

  useEffect(() => {
    fetchOrgsList();
  }, []);

  const fetchOrgsList = async () => {
    setLoadingOrgs(true);
    try {
      const res = await api.fetchAllOrganizations();
      if (res.data.success) {
        setOrganizations(res.data.data.organizations);
      }
    } catch (err) {
      console.error("Failed to fetch organizations list:", err);
    } finally {
      setLoadingOrgs(false);
    }
  };

  const fetchSchoolDetails = async () => {
    if (!id) {
      setLoading(false);
      setSchool(null);
      return;
    }
    setLoading(true);
    try {
      const response = await api.fetchOrganizationById(id);
      const org = response.data?.data;
      
      // Map backend Organization to UI School shape
      const schoolData = {
        ...org,
        id: org._id,
        schoolName: org.organizationName,
        registrationNumber: org.organizationId,
        email: org.officialEmail,
        phone: org.contactNumber,
        address: org.address?.line1 || '',
        city: org.address?.city || '',
        state: org.address?.state || '',
        pincode: org.address?.pincode || '',
        status: org.status || 'active',
        studentCount: org.studentCount || 0,
        teacherCount: org.teacherCount || 0,
        establishedYear: org.yearEstablished || 'N/A',
        subscriptionPlan: org.subscriptionPlan || 'Standard',
        subscriptionValidUntil: org.subscriptionExpiryDate || new Date(),
        lastActive: org.updatedAt || new Date(),
        joinedDate: org.createdAt || new Date(),
        // Fallbacks for missing mock-heavy fields
        principalName: 'Administrator',
        facilities: ['Library', 'Computer Lab'],
        achievements: [],
        performanceData: [],
        monthlyStats: [],
        recentActivities: [],
        documents: [],
        fees: { total: 0 }
      };

      setSchool(schoolData);
      setEditData(schoolData);
    } catch (error) {
      console.error('Error fetching school details:', error);
      toast.error('Failed to load school details');
    } finally {
      setLoading(false);
    }
  };

  // Auto-select first organization if none selected
  useEffect(() => {
    if (!id && organizations.length > 0) {
      navigate(`/graphura-admin/school-details/${organizations[0]._id}`, { replace: true });
    }
  }, [id, organizations, navigate]);

  const handleSave = async () => {
    try {
      const updatePayload = {
        organizationName: editData.schoolName,
        officialEmail: editData.email,
        contactNumber: editData.phone,
        address: { ...school.address, line1: editData.address }
      };
      
      await api.updateOrganizationDetails(id, updatePayload);
      setSchool(editData);
      setIsEditing(false);
      toast.success('School details updated successfully');
    } catch (error) {
      toast.error('Failed to update school details');
    }
  };

  const handleSuspend = async () => {
    if (!suspendReason.trim()) {
      toast.error('Please provide a reason for suspension');
      return;
    }
    try {
      // API call would go here
      setSchool({ ...school, status: 'suspended', suspensionReason: suspendReason });
      toast.success(`School ${school.schoolName} has been suspended`);
      setShowSuspendModal(false);
      setSuspendReason('');
    } catch (error) {
      toast.error('Failed to suspend school');
    }
  };

  const handleRenewSubscription = async () => {
    try {
      const newEndDate = new Date(school.subscriptionValidUntil);
      if (renewData.duration === '1year') {
        newEndDate.setFullYear(newEndDate.getFullYear() + 1);
      } else {
        newEndDate.setMonth(newEndDate.getMonth() + 6);
      }
      setSchool({
        ...school,
        subscriptionValidUntil: newEndDate.toISOString().split('T')[0],
        subscriptionAmount: school.subscriptionAmount
      });
      toast.success(`Subscription renewed until ${format(newEndDate, 'dd MMM yyyy')}`);
      setShowRenewModal(false);
    } catch (error) {
      toast.error('Failed to renew subscription');
    }
  };

  const handleDelete = async () => {
    try {
      // API call would go here
      toast.success(`School ${school.schoolName} has been deleted`);
      navigate('/graphura-admin/schools');
    } catch (error) {
      toast.error('Failed to delete school');
    }
  };

  const handleCopyInfo = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Active</span>;
      case 'inactive':
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-1"><XCircle className="w-4 h-4" /> Inactive</span>;
      case 'suspended':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm flex items-center gap-1"><AlertCircle className="w-4 h-4" /> Suspended</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{status}</span>;
    }
  };

  const getPlanBadge = (plan) => {
    switch(plan) {
      case 'Premium':
        return <span className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-xs flex items-center gap-1"><Star className="w-3 h-3" /> Premium</span>;
      case 'Standard':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">Standard</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">Basic</span>;
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: School },
    { id: 'performance', name: 'Performance', icon: TrendingUp },
    { id: 'staff', name: 'Staff & Students', icon: Users },
    { id: 'documents', name: 'Documents', icon: FileText },
    { id: 'finance', name: 'Finance', icon: DollarSign }
  ];

  if (!id && organizations.length === 0 && loadingOrgs) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <RefreshCw className="w-10 h-10 animate-spin text-indigo-500" />
        <p className="text-gray-500 font-medium">Syncing school details...</p>
      </div>
    );
  }

  if (!id) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center">
          <Building2 className="w-10 h-10 text-indigo-500" />
        </div>
        <div className="text-center max-w-sm">
          <h2 className="text-xl font-bold text-gray-800">No Organization Selected</h2>
          <p className="text-gray-500 mt-2">Please select an organization from the list or sidebar to view its complete details.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {organizations.slice(0, 3).map(org => (
            <button 
              key={org._id}
              onClick={() => navigate(`/graphura-admin/school-details/${org._id}`)}
              className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium"
            >
              {org.organizationName}
            </button>
          ))}
          <button 
            onClick={() => navigate('/graphura-admin/schools')}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            View All Organizations
          </button>
        </div>
      </div>
    );
  }

  if (loading || !school) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <RefreshCw className="w-10 h-10 animate-spin text-indigo-500" />
        <p className="text-gray-500 font-medium text-center">Syncing details for {organizations.find(o => o._id === id)?.organizationName || 'organization'}...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/graphura-admin/schools')}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-800">{school.schoolName}</h1>
              {getStatusBadge(school.status)}
              {getPlanBadge(school.subscriptionPlan)}
            </div>
            <p className="text-sm text-gray-500 mt-1">Registration: {school.registrationNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <select
              value={id || ""}
              onChange={(e) => navigate(`/graphura-admin/school-details/${e.target.value}`)}
              disabled={loadingOrgs}
              className="appearance-none pl-11 pr-12 py-2.5 bg-indigo-600 border border-indigo-500 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all cursor-pointer hover:bg-indigo-700 shadow-md shadow-indigo-600/10 active:scale-95"
            >
              <option value="" disabled className="text-gray-800 bg-white font-normal">Select Organization</option>
              {organizations.map((org) => (
                <option key={org._id} value={org._id} className="text-gray-800 bg-white font-normal">
                  {org.organizationName}
                </option>
              ))}
            </select>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-100 pointer-events-none group-hover:text-white transition-colors">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-100 pointer-events-none group-hover:text-white transition-colors">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          <div className="flex gap-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit Details
            </button>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <XCircle className="w-4 h-4" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </>
          )}
          <button
            onClick={() => setShowRenewModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <RefreshCw className="w-4 h-4" />
            Renew Subscription
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>
    </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-gray-500">Total Students</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{school.studentCount.toLocaleString()}</p>
          <p className="text-xs text-green-600 mt-1">+12% from last year</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <UserCheck className="w-4 h-4 text-green-500" />
            <span className="text-xs text-gray-500">Total Teachers</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{school.teacherCount}</p>
          <p className="text-xs text-gray-500">Student-Teacher Ratio: {(school.studentCount / school.teacherCount).toFixed(1)}:1</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="w-4 h-4 text-purple-500" />
            <span className="text-xs text-gray-500">Subscription</span>
          </div>
          <p className="text-lg font-bold text-gray-800">{school.subscriptionPlan}</p>
          <p className="text-xs text-gray-500">Valid until: {school.subscriptionValidUntil ? format(new Date(school.subscriptionValidUntil), 'dd MMM yyyy') : 'N/A'}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-orange-500" />
            <span className="text-xs text-gray-500">Established</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{school.establishedYear}</p>
          <p className="text-xs text-gray-500">{new Date().getFullYear() - school.establishedYear}+ years</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-indigo-500" />
            <span className="text-xs text-gray-500">Last Active</span>
          </div>
          <p className="text-sm font-medium text-gray-800">{school.lastActive ? format(new Date(school.lastActive), 'dd MMM yyyy') : 'N/A'}</p>
          <p className="text-xs text-gray-500">Joined: {school.joinedDate ? format(new Date(school.joinedDate), 'dd MMM yyyy') : 'N/A'}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-1 flex items-center gap-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-b-2 border-indigo-600 text-indigo-600 font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* School Information */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-800">School Information</h2>
                <button onClick={() => handleCopyInfo(school.schoolName)} className="text-gray-400 hover:text-gray-600">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">School Name</p>
                  {isEditing ? (
                    <input type="text" value={editData.schoolName} onChange={(e) => setEditData({...editData, schoolName: e.target.value})} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg" />
                  ) : (
                    <p className="font-medium text-gray-800 mt-1">{school.schoolName}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Registration Number</p>
                  <p className="font-medium text-gray-800 mt-1">{school.registrationNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  {isEditing ? (
                    <input type="email" value={editData.email} onChange={(e) => setEditData({...editData, email: e.target.value})} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg" />
                  ) : (
                    <p className="font-medium text-gray-800 mt-1 flex items-center gap-2">{school.email} <button onClick={() => handleCopyInfo(school.email)}><Copy className="w-3 h-3 text-gray-400" /></button></p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  {isEditing ? (
                    <input type="text" value={editData.phone} onChange={(e) => setEditData({...editData, phone: e.target.value})} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg" />
                  ) : (
                    <p className="font-medium text-gray-800 mt-1">{school.phone}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Board</p>
                  {isEditing ? (
                    <select value={editData.board} onChange={(e) => setEditData({...editData, board: e.target.value})} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg">
                      <option>CBSE</option><option>ICSE</option><option>State Board</option><option>International</option>
                    </select>
                  ) : (
                    <p className="font-medium text-gray-800 mt-1">{school.board}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Established Year</p>
                  <p className="font-medium text-gray-800 mt-1">{school.establishedYear}</p>
                </div>
              </div>
            </div>

            {/* Principal Information */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Leadership Team</h2>
              <div className="space-y-4">
                <div className="p-3 bg-indigo-50 rounded-lg">
                  <p className="text-xs text-indigo-600 font-medium">Organization Head</p>
                  <p className="font-semibold text-gray-800">{school?.superAdminProfile?.name}</p>
                  <p className="text-sm text-gray-600">{school?.superAdminProfile?.phoneNumber}</p>
                  <p className="text-sm text-gray-600">{school?.superAdminProfile?.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Address & Facilities */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-indigo-500" /> Address</h2>
              {isEditing ? (
                <textarea value={editData.address} onChange={(e) => setEditData({...editData, address: e.target.value})} rows="3" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
              ) : (
                <p className="text-gray-600">{school.address}</p>
              )}
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div><p className="text-sm text-gray-500">City</p><p className="font-medium">{school.city}</p></div>
                <div><p className="text-sm text-gray-500">State</p><p className="font-medium">{school.state}</p></div>
                <div><p className="text-sm text-gray-500">Pincode</p><p className="font-medium">{school.pincode}</p></div>
                <div><p className="text-sm text-gray-500">Website</p><a href={`https://${school.website}`} className="text-indigo-600 hover:underline">{school.website}</a></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><Building2 className="w-5 h-5 text-green-500" /> Facilities</h2>
              <div className="flex flex-wrap gap-2">
                {school.facilities.map((facility, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{facility}</span>
                ))}
              </div>
            </div>
          </div>

          {/* About & Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">About School</h2>
              {isEditing ? (
                <textarea value={editData.about} onChange={(e) => setEditData({...editData, about: e.target.value})} rows="4" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
              ) : (
                <p className="text-gray-600">{school.about}</p>
              )}
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-yellow-500" /> Achievements</h2>
              <ul className="space-y-2">
                {school.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600"><Award className="w-4 h-4 text-yellow-500" />{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}

      {/* Performance Tab */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Academic Performance Trend</h2>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={school.performanceData}>
                <defs>
                  <linearGradient id="colorPass" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="passPercentage" stroke="#4F46E5" fill="url(#colorPass)" name="Pass Percentage" />
                <Area type="monotone" dataKey="avgScore" stroke="#10B981" fill="none" name="Average Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Monthly Activity</h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={school.monthlyStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="newStudents" fill="#4F46E5" name="New Students" />
                  <Bar dataKey="events" fill="#10B981" name="Events" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Activities</h2>
              <div className="space-y-3">
                {school.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${activity.type === 'success' ? 'bg-green-500' : activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.details}</p>
                    </div>
                    <p className="text-xs text-gray-400">{format(new Date(activity.date), 'dd MMM')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Staff & Students Tab */}
      {activeTab === 'staff' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" /> Student Statistics</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-4 bg-blue-50 rounded-xl"><p className="text-3xl font-bold text-blue-600">{school.studentCount}</p><p className="text-xs text-gray-500">Total Students</p></div>
              <div className="text-center p-4 bg-green-50 rounded-xl"><p className="text-3xl font-bold text-green-600">{(school.studentCount / school.teacherCount).toFixed(1)}:1</p><p className="text-xs text-gray-500">Student-Teacher Ratio</p></div>
            </div>
            <h3 className="font-semibold text-gray-700 mt-4">Class Distribution</h3>
            <div className="mt-2 space-y-2">
              {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map((cls, idx) => (
                <div key={idx}><div className="flex justify-between text-sm"><span>{cls}</span><span>{Math.floor(school.studentCount / 4)} students</span></div><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-indigo-600 h-2 rounded-full" style={{ width: '25%' }} /></div></div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><UserCheck className="w-5 h-5 text-green-500" /> Teacher Statistics</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-4 bg-green-50 rounded-xl"><p className="text-3xl font-bold text-green-600">{school.teacherCount}</p><p className="text-xs text-gray-500">Total Teachers</p></div>
              <div className="text-center p-4 bg-purple-50 rounded-xl"><p className="text-3xl font-bold text-purple-600">{school.staffCount}</p><p className="text-xs text-gray-500">Total Staff</p></div>
            </div>
            <h3 className="font-semibold text-gray-700 mt-4">Department Distribution</h3>
            <div className="mt-2 space-y-2">
              {['Science', 'Mathematics', 'Languages', 'Humanities', 'Computer Science'].map((dept, idx) => (
                <div key={idx}><div className="flex justify-between text-sm"><span>{dept}</span><span>{Math.floor(school.teacherCount / 5)} teachers</span></div><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-green-600 h-2 rounded-full" style={{ width: '20%' }} /></div></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">School Documents</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Upload className="w-4 h-4" /> Upload Document</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {school.documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3"><FileText className="w-5 h-5 text-gray-500" /><div><p className="font-medium text-gray-800">{doc.name}</p><p className="text-xs text-gray-500">{doc.size} • {format(new Date(doc.date), 'dd MMM yyyy')}</p></div></div>
                <button className="text-indigo-600 hover:text-indigo-700"><ExternalLink className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Finance Tab */}
      {activeTab === 'finance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Fee Structure</h2>
            <div className="space-y-3">
              {Object.entries(school.fees).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100"><span className="text-gray-600 capitalize">{key}</span><span className="font-semibold text-gray-800">₹{value.toLocaleString()}</span></div>
              ))}
              <div className="flex justify-between items-center pt-2 border-t-2 border-gray-200"><span className="font-bold text-gray-800">Total Annual Fees</span><span className="font-bold text-indigo-600 text-xl">₹{school.fees.total.toLocaleString()}</span></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Subscription Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-gray-600">Current Plan</span><span className="font-semibold">{getPlanBadge(school.subscriptionPlan)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Amount</span><span className="font-semibold">₹{school.subscriptionAmount.toLocaleString()}/year</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Valid From</span><span className="font-semibold">{format(new Date(school.subscriptionValidFrom), 'dd MMM yyyy')}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Valid Until</span><span className="font-semibold">{format(new Date(school.subscriptionValidUntil), 'dd MMM yyyy')}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Days Remaining</span><span className={`font-semibold ${new Date(school.subscriptionValidUntil) - new Date() < 30 ? 'text-red-600' : 'text-green-600'}`}>{Math.ceil((new Date(school.subscriptionValidUntil) - new Date()) / (1000 * 60 * 60 * 24))} days</span></div>
            </div>
            <button onClick={() => setShowRenewModal(true)} className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Renew Subscription</button>
          </div>
        </div>
      )}

      {/* Danger Zone */}
      <div className="border-t border-red-200 pt-6">
        <div className="bg-red-50 rounded-2xl p-5 border border-red-200">
          <h3 className="text-lg font-bold text-red-800 mb-2 flex items-center gap-2"><AlertCircle className="w-5 h-5" /> Danger Zone</h3>
          <p className="text-sm text-red-600 mb-4">These actions are irreversible. Please be careful.</p>
          <div className="flex gap-3">
            <button onClick={() => setShowSuspendModal(true)} className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">Suspend Organization</button>
            <button onClick={() => setShowDeleteModal(true)} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Delete Organization</button>
          </div>
        </div>
      </div>

      {/* Suspend Modal */}
      {showSuspendModal && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowSuspendModal(false)}><div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center"><AlertCircle className="w-5 h-5 text-orange-600" /></div><h3 className="text-lg font-bold">Suspend School</h3></div><p className="text-sm text-gray-600 mb-4">Are you sure you want to suspend {school.schoolName}?</p><textarea rows="3" value={suspendReason} onChange={(e) => setSuspendReason(e.target.value)} placeholder="Reason for suspension..." className="w-full p-3 border rounded-lg mb-4" /><div className="flex gap-3"><button onClick={() => setShowSuspendModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button><button onClick={handleSuspend} className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg">Suspend</button></div></div></div>)}

      {/* Delete Modal */}
      {showDeleteModal && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowDeleteModal(false)}><div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center"><AlertCircle className="w-5 h-5 text-red-600" /></div><h3 className="text-lg font-bold">Delete School</h3></div><p className="text-sm text-gray-600 mb-4">Are you sure you want to permanently delete {school.schoolName}? This action cannot be undone.</p><div className="flex gap-3"><button onClick={() => setShowDeleteModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button><button onClick={handleDelete} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg">Delete</button></div></div></div>)}

      {/* Renew Modal */}
      {showRenewModal && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowRenewModal(false)}><div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}><h3 className="text-lg font-bold mb-4">Renew Subscription</h3><p className="text-sm text-gray-600 mb-4">Renew subscription for {school.schoolName}</p><select value={renewData.duration} onChange={(e) => setRenewData({duration: e.target.value})} className="w-full p-3 border rounded-lg mb-4"><option value="6months">6 Months - ₹{Math.floor(school.subscriptionAmount / 2)}</option><option value="1year">1 Year - ₹{school.subscriptionAmount}</option></select><div className="flex gap-3"><button onClick={() => setShowRenewModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button><button onClick={handleRenewSubscription} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg">Renew</button></div></div></div>)}
    </div>
  );
};

export default SchoolDetails;