import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const FeeStructure = () => {
  // TODO: fetch from /api/principal/fees/structure?school_id=
  const [feeStructures, setFeeStructures] = useState([
    { id: 1, name: 'Tuition Fee', type: 'Monthly', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 2000, dueDate: '10th', lateFee: 50, gst: false, gstPercent: 0, status: 'Active', description: 'Regular tuition fee' },
    { id: 2, name: 'Transport Fee', type: 'Monthly', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 800, dueDate: '10th', lateFee: 20, gst: true, gstPercent: 5, status: 'Active', description: 'Bus transportation fees' },
    { id: 3, name: 'Library Fee', type: 'Annually', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 500, dueDate: '1st', lateFee: 0, gst: false, gstPercent: 0, status: 'Active', description: 'Library membership and resources' },
    { id: 4, name: 'Lab Fee', type: 'Quarterly', classes: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 1000, dueDate: '1st', lateFee: 30, gst: true, gstPercent: 5, status: 'Active', description: 'Science and computer lab fees' },
    { id: 5, name: 'Sports Fee', type: 'Annually', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 600, dueDate: '15th', lateFee: 0, gst: false, gstPercent: 0, status: 'Active', description: 'Sports activities and equipment' },
    { id: 6, name: 'Exam Fee', type: 'One Time', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 300, dueDate: '1st', lateFee: 0, gst: false, gstPercent: 0, status: 'Active', description: 'Examination and evaluation fees' },
    { id: 7, name: 'Development Fee', type: 'Annually', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 2500, dueDate: '1st', lateFee: 100, gst: true, gstPercent: 5, status: 'Active', description: 'School infrastructure and development' },
    { id: 8, name: 'Computer Fee', type: 'Monthly', classes: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], amount: 400, dueDate: '10th', lateFee: 20, gst: true, gstPercent: 5, status: 'Active', description: 'Computer lab resources' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Monthly',
    classes: [],
    amount: '',
    dueDate: '10th',
    lateFee: '',
    gst: false,
    gstPercent: '',
    description: '',
    status: 'Active'
  });

  const allClasses = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
  const feeTypes = ['Monthly', 'Quarterly', 'Annually', 'One Time'];
  const dueDates = Array.from({ length: 28 }, (_, i) => `${i + 1}${i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'}`);

  const getTypeColor = (type) => {
    const colors = {
      'Monthly': 'bg-blue-100 text-blue-800',
      'Quarterly': 'bg-purple-100 text-purple-800',
      'Annually': 'bg-green-100 text-green-800',
      'One Time': 'bg-orange-100 text-orange-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({
      name: '',
      type: 'Monthly',
      classes: [],
      amount: '',
      dueDate: '10th',
      lateFee: '',
      gst: false,
      gstPercent: '',
      description: '',
      status: 'Active'
    });
    setShowModal(true);
  };

  const handleEdit = (structure) => {
    setEditingId(structure.id);
    setFormData(structure);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.amount || formData.classes.length === 0) {
      alert('Please fill all required fields');
      return;
    }

    if (editingId) {
      setFeeStructures(feeStructures.map(s => s.id === editingId ? { ...formData, id: editingId } : s));
      alert('Fee structure updated successfully');
    } else {
      setFeeStructures([...feeStructures, { ...formData, id: Date.now() }]);
      alert('Fee structure added successfully');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setFeeStructures(feeStructures.filter(s => s.id !== id));
    setDeleteConfirm(null);
    alert('Fee structure deleted successfully');
  };

  const toggleClass = (className) => {
    setFormData(prev => ({
      ...prev,
      classes: prev.classes.includes(className)
        ? prev.classes.filter(c => c !== className)
        : [...prev.classes, className]
    }));
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Fee Structure</h1>
              <p className="text-gray-600 mt-2">Configure fee categories and amounts per class</p>
            </div>
            <button
              onClick={handleAddClick}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5" />
              Add Fee Structure
            </button>
          </div>

          {/* Fee Structure Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feeStructures.map(structure => (
              <div key={structure.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-6 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{structure.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(structure)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(structure.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2 flex-wrap">
                    <span className={`${getTypeColor(structure.type)} text-xs font-semibold px-3 py-1 rounded-full`}>
                      {structure.type}
                    </span>
                    <span className={`${structure.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} text-xs font-semibold px-3 py-1 rounded-full`}>
                      {structure.status}
                    </span>
                  </div>

                  <div className="text-sm text-gray-600">
                    <p className="font-semibold text-gray-900">{formatAmount(structure.amount)}</p>
                    <p className="text-xs mt-1">Due: {structure.dueDate}</p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {structure.classes.slice(0, 3).map(cls => (
                      <span key={cls} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {cls}
                      </span>
                    ))}
                    {structure.classes.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        +{structure.classes.length - 3}
                      </span>
                    )}
                  </div>

                  {structure.gst && (
                    <p className="text-xs text-orange-600 font-semibold">GST: {structure.gstPercent}% applicable</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add/Edit Modal */}
          {showModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId ? 'Edit Fee Structure' : 'Add Fee Structure'}
                  </h2>
                  <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Fee Category Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Fee Category Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Tuition Fee"
                    />
                  </div>

                  {/* Fee Type */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Fee Type *</label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {feeTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    {/* Amount */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Amount (₹) *</label>
                      <input
                        type="number"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  {/* Applicable Classes */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">Applicable Classes *</label>
                    <div className="grid grid-cols-5 gap-2">
                      {allClasses.map(cls => (
                        <label key={cls} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.classes.includes(cls)}
                            onChange={() => toggleClass(cls)}
                            className="rounded"
                          />
                          <span className="text-sm text-gray-700">{cls}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Due Date & Late Fee */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Due Date</label>
                      <select
                        value={formData.dueDate}
                        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {dueDates.map(date => (
                          <option key={date} value={date}>{date} of month</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Late Fee Penalty (₹/day)</label>
                      <input
                        type="number"
                        value={formData.lateFee}
                        onChange={(e) => setFormData({ ...formData, lateFee: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  {/* GST */}
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.gst}
                        onChange={(e) => setFormData({ ...formData, gst: e.target.checked, gstPercent: e.target.checked ? 5 : '' })}
                        className="rounded"
                      />
                      <span className="text-sm font-semibold text-gray-900">GST Applicable</span>
                    </label>
                    {formData.gst && (
                      <div className="flex-1">
                        <input
                          type="number"
                          value={formData.gstPercent}
                          onChange={(e) => setFormData({ ...formData, gstPercent: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="5"
                        />
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="3"
                      placeholder="Add any additional notes..."
                    />
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-4">
                    <label className="text-sm font-semibold text-gray-900">Status:</label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        checked={formData.status === 'Active'}
                        onChange={() => setFormData({ ...formData, status: 'Active' })}
                      />
                      <span className="text-sm text-gray-700">Active</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        checked={formData.status === 'Inactive'}
                        onChange={() => setFormData({ ...formData, status: 'Inactive' })}
                      />
                      <span className="text-sm text-gray-700">Inactive</span>
                    </label>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={handleSave}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      {editingId ? 'Update Fee Structure' : 'Add Fee Structure'}
                    </button>
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {deleteConfirm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg w-full max-w-md">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Delete Fee Structure?</h2>
                  <p className="text-gray-600 mb-6">
                    Deleting this will affect all pending fee records. This action cannot be undone.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleDelete(deleteConfirm)}
                      className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-semibold"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(null)}
                      className="flex-1 bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default FeeStructure;
