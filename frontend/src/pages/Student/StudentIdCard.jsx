import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard, Download, Printer, Share2, Eye,
  User, Mail, Phone, MapPin, Calendar, Hash,
  Award, Star, CheckCircle, AlertCircle,
  Loader2, RefreshCw, Shield, QrCode,
  Camera, Upload, Edit, Save, X,
  IdCard, School, GraduationCap, BookOpen,
  Smartphone, CalendarDays, Fingerprint,
  ScanLine, Copy, Check, ExternalLink
} from 'lucide-react';
import { format } from 'date-fns';
import { toPng, toJpeg, toSvg } from 'html-to-image';
import toast from 'react-hot-toast';
import { fetchStudentIdCard, downloadIdCard, regenerateIdCard } from '../../features/student/studentSlice';

const StudentIdCard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { idCard, loading } = useSelector((state) => state.student || { idCard: null, loading: {} });
  const { user } = useSelector((state) => state.auth || { user: null });
  
  const [activeTab, setActiveTab] = useState('preview'); // preview, history, settings
  const [selectedCard, setSelectedCard] = useState(null);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [cardStyle, setCardStyle] = useState('modern'); // modern, classic, minimal
  const [cardSize, setCardSize] = useState('standard'); // standard, wallet, digital
  const [showQrCode, setShowQrCode] = useState(true);
  const [showPhoto, setShowPhoto] = useState(true);
  const [showSignature, setShowSignature] = useState(true);
  const [isRegenerating, setIsRegenerating] = useState(false);
  
  const cardRef = useRef(null);
  const printRef = useRef(null);

  // Mock ID Card Data
  const mockIdCard = {
    id: 1,
    cardNumber: 'ID-2024-001234',
    studentId: 'STU-2024-001',
    student: {
      name: 'John Doe',
      rollNumber: '2024001',
      class: '12th Grade',
      section: 'A',
      dateOfBirth: '2006-05-15',
      bloodGroup: 'O+',
      gender: 'Male',
      fatherName: 'Robert Doe',
      motherName: 'Sarah Doe',
      address: '123 School Lane, Education City, EC 12345',
      phone: '+1 234 567 8900',
      email: 'john.doe@school.edu',
      photo: 'https://via.placeholder.com/150x150?text=Photo',
      signature: 'https://via.placeholder.com/200x60?text=Signature',
      qrCode: 'https://via.placeholder.com/100x100?text=QR'
    },
    school: {
      name: 'Graphura School of Excellence',
      logo: 'https://via.placeholder.com/80x80?text=Logo',
      address: '123 Education District, City, State - 123456',
      phone: '+1 234 567 8900',
      email: 'info@graphura.edu',
      website: 'www.graphura.edu',
      affiliation: 'CBSE Affiliated',
      established: '1995'
    },
    validFrom: '2024-04-01',
    validUntil: '2025-03-31',
    status: 'active',
    issuedDate: '2024-04-01',
    lastUpdated: '2024-04-01',
    features: ['Library Access', 'Canteen Access', 'Bus Pass', 'Exam Hall Entry'],
    version: 1,
    cardHistory: [
      {
        id: 1,
        version: 1,
        issuedDate: '2024-04-01',
        validUntil: '2025-03-31',
        status: 'active',
        reason: 'New Admission'
      },
      {
        id: 2,
        version: 2,
        issuedDate: '2023-04-01',
        validUntil: '2024-03-31',
        status: 'expired',
        reason: 'Previous Year'
      }
    ]
  };

  const data = idCard && Object.keys(idCard).length > 0 ? idCard : mockIdCard;

  useEffect(() => {
    dispatch(fetchStudentIdCard());
  }, [dispatch]);

  const handleDownload = async (format = 'png') => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      let dataUrl;
      if (format === 'png') {
        dataUrl = await toPng(cardRef.current, { quality: 1.0 });
      } else if (format === 'jpeg') {
        dataUrl = await toJpeg(cardRef.current, { quality: 1.0 });
      } else if (format === 'svg') {
        dataUrl = await toSvg(cardRef.current);
      }
      
      const link = document.createElement('a');
      link.download = `id-card-${data.cardNumber}.${format}`;
      link.href = dataUrl;
      link.click();
      
      toast.success(`ID Card downloaded as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Error downloading card:', error);
      toast.error('Failed to download ID card. Please try again.');
    } finally {
      setIsDownloading(false);
      setShowDownloadOptions(false);
    }
  };

  const handlePrint = () => {
    const printContent = printRef.current;
    const originalContents = document.body.innerHTML;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Student ID Card - ${data.student?.name}</title>
          <style>
            body {
              margin: 0;
              padding: 20px;
              font-family: Arial, sans-serif;
            }
            @media print {
              body {
                margin: 0;
                padding: 0;
              }
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
    
    toast.success('Print preview opened');
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      const result = await dispatch(regenerateIdCard()).unwrap();
      toast.success('ID Card regenerated successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to regenerate ID card');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleCopyCardNumber = () => {
    navigator.clipboard.writeText(data.cardNumber);
    toast.success('Card number copied to clipboard');
  };

  const getCardSizeClass = () => {
    switch(cardSize) {
      case 'wallet':
        return 'w-[320px] h-[200px]';
      case 'digital':
        return 'w-[480px] h-[300px]';
      default:
        return 'w-[400px] h-[250px]';
    }
  };

  const getCardStyleClass = () => {
    switch(cardStyle) {
      case 'classic':
        return 'bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300';
      case 'minimal':
        return 'bg-white border border-gray-200 shadow-sm';
      default:
        return 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'expired': return 'text-red-600 bg-red-100';
      case 'suspended': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading.idCard && !data.student) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading ID card data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Student ID Card</h1>
          <p className="text-sm text-gray-500 mt-1">View, download, and manage your digital ID card</p>
          {idCard && Object.keys(idCard).length === 0 && (
            <p className="text-xs text-amber-600 mt-1">Showing demo ID card. Connect to backend for live data.</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRegenerate}
            disabled={isRegenerating}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {isRegenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Regenerate
          </button>
          <button
            onClick={() => setShowDownloadOptions(!showDownloadOptions)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* Download Options Dropdown */}
      {showDownloadOptions && (
        <div className="relative">
          <div className="absolute right-0 top-0 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
            <button
              onClick={() => handleDownload('png')}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download as PNG
            </button>
            <button
              onClick={() => handleDownload('jpeg')}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download as JPEG
            </button>
            <button
              onClick={() => handleDownload('svg')}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download as SVG
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {['preview', 'history', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-1 capitalize transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-indigo-600 text-indigo-600 font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'preview' && 'ID Card Preview'}
              {tab === 'history' && 'Card History'}
              {tab === 'settings' && 'Settings & Preferences'}
            </button>
          ))}
        </nav>
      </div>

      {/* ID Card Preview Tab */}
      {activeTab === 'preview' && (
        <>
          {/* Card Customization Options */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-4">
                <select
                  value={cardStyle}
                  onChange={(e) => setCardStyle(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="modern">Modern Style</option>
                  <option value="classic">Classic Style</option>
                  <option value="minimal">Minimal Style</option>
                </select>
                <select
                  value={cardSize}
                  onChange={(e) => setCardSize(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="standard">Standard Size</option>
                  <option value="wallet">Wallet Size</option>
                  <option value="digital">Digital Size</option>
                </select>
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={showQrCode}
                    onChange={(e) => setShowQrCode(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  Show QR Code
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={showPhoto}
                    onChange={(e) => setShowPhoto(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  Show Photo
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={showSignature}
                    onChange={(e) => setShowSignature(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  Show Signature
                </label>
              </div>
            </div>
          </div>

          {/* ID Card Display */}
          <div className="flex justify-center items-center p-8 bg-gray-50 rounded-2xl">
            <div
              ref={cardRef}
              className={`${getCardSizeClass()} ${getCardStyleClass()} rounded-xl shadow-lg overflow-hidden transition-all`}
            >
              <div className="p-4 h-full flex flex-col">
                {/* Card Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={data.school?.logo}
                      alt="School Logo"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="text-xs font-semibold">{data.school?.name}</p>
                      <p className="text-[10px] opacity-75">{data.school?.affiliation}</p>
                    </div>
                  </div>
                  {showQrCode && (
                    <div className="w-12 h-12 bg-white rounded-lg p-1">
                      <img src={data.student?.qrCode} alt="QR Code" className="w-full h-full" />
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex gap-3 flex-1">
                  {showPhoto && (
                    <div className="flex-shrink-0">
                      <img
                        src={data.student?.photo}
                        alt="Student"
                        className="w-20 h-20 rounded-lg object-cover border-2 border-white shadow-sm"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{data.student?.name}</h3>
                    <p className="text-sm opacity-90">Roll No: {data.student?.rollNumber}</p>
                    <p className="text-sm opacity-90">Class: {data.student?.class} - {data.student?.section}</p>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2 text-xs">
                      <div>
                        <span className="opacity-75">DOB:</span>
                        <span className="ml-1 font-medium">{format(new Date(data.student?.dateOfBirth), 'dd MMM yyyy')}</span>
                      </div>
                      <div>
                        <span className="opacity-75">Blood:</span>
                        <span className="ml-1 font-medium">{data.student?.bloodGroup}</span>
                      </div>
                      <div>
                        <span className="opacity-75">Father:</span>
                        <span className="ml-1 font-medium truncate">{data.student?.fatherName}</span>
                      </div>
                      <div>
                        <span className="opacity-75">Mother:</span>
                        <span className="ml-1 font-medium truncate">{data.student?.motherName}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-3 pt-2 border-t border-white/20">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <p>Valid: {format(new Date(data.validFrom), 'dd MMM yyyy')} - {format(new Date(data.validUntil), 'dd MMM yyyy')}</p>
                      <p>ID: {data.cardNumber}</p>
                    </div>
                    {showSignature && (
                      <div className="text-right">
                        <img src={data.student?.signature} alt="Signature" className="h-8" />
                        <p className="text-[10px] opacity-75">Student Signature</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Student Information */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-500" />
                Student Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Full Name</span>
                  <span className="font-medium text-gray-800">{data.student?.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Roll Number</span>
                  <span className="font-medium text-gray-800">{data.student?.rollNumber}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Class & Section</span>
                  <span className="font-medium text-gray-800">{data.student?.class} - {data.student?.section}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Date of Birth</span>
                  <span className="font-medium text-gray-800">{format(new Date(data.student?.dateOfBirth), 'PPP')}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Blood Group</span>
                  <span className="font-medium text-gray-800">{data.student?.bloodGroup}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Gender</span>
                  <span className="font-medium text-gray-800">{data.student?.gender}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Father's Name</span>
                  <span className="font-medium text-gray-800">{data.student?.fatherName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Mother's Name</span>
                  <span className="font-medium text-gray-800">{data.student?.motherName}</span>
                </div>
              </div>
            </div>

            {/* Card Information */}
            <div className="space-y-6">
              {/* Card Details */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-indigo-500" />
                  Card Information
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Card Number</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-800">{data.cardNumber}</span>
                      <button
                        onClick={handleCopyCardNumber}
                        className="p-1 hover:bg-gray-100 rounded"
                        title="Copy card number"
                      >
                        <Copy className="w-3 h-3 text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Student ID</span>
                    <span className="font-medium text-gray-800">{data.studentId}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Valid From</span>
                    <span className="font-medium text-gray-800">{format(new Date(data.validFrom), 'PPP')}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Valid Until</span>
                    <span className="font-medium text-gray-800">{format(new Date(data.validUntil), 'PPP')}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Status</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(data.status)}`}>
                      {data.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Version</span>
                    <span className="font-medium text-gray-800">v{data.version}</span>
                  </div>
                </div>
              </div>

              {/* Features & Access */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-indigo-500" />
                  Features & Access
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {data.features?.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Address */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-500" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Address</p>
                <p className="text-gray-800">{data.student?.address}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone</p>
                <p className="text-gray-800">{data.student?.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="text-gray-800">{data.student?.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">School Website</p>
                <p className="text-gray-800">{data.school?.website}</p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Card History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Card Issuance History</h3>
            <div className="space-y-3">
              {data.cardHistory?.map((history) => (
                <div key={history.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-800">Version {history.version}</p>
                    <p className="text-sm text-gray-600">Issued: {format(new Date(history.issuedDate), 'PPP')}</p>
                    <p className="text-sm text-gray-600">Valid Until: {format(new Date(history.validUntil), 'PPP')}</p>
                    <p className="text-sm text-gray-600">Reason: {history.reason}</p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(history.status)}`}>
                      {history.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Display Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-800">Default Card Style</p>
                  <p className="text-sm text-gray-500">Choose your preferred ID card design</p>
                </div>
                <select
                  value={cardStyle}
                  onChange={(e) => setCardStyle(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="modern">Modern</option>
                  <option value="classic">Classic</option>
                  <option value="minimal">Minimal</option>
                </select>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-800">Default Card Size</p>
                  <p className="text-sm text-gray-500">Choose the display size of your ID card</p>
                </div>
                <select
                  value={cardSize}
                  onChange={(e) => setCardSize(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="standard">Standard</option>
                  <option value="wallet">Wallet</option>
                  <option value="digital">Digital</option>
                </select>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-800">Show QR Code</p>
                  <p className="text-sm text-gray-500">Display QR code on the ID card</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showQrCode}
                    onChange={(e) => setShowQrCode(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-800">Show Photo</p>
                  <p className="text-sm text-gray-500">Display student photo on the ID card</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showPhoto}
                    onChange={(e) => setShowPhoto(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-800">Show Signature</p>
                  <p className="text-sm text-gray-500">Display student signature on the ID card</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showSignature}
                    onChange={(e) => setShowSignature(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Security Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-800">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                </div>
                <button className="px-4 py-2 text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50">
                  Enable
                </button>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-800">Report Lost Card</p>
                  <p className="text-sm text-gray-500">If your ID card is lost or stolen, report immediately</p>
                </div>
                <button className="px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50">
                  Report Lost
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print Preview (Hidden) */}
      <div ref={printRef} className="hidden">
        <div className="w-[400px] p-6 bg-white rounded-xl shadow-lg">
          <div className="text-center mb-4">
            <img src={data.school?.logo} alt="School Logo" className="w-16 h-16 mx-auto mb-2" />
            <h2 className="text-xl font-bold">{data.school?.name}</h2>
            <p className="text-sm text-gray-600">{data.school?.address}</p>
          </div>
          <div className="flex gap-4 mb-4">
            <img src={data.student?.photo} alt="Student" className="w-24 h-24 rounded-lg object-cover" />
            <div>
              <h3 className="text-lg font-bold">{data.student?.name}</h3>
              <p>Roll No: {data.student?.rollNumber}</p>
              <p>Class: {data.student?.class} - {data.student?.section}</p>
              <p>DOB: {format(new Date(data.student?.dateOfBirth), 'dd MMM yyyy')}</p>
              <p>Blood Group: {data.student?.bloodGroup}</p>
            </div>
          </div>
          <div className="border-t pt-4">
            <p className="text-sm">Card No: {data.cardNumber}</p>
            <p className="text-sm">Valid: {format(new Date(data.validFrom), 'dd MMM yyyy')} - {format(new Date(data.validUntil), 'dd MMM yyyy')}</p>
            <div className="mt-2 text-center">
              <img src={data.student?.signature} alt="Signature" className="h-10 mx-auto" />
              <p className="text-xs text-gray-500">Student Signature</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading.idCard && data.student && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
          <span className="text-sm text-gray-600">Syncing ID card data...</span>
        </div>
      )}
    </div>
  );
};

export default StudentIdCard;