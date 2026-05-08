import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import {
  Ticket, Download, Printer, Share2, Eye,
  User, Mail, Phone, MapPin, Calendar, Hash,
  Award, Star, CheckCircle, AlertCircle,
  Loader2, RefreshCw, Shield, QrCode,
  FileText, BookOpen, GraduationCap, Clock,
  CalendarDays, Fingerprint, ScanLine, Copy,
  Check, ExternalLink, AlertTriangle,
  Info, School, Users, BookMarked
} from 'lucide-react';
import { format } from 'date-fns';
import html2canvas from 'html2canvas';
import toast from 'react-hot-toast';
import { fetchStudentAdmitCard, regenerateAdmitCard } from '../../features/student/studentSlice';

const StudentAdmitCard = () => {
//   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { admitCard, loading } = useSelector((state) => state.student || { admitCard: null, loading: {} });
//   const { user } = useSelector((state) => state.auth || { user: null });
  
  const [activeTab, setActiveTab] = useState('preview'); // preview, instructions, history
  const [selectedExam, setSelectedExam] = useState(null);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showFullScreen, setShowFullScreen] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  
  const cardRef = useRef(null);
  const printRef = useRef(null);

  // Mock Admit Card Data
  const mockAdmitCard = {
    id: 1,
    examName: 'Final Term Examination 2024',
    examType: 'Annual Examination',
    examCode: 'FTE-2024-01',
    academicYear: '2023-2024',
    term: 'Final Term',
    student: {
      name: 'John Doe',
      rollNumber: '2024001',
      class: '12th Grade',
      section: 'A',
      dateOfBirth: '2006-05-15',
      fatherName: 'Robert Doe',
      motherName: 'Sarah Doe',
      photo: 'https://via.placeholder.com/150x150?text=Photo',
      signature: 'https://via.placeholder.com/200x60?text=Signature'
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
    examDetails: {
      date: '2024-04-15',
      time: '09:00 AM - 12:00 PM',
      duration: '3 hours',
      venue: 'Main Examination Hall',
      reportingTime: '08:30 AM',
      instructions: [
        'Report at least 30 minutes before the exam',
        'Bring your own stationery',
        'No electronic devices allowed',
        'Write your roll number clearly on the answer sheet',
        'Use blue or black pen only',
        'Candidates must carry this admit card to the examination hall'
      ]
    },
    subjects: [
      { id: 1, name: 'Mathematics', date: '2024-04-15', time: '09:00 AM', duration: '3 hours', maxMarks: 100 },
      { id: 2, name: 'Physics', date: '2024-04-17', time: '09:00 AM', duration: '3 hours', maxMarks: 100 },
      { id: 3, name: 'Chemistry', date: '2024-04-19', time: '09:00 AM', duration: '3 hours', maxMarks: 100 },
      { id: 4, name: 'English', date: '2024-04-22', time: '09:00 AM', duration: '3 hours', maxMarks: 100 },
      { id: 5, name: 'Computer Science', date: '2024-04-24', time: '09:00 AM', duration: '3 hours', maxMarks: 100 }
    ],
    importantNotes: [
      'No candidate shall be allowed to enter the examination hall after the commencement of the examination',
      'Use of unfair means will result in immediate disqualification',
      'Mobile phones, smartwatches, and other electronic gadgets are strictly prohibited',
      'Candidates must maintain silence in the examination hall',
      'Write your roll number on the question paper and answer sheet'
    ],
    issuedDate: '2024-04-01',
    validUntil: '2024-04-30',
    status: 'active',
    qrCode: 'https://via.placeholder.com/100x100?text=QR',
    barCode: 'https://via.placeholder.com/200x50?text=Barcode',
    history: [
      {
        id: 1,
        examName: 'Mid-Term Examination 2024',
        issuedDate: '2024-01-15',
        examDate: '2024-02-01',
        status: 'completed'
      },
      {
        id: 2,
        examName: 'Pre-Board Examination 2024',
        issuedDate: '2024-02-20',
        examDate: '2024-03-01',
        status: 'completed'
      }
    ]
  };

  const data = admitCard && Object.keys(admitCard).length > 0 ? admitCard : mockAdmitCard;

  useEffect(() => {
    dispatch(fetchStudentAdmitCard());
  }, [dispatch]);

  const handleDownload = async (format = 'png') => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true
      });
      
      let dataUrl;
      if (format === 'png') {
        dataUrl = canvas.toDataURL('image/png');
      } else if (format === 'jpeg') {
        dataUrl = canvas.toDataURL('image/jpeg', 1.0);
      }
      
      const link = document.createElement('a');
      link.download = `admit-card-${data.examCode}-${data.student?.rollNumber}.${format === 'svg' ? 'png' : format}`;
      link.href = dataUrl;
      link.click();
      
      toast.success(`Admit Card downloaded as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Error downloading admit card:', error);
      toast.error('Failed to download admit card. Please try again.');
    } finally {
      setIsDownloading(false);
      setShowDownloadOptions(false);
    }
  };

  const handlePrint = () => {
    const printContent = printRef.current;
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Admit Card - ${data.examName} - ${data.student?.name}</title>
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
      const result = await dispatch(regenerateAdmitCard()).unwrap();
      toast.success('Admit Card regenerated successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to regenerate admit card');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleCopyExamCode = () => {
    navigator.clipboard.writeText(data.examCode);
    toast.success('Exam code copied to clipboard');
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      case 'expired': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading.admitCard && !data.student) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading admit card data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Admit Card</h1>
          <p className="text-sm text-gray-500 mt-1">Download and print your examination admit card</p>
          {admitCard && Object.keys(admitCard).length === 0 && (
            <p className="text-xs text-amber-600 mt-1">Showing demo admit card. Connect to backend for live data.</p>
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
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {['preview', 'instructions', 'history'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-1 capitalize transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-indigo-600 text-indigo-600 font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'preview' && 'Admit Card Preview'}
              {tab === 'instructions' && 'Exam Instructions'}
              {tab === 'history' && 'Previous Admit Cards'}
            </button>
          ))}
        </nav>
      </div>

      {/* Preview Tab */}
      {activeTab === 'preview' && (
        <>
          {/* Admit Card Display */}
          <div className="flex justify-center items-center p-8 bg-gray-50 rounded-2xl">
            <div
              ref={cardRef}
              className="w-[800px] bg-white rounded-xl shadow-lg overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <img src={data.school?.logo} alt="School Logo" className="w-12 h-12 rounded-full bg-white p-1" />
                  <h2 className="text-2xl font-bold">{data.school?.name}</h2>
                </div>
                <p className="text-sm opacity-90">{data.school?.address}</p>
                <p className="text-sm opacity-90">{data.school?.affiliation}</p>
                <div className="mt-3 pt-3 border-t border-white/20">
                  <h3 className="text-xl font-bold">{data.examName}</h3>
                  <p className="text-sm">{data.examType} | {data.academicYear}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Student Info */}
                <div className="flex gap-6 mb-6">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-3">Student Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Student Name:</span>
                        <span className="font-medium text-gray-800">{data.student?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Roll Number:</span>
                        <span className="font-medium text-gray-800">{data.student?.rollNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Class & Section:</span>
                        <span className="font-medium text-gray-800">{data.student?.class} - {data.student?.section}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date of Birth:</span>
                        <span className="font-medium text-gray-800">{format(new Date(data.student?.dateOfBirth), 'dd MMM yyyy')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Father's Name:</span>
                        <span className="font-medium text-gray-800">{data.student?.fatherName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Mother's Name:</span>
                        <span className="font-medium text-gray-800">{data.student?.motherName}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <img
                      src={data.student?.photo}
                      alt="Student Photo"
                      className="w-32 h-32 rounded-lg object-cover border-2 border-gray-200"
                    />
                    <p className="text-xs text-gray-500 mt-2">Student Photo</p>
                  </div>
                </div>

                {/* Exam Details */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Examination Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Exam Code:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-800">{data.examCode}</span>
                        <button
                          onClick={handleCopyExamCode}
                          className="p-1 hover:bg-gray-200 rounded"
                          title="Copy exam code"
                        >
                          <Copy className="w-3 h-3 text-gray-500" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Term:</span>
                      <span className="font-medium text-gray-800 ml-2">{data.term}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Exam Date:</span>
                      <span className="font-medium text-gray-800 ml-2">{format(new Date(data.examDetails?.date), 'dd MMM yyyy')}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium text-gray-800 ml-2">{data.examDetails?.duration}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium text-gray-800 ml-2">{data.examDetails?.time}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Reporting Time:</span>
                      <span className="font-medium text-red-600 ml-2">{data.examDetails?.reportingTime}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600">Venue:</span>
                      <span className="font-medium text-gray-800 ml-2">{data.examDetails?.venue}</span>
                    </div>
                  </div>
                </div>

                {/* Subject Schedule */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Subject Schedule</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left">Subject</th>
                          <th className="px-4 py-2 text-left">Date</th>
                          <th className="px-4 py-2 text-left">Time</th>
                          <th className="px-4 py-2 text-left">Duration</th>
                          <th className="px-4 py-2 text-left">Max Marks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {data.subjects?.map((subject) => (
                          <tr key={subject.id}>
                            <td className="px-4 py-2 font-medium text-gray-800">{subject.name}</td>
                            <td className="px-4 py-2 text-gray-600">{format(new Date(subject.date), 'dd MMM yyyy')}</td>
                            <td className="px-4 py-2 text-gray-600">{subject.time}</td>
                            <td className="px-4 py-2 text-gray-600">{subject.duration}</td>
                            <td className="px-4 py-2 text-gray-600">{subject.maxMarks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* QR Code and Barcode */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <img src={data.qrCode} alt="QR Code" className="w-20 h-20" />
                    <p className="text-xs text-gray-500 mt-1">Scan for verification</p>
                  </div>
                  <div className="text-center">
                    <img src={data.barCode} alt="Barcode" className="h-12" />
                    <p className="text-xs text-gray-500 mt-1">{data.examCode}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Issued on: {format(new Date(data.issuedDate), 'dd MMM yyyy')}</p>
                    <p className="text-xs text-gray-500">Valid until: {format(new Date(data.validUntil), 'dd MMM yyyy')}</p>
                    <div className="mt-2">
                      <img src={data.student?.signature} alt="Signature" className="h-8 ml-auto" />
                      <p className="text-xs text-gray-500">Student Signature</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-gray-200 text-center">
                  <p className="text-xs text-gray-500">
                    * This admit card is electronically generated and does not require a physical signature.
                    Candidates must bring this admit card to the examination hall.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setShowFullScreen(true)}
              className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Eye className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium">View Full Screen</span>
            </button>
            <button
              onClick={() => handleDownload('png')}
              className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium">Save as Image</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Printer className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium">Print Admit Card</span>
            </button>
          </div>
        </>
      )}

      {/* Instructions Tab */}
      {activeTab === 'instructions' && (
        <div className="space-y-6">
          {/* Exam Instructions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-orange-500" />
              <h3 className="text-lg font-bold text-gray-800">Important Instructions for Candidates</h3>
            </div>
            <div className="space-y-4">
              {data.examDetails?.instructions?.map((instruction, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-bold text-red-800">Important Notes</h3>
            </div>
            <div className="space-y-3">
              {data.importantNotes?.map((note, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <p className="text-red-700 text-sm">{note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Required Items */}
          <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h3 className="text-lg font-bold text-green-800">Items to Carry</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700">Printed Admit Card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700">School ID Card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700">Blue/Black Pen</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700">Pencil & Eraser</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700">Geometry Box</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700">Water Bottle</span>
              </div>
            </div>
          </div>

          {/* Prohibited Items */}
          <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-100">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
              <h3 className="text-lg font-bold text-yellow-800">Prohibited Items</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-yellow-700">Mobile Phones</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-yellow-700">Smart Watches</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-yellow-700">Electronic Devices</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-yellow-700">Books/Notes</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-yellow-700">Calculator</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-yellow-700">Food Items</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Previous Admit Cards</h3>
            <div className="space-y-3">
              {data.history?.map((history) => (
                <div key={history.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-800">{history.examName}</p>
                    <p className="text-sm text-gray-600">Issued: {format(new Date(history.issuedDate), 'PPP')}</p>
                    <p className="text-sm text-gray-600">Exam Date: {format(new Date(history.examDate), 'PPP')}</p>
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

      {/* Print Preview (Hidden) */}
      <div ref={printRef} className="hidden">
        <div className="w-[800px] bg-white p-6">
          {/* Same content as cardRef for printing */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <img src={data.school?.logo} alt="School Logo" className="w-12 h-12 rounded-full bg-white p-1" />
              <h2 className="text-2xl font-bold">{data.school?.name}</h2>
            </div>
            <p className="text-sm opacity-90">{data.school?.address}</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <h3 className="text-xl font-bold">{data.examName}</h3>
            </div>
          </div>
          <div className="p-6">
            <div className="flex gap-6 mb-6">
              <div className="flex-1">
                <h4 className="font-semibold mb-2">Student Information</h4>
                <p><strong>Name:</strong> {data.student?.name}</p>
                <p><strong>Roll No:</strong> {data.student?.rollNumber}</p>
                <p><strong>Class:</strong> {data.student?.class}-{data.student?.section}</p>
              </div>
              <img src={data.student?.photo} alt="Photo" className="w-24 h-24 rounded-lg" />
            </div>
            <div className="border-t pt-4">
              <p><strong>Exam Date:</strong> {format(new Date(data.examDetails?.date), 'PPP')}</p>
              <p><strong>Venue:</strong> {data.examDetails?.venue}</p>
              <p><strong>Reporting Time:</strong> {data.examDetails?.reportingTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Modal */}
      {showFullScreen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setShowFullScreen(false)}>
          <div className="max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white rounded-xl shadow-2xl">
              <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
                <h3 className="text-lg font-bold">Admit Card Preview</h3>
                <button
                  onClick={() => setShowFullScreen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-6">
                {/* Replicate card content here */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 text-center rounded-t-xl">
                  <h2 className="text-2xl font-bold">{data.school?.name}</h2>
                  <h3 className="text-xl mt-2">{data.examName}</h3>
                </div>
                <div className="p-6">
                  <div className="flex gap-6">
                    <div className="flex-1">
                      <p><strong>Student:</strong> {data.student?.name}</p>
                      <p><strong>Roll No:</strong> {data.student?.rollNumber}</p>
                      <p><strong>Class:</strong> {data.student?.class}-{data.student?.section}</p>
                    </div>
                    <img src={data.student?.photo} alt="Photo" className="w-24 h-24 rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {loading.admitCard && data.student && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
          <span className="text-sm text-gray-600">Syncing admit card data...</span>
        </div>
      )}
    </div>
  );
};

export default StudentAdmitCard;