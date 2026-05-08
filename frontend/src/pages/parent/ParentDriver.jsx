import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, Calendar, Award, Settings, Edit2, Save, X,
  Camera, Star, Trophy, Clock, CheckCircle, Download, Printer, Share2, 
  Loader2, Bus, CreditCard, FileText, HeartPulse, Shield, Briefcase, 
} from 'lucide-react';
import toast from 'react-hot-toast';

const DriverProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [profileImage, setProfileImage] = useState(null);

  const [profileData, setProfileData] = useState({
    // Personal Information
    name: 'Rajesh Kumar',
    email: 'rajesh.driver@school.com',
    phone: '+91 98765 43210',
    alternatePhone: '+91 98765 43211',
    dateOfBirth: '1985-08-20',
    gender: 'Male',
    bloodGroup: 'B+',
    address: 'Golgadda, Gorakhpur, UP - 273001',
    city: 'Gorakhpur',
    state: 'Uttar Pradesh',
    pincode: '273001',
    
    // Professional Information
    driverId: 'DRV-2024-089',
    licenseNo: 'UP53 20100045678',
    licenseExpiry: '2030-12-31',
    experience: '12 Years',
    joiningDate: '2022-05-10',
    driverType: 'Permanent',
    rating: '4.8',
    
    // Vehicle Information
    assignedBus: 'Bus No. 12 (UP53 AT 5566)',
    route: 'Route A - Civil Lines to Buddha Institute',
    shift: 'Morning/Evening',
    
    // Health & Emergency
    height: '172 cm',
    weight: '70 kg',
    vision: 'Normal (With Glasses)',
    medicalConditions: 'None',
    emergencyName: 'Sunita Devi',
    emergencyRelation: 'Wife',
    emergencyPhone: '+91 88776 55443',
    
    // Bio & Skills
    bio: 'Experienced heavy vehicle driver with a clean driving record. Specialized in student transport and safety protocols. Well-versed with Gorakhpur city routes.',
    achievements: [
      'Safe Driver Award 2025',
      'Zero Accident Record',
      'Best Punctuality Award',
      'First Aid Certified'
    ],
    languages: ['Hindi', 'Bhojpuri', 'English']
  });

  const [tempData, setTempData] = useState(profileData);

  const handleEdit = () => {
    setTempData(profileData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => {
      setProfileData(tempData);
      setIsEditing(false);
      setIsLoading(false);
      toast.success('Driver profile updated!');
    }, 1000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempData(prev => ({ ...prev, [name]: value }));
  };

  const tabs = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'professional', label: 'Professional', icon: Briefcase },
    { id: 'vehicle', label: 'Vehicle & Route', icon: Bus },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'health', label: 'Health & Safety', icon: HeartPulse }
  ];

  return (
    <div className="max-w-6xl mx-auto  space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Driver Details</h1>
          <p className="text-lg text-gray-500">Manage driver profile and professional records</p>
        </div>
        <div className="flex gap-3">
          {!isEditing ? (
            <button onClick={handleEdit} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
              <Edit2 className="w-4 h-4" /> Edit Profile
            </button>
          ) : (
            <>
              <button onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      {/* Profile Banner Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-blue-600 p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative group">
              <div className="w-32 h-32 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/30 overflow-hidden">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-white text-4xl font-bold">{profileData.name.charAt(0)}</div>
                )}
              </div>
              <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-full shadow-lg text-blue-600 hover:scale-110 transition-transform">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left text-white">
              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <h2 className="text-3xl font-bold">{profileData.name}</h2>
                <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-xs font-medium">Active</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-blue-100">
                <div className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> ID: {profileData.driverId}</div>
                <div className="flex items-center gap-2"><Shield className="w-4 h-4" /> License: {profileData.licenseNo}</div>
                <div className="flex items-center gap-2 text-yellow-300"><Star className="w-4 h-4 fill-current" /> {profileData.rating} Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto border-b border-gray-100">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                activeTab === tab.id ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-8">
          {activeTab === 'personal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2"><User className="w-5 h-5 text-blue-600" /> Basic Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase">Full Name</label>
                    {isEditing ? <input name="name" value={tempData.name} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" /> : <p className="font-medium text-gray-700">{profileData.name}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase">Date of Birth</label>
                    {isEditing ? <input type="date" name="dateOfBirth" value={tempData.dateOfBirth} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" /> : <p className="font-medium text-gray-700">{profileData.dateOfBirth}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase">Phone</label>
                    {isEditing ? <input name="phone" value={tempData.phone} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" /> : <p className="font-medium text-gray-700">{profileData.phone}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase">Blood Group</label>
                    <p className="font-medium text-gray-700">{profileData.bloodGroup}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2"><MapPin className="w-5 h-5 text-blue-600" /> Current Address</h3>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-gray-600 leading-relaxed">{profileData.address}</p>
                  <p className="text-gray-600">{profileData.city}, {profileData.state} - {profileData.pincode}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'professional' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <label className="text-xs font-bold text-blue-600 uppercase">Driving License</label>
                <p className="text-lg font-bold text-gray-800 mt-1">{profileData.licenseNo}</p>
                <p className="text-xs text-gray-500">Expires on: {profileData.licenseExpiry}</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <label className="text-xs font-bold text-emerald-600 uppercase">Work Experience</label>
                <p className="text-lg font-bold text-gray-800 mt-1">{profileData.experience}</p>
                <p className="text-xs text-gray-500">Joined: {profileData.joiningDate}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                <label className="text-xs font-bold text-purple-600 uppercase">Employment Type</label>
                <p className="text-lg font-bold text-gray-800 mt-1">{profileData.driverType}</p>
                <p className="text-xs text-gray-500">ID: {profileData.driverId}</p>
              </div>
            </div>
          )}

          {activeTab === 'vehicle' && (
            <div className="space-y-6">
               <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <div className="p-3 bg-white rounded-xl shadow-sm"><Bus className="w-8 h-8 text-blue-600" /></div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800">{profileData.assignedBus}</h4>
                    <p className="text-gray-600">{profileData.route}</p>
                    <div className="flex gap-4 mt-3">
                      <span className="flex items-center gap-1 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full"><Clock className="w-3 h-3" /> {profileData.shift}</span>
                      <span className="flex items-center gap-1 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full"><CheckCircle className="w-3 h-3" /> Vehicle Fit</span>
                    </div>
                  </div>
               </div>
            </div>
          )}
          
          {/* Default state for other tabs */}
          {['documents', 'health'].includes(activeTab) && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Document verification and health records are encrypted and secure.</p>
              <button className="mt-4 text-blue-600 font-medium hover:underline">View Uploaded Scans</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;