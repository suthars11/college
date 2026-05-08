import React, { useState } from 'react';
import { Upload, X, AlertCircle, CheckCircle } from 'lucide-react';

const NewAdmission = () => {
  // Form state
  const [formData, setFormData] = useState({
    // Student Basic Info
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    religion: '',
    category: 'General',
    aadharNumber: '',
    
    // Admission Details
    admissionNumber: 'ADM-2024-001',
    admissionDate: new Date().toISOString().split('T')[0],
    class: '',
    section: '',
    rollNumber: '',
    previousSchool: '',
    
    // Parent/Guardian Info
    fatherName: '',
    motherName: '',
    guardianContact: '',
    alternateContact: '',
    email: '',
    occupation: '',
    annualIncome: '',
    homeAddress: '',
  });

  const [files, setFiles] = useState({
    birthCertificate: null,
    aadharCard: null,
    previousTC: null,
    passportPhoto: null,
  });

  const [photoPreview, setPhotoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // File upload handler
  const handleFileUpload = (e, fileType) => {
    const file = e.target.files[0];
    if (file) {
      setFiles(prev => ({ ...prev, [fileType]: file }));
    }
  };

  // Photo preview handler
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Validation logic
  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of Birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.class) newErrors.class = 'Class is required';
    if (!formData.section) newErrors.section = 'Section is required';
    if (!formData.category) newErrors.category = 'Category is required';
    
    if (!formData.fatherName.trim()) newErrors.fatherName = 'Father Name is required';
    if (!formData.motherName.trim()) newErrors.motherName = 'Mother Name is required';
    if (!formData.guardianContact.trim()) newErrors.guardianContact = 'Contact Number is required';
    if (!formData.homeAddress.trim()) newErrors.homeAddress = 'Home Address is required';

    // Contact number validation (10 digits)
    if (formData.guardianContact && !/^\d{10}$/.test(formData.guardianContact)) {
      newErrors.guardianContact = 'Contact number must be 10 digits';
    }
    if (formData.alternateContact && !/^\d{10}$/.test(formData.alternateContact)) {
      newErrors.alternateContact = 'Contact number must be 10 digits';
    }

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Aadhar number validation (should be 12 digits if provided)
    if (formData.aadharNumber && !/^\d{12}$/.test(formData.aadharNumber)) {
      newErrors.aadharNumber = 'Aadhar number must be 12 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validateForm()) {
      return;
    }

    // Simulate API call
    setIsLoading(true);
    // TODO: POST to /api/principal/admissions?school_id=
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage(`Admission submitted successfully! Admission No: ${formData.admissionNumber}`);
      
      // Reset form after 2 seconds
      setTimeout(() => {
        resetForm();
        setSuccessMessage('');
      }, 3000);
    }, 1000);
  };

  // Save as draft handler
  const handleSaveDraft = () => {
    // TODO: POST to /api/principal/admissions/draft?school_id=
    setSuccessMessage(`Form saved as draft! You can resume later.`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      fullName: '',
      dateOfBirth: '',
      gender: '',
      bloodGroup: '',
      religion: '',
      category: 'General',
      aadharNumber: '',
      admissionNumber: 'ADM-2024-001',
      admissionDate: new Date().toISOString().split('T')[0],
      class: '',
      section: '',
      rollNumber: '',
      previousSchool: '',
      fatherName: '',
      motherName: '',
      guardianContact: '',
      alternateContact: '',
      email: '',
      occupation: '',
      annualIncome: '',
      homeAddress: '',
    });
    setFiles({
      birthCertificate: null,
      aadharCard: null,
      previousTC: null,
      passportPhoto: null,
    });
    setPhotoPreview(null);
    setErrors({});
    setSubmitted(false);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-4 lg:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">New Admission</h1>
          <p className="text-gray-600 mt-2">Fill in the details below to register a new student</p>
        </div>

        {/* Error Summary */}
        {submitted && errorCount > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex gap-3">
            <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-800 font-semibold">Please fix {errorCount} error{errorCount !== 1 ? 's' : ''} before submitting</p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex gap-3">
            <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-green-800 font-semibold">{successMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Student Basic Info */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200">
              Student Basic Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.fullName ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter full name"
                />
                {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>}
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.dateOfBirth ? 'border-red-500' : 'border-gray-200'
                  }`}
                />
                {errors.dateOfBirth && <p className="text-red-600 text-sm mt-1">{errors.dateOfBirth}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender <span className="text-red-600">*</span>
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.gender ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && <p className="text-red-600 text-sm mt-1">{errors.gender}</p>}
              </div>

              {/* Blood Group */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              {/* Religion */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Religion</label>
                <input
                  type="text"
                  name="religion"
                  value={formData.religion}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter religion (optional)"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-600">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.category ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
                {errors.category && <p className="text-red-600 text-sm mt-1">{errors.category}</p>}
              </div>

              {/* Aadhar Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Aadhar Number (12 digits)</label>
                <input
                  type="text"
                  name="aadharNumber"
                  value={formData.aadharNumber}
                  onChange={handleChange}
                  placeholder="Enter 12 digit aadhar number"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.aadharNumber ? 'border-red-500' : 'border-gray-200'
                  }`}
                />
                {errors.aadharNumber && <p className="text-red-600 text-sm mt-1">{errors.aadharNumber}</p>}
              </div>
            </div>

            {/* Student Photo Upload */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">Student Photo</label>
              <div className="flex gap-6">
                {/* Upload Box */}
                <div className="flex-1">
                  <label className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition">
                    <Upload size={32} className="mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-600">Click to upload student photo</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Photo Preview */}
                {photoPreview && (
                  <div className="flex-shrink-0">
                    <img src={photoPreview} alt="Student" className="w-32 h-40 object-cover rounded-lg border border-gray-200" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Admission Details */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200">
              Admission Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Admission Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admission Number</label>
                <input
                  type="text"
                  value={formData.admissionNumber}
                  disabled
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">Auto-generated</p>
              </div>

              {/* Admission Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admission Date</label>
                <input
                  type="date"
                  name="admissionDate"
                  value={formData.admissionDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Class */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class <span className="text-red-600">*</span>
                </label>
                <select
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.class ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <option value="">Select Class</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                    <option key={num} value={`${num}`}>Class {num}</option>
                  ))}
                </select>
                {errors.class && <p className="text-red-600 text-sm mt-1">{errors.class}</p>}
              </div>

              {/* Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Section <span className="text-red-600">*</span>
                </label>
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.section ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <option value="">Select Section</option>
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
                {errors.section && <p className="text-red-600 text-sm mt-1">{errors.section}</p>}
              </div>

              {/* Roll Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Roll Number</label>
                <input
                  type="number"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter roll number (optional)"
                />
              </div>

              {/* Previous School */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Previous School Name</label>
                <input
                  type="text"
                  name="previousSchool"
                  value={formData.previousSchool}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter previous school name (optional)"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Parent/Guardian Info */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200">
              Parent / Guardian Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Father Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Father Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.fatherName ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter father's full name"
                />
                {errors.fatherName && <p className="text-red-600 text-sm mt-1">{errors.fatherName}</p>}
              </div>

              {/* Mother Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mother Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.motherName ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter mother's full name"
                />
                {errors.motherName && <p className="text-red-600 text-sm mt-1">{errors.motherName}</p>}
              </div>

              {/* Guardian Contact Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Guardian Contact Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="guardianContact"
                  value={formData.guardianContact}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.guardianContact ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter 10 digit contact number"
                />
                {errors.guardianContact && <p className="text-red-600 text-sm mt-1">{errors.guardianContact}</p>}
              </div>

              {/* Alternate Contact Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Alternate Contact Number</label>
                <input
                  type="tel"
                  name="alternateContact"
                  value={formData.alternateContact}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.alternateContact ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter 10 digit contact number (optional)"
                />
                {errors.alternateContact && <p className="text-red-600 text-sm mt-1">{errors.alternateContact}</p>}
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter email address (optional)"
                />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Occupation */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter occupation (optional)"
                />
              </div>

              {/* Annual Income */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income</label>
                <input
                  type="number"
                  name="annualIncome"
                  value={formData.annualIncome}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter annual income (optional)"
                />
              </div>
            </div>

            {/* Home Address */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Home Address <span className="text-red-600">*</span>
              </label>
              <textarea
                name="homeAddress"
                value={formData.homeAddress}
                onChange={handleChange}
                rows="4"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.homeAddress ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="Enter complete home address"
              />
              {errors.homeAddress && <p className="text-red-600 text-sm mt-1">{errors.homeAddress}</p>}
            </div>
          </div>

          {/* Section 4: Document Upload */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200">
              Document Upload
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Birth Certificate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Birth Certificate</label>
                <label className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition block">
                  <Upload size={24} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-600">PDF or Image</p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileUpload(e, 'birthCertificate')}
                    className="hidden"
                  />
                </label>
                {files.birthCertificate && (
                  <p className="text-sm text-green-600 mt-2">✓ {files.birthCertificate.name}</p>
                )}
              </div>

              {/* Aadhar Card */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Aadhar Card</label>
                <label className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition block">
                  <Upload size={24} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-600">PDF or Image</p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileUpload(e, 'aadharCard')}
                    className="hidden"
                  />
                </label>
                {files.aadharCard && (
                  <p className="text-sm text-green-600 mt-2">✓ {files.aadharCard.name}</p>
                )}
              </div>

              {/* Previous School TC */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Previous School TC (Transfer Certificate)</label>
                <label className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition block">
                  <Upload size={24} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-600">PDF or Image</p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileUpload(e, 'previousTC')}
                    className="hidden"
                  />
                </label>
                {files.previousTC && (
                  <p className="text-sm text-green-600 mt-2">✓ {files.previousTC.name}</p>
                )}
              </div>

              {/* Passport Photo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Passport Photo</label>
                <label className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition block">
                  <Upload size={24} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-600">Image Only</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'passportPhoto')}
                    className="hidden"
                  />
                </label>
                {files.passportPhoto && (
                  <p className="text-sm text-green-600 mt-2">✓ {files.passportPhoto.name}</p>
                )}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pb-8">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Submitting...
                </>
              ) : (
                'Submit Admission'
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default NewAdmission;
