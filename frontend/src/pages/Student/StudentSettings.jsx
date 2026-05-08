import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  User, Bell, Lock, Globe, Moon, Sun, Volume2, VolumeX,
  Mail, Phone, Eye, EyeOff, Save, X, Edit2, Check,
  Shield, Smartphone, Laptop, Tablet, Wifi, Bluetooth,
  Download, Upload, Trash2, AlertTriangle, Heart,
  FileText, Printer, Share2, QrCode, Fingerprint,
  Key, MessageSquare, MailOpen, Camera, MapPin,
  CreditCard, Calendar, Clock, Award, Star, Trophy
} from 'lucide-react';
import toast from 'react-hot-toast';

const StudentSettings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Load saved data from localStorage on mount
  useEffect(() => {
    // Load Profile Settings
    const savedProfile = localStorage.getItem('student_profile_settings');
    if (savedProfile) {
      setProfileSettings(JSON.parse(savedProfile));
      setTempProfile(JSON.parse(savedProfile));
    }
    
    // Load Notification Settings
    const savedNotifications = localStorage.getItem('student_notification_settings');
    if (savedNotifications) {
      setNotificationSettings(JSON.parse(savedNotifications));
    }
    
    // Load Privacy Settings
    const savedPrivacy = localStorage.getItem('student_privacy_settings');
    if (savedPrivacy) {
      setPrivacySettings(JSON.parse(savedPrivacy));
    }
    
    // Load Appearance Settings
    const savedAppearance = localStorage.getItem('student_appearance_settings');
    if (savedAppearance) {
      setAppearanceSettings(JSON.parse(savedAppearance));
      // Apply dark mode if saved
      if (JSON.parse(savedAppearance).darkMode) {
        document.documentElement.classList.add('dark');
      }
    }
    
    // Load Security Settings
    const savedSecurity = localStorage.getItem('student_security_settings');
    if (savedSecurity) {
      setSecuritySettings(JSON.parse(savedSecurity));
    }
    
    // Load Language Settings
    const savedLanguage = localStorage.getItem('student_language_settings');
    if (savedLanguage) {
      setLanguageSettings(JSON.parse(savedLanguage));
    }
    
    // Load Download Settings
    const savedDownloads = localStorage.getItem('student_download_settings');
    if (savedDownloads) {
      setDownloadSettings(JSON.parse(savedDownloads));
    }
  }, []);
  
  // Profile Settings
  const [profileSettings, setProfileSettings] = useState({
    fullName: 'Alex Johnson',
    email: 'alex.johnson@school.com',
    phone: '+91 98765 43210',
    alternatePhone: '+91 98765 43211',
    dateOfBirth: '2010-05-15',
    gender: 'Male',
    bloodGroup: 'O+',
    address: 'Sector 15, Gurgaon, Haryana - 122001',
    bio: 'A dedicated student passionate about mathematics and computer science.'
  });
  
  const [tempProfile, setTempProfile] = useState(profileSettings);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    homeworkReminders: true,
    examReminders: true,
    attendanceAlerts: true,
    resultUpdates: true,
    eventUpdates: true,
    parentMeetingReminders: true,
    newsletter: false,
    promotionalEmails: false
  });
  
  // Privacy Settings
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmail: true,
    showPhone: true,
    showAttendance: true,
    showResults: true,
    allowMessages: true,
    allowFriendRequests: true,
    dataSharing: false
  });
  
  // Appearance Settings
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: 'light',
    fontSize: 'medium',
    compactView: false,
    animations: true,
    darkMode: false,
    sidebarCollapsed: false
  });
  
  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    deviceManagement: true,
    sessionTimeout: '30',
    passwordLastChanged: '2024-01-15'
  });
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  // Language Settings
  const [languageSettings, setLanguageSettings] = useState({
    language: 'english',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    timezone: 'Asia/Kolkata'
  });
  
  // Download Settings
  const [downloadSettings, setDownloadSettings] = useState({
    downloadQuality: 'high',
    autoDownload: false,
    downloadLocation: '/downloads'
  });
  
  // Download History
  const [downloadHistory, setDownloadHistory] = useState([
    { id: 1, title: 'Mathematics - Chapter 8', date: '2024-03-15', type: 'PDF' },
    { id: 2, title: 'Science - Physics Notes', date: '2024-03-14', type: 'PDF' },
    { id: 3, title: 'English Grammar Guide', date: '2024-03-12', type: 'PDF' }
  ]);
  
  const languages = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'Hindi' },
    { value: 'french', label: 'French' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'german', label: 'German' }
  ];
  
  const dateFormats = [
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
  ];
  
  const timeFormats = [
    { value: '12h', label: '12 Hour' },
    { value: '24h', label: '24 Hour' }
  ];
  
  const fontSizeOptions = [
    { value: 'small', label: 'Small', class: 'text-sm' },
    { value: 'medium', label: 'Medium', class: 'text-base' },
    { value: 'large', label: 'Large', class: 'text-lg' }
  ];
  
  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'downloads', label: 'Downloads', icon: Download }
  ];
  
  const handleProfileSave = () => {
    setIsLoading(true);
    setTimeout(() => {
      setProfileSettings(tempProfile);
      localStorage.setItem('student_profile_settings', JSON.stringify(tempProfile));
      setIsEditingProfile(false);
      setIsLoading(false);
      toast.success('Profile updated successfully!');
    }, 500);
  };
  
  const handleProfileCancel = () => {
    setTempProfile(profileSettings);
    setIsEditingProfile(false);
    toast.info('Changes discarded');
  };
  
  const handleNotificationToggle = (key) => {
    const newSettings = { ...notificationSettings, [key]: !notificationSettings[key] };
    setNotificationSettings(newSettings);
    localStorage.setItem('student_notification_settings', JSON.stringify(newSettings));
    toast.success(`${key.replace(/([A-Z])/g, ' $1').trim()} ${!notificationSettings[key] ? 'enabled' : 'disabled'}`);
  };
  
  const handlePrivacyChange = (key, value) => {
    const newSettings = { ...privacySettings, [key]: value };
    setPrivacySettings(newSettings);
    localStorage.setItem('student_privacy_settings', JSON.stringify(newSettings));
    toast.success('Privacy settings updated');
  };
  
  const handleAppearanceChange = (key, value) => {
    const newSettings = { ...appearanceSettings, [key]: value };
    setAppearanceSettings(newSettings);
    localStorage.setItem('student_appearance_settings', JSON.stringify(newSettings));
    
    if (key === 'darkMode') {
      if (value) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      toast.success(value ? 'Dark mode enabled' : 'Light mode enabled');
    } else {
      toast.success('Appearance settings updated');
    }
  };
  
  const handleLanguageChange = (key, value) => {
    const newSettings = { ...languageSettings, [key]: value };
    setLanguageSettings(newSettings);
    localStorage.setItem('student_language_settings', JSON.stringify(newSettings));
    toast.success('Language settings updated');
  };
  
  const handleSecurityToggle = (key) => {
    const newSettings = { ...securitySettings, [key]: !securitySettings[key] };
    setSecuritySettings(newSettings);
    localStorage.setItem('student_security_settings', JSON.stringify(newSettings));
    toast.success(`${key.replace(/([A-Z])/g, ' $1').trim()} ${!securitySettings[key] ? 'enabled' : 'disabled'}`);
  };
  
  const handleSecuritySelect = (key, value) => {
    const newSettings = { ...securitySettings, [key]: value };
    setSecuritySettings(newSettings);
    localStorage.setItem('student_security_settings', JSON.stringify(newSettings));
    toast.success('Security settings updated');
  };
  
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const newSecuritySettings = { ...securitySettings, passwordLastChanged: new Date().toISOString().split('T')[0] };
      setSecuritySettings(newSecuritySettings);
      localStorage.setItem('student_security_settings', JSON.stringify(newSecuritySettings));
      toast.success('Password changed successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
      setIsLoading(false);
    }, 1000);
  };
  
  const handleDeleteAccount = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Clear all stored settings
      localStorage.removeItem('student_profile_settings');
      localStorage.removeItem('student_notification_settings');
      localStorage.removeItem('student_privacy_settings');
      localStorage.removeItem('student_appearance_settings');
      localStorage.removeItem('student_security_settings');
      localStorage.removeItem('student_language_settings');
      localStorage.removeItem('student_download_settings');
      localStorage.removeItem('studentData');
      localStorage.removeItem('studentToken');
      
      toast.success('Account deactivated. Redirecting...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }, 1000);
  };
  
  const handleExportData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const exportData = {
        profile: profileSettings,
        notifications: notificationSettings,
        privacy: privacySettings,
        appearance: appearanceSettings,
        security: securitySettings,
        language: languageSettings,
        downloads: downloadSettings,
        downloadHistory: downloadHistory,
        exportDate: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = `student_data_${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      
      toast.success('Data exported successfully');
      setIsLoading(false);
    }, 1000);
  };
  
  const handleDownloadQualityChange = (value) => {
    const newSettings = { ...downloadSettings, downloadQuality: value };
    setDownloadSettings(newSettings);
    localStorage.setItem('student_download_settings', JSON.stringify(newSettings));
    toast.success('Download quality updated');
  };
  
  const handleAutoDownloadToggle = () => {
    const newSettings = { ...downloadSettings, autoDownload: !downloadSettings.autoDownload };
    setDownloadSettings(newSettings);
    localStorage.setItem('student_download_settings', JSON.stringify(newSettings));
    toast.success(`Auto download ${!downloadSettings.autoDownload ? 'enabled' : 'disabled'}`);
  };
  
  const handleDownloadLocationChange = (value) => {
    const newSettings = { ...downloadSettings, downloadLocation: value };
    setDownloadSettings(newSettings);
    localStorage.setItem('student_download_settings', JSON.stringify(newSettings));
    toast.success('Download location updated');
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your account preferences and settings</p>
        </div>
        <button
          onClick={handleExportData}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50"
        >
          <Download className="w-4 h-4" /> Export Data
        </button>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-100 overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Profile Settings */}
        {activeTab === 'profile' && (
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">Profile Information</h2>
              {!isEditingProfile ? (
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                >
                  <Edit2 className="w-4 h-4" /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleProfileCancel}
                    className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProfileSave}
                    disabled={isLoading}
                    className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {isLoading ? 'Saving...' : 'Save'}
                  </button>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Full Name</label>
                {isEditingProfile ? (
                  <input
                    type="text"
                    value={tempProfile.fullName}
                    onChange={(e) => setTempProfile({ ...tempProfile, fullName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800">{profileSettings.fullName}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Email Address</label>
                {isEditingProfile ? (
                  <input
                    type="email"
                    value={tempProfile.email}
                    onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800">{profileSettings.email}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Phone Number</label>
                {isEditingProfile ? (
                  <input
                    type="tel"
                    value={tempProfile.phone}
                    onChange={(e) => setTempProfile({ ...tempProfile, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800">{profileSettings.phone}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Alternate Phone</label>
                {isEditingProfile ? (
                  <input
                    type="tel"
                    value={tempProfile.alternatePhone}
                    onChange={(e) => setTempProfile({ ...tempProfile, alternatePhone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800">{profileSettings.alternatePhone}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                {isEditingProfile ? (
                  <input
                    type="date"
                    value={tempProfile.dateOfBirth}
                    onChange={(e) => setTempProfile({ ...tempProfile, dateOfBirth: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800">{new Date(profileSettings.dateOfBirth).toLocaleDateString()}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Gender</label>
                {isEditingProfile ? (
                  <select
                    value={tempProfile.gender}
                    onChange={(e) => setTempProfile({ ...tempProfile, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className="text-gray-800">{profileSettings.gender}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Blood Group</label>
                {isEditingProfile ? (
                  <select
                    value={tempProfile.bloodGroup}
                    onChange={(e) => setTempProfile({ ...tempProfile, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                ) : (
                  <p className="text-gray-800">{profileSettings.bloodGroup}</p>
                )}
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-500">Address</label>
                {isEditingProfile ? (
                  <textarea
                    value={tempProfile.address}
                    onChange={(e) => setTempProfile({ ...tempProfile, address: e.target.value })}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800">{profileSettings.address}</p>
                )}
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-500">Bio</label>
                {isEditingProfile ? (
                  <textarea
                    value={tempProfile.bio}
                    onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-gray-600">{profileSettings.bio}</p>
                )}
              </div>
            </div>
          </div>
        )}
        
        {/* Notification Settings */}
        {activeTab === 'notifications' && (
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Notification Preferences</h2>
            <div className="space-y-4">
              {Object.entries(notificationSettings).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-gray-800 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-sm text-gray-500">
                      Receive {key.replace(/([A-Z])/g, ' $1').toLowerCase().trim()} notifications
                    </p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle(key)}
                    className={`relative w-12 h-6 rounded-full transition-all ${
                      value ? 'bg-indigo-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                        value ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Security Settings */}
        {activeTab === 'security' && (
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Security Settings</h2>
            
            {/* Password Change */}
            <div className="border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-medium text-gray-800">Password</p>
                  <p className="text-sm text-gray-500">Last changed: {securitySettings.passwordLastChanged}</p>
                </div>
                <button
                  onClick={() => setShowPasswordForm(!showPasswordForm)}
                  className="px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg"
                >
                  Change Password
                </button>
              </div>
              
              {showPasswordForm && (
                <form onSubmit={handlePasswordChange} className="space-y-4 mt-4 pt-4 border-t border-gray-100">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPasswordForm(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                    >
                      Update Password
                    </button>
                  </div>
                </form>
              )}
            </div>
            
            {/* Security Options */}
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                </div>
                <button
                  onClick={() => handleSecurityToggle('twoFactorAuth')}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    securitySettings.twoFactorAuth ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      securitySettings.twoFactorAuth ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Login Alerts</p>
                  <p className="text-sm text-gray-500">Get notified when someone logs into your account</p>
                </div>
                <button
                  onClick={() => handleSecurityToggle('loginAlerts')}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    securitySettings.loginAlerts ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      securitySettings.loginAlerts ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Device Management</p>
                  <p className="text-sm text-gray-500">Manage devices that have access to your account</p>
                </div>
                <button
                  onClick={() => handleSecurityToggle('deviceManagement')}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    securitySettings.deviceManagement ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      securitySettings.deviceManagement ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Session Timeout</p>
                  <p className="text-sm text-gray-500">Automatically log out after inactivity</p>
                </div>
                <select
                  value={securitySettings.sessionTimeout}
                  onChange={(e) => handleSecuritySelect('sessionTimeout', e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                </select>
              </div>
            </div>
            
            {/* Delete Account */}
            <div className="border-t border-gray-200 pt-6">
              <div className="bg-red-50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-800">Delete Account</p>
                    <p className="text-sm text-red-600 mt-1">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Privacy Settings */}
        {activeTab === 'privacy' && (
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Privacy Settings</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Profile Visibility</p>
                  <p className="text-sm text-gray-500">Who can see your profile</p>
                </div>
                <select
                  value={privacySettings.profileVisibility}
                  onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="public">Public</option>
                  <option value="school">School Only</option>
                  <option value="friends">Friends Only</option>
                  <option value="private">Private</option>
                </select>
              </div>
              
              {Object.entries(privacySettings).filter(([key]) => key !== 'profileVisibility').map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-gray-800 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {key === 'showEmail' && 'Display your email on your profile'}
                      {key === 'showPhone' && 'Display your phone number on your profile'}
                      {key === 'showAttendance' && 'Allow others to view your attendance'}
                      {key === 'showResults' && 'Allow others to view your results'}
                      {key === 'allowMessages' && 'Allow other students to message you'}
                      {key === 'allowFriendRequests' && 'Allow other students to send friend requests'}
                      {key === 'dataSharing' && 'Share data for personalized recommendations'}
                    </p>
                  </div>
                  <button
                    onClick={() => handlePrivacyChange(key, !value)}
                    className={`relative w-12 h-6 rounded-full transition-all ${
                      value ? 'bg-indigo-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                        value ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Appearance Settings */}
        {activeTab === 'appearance' && (
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Appearance</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Theme</p>
                  <p className="text-sm text-gray-500">Choose your preferred theme</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAppearanceChange('darkMode', false)}
                    className={`p-2 rounded-lg border ${
                      !appearanceSettings.darkMode ? 'bg-indigo-50 border-indigo-500' : 'border-gray-300'
                    }`}
                  >
                    <Sun className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleAppearanceChange('darkMode', true)}
                    className={`p-2 rounded-lg border ${
                      appearanceSettings.darkMode ? 'bg-indigo-50 border-indigo-500' : 'border-gray-300'
                    }`}
                  >
                    <Moon className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Font Size</p>
                  <p className="text-sm text-gray-500">Adjust text size for better readability</p>
                </div>
                <div className="flex gap-2">
                  {fontSizeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAppearanceChange('fontSize', option.value)}
                      className={`px-3 py-1 rounded-lg border ${
                        appearanceSettings.fontSize === option.value
                          ? 'bg-indigo-50 border-indigo-500'
                          : 'border-gray-300'
                      }`}
                    >
                      <span className={option.class}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Compact View</p>
                  <p className="text-sm text-gray-500">Reduce spacing between elements</p>
                </div>
                <button
                  onClick={() => handleAppearanceChange('compactView', !appearanceSettings.compactView)}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    appearanceSettings.compactView ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      appearanceSettings.compactView ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Animations</p>
                  <p className="text-sm text-gray-500">Enable smooth animations throughout the app</p>
                </div>
                <button
                  onClick={() => handleAppearanceChange('animations', !appearanceSettings.animations)}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    appearanceSettings.animations ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      appearanceSettings.animations ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Language Settings */}
        {activeTab === 'language' && (
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Language & Region</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Language</p>
                  <p className="text-sm text-gray-500">Choose your preferred language</p>
                </div>
                <select
                  value={languageSettings.language}
                  onChange={(e) => handleLanguageChange('language', e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  {languages.map((lang) => (
                    <option key={lang.value} value={lang.value}>{lang.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Date Format</p>
                  <p className="text-sm text-gray-500">Choose how dates are displayed</p>
                </div>
                <select
                  value={languageSettings.dateFormat}
                  onChange={(e) => handleLanguageChange('dateFormat', e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  {dateFormats.map((format) => (
                    <option key={format.value} value={format.value}>{format.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Time Format</p>
                  <p className="text-sm text-gray-500">Choose 12-hour or 24-hour format</p>
                </div>
                <select
                  value={languageSettings.timeFormat}
                  onChange={(e) => handleLanguageChange('timeFormat', e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  {timeFormats.map((format) => (
                    <option key={format.value} value={format.value}>{format.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Timezone</p>
                  <p className="text-sm text-gray-500">Your current timezone</p>
                </div>
                <select
                  value={languageSettings.timezone}
                  onChange={(e) => handleLanguageChange('timezone', e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New York (EST)</option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                  <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                  <option value="Asia/Singapore">Asia/Singapore (SGT)</option>
                </select>
              </div>
            </div>
          </div>
        )}
        
        {/* Download Settings */}
        {activeTab === 'downloads' && (
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Download Settings</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Download Quality</p>
                  <p className="text-sm text-gray-500">Choose quality for downloaded materials</p>
                </div>
                <select
                  value={downloadSettings.downloadQuality}
                  onChange={(e) => handleDownloadQualityChange(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="high">High Quality</option>
                  <option value="medium">Medium Quality</option>
                  <option value="low">Low Quality</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Auto Download</p>
                  <p className="text-sm text-gray-500">Automatically download new materials</p>
                </div>
                <button
                  onClick={handleAutoDownloadToggle}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    downloadSettings.autoDownload ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      downloadSettings.autoDownload ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">Download Location</p>
                  <p className="text-sm text-gray-500">Where to save downloaded files</p>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={downloadSettings.downloadLocation}
                    onChange={(e) => handleDownloadLocationChange(e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 w-40"
                  />
                  <button className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200">
                    Browse
                  </button>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-medium text-gray-800 mb-3">Download History</h3>
              <div className="space-y-2">
                {downloadHistory.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{item.title}</p>
                        <p className="text-xs text-gray-500">Downloaded on {new Date(item.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <button className="text-indigo-600 text-sm hover:underline">Open</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4 rounded-t-2xl">
              <h3 className="text-lg font-bold text-white">Delete Account</h3>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-8 h-8 text-red-500" />
                <p className="text-gray-700">Are you sure you want to delete your account? This action cannot be undone.</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentSettings;