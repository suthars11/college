import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import {
  Heart, Activity, Droplet, Ruler, Weight,
   Brain, Shield, AlertTriangle, CheckCircle,
  XCircle, Calendar, Clock, User, Phone, Mail,
  MapPin, Download, Printer, FileText, Plus,
  Search, Filter, ChevronRight, ChevronDown,
  Loader2, RefreshCw, TrendingUp, TrendingDown,
  Award, Star, Info, Settings, Bell, ShieldCheck,
  Stethoscope, Syringe, Pill, Thermometer,
  HeartPulse, Bone, Microscope, ClipboardList,
  CalendarDays, BadgeCheck, AlertOctagon,
  Ambulance, Hospital, UserCircle, Upload,
  Camera, Trash2, Edit, Share2, Eye
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchStudentHealthCheckup, applyForHealthCheckup } from '../../features/student/studentSlice';

const StudentHealthCheckup = () => {
//   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { healthData, loading } = useSelector((state) => state.student || { healthData: null, loading: {} });
  const { user } = useSelector((state) => state.auth || { user: null });

  // State management
  const [activeTab, setActiveTab] = useState('overview');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form state for applying checkup
  const [checkupForm, setCheckupForm] = useState({
    reason: '',
    preferredDate: '',
    preferredTime: '',
    symptoms: [],
    additionalNotes: '',
    emergencyContact: '',
    emergencyPhone: '',
    previousIssues: '',
    allergies: ''
  });

  const [symptomsList, setSymptomsList] = useState([]);
  const [newSymptom, setNewSymptom] = useState('');

  // Mock Health Data
  const mockHealthData = {
    studentInfo: {
      id: 1,
      name: user?.name || 'John Doe',
      rollNumber: user?.rollNumber || '2024001',
      class: user?.class || '12th Grade',
      section: user?.section || 'A',
      dateOfBirth: '2006-05-15',
      bloodGroup: 'O+',
      height: '172 cm',
      weight: '68 kg',
      bmi: 23.0,
      bmiStatus: 'Normal',
      allergies: ['Pollen', 'Dust'],
      chronicConditions: ['Mild Asthma'],
      emergencyContact: 'Jane Doe',
      emergencyPhone: '+1234567890',
      insuranceProvider: 'HealthCare Plus',
      insuranceNumber: 'INS-2024-001234'
    },
    vitals: {
      bloodPressure: '120/80',
      heartRate: 72,
      temperature: 98.6,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      bloodSugar: 92,
      lastChecked: '2024-03-15'
    },
    immunizations: [
      { id: 1, name: 'Hepatitis B', date: '2023-01-10', status: 'Completed', nextDue: null },
      { id: 2, name: 'MMR', date: '2023-02-15', status: 'Completed', nextDue: null },
      { id: 3, name: 'DTaP', date: '2023-03-20', status: 'Completed', nextDue: '2029-03-20' },
      { id: 4, name: 'HPV', date: '2023-04-25', status: 'In Progress', nextDue: '2024-04-25' },
      { id: 5, name: 'Flu Shot', date: '2023-10-15', status: 'Completed', nextDue: '2024-10-15' }
    ],
    healthCheckups: [
      {
        id: 1,
        date: '2024-02-15',
        type: 'Annual Physical',
        doctor: 'Dr. Sarah Johnson',
        findings: 'Normal, healthy condition',
        recommendations: 'Continue regular exercise',
        reports: ['blood_test.pdf', 'vision_test.pdf'],
        status: 'Completed'
      },
      {
        id: 2,
        date: '2024-01-10',
        type: 'Dental Checkup',
        doctor: 'Dr. Michael Chen',
        findings: 'Minor cavity detected',
        recommendations: 'Fluoride treatment recommended',
        reports: ['dental_xray.pdf'],
        status: 'Completed'
      },
      {
        id: 3,
        date: '2024-03-01',
        type: 'Eye Examination',
        doctor: 'Dr. Emily Watson',
        findings: 'Vision slightly decreased',
        recommendations: 'Glasses prescribed',
        reports: ['eye_prescription.pdf'],
        status: 'Completed'
      }
    ],
    upcomingAppointments: [
      {
        id: 1,
        date: '2024-04-10',
        time: '10:00 AM',
        type: 'Dental Follow-up',
        doctor: 'Dr. Michael Chen',
        location: 'Dental Clinic Room 3',
        status: 'Scheduled'
      },
      {
        id: 2,
        date: '2024-04-20',
        time: '2:30 PM',
        type: 'Vaccination',
        doctor: 'Nurse Lisa Wong',
        location: 'Health Center',
        status: 'Scheduled'
      }
    ],
    healthMetrics: [
      { date: '2024-01', weight: 67, bmi: 22.8, bpSystolic: 118, bpDiastolic: 78 },
      { date: '2024-02', weight: 68, bmi: 23.0, bpSystolic: 120, bpDiastolic: 80 },
      { date: '2024-03', weight: 68.5, bmi: 23.2, bpSystolic: 122, bpDiastolic: 82 }
    ],
    healthTips: [
      { id: 1, title: 'Stay Hydrated', description: 'Drink at least 8 glasses of water daily', icon: 'Droplet' },
      { id: 2, title: 'Regular Exercise', description: '30 minutes of physical activity recommended', icon: 'Activity' },
      { id: 3, title: 'Balanced Diet', description: 'Include fruits and vegetables in meals', icon: 'Apple' }
    ],
    pendingApplications: [
      {
        id: 1,
        date: '2024-03-20',
        reason: 'Sports Physical',
        status: 'Pending',
        preferredDate: '2024-04-05',
        symptoms: ['None']
      }
    ]
  };

  const data = healthData && Object.keys(healthData).length > 0 ? healthData : mockHealthData;

  useEffect(() => {
    dispatch(fetchStudentHealthCheckup());
  }, [dispatch]);

  const addSymptom = () => {
    if (newSymptom.trim()) {
      setSymptomsList([...symptomsList, newSymptom.trim()]);
      setNewSymptom('');
    }
  };

  const removeSymptom = (index) => {
    setSymptomsList(symptomsList.filter((_, i) => i !== index));
  };

  const handleApplyCheckup = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const applicationData = {
        ...checkupForm,
        symptoms: symptomsList,
        studentId: user?.id || data.studentInfo?.id,
        studentName: data.studentInfo?.name,
        rollNumber: data.studentInfo?.rollNumber,
        class: data.studentInfo?.class,
        section: data.studentInfo?.section,
        appliedDate: new Date().toISOString()
      };
      
      const result = await dispatch(applyForHealthCheckup(applicationData)).unwrap();
      result;
      toast.success('Health checkup application submitted successfully!');
      setShowApplyModal(false);
      resetForm();
      dispatch(fetchStudentHealthCheckup());
    } catch (error) {
      toast.error(error.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCheckupForm({
      reason: '',
      preferredDate: '',
      preferredTime: '',
      symptoms: [],
      additionalNotes: '',
      emergencyContact: '',
      emergencyPhone: '',
      previousIssues: '',
      allergies: ''
    });
    setSymptomsList([]);
  };

//   const getBMICategory = (bmi) => {
//     if (bmi < 18.5) return { text: 'Underweight', color: 'text-yellow-600', bg: 'bg-yellow-100' };
//     if (bmi >= 18.5 && bmi <= 24.9) return { text: 'Normal', color: 'text-green-600', bg: 'bg-green-100' };
//     if (bmi >= 25 && bmi <= 29.9) return { text: 'Overweight', color: 'text-orange-600', bg: 'bg-orange-100' };
//     return { text: 'Obese', color: 'text-red-600', bg: 'bg-red-100' };
//   };
//   getBMICategory

//   const getBPStatus = (systolic, diastolic) => {
//     if (systolic < 120 && diastolic < 80) return { text: 'Normal', color: 'text-green-600' };
//     if (systolic >= 120 && systolic <= 129 && diastolic < 80) return { text: 'Elevated', color: 'text-yellow-600' };
//     if (systolic >= 130 || diastolic >= 80) return { text: 'High', color: 'text-red-600' };
//     return { text: 'Normal', color: 'text-green-600' };
//   };
//   getBPStatus

  const filteredCheckups = data.healthCheckups?.filter(checkup => {
    const matchesSearch = checkup.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          checkup.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || checkup.type === filterType;
    const matchesDate = dateRange === 'all' || 
                        (dateRange === 'month' && new Date(checkup.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) ||
                        (dateRange === 'year' && new Date(checkup.date) > new Date(Date.now() - 365 * 24 * 60 * 60 * 1000));
    return matchesSearch && matchesType && matchesDate;
  });

  if (loading?.healthCheckup && !data.studentInfo) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading health data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Health & Wellness</h1>
          <p className="text-sm text-gray-500 mt-1">Track your health metrics, checkup history, and manage appointments</p>
          {healthData && Object.keys(healthData).length === 0 && (
            <p className="text-xs text-amber-600 mt-1">Showing demo data. Connect to backend for live health tracking.</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowApplyModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Apply for Checkup
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print Report
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {['overview', 'history', 'records', 'apply'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-1 capitalize transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-indigo-600 text-indigo-600 font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'overview' && 'Health Overview'}
              {tab === 'history' && 'Checkup History'}
              {tab === 'records' && 'Medical Records'}
              {tab === 'apply' && 'Applications'}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Student Health Card */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{data.studentInfo?.name}</h2>
                  <p className="text-sm opacity-90">Roll No: {data.studentInfo?.rollNumber} | {data.studentInfo?.class}-{data.studentInfo?.section}</p>
                  <p className="text-sm opacity-90">DOB: {data.studentInfo?.dateOfBirth ? format(new Date(data.studentInfo.dateOfBirth), 'PPP') : 'N/A'}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{data.studentInfo?.bloodGroup}</p>
                  <p className="text-xs opacity-80">Blood Group</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{data.studentInfo?.bmi}</p>
                  <p className="text-xs opacity-80">BMI</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{data.studentInfo?.height}</p>
                  <p className="text-xs opacity-80">Height</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{data.studentInfo?.weight}</p>
                  <p className="text-xs opacity-80">Weight</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vitals Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <HeartPulse className="w-5 h-5 text-red-500" />
                <span className="text-xs text-gray-500">Blood Pressure</span>
              </div>
              <p className="text-xl font-bold text-gray-800">{data.vitals?.bloodPressure}</p>
              <p className="text-xs text-gray-500">Last: {data.vitals?.lastChecked ? format(new Date(data.vitals.lastChecked), 'MMM dd') : 'N/A'}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-blue-500" />
                <span className="text-xs text-gray-500">Heart Rate</span>
              </div>
              <p className="text-xl font-bold text-gray-800">{data.vitals?.heartRate} <span className="text-sm">bpm</span></p>
              <p className="text-xs text-green-600">Normal range</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Thermometer className="w-5 h-5 text-orange-500" />
                <span className="text-xs text-gray-500">Temperature</span>
              </div>
              <p className="text-xl font-bold text-gray-800">{data.vitals?.temperature}°F</p>
              <p className="text-xs text-green-600">Normal</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-green-500" />
                <span className="text-xs text-gray-500">O2 Saturation</span>
              </div>
              <p className="text-xl font-bold text-gray-800">{data.vitals?.oxygenSaturation}%</p>
              <p className="text-xs text-green-600">Excellent</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Droplet className="w-5 h-5 text-purple-500" />
                <span className="text-xs text-gray-500">Blood Sugar</span>
              </div>
              <p className="text-xl font-bold text-gray-800">{data.vitals?.bloodSugar} <span className="text-sm">mg/dL</span></p>
              <p className="text-xs text-green-600">Normal</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-indigo-500" />
                <span className="text-xs text-gray-500">Respiratory</span>
              </div>
              <p className="text-xl font-bold text-gray-800">{data.vitals?.respiratoryRate} <span className="text-sm">/min</span></p>
              <p className="text-xs text-green-600">Normal</p>
            </div>
          </div>

          {/* Health Alerts & Tips */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <AlertOctagon className="w-5 h-5 text-orange-500" />
                Health Alerts & Recommendations
              </h3>
              <div className="space-y-3">
                {data.studentInfo?.allergies?.length > 0 && (
                  <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-800">Allergies</p>
                      <p className="text-sm text-gray-600">Allergic to: {data.studentInfo.allergies.join(', ')}</p>
                    </div>
                  </div>
                )}
                {data.studentInfo?.chronicConditions?.length > 0 && (
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-800">Chronic Conditions</p>
                      <p className="text-sm text-gray-600">{data.studentInfo.chronicConditions.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-green-500" />
                Health Tips
              </h3>
              <div className="space-y-3">
                {data.healthTips?.map((tip) => (
                  <div key={tip.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    {tip.icon === 'Droplet' && <Droplet className="w-5 h-5 text-blue-500" />}
                    {tip.icon === 'Activity' && <Activity className="w-5 h-5 text-green-500" />}
                    <div>
                      <p className="font-medium text-gray-800">{tip.title}</p>
                      <p className="text-sm text-gray-600">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Immunizations */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Immunization Record</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Vaccine</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date Administered</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Next Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.immunizations?.map((vaccine) => (
                    <tr key={vaccine.id}>
                      <td className="px-4 py-3 text-sm text-gray-800">{vaccine.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{format(new Date(vaccine.date), 'PPP')}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          vaccine.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {vaccine.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {vaccine.nextDue ? format(new Date(vaccine.nextDue), 'PPP') : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Upcoming Appointments */}
          {data.upcomingAppointments?.length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Upcoming Appointments</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <Calendar className="w-10 h-10 text-indigo-500" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{appointment.type}</p>
                      <p className="text-sm text-gray-600">Dr. {appointment.doctor}</p>
                      <p className="text-xs text-gray-500">{format(new Date(appointment.date), 'PPP')} at {appointment.time}</p>
                      <p className="text-xs text-gray-500">{appointment.location}</p>
                    </div>
                    <BadgeCheck className="w-5 h-5 text-green-500" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by type or doctor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Types</option>
                <option value="Annual Physical">Annual Physical</option>
                <option value="Dental Checkup">Dental Checkup</option>
                <option value="Eye Examination">Eye Examination</option>
              </select>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Time</option>
                <option value="month">Last Month</option>
                <option value="year">Last Year</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredCheckups?.map((checkup) => (
              <div key={checkup.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{checkup.type}</h3>
                      <p className="text-sm text-gray-600">Dr. {checkup.doctor}</p>
                      <p className="text-xs text-gray-500">{format(new Date(checkup.date), 'PPP')}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedRecord(checkup);
                        setShowDetailsModal(true);
                      }}
                      className="px-4 py-2 text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-sm text-gray-600"><span className="font-medium">Findings:</span> {checkup.findings}</p>
                  <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Recommendations:</span> {checkup.recommendations}</p>
                </div>
              </div>
            ))}
            {filteredCheckups?.length === 0 && (
              <div className="text-center py-12 bg-gray-50 rounded-2xl">
                <ClipboardList className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No checkup history found</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* Records Tab */}
      {activeTab === 'records' && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Medical Records</h3>
          <div className="space-y-4">
            {data.healthCheckups?.map((checkup) => (
              <div key={checkup.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{checkup.type}</h4>
                    <p className="text-sm text-gray-500">{format(new Date(checkup.date), 'PPP')}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    checkup.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {checkup.status}
                  </span>
                </div>
                {checkup.reports?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {checkup.reports.map((report, idx) => (
                      <button
                        key={idx}
                        className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg text-sm text-gray-600 hover:bg-gray-200"
                      >
                        <FileText className="w-4 h-4" />
                        {report}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Applications Tab */}
      {activeTab === 'apply' && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Health Checkup Applications</h3>
          {data.pendingApplications?.length > 0 ? (
            <div className="space-y-4">
              {data.pendingApplications.map((application) => (
                <div key={application.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-800">{application.reason}</p>
                      <p className="text-sm text-gray-500">Applied on: {format(new Date(application.date), 'PPP')}</p>
                      <p className="text-sm text-gray-500">Preferred Date: {format(new Date(application.preferredDate), 'PPP')}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
                      {application.status}
                    </span>
                  </div>
                  {application.symptoms?.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm text-gray-600"><span className="font-medium">Symptoms:</span> {application.symptoms.join(', ')}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <ClipboardList className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 mb-4">No pending applications</p>
              <button
                onClick={() => setShowApplyModal(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Apply for Checkup
              </button>
            </div>
          )}
        </div>
      )}

      {/* Apply for Checkup Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowApplyModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Apply for Health Checkup</h2>
                <p className="text-sm text-gray-500">Fill in the details to schedule a checkup</p>
              </div>
              <button onClick={() => setShowApplyModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleApplyCheckup} className="p-5 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reason for Checkup *
                  </label>
                  <select
                    required
                    value={checkupForm.reason}
                    onChange={(e) => setCheckupForm({...checkupForm, reason: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select reason</option>
                    <option value="Annual Physical">Annual Physical</option>
                    <option value="Sports Physical">Sports Physical</option>
                    <option value="Illness">Illness</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Vaccination">Vaccination</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={checkupForm.preferredDate}
                      onChange={(e) => setCheckupForm({...checkupForm, preferredDate: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Time *
                    </label>
                    <select
                      required
                      value={checkupForm.preferredTime}
                      onChange={(e) => setCheckupForm({...checkupForm, preferredTime: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select time</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Symptoms (if any)
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newSymptom}
                      onChange={(e) => setNewSymptom(e.target.value)}
                      placeholder="Enter symptom"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={addSymptom}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {symptomsList.map((symptom, idx) => (
                      <span key={idx} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm flex items-center gap-1">
                        {symptom}
                        <button type="button" onClick={() => removeSymptom(idx)} className="hover:text-red-600">
                          <XCircle className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Previous Medical Issues
                  </label>
                  <textarea
                    rows="2"
                    value={checkupForm.previousIssues}
                    onChange={(e) => setCheckupForm({...checkupForm, previousIssues: e.target.value})}
                    placeholder="Any previous health conditions or surgeries..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Allergies
                  </label>
                  <textarea
                    rows="2"
                    value={checkupForm.allergies}
                    onChange={(e) => setCheckupForm({...checkupForm, allergies: e.target.value})}
                    placeholder="List any allergies (medications, food, etc.)..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Emergency Contact Name
                    </label>
                    <input
                      type="text"
                      value={checkupForm.emergencyContact}
                      onChange={(e) => setCheckupForm({...checkupForm, emergencyContact: e.target.value})}
                      placeholder="Full name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Emergency Phone
                    </label>
                    <input
                      type="tel"
                      value={checkupForm.emergencyPhone}
                      onChange={(e) => setCheckupForm({...checkupForm, emergencyPhone: e.target.value})}
                      placeholder="Phone number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Notes
                  </label>
                  <textarea
                    rows="2"
                    value={checkupForm.additionalNotes}
                    onChange={(e) => setCheckupForm({...checkupForm, additionalNotes: e.target.value})}
                    placeholder="Any additional information for the doctor..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowDetailsModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Checkup Details</h2>
              <button onClick={() => setShowDetailsModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{selectedRecord.type}</h3>
                  <p className="text-sm text-gray-500">{format(new Date(selectedRecord.date), 'PPP')}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Doctor</p>
                    <p className="text-gray-600">{selectedRecord.doctor}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Status</p>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      selectedRecord.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {selectedRecord.status}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Findings</p>
                  <p className="text-gray-600 mt-1">{selectedRecord.findings}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Recommendations</p>
                  <p className="text-gray-600 mt-1">{selectedRecord.recommendations}</p>
                </div>
                {selectedRecord.reports?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Reports</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedRecord.reports.map((report, idx) => (
                        <button
                          key={idx}
                          className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-600 hover:bg-gray-200"
                        >
                          <FileText className="w-4 h-4" />
                          {report}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentHealthCheckup;