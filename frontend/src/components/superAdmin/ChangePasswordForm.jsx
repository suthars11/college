import React, { useState } from 'react';

const ChangePasswordForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ current: '', new: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.current) {
      setError('Current password is required');
      return;
    }
    if (form.new !== form.confirm) {
      setError('New passwords do not match');
      return;
    }
    // simulate success
    setSuccess('Password changed successfully');
    setForm({ current: '', new: '', confirm: '' });
    if (onSuccess) onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg  mx-auto">
      <h3 className="text-xl font-semibold mb-4">Change Password</h3>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && <p className="text-green-500 mb-2">{success}</p>}
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Current Password</label>
          <input
            type="password"
            name="current"
            value={form.current}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-purple-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">New Password</label>
          <input
            type="password"
            name="new"
            value={form.new}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-purple-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Confirm New Password</label>
          <input
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-purple-400"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:scale-105 transition"
        >
          Update Password
        </button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;