import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard, Search, Filter, Eye, Edit, MoreVertical,
  CheckCircle, XCircle, AlertCircle, Calendar,
  Download, RefreshCw, TrendingUp, DollarSign,
  ChevronDown, ChevronUp, Clock, Award, Star,
  Mail, Phone, Building2, Users, FileText,
  Zap, Shield, Sparkles, Gift, Crown,
  BarChart3, Activity, Target,
  Printer, Share2, Copy, ExternalLink, X
} from 'lucide-react';
import { format, differenceInDays, addDays } from 'date-fns';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import * as api from '../../services/api/graphuraApi';
import * as XLSX from 'xlsx';

const Subscriptions = () => {
  const [localSubscriptions, setLocalSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRenewModal, setShowRenewModal] = useState(false);
  const [editData, setEditData] = useState({});
  const [renewData, setRenewData] = useState({ duration: '1year' });
  const [viewMode, setViewMode] = useState('table');
  const [expandedId, setExpandedId] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const fetchSubscriptions = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const response = await api.fetchAllSubscriptions();
      const mappedData = (response.data?.data || []).map(org => ({
        id: org._id,
        schoolName: org.organizationName,
        email: org.officialEmail,
        phone: org.contactNumber,
        plan: org.subscriptionPlan || 'Standard',
        status: org.subscriptionStatus || 'active',
        endDate: org.subscriptionExpiryDate,
        startDate: org.createdAt,
        autoRenew: org.autoRenew,
        amount: org.subscriptionPlan === 'Premium' ? 4999 : org.subscriptionPlan === 'Standard' ? 2999 : 999,
        paymentMethod: 'Annual',
        lastPayment: org.createdAt // Mock for now
      }));
      setLocalSubscriptions(mappedData);
    } catch (error) {
      console.error('Fetch subscriptions error:', error);
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handleUpdateSubscription = async () => {
    try {
      await api.updateSubscription(selectedSubscription.id, editData);
      toast.success('Subscription updated successfully');
      setLocalSubscriptions(prev => prev.map(sub => 
        sub.id === selectedSubscription.id ? { ...sub, ...editData } : sub
      ));
      setShowEditModal(false);
    } catch (error) {
      toast.error('Failed to update subscription');
    }
  };

  const handleRenewSubscription = async () => {
    try {
      const newEndDate = addDays(new Date(selectedSubscription.endDate), renewData.duration === '1year' ? 365 : 180);
      const updatePayload = {
        subscriptionExpiryDate: newEndDate,
        subscriptionStatus: 'active'
      };
      
      await api.updateSubscription(selectedSubscription.id, updatePayload);
      toast.success(`Subscription renewed until ${format(newEndDate, 'dd MMM yyyy')}`);
      setLocalSubscriptions(prev => prev.map(sub => 
        sub.id === selectedSubscription.id ? { ...sub, endDate: newEndDate, status: 'active' } : sub
      ));
      setShowRenewModal(false);
    } catch (error) {
      toast.error('Failed to renew subscription');
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const exportData = filteredSubscriptions.map(sub => ({
        'School Name': sub.schoolName,
        'Plan': sub.plan,
        'Amount': sub.amount,
        'Start Date': format(new Date(sub.startDate), 'dd MMM yyyy'),
        'End Date': format(new Date(sub.endDate), 'dd MMM yyyy'),
        'Status': sub.status,
        'Days Remaining': differenceInDays(new Date(sub.endDate), new Date()),
        'Auto Renew': sub.autoRenew ? 'Yes' : 'No'
      }));
      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Subscriptions');
      XLSX.writeFile(workbook, `subscriptions_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
      toast.success('Export completed successfully!');
    } catch (error) {
      toast.error('Failed to export data');
    } finally {
      setExporting(false);
    }
  };

  const handleRefresh = async () => {
    await fetchSubscriptions(true);
    toast.success('Data refreshed');
  };

  const handleViewDetails = (subscription) => {
    setSelectedSubscription(subscription);
    setShowDetailsModal(true);
  };

  const getPlanBadge = (plan) => {
    switch(plan) {
      case 'Premium':
        return <span className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-xs flex items-center gap-1"><Crown className="w-3 h-3" /> Premium</span>;
      case 'Standard':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs flex items-center gap-1"><Star className="w-3 h-3" /> Standard</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs flex items-center gap-1"><Zap className="w-3 h-3" /> Basic</span>;
    }
  };

  const getStatusBadge = (status, endDate) => {
    const daysLeft = differenceInDays(new Date(endDate), new Date());
    if (status === 'active') {
      if (daysLeft <= 30) {
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs flex items-center gap-1 animate-pulse"><Clock className="w-3 h-3" /> Expiring Soon ({daysLeft} days)</span>;
      }
      return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Active</span>;
    }
    if (status === 'expiring_soon') {
      return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> Expiring Soon</span>;
    }
    return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1"><XCircle className="w-3 h-3" /> Expired</span>;
  };

  const filteredSubscriptions = localSubscriptions.filter(sub => {
    const matchesSearch = sub.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (sub.email && sub.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPlan = filterPlan === 'all' || sub.plan === filterPlan;
    const matchesStatus = filterStatus === 'all' || 
                          (filterStatus === 'expiring_soon' && (sub.status === 'expiring_soon' || (sub.status === 'active' && differenceInDays(new Date(sub.endDate), new Date()) <= 30))) ||
                          sub.status === filterStatus;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const stats = {
    total: localSubscriptions.length,
    active: localSubscriptions.filter(s => s.status === 'active').length,
    expiringSoon: localSubscriptions.filter(s => s.status === 'expiring_soon' || (s.status === 'active' && differenceInDays(new Date(s.endDate), new Date()) <= 30)).length,
    premium: localSubscriptions.filter(s => s.plan === 'Premium').length,
    totalRevenue: localSubscriptions.reduce((sum, s) => sum + s.amount, 0),
    avgRevenue: Math.round(localSubscriptions.reduce((sum, s) => sum + s.amount, 0) / localSubscriptions.length),
    renewalRate: Math.round((localSubscriptions.filter(s => s.autoRenew).length / localSubscriptions.length) * 100)
  };

  const planDistribution = [
    { name: 'Premium', value: localSubscriptions.filter(s => s.plan === 'Premium').length, color: '#F59E0B' },
    { name: 'Standard', value: localSubscriptions.filter(s => s.plan === 'Standard').length, color: '#3B82F6' },
    { name: 'Basic', value: localSubscriptions.filter(s => s.plan === 'Basic').length, color: '#6B7280' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Subscriptions Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage school subscriptions, plans, and renewals</p>
        </div>
        <div className="flex gap-2">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button onClick={() => setViewMode('table')} className={`p-2 rounded ${viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}><CreditCard className="w-4 h-4" /></button>
            <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}><Building2 className="w-4 h-4" /></button>
            <button onClick={() => setViewMode('analytics')} className={`p-2 rounded ${viewMode === 'analytics' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}><BarChart3 className="w-4 h-4" /></button>
          </div>
          <button onClick={handleRefresh} disabled={refreshing} className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"><RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh</button>
          <button onClick={handleExport} disabled={exporting} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"><Download className="w-4 h-4" /> {exporting ? 'Exporting...' : 'Export'}</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Total</span><CreditCard className="w-4 h-4 text-indigo-500" /></div><p className="text-2xl font-bold text-gray-800">{stats.total}</p></div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Active</span><CheckCircle className="w-4 h-4 text-green-500" /></div><p className="text-2xl font-bold text-green-600">{stats.active}</p></div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Expiring Soon</span><Clock className="w-4 h-4 text-yellow-500" /></div><p className="text-2xl font-bold text-yellow-600">{stats.expiringSoon}</p></div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Premium</span><Crown className="w-4 h-4 text-yellow-500" /></div><p className="text-2xl font-bold text-yellow-600">{stats.premium}</p></div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Revenue</span><DollarSign className="w-4 h-4 text-green-500" /></div><p className="text-2xl font-bold text-green-600">₹{stats.totalRevenue.toLocaleString()}</p></div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Avg. Revenue</span><TrendingUp className="w-4 h-4 text-blue-500" /></div><p className="text-2xl font-bold text-blue-600">₹{stats.avgRevenue.toLocaleString()}</p></div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"><div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">Renewal Rate</span><RefreshCw className="w-4 h-4 text-purple-500" /></div><p className="text-2xl font-bold text-purple-600">{stats.renewalRate}%</p></div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="text" placeholder="Search by school name or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" /></div>
          <select value={filterPlan} onChange={(e) => setFilterPlan(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg"><option value="all">All Plans</option><option value="Premium">Premium</option><option value="Standard">Standard</option><option value="Basic">Basic</option></select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg"><option value="all">All Status</option><option value="active">Active</option><option value="expiring_soon">Expiring Soon</option><option value="expired">Expired</option></select>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">School</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Plan</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Amount</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Start Date</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">End Date</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Days Left</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSubscriptions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3"><p className="font-medium text-gray-800">{sub.schoolName}</p><p className="text-xs text-gray-500">{sub.email}</p></td>
                    <td className="px-5 py-3">{getPlanBadge(sub.plan)}</td>
                    <td className="px-5 py-3"><span className="font-semibold text-gray-800">₹{sub.amount.toLocaleString()}</span><p className="text-xs text-gray-500">{sub.paymentMethod}</p></td>
                    <td className="px-5 py-3 text-sm text-gray-600">{format(new Date(sub.startDate), 'dd MMM yyyy')}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{format(new Date(sub.endDate), 'dd MMM yyyy')}</td>
                    <td className="px-5 py-3"><span className={`font-medium ${differenceInDays(new Date(sub.endDate), new Date()) <= 30 ? 'text-red-600' : 'text-green-600'}`}>{differenceInDays(new Date(sub.endDate), new Date())} days</span></td>
                    <td className="px-5 py-3">{getStatusBadge(sub.status, sub.endDate)}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleViewDetails(sub)} className="p-1 text-indigo-600 hover:bg-indigo-50 rounded" title="View Details"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => { setSelectedSubscription(sub); setEditData(sub); setShowEditModal(true); }} className="p-1 text-gray-600 hover:bg-gray-100 rounded" title="Edit"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => { setSelectedSubscription(sub); setShowRenewModal(true); }} className="p-1 text-green-600 hover:bg-green-50 rounded" title="Renew"><RefreshCw className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredSubscriptions.length === 0 && (<div className="text-center py-12"><CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-3" /><p className="text-gray-500">No subscriptions found</p></div>)}
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSubscriptions.map((sub) => (
            <div key={sub.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className={`p-4 ${sub.plan === 'Premium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : sub.plan === 'Standard' ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-gradient-to-r from-gray-500 to-gray-600'} text-white`}>
                <div className="flex items-center justify-between"><div><p className="text-sm opacity-90">{sub.plan} Plan</p><p className="text-2xl font-bold">₹{sub.amount.toLocaleString()}</p><p className="text-xs opacity-80">per year</p></div>{getPlanBadge(sub.plan)}</div>
              </div>
              <div className="p-4"><h3 className="font-semibold text-gray-800">{sub.schoolName}</h3><p className="text-xs text-gray-500 mt-1">{sub.email}</p><div className="flex items-center gap-2 mt-3"><Mail className="w-3 h-3 text-gray-400" /><span className="text-xs text-gray-600">{sub.email}</span></div><div className="flex items-center gap-2 mt-1"><Phone className="w-3 h-3 text-gray-400" /><span className="text-xs text-gray-600">{sub.phone}</span></div><div className="mt-3 pt-3 border-t"><div className="flex justify-between text-sm"><span className="text-gray-500">Valid Until</span><span className="font-medium">{format(new Date(sub.endDate), 'dd MMM yyyy')}</span></div><div className="flex justify-between text-sm mt-1"><span className="text-gray-500">Days Left</span><span className={`font-medium ${differenceInDays(new Date(sub.endDate), new Date()) <= 30 ? 'text-red-600' : 'text-green-600'}`}>{differenceInDays(new Date(sub.endDate), new Date())} days</span></div><div className="mt-3">{getStatusBadge(sub.status, sub.endDate)}</div><div className="flex gap-2 mt-4"><button onClick={() => handleViewDetails(sub)} className="flex-1 px-3 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200">Details</button><button onClick={() => { setSelectedSubscription(sub); setShowRenewModal(true); }} className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">Renew</button></div></div></div>
            </div>
          ))}
        </div>
      )}

      {/* Analytics View */}
      {viewMode === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"><h3 className="text-lg font-bold text-gray-800 mb-4">Plan Distribution</h3><ResponsiveContainer width="100%" height={250}><PieChart><Pie data={planDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">{planDistribution.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"><h3 className="text-lg font-bold text-gray-800 mb-4">Revenue by School</h3><ResponsiveContainer width="100%" height={250}><BarChart data={filteredSubscriptions.slice(0, 6).map(sub => ({ name: sub.schoolName.substring(0, 12), amount: sub.amount }))}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" angle={-45} textAnchor="end" height={80} /><YAxis /><Tooltip /><Bar dataKey="amount" fill="#4F46E5" name="Amount (₹)" /></BarChart></ResponsiveContainer></div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"><h3 className="text-lg font-bold text-gray-800 mb-4">Subscription Status</h3><ResponsiveContainer width="100%" height={250}><PieChart><Pie data={[{ name: 'Active', value: stats.active, color: '#10B981' }, { name: 'Expiring Soon', value: stats.expiringSoon, color: '#F59E0B' }]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value"><Cell fill="#10B981" /><Cell fill="#F59E0B" /></Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"><h3 className="text-lg font-bold text-gray-800 mb-4">Key Metrics</h3><div className="grid grid-cols-2 gap-4"><div className="text-center p-4 bg-indigo-50 rounded-xl"><p className="text-2xl font-bold text-indigo-600">{stats.renewalRate}%</p><p className="text-xs text-gray-500">Renewal Rate</p></div><div className="text-center p-4 bg-green-50 rounded-xl"><p className="text-2xl font-bold text-green-600">₹{stats.avgRevenue.toLocaleString()}</p><p className="text-xs text-gray-500">Avg. Revenue</p></div><div className="text-center p-4 bg-yellow-50 rounded-xl"><p className="text-2xl font-bold text-yellow-600">{stats.premium}</p><p className="text-xs text-gray-500">Premium Schools</p></div><div className="text-center p-4 bg-purple-50 rounded-xl"><p className="text-2xl font-bold text-purple-600">{stats.expiringSoon}</p><p className="text-xs text-gray-500">Need Attention</p></div></div></div>
        </div>
      )}

      {/* Details Modal - FIXED with all data */}
      <AnimatePresence>
        {showDetailsModal && selectedSubscription && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowDetailsModal(false)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">Subscription Details</h2>
                    <p className="text-sm text-indigo-200 mt-1">{selectedSubscription.schoolName}</p>
                  </div>
                  <button onClick={() => setShowDetailsModal(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(85vh-80px)]">
                {/* Status Banner */}
                <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Status</p>
                      {getStatusBadge(selectedSubscription.status, selectedSubscription.endDate)}
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Plan</p>
                      {getPlanBadge(selectedSubscription.plan)}
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Days Remaining</p>
                      <p className={`text-lg font-bold ${differenceInDays(new Date(selectedSubscription.endDate), new Date()) <= 30 ? 'text-red-600' : 'text-green-600'}`}>
                        {differenceInDays(new Date(selectedSubscription.endDate), new Date())} days
                      </p>
                    </div>
                  </div>
                </div>

                {/* School Information */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Building2 className="w-4 h-4 text-indigo-500" /> School Information</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div><p className="text-xs text-gray-500">School Name</p><p className="font-medium text-gray-800">{selectedSubscription.schoolName}</p></div>
                    <div><p className="text-xs text-gray-500">School ID</p><p className="font-medium text-gray-800">{selectedSubscription.schoolId || 'N/A'}</p></div>
                    <div><p className="text-xs text-gray-500">Email</p><p className="text-sm text-gray-700 break-all">{selectedSubscription.email || 'N/A'}</p></div>
                    <div><p className="text-xs text-gray-500">Phone</p><p className="text-sm text-gray-700">{selectedSubscription.phone || 'N/A'}</p></div>
                  </div>
                </div>

                {/* Subscription Details */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><CreditCard className="w-4 h-4 text-green-500" /> Subscription Details</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div><p className="text-xs text-gray-500">Plan</p><p className="font-medium text-gray-800">{selectedSubscription.plan}</p></div>
                    <div><p className="text-xs text-gray-500">Amount</p><p className="font-medium text-gray-800">₹{selectedSubscription.amount.toLocaleString()}</p></div>
                    <div><p className="text-xs text-gray-500">Start Date</p><p className="text-sm text-gray-700">{format(new Date(selectedSubscription.startDate), 'PPP')}</p></div>
                    <div><p className="text-xs text-gray-500">End Date</p><p className="text-sm text-gray-700">{format(new Date(selectedSubscription.endDate), 'PPP')}</p></div>
                    <div><p className="text-xs text-gray-500">Payment Method</p><p className="text-sm text-gray-700">{selectedSubscription.paymentMethod}</p></div>
                    <div><p className="text-xs text-gray-500">Auto Renew</p><p className="text-sm text-gray-700">{selectedSubscription.autoRenew ? 'Yes' : 'No'}</p></div>
                    <div><p className="text-xs text-gray-500">Last Payment</p><p className="text-sm text-gray-700">{format(new Date(selectedSubscription.lastPayment), 'PPP')}</p></div>
                  </div>
                </div>

                {/* Features */}
                {selectedSubscription.features && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> Features Included</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedSubscription.features.map((feature, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">{feature}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Usage Statistics */}
                {selectedSubscription.users && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500" /> Usage Statistics</h3>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div><p className="text-xs text-gray-500">Active Users</p><p className="text-lg font-bold text-gray-800">{selectedSubscription.users}</p></div>
                        <div><p className="text-xs text-gray-500">Storage Used</p><p className="text-lg font-bold text-gray-800">{selectedSubscription.usage}%</p></div>
                      </div>
                      <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1"><span>Storage</span><span>{selectedSubscription.usage}%</span></div>
                        <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${selectedSubscription.usage}%` }} /></div>
                      </div>
                      <div><p className="text-xs text-gray-500">Last Login</p><p className="text-sm text-gray-700">{format(new Date(selectedSubscription.lastLogin), 'PPP')}</p></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 p-6 border-t border-gray-100 bg-gray-50">
                <button onClick={() => setShowDetailsModal(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">Close</button>
                <button onClick={() => { setShowDetailsModal(false); setShowRenewModal(true); }} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">Renew Subscription</button>
                <button onClick={() => { setShowDetailsModal(false); setSelectedSubscription(selectedSubscription); setEditData(selectedSubscription); setShowEditModal(true); }} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">Edit Plan</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && selectedSubscription && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowEditModal(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="p-6"><h3 className="text-lg font-bold mb-2">Edit Subscription</h3><p className="text-sm text-gray-600 mb-4">Update subscription for {selectedSubscription.schoolName}</p>
              <div className="space-y-4"><div><label className="block text-sm font-medium mb-1">Plan</label><select value={editData.plan} onChange={(e) => setEditData({...editData, plan: e.target.value})} className="w-full p-2 border rounded-lg"><option>Basic</option><option>Standard</option><option>Premium</option></select></div>
              <div><label className="block text-sm font-medium mb-1">Amount (₹)</label><input type="number" value={editData.amount} onChange={(e) => setEditData({...editData, amount: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-medium mb-1">End Date</label><input type="date" value={editData.endDate} onChange={(e) => setEditData({...editData, endDate: e.target.value})} className="w-full p-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-medium mb-1">Status</label><select value={editData.status} onChange={(e) => setEditData({...editData, status: e.target.value})} className="w-full p-2 border rounded-lg"><option value="active">Active</option><option value="expiring_soon">Expiring Soon</option><option value="expired">Expired</option></select></div></div>
              <div className="flex gap-3 mt-6"><button onClick={() => setShowEditModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button><button onClick={handleUpdateSubscription} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg">Update</button></div></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Renew Modal */}
      <AnimatePresence>
        {showRenewModal && selectedSubscription && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowRenewModal(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="p-6"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"><RefreshCw className="w-5 h-5 text-green-600" /></div><h3 className="text-lg font-bold">Renew Subscription</h3></div>
              <p className="text-sm text-gray-600 mb-4">Renew subscription for <span className="font-medium">{selectedSubscription.schoolName}</span></p>
              <div className="bg-gray-50 p-3 rounded-lg mb-4"><div className="flex justify-between"><span className="text-sm">Current Plan</span><span className="font-medium">{selectedSubscription.plan}</span></div><div className="flex justify-between mt-1"><span className="text-sm">Current Amount</span><span className="font-medium">₹{selectedSubscription.amount}</span></div><div className="flex justify-between mt-1"><span className="text-sm">Expires On</span><span className="font-medium text-red-600">{format(new Date(selectedSubscription.endDate), 'dd MMM yyyy')}</span></div></div>
              <select value={renewData.duration} onChange={(e) => setRenewData({duration: e.target.value})} className="w-full p-3 border rounded-lg mb-4"><option value="6months">6 Months - ₹{Math.floor(selectedSubscription.amount / 2)}</option><option value="1year">1 Year - ₹{selectedSubscription.amount}</option></select>
              <div className="flex gap-3"><button onClick={() => setShowRenewModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button><button onClick={handleRenewSubscription} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg">Renew Now</button></div></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Loading State */}
      {(loading || refreshing) && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-indigo-500" />
          <span className="text-sm text-gray-600">Syncing...</span>
        </div>
      )}
    </div>
  );
};

export default Subscriptions;