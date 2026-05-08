import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import { 
  Bus, Clock, Calendar, MapPin, Phone, User, 
  AlertCircle, Bell, RefreshCw, Loader2, ChevronRight,
  Map, Navigation, Route, Info, Clock as ClockIcon,
  School 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchStudentBusTiming } from '../../features/student/studentSlice';

const StudentBusTiming = () => {
//   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { busTiming, loading } = useSelector((state) => state.student);

  useEffect(() => {
    dispatch(fetchStudentBusTiming());
  }, [dispatch]);

  if (loading.busTiming && !busTiming) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading bus schedule...</span>
      </div>
    );
  }

  // Mock data fallback (used when backend not ready)
  const mockData = {
    morning: '7:30 AM',
    evening: '2:30 PM',
    busNumber: 'SCH-101',
    driverName: 'Mr. Rajesh Kumar',
    driverContact: '+91 98765 43210',
    routeName: 'Route 1 - Sector 15 to School',
    stops: [
      { name: 'Sector 15', time: '7:30 AM', order: 1 },
      { name: 'Sector 14', time: '7:45 AM', order: 2 },
      { name: 'Sector 12', time: '8:00 AM', order: 3 },
      { name: 'School', time: '8:15 AM', order: 4 }
    ],
    alerts: [
      { id: 1, type: 'info', message: 'Bus timing changes from April 1st', date: '2024-03-25' }
    ],
    lastUpdated: '2024-03-25'
  };

  const data = busTiming || mockData;

  const handleRefresh = () => {
    dispatch(fetchStudentBusTiming());
    toast.success('Refreshed bus schedule');
  };

  const getStatusBadge = () => {
    const now = new Date();
    const morningTime = new Date();
    const eveningTime = new Date();
    const [morningHour, morningMinute] = data.morning.split(':');
    const [eveningHour, eveningMinute] = data.evening.split(':');
    morningTime.setHours(parseInt(morningHour), parseInt(morningMinute));
    eveningTime.setHours(parseInt(eveningHour), parseInt(eveningMinute));
    
    if (now >= morningTime && now < eveningTime) return 'School hours';
    if (now < morningTime) return 'Waiting for pickup';
    return 'After school';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Bus Information</h1>
          <p className="text-sm text-gray-500 mt-1">Your daily commute details</p>
        </div>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* Status Card */}
      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-5 border border-cyan-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-100 rounded-lg">
            <Bus className="w-6 h-6 text-cyan-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Current Status</p>
            <p className="text-lg font-semibold text-gray-800">{getStatusBadge()}</p>
            <p className="text-xs text-gray-500">Last updated: {new Date(data.lastUpdated).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Main Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bus Details */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Bus className="w-5 h-5 text-indigo-600" />
            Bus Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Bus Number</span>
              <span className="font-semibold text-gray-800">{data.busNumber}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Route Name</span>
              <span className="font-semibold text-gray-800">{data.routeName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Driver Name</span>
              <span className="font-semibold text-gray-800">{data.driverName}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Driver Contact</span>
              <span className="font-semibold text-indigo-600 flex items-center gap-1">
                <Phone className="w-3 h-3" /> {data.driverContact}
              </span>
            </div>
          </div>
        </div>

        {/* Timing Cards */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-green-600" />
            Bus Timings
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500">Morning Pickup</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{data.morning}</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500">Evening Drop</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">{data.evening}</p>
            </div>
          </div>
          <div className="mt-4 bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-sm text-gray-600">Be at the stop 5 minutes before departure</p>
          </div>
        </div>
      </div>

      {/* Route Stops */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Route className="w-5 h-5 text-purple-600" />
          Route Stops
        </h3>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" />
          <div className="space-y-6">
            {data.stops.map((stop, idx) => (
              <div key={stop.order} className="relative flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                  idx === 0 ? 'bg-green-100 text-green-600' :
                  idx === data.stops.length - 1 ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {idx === 0 ? <Bus className="w-5 h-5" /> :
                   idx === data.stops.length - 1 ? <School className="w-5 h-5" /> :
                   <MapPin className="w-5 h-5" />}
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-medium text-gray-800">{stop.name}</p>
                  <p className="text-sm text-gray-500">Arrival: {stop.time}</p>
                </div>
                {idx < data.stops.length - 1 && (
                  <div className="absolute left-5 top-10 w-0.5 h-12 bg-gray-200 -z-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      {data.alerts && data.alerts.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-500" />
            Important Updates
          </h3>
          {data.alerts.map(alert => (
            <div key={alert.id} className="bg-amber-50 rounded-xl p-3 border-l-4 border-amber-500 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700">{alert.message}</p>
                <p className="text-xs text-gray-500 mt-1">{alert.date}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-800">Travel Tips</h3>
        </div>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li>Be at your stop at least 5 minutes before the scheduled time.</li>
          <li>Carry your ID card while traveling.</li>
          <li>For any delay, contact the driver or school transport office.</li>
          <li>Check this page for real-time updates.</li>
        </ul>
      </div>
    </div>
  );
};

export default StudentBusTiming;