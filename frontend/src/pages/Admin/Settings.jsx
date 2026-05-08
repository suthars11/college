import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Languages, MapPin, Palette, Phone, School, UploadCloud } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import LoadingButton from '../../components/admin/ui/LoadingButton';
import InputField from '../../components/admin/settings/InputField';
import PasswordField from '../../components/admin/settings/PasswordField';
import SettingsCard from '../../components/admin/settings/SettingsCard';
import SettingsLayout from '../../components/admin/settings/SettingsLayout';
import SettingsSidebar from '../../components/admin/settings/SettingsSidebar';
import ToggleSwitch from '../../components/admin/settings/ToggleSwitch';
import { useDispatch, useSelector } from 'react-redux';
import { getAdminSettings, updateAdminSettings, changeAdminPassword, selectAdminLoading, selectAdminError, selectAdminSettings } from '../../features/admin/adminSlice';
import toast from 'react-hot-toast';

const Settings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [initialSettings, setInitialSettings] = useState(null);

  const settings = useSelector(selectAdminSettings);
  const loading = useSelector(selectAdminLoading);
  const error = useSelector(selectAdminError);

  const [activeTab, setActiveTab] = useState('password');
  const [logoDragActive, setLogoDragActive] = useState(false);
  const [inlineError, setInlineError] = useState('');

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [settingsForm, setSettingsForm] = useState({
    school: {
      schoolName: '',
      address: '',
      contactNumber: '',
      logoUrl: '',
    },
    notifications: {
      emailNotifications: true,
      smsAlerts: false,
      appNotifications: true,
    },
    uiPreferences: {
      darkMode: false,
      language: 'en',
      accentColor: '#2563eb',
    },
  });

  const logoPreview = useMemo(() => settingsForm.school.logoUrl, [settingsForm.school.logoUrl]);
  const darkMode = settingsForm.uiPreferences?.darkMode ?? (localStorage.getItem('adminDarkMode') === 'true');
  const accentColor = settingsForm.uiPreferences?.accentColor || '#2563eb';

  useEffect(() => {
    localStorage.setItem('adminDarkMode', String(Boolean(settingsForm.uiPreferences?.darkMode)));
    localStorage.setItem('adminLanguage', settingsForm.uiPreferences?.language || 'en');
    localStorage.setItem('adminAccentColor', settingsForm.uiPreferences?.accentColor || '#2563eb');
  }, [settingsForm.uiPreferences]);

  useEffect(() => {
    if (!settings) return;
    const normalized = {
      ...settings,
      uiPreferences: {
        darkMode: settings.uiPreferences?.darkMode ?? false,
        language: settings.uiPreferences?.language || 'en',
        accentColor: settings.uiPreferences?.accentColor || '#2563eb',
      },
    };
    setSettingsForm(normalized);
    setInitialSettings(normalized);
    localStorage.setItem('adminDarkMode', String(normalized.uiPreferences.darkMode));
    localStorage.setItem('adminLanguage', normalized.uiPreferences.language);
    localStorage.setItem('adminAccentColor', normalized.uiPreferences.accentColor);
  }, [settings]);

  const handleLogoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setSettingsForm((prev) => ({
        ...prev,
        school: {
          ...prev.school,
          logoUrl: String(reader.result || ''),
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleLogoDrop = (event) => {
    event.preventDefault();
    setLogoDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setSettingsForm((prev) => ({
        ...prev,
        school: {
          ...prev.school,
          logoUrl: String(reader.result || ''),
        },
      }));
    };
    reader.readAsDataURL(file);
  };
  const handlePasswordChange = () => {
    setInlineError('');
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      setInlineError('All password fields are required.');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setInlineError('New password must be at least 6 characters.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setInlineError('Confirm password does not match new password.');
      return;
    }
    dispatch(changeAdminPassword(passwordForm))
      .unwrap()
      .then(() => {
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        toast.success('Password changed successfully');
      })
      .catch((err) => toast.error(err?.message || 'Failed to change password'));
  };

  const handleSaveSettings = () => {
    dispatch(updateAdminSettings(settingsForm))
      .unwrap()
      .then(() => toast.success('Settings updated successfully'))
      .catch((err) => toast.error(err?.message || 'Failed to update settings'));
  };

  const handleCancelSection = () => {
    if (!initialSettings) {
      return;
    }
    setSettingsForm(initialSettings);
    setInlineError('');
  };

  const sectionMotion = {
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
    transition: { duration: 0.2 },
  };

  if (loading.settings) {
    return (
      <div className={`min-h-screen p-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto animate-pulse space-y-4">
          <div className={`h-12 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div className={`h-72 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
            <div className={`h-96 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors duration-200 ${darkMode ? 'border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700' : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
        </div>

        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Settings</h1>
          <p className={`mt-1 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Manage password, school details, notifications, and UI preferences.
          </p>
        </div>

        <SettingsLayout
          darkMode={darkMode}
          sidebar={<SettingsSidebar activeTab={activeTab} onChange={setActiveTab} darkMode={darkMode} />}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'password' && (
              <motion.div key="password" {...sectionMotion}>
                <SettingsCard
                  darkMode={darkMode}
                  title="Change Password"
                  subtitle="Update your credentials securely."
                >
                  <div className="mx-auto max-w-xl space-y-4">
                    <PasswordField
                      darkMode={darkMode}
                      label="Current Password"
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                      placeholder="Enter current password"
                    />
                    <PasswordField
                      darkMode={darkMode}
                      showStrength
                      label="New Password"
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                      placeholder="Enter new password"
                    />
                    <PasswordField
                      darkMode={darkMode}
                      label="Confirm Password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                      placeholder="Confirm new password"
                    />
                    {inlineError ? <p className="text-sm text-red-500">{inlineError}</p> : null}

                    <div className="flex flex-wrap gap-2 pt-2">
                      <LoadingButton
                        onClick={handlePasswordChange}
                        loading={loading.changePassword}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-[1.01] active:scale-[0.99]"
                      >
                        Save Changes
                      </LoadingButton>
                      <button
                        onClick={() => {
                          setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                          setInlineError('');
                        }}
                        className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${darkMode
                          ? 'border-gray-600 bg-gray-800 text-gray-200 hover:bg-gray-700'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                          }`}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </SettingsCard>
              </motion.div>
            )}

            {activeTab === 'school' && (
              <motion.div key="school" {...sectionMotion}>
                <SettingsCard
                  darkMode={darkMode}
                  title="School Settings"
                  subtitle="Manage institutional information and branding assets."
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <InputField
                      darkMode={darkMode}
                      icon={School}
                      label="School Name"
                      value={settingsForm.school.schoolName}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          school: { ...prev.school, schoolName: e.target.value },
                        }))
                      }
                      placeholder="Enter school name"
                    />

                    <InputField
                      darkMode={darkMode}
                      icon={Phone}
                      label="Contact Number"
                      value={settingsForm.school.contactNumber}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          school: { ...prev.school, contactNumber: e.target.value },
                        }))
                      }
                      placeholder="Enter contact number"
                    />

                    <div className="md:col-span-2">
                      <InputField
                        darkMode={darkMode}
                        icon={MapPin}
                        label="Address"
                        as="textarea"
                        value={settingsForm.school.address}
                        onChange={(e) =>
                          setSettingsForm((prev) => ({
                            ...prev,
                            school: { ...prev.school, address: e.target.value },
                          }))
                        }
                        placeholder="Enter school address"
                        rows={3}
                      />
                    </div>

                    <div className="md:col-span-2 space-y-3">
                      <label className={`block text-xs font-medium uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Logo Upload
                      </label>
                      <label
                        onDragOver={(e) => {
                          e.preventDefault();
                          setLogoDragActive(true);
                        }}
                        onDragLeave={() => setLogoDragActive(false)}
                        onDrop={handleLogoDrop}
                        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-center transition-all duration-200 ${logoDragActive
                          ? 'border-blue-500 bg-blue-50 text-gray-900'
                          : darkMode
                            ? 'border-gray-600 bg-gray-800 text-gray-200 hover:bg-gray-700'
                            : 'border-gray-300 bg-gray-50 text-gray-700 hover:bg-white'
                          }`}
                      >
                        <UploadCloud className="h-6 w-6 text-blue-500" />
                        <p className="text-sm">Drag and drop logo here, or click to upload</p>
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>PNG, JPG up to 2MB</p>
                        <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                      </label>

                      <InputField
                        darkMode={darkMode}
                        label="Or Paste Logo URL"
                        value={settingsForm.school.logoUrl}
                        onChange={(e) =>
                          setSettingsForm((prev) => ({
                            ...prev,
                            school: { ...prev.school, logoUrl: e.target.value },
                          }))
                        }
                        placeholder="https://..."
                      />

                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="School logo"
                          className={`h-20 w-20 rounded-xl border object-cover ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
                        />
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <LoadingButton
                      onClick={handleSaveSettings}
                      loading={loading.settings}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-[1.01] active:scale-[0.99]"
                    >
                      Save Changes
                    </LoadingButton>
                    <button
                      onClick={handleCancelSection}
                      className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${darkMode
                        ? 'border-gray-600 bg-gray-800 text-gray-200 hover:bg-gray-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      Cancel
                    </button>
                  </div>
                </SettingsCard>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div key="notifications" {...sectionMotion}>
                <SettingsCard
                  darkMode={darkMode}
                  title="Notification Settings"
                  subtitle="Control how and where updates are delivered."
                >
                  <div className="space-y-3">
                    <ToggleSwitch
                      darkMode={darkMode}
                      label="Email Notifications"
                      description="Receive system notices and updates via email."
                      checked={Boolean(settingsForm.notifications.emailNotifications)}
                      onChange={(value) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          notifications: { ...prev.notifications, emailNotifications: value },
                        }))
                      }
                    />
                    <ToggleSwitch
                      darkMode={darkMode}
                      label="SMS Alerts"
                      description="Get urgent alerts directly to your registered number."
                      checked={Boolean(settingsForm.notifications.smsAlerts)}
                      onChange={(value) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          notifications: { ...prev.notifications, smsAlerts: value },
                        }))
                      }
                    />
                    <ToggleSwitch
                      darkMode={darkMode}
                      label="App Notifications"
                      description="Display in-app real-time updates and reminders."
                      checked={Boolean(settingsForm.notifications.appNotifications)}
                      onChange={(value) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          notifications: { ...prev.notifications, appNotifications: value },
                        }))
                      }
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <LoadingButton
                      onClick={handleSaveSettings}
                      loading={loading.settings}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-[1.01] active:scale-[0.99]"
                    >
                      Save Changes
                    </LoadingButton>
                    <button
                      onClick={handleCancelSection}
                      className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${darkMode
                        ? 'border-gray-600 bg-gray-800 text-gray-200 hover:bg-gray-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      Cancel
                    </button>
                  </div>
                </SettingsCard>
              </motion.div>
            )}

            {activeTab === 'ui' && (
              <motion.div key="ui" {...sectionMotion}>
                <SettingsCard
                  darkMode={darkMode}
                  title="UI Preferences"
                  subtitle="Customize display behavior and appearance."
                >
                  <div className="space-y-3">
                    <ToggleSwitch
                      darkMode={darkMode}
                      label="Dark Mode"
                      description="Switch to a darker interface for low-light viewing."
                      checked={Boolean(settingsForm.uiPreferences.darkMode)}
                      onChange={(value) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          uiPreferences: { ...prev.uiPreferences, darkMode: value },
                        }))
                      }
                    />

                    <InputField
                      darkMode={darkMode}
                      icon={Languages}
                      label="Language"
                      as="select"
                      value={settingsForm.uiPreferences.language}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          uiPreferences: { ...prev.uiPreferences, language: e.target.value },
                        }))
                      }
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi</option>
                      <option value="es">Spanish</option>
                    </InputField>

                    <InputField
                      darkMode={darkMode}
                      icon={Palette}
                      label="Accent Color"
                      type="color"
                      value={accentColor}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          uiPreferences: { ...prev.uiPreferences, accentColor: e.target.value },
                        }))
                      }
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <LoadingButton
                      onClick={handleSaveSettings}
                      loading={loading.settings}
                      className="text-white hover:scale-[1.01] active:scale-[0.99]"
                      style={{ background: `linear-gradient(90deg, ${accentColor}, #4f46e5)` }}
                    >
                      Save Changes
                    </LoadingButton>
                    <button
                      onClick={handleCancelSection}
                      className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${darkMode
                        ? 'border-gray-600 bg-gray-800 text-gray-200 hover:bg-gray-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      Cancel
                    </button>
                  </div>
                </SettingsCard>
              </motion.div>
            )}
          </AnimatePresence>
        </SettingsLayout>
      </div>
    </div>
  );
};

export default Settings;
