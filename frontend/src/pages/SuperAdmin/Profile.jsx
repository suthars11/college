import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateSuperAdminProfile, clearMessage, clearError } from '../../features/superAdmin/superAdminSlice.js';
import {
  User, Mail, Phone, ShieldCheck, ArrowLeft,
  Save, X, Lock, BadgeCheck, Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProfileAvatarUpload from '../../components/superAdmin/ProfileAvatarUpload.jsx';
import ChangePasswordForm from '../../components/superAdmin/ChangePasswordForm.jsx';
import toast from 'react-hot-toast';

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { authUser } = useSelector((state) => state.superAuth);
  const organization = authUser?.organization;
  const superAdmin = authUser?.superAdmin;

  const { loading, message, error } = useSelector((state) => state.superAdmin);

  const [editing, setEditing] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewPhoto, setPreviewPhoto] = useState('');

  // Sync preview when superAdmin loads
  useEffect(() => {
    if (superAdmin?.photo) setPreviewPhoto(superAdmin.photo);
  }, [superAdmin]);

  // Handle success / error feedback
  useEffect(() => {
    if (message) {
      toast.success(message);
      setEditing(false);
      setSelectedFile(null);
      dispatch(clearMessage());
    }
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [message, error, dispatch]);

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', e.target.name.value);
    if (selectedFile) formData.append('photo', selectedFile);

    dispatch(updateSuperAdminProfile(formData)).unwrap()
      .then(() => {
        toast.success('Profile updated successfully!');
        setEditing(false);
        setSelectedFile(null);
      })
      .catch((err) => {
        toast.error(err?.message || 'Update failed');
      });
  };

  const joinDate = superAdmin?.createdAt
    ? new Date(superAdmin.createdAt).toLocaleString('default', { month: 'long', year: 'numeric' })
    : '';

  return (
    <div
      className="min-h-screen font-sans text-slate-900"
      style={{
        backgroundColor: '#eef2f7',
        backgroundImage: `
          radial-gradient(circle at 50% 0%, #dae5ff 0%, #eef2f7 75%),
          linear-gradient(to right, rgba(85, 132, 234, 0.1) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(160, 190, 255, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 45px 45px, 45px 45px',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-800">
            Profile <span className="text-blue-600">Settings</span>
          </h1>
          <p className="text-slate-500 font-medium">Manage your identity and security protocols</p>
        </div>
        <button
          onClick={() => navigate('/superadmin-dashboard')}
          className="w-fit flex items-center gap-2 bg-white/80 backdrop-blur-sm text-slate-600 px-6 py-3 rounded-2xl border border-white shadow-sm hover:bg-blue-600 hover:text-white transition-all duration-300 font-bold"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* LEFT: Summary Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-2xl shadow-blue-900/10 border border-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-blue-600 to-indigo-500 -z-0 opacity-10"></div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-6">
                <div className="w-36 h-36 rounded-3xl bg-white p-1.5 shadow-xl border border-blue-50">
                  <div className="w-full h-full rounded-[1.4rem] bg-slate-100 flex items-center justify-center overflow-hidden">
                    {previewPhoto ? (
                      <img src={previewPhoto} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User size={60} className="text-slate-300" />
                    )}
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 border-4 border-white w-8 h-8 rounded-full shadow-lg flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>

              <div className="text-center space-y-1 mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center justify-center gap-2">
                  {superAdmin?.name || 'Loading...'} <BadgeCheck size={20} className="text-blue-500" />
                </h2>
                <p className="text-blue-600 font-bold text-sm uppercase tracking-widest">{superAdmin?.role}</p>
              </div>

              <div className="w-full space-y-4 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500"><Mail size={18} /></div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Email</p>
                    <p className="text-sm font-semibold truncate text-slate-700">{superAdmin?.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-500"><Calendar size={18} /></div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Joined</p>
                    <p className="text-sm font-semibold text-slate-700">{joinDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Edit Form + Security */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-white overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white/50">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                  <User size={20} />
                </div>
                Personal Details
              </h3>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="px-5 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all text-sm"
                >
                  Edit Profile
                </button>
              )}
            </div>

            <div className="p-8">
              {editing ? (
                <form onSubmit={handleSave} className="space-y-8">
                  <div className="flex flex-col items-center gap-4">
                    <ProfileAvatarUpload
                      photo={previewPhoto}
                      onFileSelect={(file) => {
                        setSelectedFile(file);
                        setPreviewPhoto(URL.createObjectURL(file));
                      }}
                    />
                    <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">Update Avatar</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[11px] font-black text-slate-400 uppercase ml-1">Full Name</label>
                      <input
                        type="text" name="name" defaultValue={superAdmin?.name} required
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-semibold text-slate-700"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => { setEditing(false); setPreviewPhoto(superAdmin?.photo || ''); setSelectedFile(null); }}
                      className="flex-1 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
                    >
                      <X size={20} /> Cancel
                    </button>
                    <button
                      type="submit" disabled={loading}
                      className="flex-1 py-4 bg-blue-600 rounded-2xl font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      <Save size={20} /> {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-4">
                  <div>
                    <p className="text-[11px] font-black text-slate-400 uppercase mb-2">Account Identity</p>
                    <p className="text-lg font-bold text-slate-700">{superAdmin?.name}</p>
                    <p className="text-sm text-slate-500 mt-1">This name is visible to all administrators in the system logs.</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-slate-400 uppercase mb-2">Verified Email</p>
                    <div className="flex items-center gap-2 text-lg font-bold text-slate-700">
                      {superAdmin?.email} <ShieldCheck size={18} className="text-green-500" />
                    </div>
                    <p className="text-sm text-slate-500 mt-1">Contact support to change your registered email address.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Security Section */}
          <div className="bg-white/70 rounded-[2.5rem] shadow-xl overflow-hidden p-2">
            <div className="bg-white/80 rounded-[2.2rem] p-6">
              <div className="flex items-center gap-4 mb-8 px-2">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
                  <Lock size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg tracking-tight">Security & Encryption</h3>
                  <p className="text-xs text-slate-500 font-medium tracking-wide">Manage your login credentials and MFA settings</p>
                </div>
              </div>
              <ChangePasswordForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;