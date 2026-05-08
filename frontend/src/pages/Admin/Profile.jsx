import { useMemo, useState, useEffect } from 'react';
import { ArrowLeft, Building2, Mail, Phone, UserCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProfileSkeleton from '../../components/admin/profile/ProfileSkeleton';
import EditProfileModal from '../../components/admin/profile/EditProfileModal';
import { useDispatch, useSelector } from 'react-redux';
import { updateAdminProfile, selectAdminLoading } from '../../features/admin/adminSlice';
import toast from 'react-hot-toast';
import ProfileHero from '../../components/admin/profile/ProfileHero';
import ProfileSectionCard from '../../components/admin/profile/ProfileSectionCard';
import { updateAuthProfile } from '../../features/auth/adminAuthSlice';

const getInitials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'AD';

const AdminProfile = () => {
  const navigate = useNavigate();

  // ✅ 1. Redux hooks first
  const dispatch = useDispatch();
  const { authUser } = useSelector((state) => state.adminAuth);
  const loading = useSelector(selectAdminLoading);
  console.log(authUser);

  // ✅ 2. Derived values from Redux
  const profile = authUser?.adminProfile;
  const darkMode = localStorage.getItem('adminDarkMode') === 'true';

  // ✅ 3. useState/useMemo that depend on profile
  const [isEditing, setIsEditing] = useState(false);
  // when setting form from profile, use avatarUrl correctly
  const [form, setForm] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    profileImage: profile?.avatarUrl || '', // ✅ this is correct
  });
  const initials = useMemo(() => getInitials(profile?.name), [profile]);

  const handleUpdate = () => {
    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("phone", form.phone);

    if (form.profileImage instanceof File) {
      formData.append("avatar", form.profileImage);
    }

    dispatch(updateAdminProfile(formData))
      .unwrap()
      .then((res) => {
        dispatch(updateAuthProfile(res.data));
        setIsEditing(false);
        toast.success("Profile updated successfully");
      })
      .catch((err) => {
        toast.error(err?.message || "Unable to update profile");
      });
  };

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile?.name || '',
        email: profile?.email || '',
        phone: profile?.phone || '',
        profileImage: profile?.avatarUrl || '',
      });
    }
  }, [profile]);

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors duration-200 ${darkMode
              ? 'border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700'
              : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
            disabled={false}
          >
            Edit Profile
          </button>
        </div>

        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Profile</h1>
          <p className={`mt-1 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            View and update your admin profile information.
          </p>
        </div>

        {!authUser ? (
          <ProfileSkeleton />
        ) : (
          <>
            <ProfileHero profile={profile} initials={initials} />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ProfileSectionCard title="Personal Info" darkMode={darkMode}>
                <p className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                  <UserCircle2 className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} /> {profile?.name || '-'}
                </p>
                <p className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                  <Building2 className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} /> {authUser?.schoolName || '-'}
                </p>
              </ProfileSectionCard>

              <ProfileSectionCard title="Contact Info" darkMode={darkMode}>
                <p className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                  <Mail className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} /> {profile?.email || '-'}
                </p>
                <p className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                  <Phone className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} /> {profile?.phone || '-'}
                </p>
              </ProfileSectionCard>

              <ProfileSectionCard title="Account Status" darkMode={darkMode}>
                <p className={`text-sm ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                  Role: <span className="font-semibold">{profile?.role || 'Admin'}</span>
                </p>
                <div className={`rounded-lg px-3 py-2 text-xs ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-50 text-gray-600'}`}>
                  Profile and settings are synced with your admin account.
                </div>
              </ProfileSectionCard>
            </div>

            <div className={`rounded-xl border p-5 shadow-md ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-white'}`}>
              <h3 className={`text-sm font-semibold uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Quick Actions
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-700 hover:scale-[1.01] active:scale-[0.99]"
                >
                  Update Profile
                </button>
                <button
                  onClick={() => navigate('/admin/dashboard/settings')}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${darkMode
                    ? 'border-gray-600 bg-gray-800 text-gray-200 hover:bg-gray-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  Open Settings
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {isEditing && (
        <EditProfileModal
          form={form}
          setForm={setForm}
          onSave={handleUpdate}
          onCancel={() => {
            setIsEditing(false);
            setForm({
              name: profile?.name || '',
              email: profile?.email || '',
              phone: profile?.phone || '',
              profileImage: profile?.avatarUrl || '',
            });
          }}
          saving={loading.updateProfile}
        />
      )}
    </div>
  );
};

export default AdminProfile;