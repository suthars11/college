import React, { useState } from 'react';
import {
  Bell,
  Sun,
  Lock,
  Shield,
  Mail,
  FileText,
  MessageSquare,
  User,
  Globe,
  Save,
  Key
} from 'lucide-react';
import Card from '../../components/teacher/Card';

const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    assignmentAlerts: true,
    messageAlerts: true,
    attendanceAlerts: false,
    twoFactorAuth: false,
    language: 'en',
    timezone: 'UTC'
  });

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-gray-500">Manage your account preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Navigation */}
        <Card>
          <div className="p-4">
            <nav className="space-y-2">
              <button className="w-full rounded-lg bg-blue-50 p-3 text-blue-600 flex items-center space-x-3">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </button>
              <button className="w-full rounded-lg p-3 transition-colors hover:bg-gray-50 flex items-center space-x-3">
                <Shield className="w-5 h-5" />
                <span>Privacy & Security</span>
              </button>
              <button className="w-full rounded-lg p-3 transition-colors hover:bg-gray-50 flex items-center space-x-3">
                <Globe className="w-5 h-5" />
                <span>Preferences</span>
              </button>
              <button className="w-full rounded-lg p-3 transition-colors hover:bg-gray-50 flex items-center space-x-3">
                <User className="w-5 h-5" />
                <span>Account</span>
              </button>
            </nav>
          </div>
        </Card>

        {/* Main Settings Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Notification Settings */}
          <Card>
            <div className="p-6">
              <h2 className="mb-4 flex items-center text-xl font-semibold text-gray-900">
                <Bell className="w-5 h-5 mr-2" />
                Notification Settings
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">Email Notifications</p>
                      <p className="text-sm text-gray-500">
                        Receive updates via email
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={() => handleToggle('emailNotifications')}
                      className="sr-only peer"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-focus:outline-none 
                      peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full 
                      peer-checked:after:border-white after:content-[''] after:absolute 
                      after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 
                      after:border after:rounded-full after:h-5 after:w-5 after:transition-all 
                      peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">Assignment Alerts</p>
                      <p className="text-sm text-gray-500">
                        Get notified about new assignments and submissions
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.assignmentAlerts}
                      onChange={() => handleToggle('assignmentAlerts')}
                      className="sr-only peer"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-focus:outline-none 
                      peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full 
                      peer-checked:after:border-white after:content-[''] after:absolute 
                      after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 
                      after:border after:rounded-full after:h-5 after:w-5 after:transition-all 
                      peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">Message Alerts</p>
                      <p className="text-sm text-gray-500">
                        Get notified when you receive messages
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.messageAlerts}
                      onChange={() => handleToggle('messageAlerts')}
                      className="sr-only peer"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-focus:outline-none 
                      peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full 
                      peer-checked:after:border-white after:content-[''] after:absolute 
                      after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 
                      after:border after:rounded-full after:h-5 after:w-5 after:transition-all 
                      peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </Card>

          {/* Theme Settings */}
          <Card>
            <div className="p-6">
              <h2 className="mb-4 flex items-center text-xl font-semibold text-gray-900">
                <Sun className="w-5 h-5 mr-2" />
                Appearance
              </h2>
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-start space-x-3">
                  <Sun className="mt-0.5 h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Light theme is active</p>
                    <p className="text-sm text-gray-600">
                      The teacher workspace follows the admin dashboard light theme for consistent navigation and readability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Security Settings */}
          <Card>
            <div className="p-6">
              <h2 className="mb-4 flex items-center text-xl font-semibold text-gray-900">
                <Lock className="w-5 h-5 mr-2" />
                Security
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                      <p className="text-sm text-gray-500">
                        Add an extra layer of security
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.twoFactorAuth}
                      onChange={() => handleToggle('twoFactorAuth')}
                      className="sr-only peer"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-focus:outline-none 
                      peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full 
                      peer-checked:after:border-white after:content-[''] after:absolute 
                      after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 
                      after:border after:rounded-full after:h-5 after:w-5 after:transition-all 
                      peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <button className="w-full flex items-center justify-between p-4 
                  bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <Key className="h-5 w-5 text-gray-600" />
                    <div className="text-left">
                      <p className="font-medium text-gray-900">Change Password</p>
                      <p className="text-sm text-gray-500">
                        Update your password regularly
                      </p>
                    </div>
                  </div>
                  <span className="text-blue-500">→</span>
                </button>
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="flex items-center px-6 py-3 bg-gradient-to-r 
              from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg 
              transform hover:scale-105 transition-all duration-200">
              <Save className="w-5 h-5 mr-2" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
