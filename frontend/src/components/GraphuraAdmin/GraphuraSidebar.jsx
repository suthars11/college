import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, School, Users, FileText, Settings,
  BarChart3, CreditCard, Bell, User, LogOut,
  ChevronDown, ChevronRight, Globe, ShieldCheck,
  Building2, CalendarCheck, Award, TrendingUp,
  MessageSquare, HelpCircle, X, Sparkles
} from 'lucide-react';

const GraphuraSidebar = ({ onClose, handleLogout }) => {
  const navigate = useNavigate();
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMenu = (menuName) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/graphura-admin/dashboard',
      icon: LayoutDashboard,
      exact: true
    },
    {
      name: 'School Management',
      icon: School,
      submenus: [
        { name: 'Registration Requests', path: '/graphura-admin/organization-requests', icon: FileText, badge: 3 },
        { name: 'All Organizations', path: '/graphura-admin/schools', icon: Building2 },
        { name: 'Organization Details', path: '/graphura-admin/school-details', icon: Globe }
      ]
    },
    {
      name: 'School Admins',
      path: '/graphura-admin/users/admins',
      icon: ShieldCheck
    },

    {
      name: 'Analytics',
      path: '/graphura-admin/analytics',
      icon: BarChart3,
      badge: 'Live'
    },
    {
      name: 'Settings',
       path: '/graphura-admin/settings/general',
      icon: Settings,
      
    },
    {
      name: 'Notifications',
      path: '/graphura-admin/notifications',
      icon: Bell,
      badge: '5'
    }
  ];

  const bottomMenu = [
    {
      name: 'Profile',
      path: '/graphura-admin/profile',
      icon: User
    },
    {
      name: 'Help & Support',
      path: '/graphura-admin/support',
      icon: HelpCircle
    }
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Logo Section */}
      <div className="flex items-center justify-between p-5 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Graphura
            </h1>
            <p className="text-xs text-gray-400">Super Admin Console</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6">
        <nav className="space-y-1 px-3">
          {menuItems.map((item, index) => (
            <div key={index}>
              {item.submenus ? (
                <div>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                      expandedMenus[item.name]
                        ? 'bg-indigo-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    {expandedMenus[item.name] ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: expandedMenus[item.name] ? 'auto' : 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-8 mt-1 space-y-1">
                      {item.submenus.map((submenu, subIndex) => (
                        <NavLink
                          key={subIndex}
                          to={submenu.path}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 ${
                              isActive
                                ? 'bg-indigo-500/20 text-indigo-400 border-l-2 border-indigo-400'
                                : 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                            }`
                          }
                        >
                          <div className="flex items-center gap-3">
                            <submenu.icon className="w-4 h-4" />
                            <span className="text-sm">{submenu.name}</span>
                          </div>
                          {submenu.badge && (
                            <span className="px-2 py-0.5 text-xs bg-red-500 text-white rounded-full animate-pulse">
                              {submenu.badge}
                            </span>
                          )}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      item.badge === 'Premium' 
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white animate-pulse'
                        : item.badge === 'Live'
                        ? 'bg-green-500 text-white animate-pulse'
                        : 'bg-red-500 text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 p-4 space-y-2">
        {bottomMenu.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default GraphuraSidebar;