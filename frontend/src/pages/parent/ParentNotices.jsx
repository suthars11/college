import React, { useState, useCallback } from "react";
import {
  Bell,
  Calendar,
  CalendarRange,
  Star,
  X,
  Download,
  ImageIcon,
  BookmarkCheck,
  Trophy,
  Medal,
  Briefcase,
  Users,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

export default function ParentNotices() {
  const galleryPhotos = [
    { src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300', alt: 'School building exterior view' },
    { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300', alt: 'Students in classroom learning session' },
    { src: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300', alt: 'School activity and student engagement' },
    { src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300', alt: 'Students collaborating during school event' },
    { src: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=300', alt: 'School sports and athletics moment' },
    { src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300', alt: 'School football event in action' },
  ];
  const fallbackImage = 'https://placehold.co/300x300/e2e8f0/94a3b8?text=Image+Unavailable';

  // TODO: fetch from /api/parent/notices?school_id=&student_id= on Notices tab load
  // TODO: fetch from /api/parent/events?school_id=&student_id= on Events tab load
  // TODO: fetch from /api/parent/activities?school_id=&student_id= on Activities tab load

  const [activeTab, setActiveTab] = useState("notices");
  const [selectedNoticeId, setSelectedNoticeId] = useState(null);
  const [noticeReadStatus, setNoticeReadStatus] = useState({});
  const [selectedEventPhotos, setSelectedEventPhotos] = useState(null);
  const [eventRsvp, setEventRsvp] = useState({});
  const [filterCategory, setFilterCategory] = useState("All");

  // Dummy Notices Data
  const dummyNotices = [
    {
      id: 1,
      title: "Annual Exam Schedule Released",
      category: "Exam",
      content: "The annual examinations for all classes have been scheduled. Please check the detailed schedule available in your student portal. Classes VI to X will have exams from April 15 to May 10, 2026.",
      date: "Mar 20, 2026",
      unread: true,
      attachment: true,
      attachmentName: "exam_schedule.pdf",
    },
    {
      id: 2,
      title: "School Closed on Holi",
      category: "Holiday",
      content: "The school will remain closed on March 29 and 30, 2026, on the occasion of Holi. Classes will resume on March 31, 2026.",
      date: "Mar 18, 2026",
      unread: false,
      attachment: false,
    },
    {
      id: 3,
      title: "PTM Scheduled for Class 6",
      category: "Academic",
      content: "Parent-Teacher Meeting is scheduled for Class 6 on April 5, 2026, from 2:00 PM to 5:00 PM. Teachers will share individual performance reports and discuss academic progress.",
      date: "Mar 16, 2026",
      unread: true,
      attachment: false,
    },
    {
      id: 4,
      title: "Result Declaration Date",
      category: "Exam",
      content: "The results of the mid-term exams will be declared on April 10, 2026. Reports will be available in the student portal from 10:00 AM onwards.",
      date: "Mar 15, 2026",
      unread: true,
      attachment: false,
    },
    {
      id: 5,
      title: "New Library Books Available",
      category: "General",
      content: "We are pleased to announce the addition of 500 new books to our school library. Latest releases in fiction, non-fiction, and reference materials are now available for student borrowing.",
      date: "Mar 12, 2026",
      unread: false,
      attachment: false,
    },
    {
      id: 6,
      title: "Sports Day Postponed",
      category: "Urgent",
      content: "Due to unfavorable weather conditions, the Annual Sports Day has been postponed from April 5 to April 12, 2026. Revised schedule and other details will be shared soon.",
      date: "Mar 10, 2026",
      unread: true,
      attachment: false,
    },
    {
      id: 7,
      title: "Fee Due Reminder",
      category: "Academic",
      content: "Kindly note that monthly fees for April 2026 are due on or before March 31, 2026. Late payment will attract additional charges. Payment can be made online or at the school office.",
      date: "Mar 8, 2026",
      unread: false,
      attachment: false,
    },
    {
      id: 8,
      title: "Summer Vacation Dates",
      category: "Holiday",
      content: "Summer vacation will commence from May 25, 2026, and classes will resume on June 14, 2026. Holiday homework will be provided to all students.",
      date: "Mar 5, 2026",
      unread: false,
      attachment: false,
    },
  ];

  // Dummy Events Data
  const dummyEvents = {
    upcoming: [
      {
        id: 1,
        name: "Annual Sports Day",
        date: "Apr 12, 2026",
        time: "9:00 AM - 4:00 PM",
        venue: "School Ground",
        category: "Sports",
        participants: "All Students",
      },
      {
        id: 2,
        name: "Science Exhibition",
        date: "Apr 12, 2026",
        time: "10:00 AM - 3:00 PM",
        venue: "School Hall",
        category: "Academic",
        participants: "Class 5-8",
      },
      {
        id: 3,
        name: "Cultural Fest",
        date: "Apr 20, 2026",
        time: "11:00 AM - 5:00 PM",
        venue: "Auditorium",
        category: "Cultural",
        participants: "All Students",
      },
      {
        id: 4,
        name: "School Trip to Science Museum",
        date: "Apr 28, 2026",
        time: "8:00 AM - 5:00 PM",
        venue: "Outside",
        category: "Trip",
        participants: "Class 6-8",
      },
    ],
    past: [
      {
        id: 5,
        name: "Republic Day",
        date: "Jan 26, 2026",
        category: "Cultural",
        hasPhotos: true,
      },
      {
        id: 6,
        name: "Math Olympiad",
        date: "Feb 10, 2026",
        category: "Academic",
        hasPhotos: false,
      },
      {
        id: 7,
        name: "Teachers Workshop",
        date: "Feb 22, 2026",
        category: "Academic",
        hasPhotos: false,
      },
      {
        id: 8,
        name: "Independence Day",
        date: "Aug 15, 2025",
        category: "Cultural",
        hasPhotos: true,
      },
    ],
  };

  // Dummy Activities Data
  const dummyActivities = {
    summary: {
      totalParticipated: 12,
      awardsWon: 3,
      upcoming: 2,
    },
    timeline: [
      {
        id: 1,
        name: "Inter School Science Quiz",
        category: "Academic",
        date: "Jan 15, 2026",
        status: "Winner",
        description: "Won first place in the inter-school science quiz competition.",
      },
      {
        id: 2,
        name: "Annual Sports Day 100m Race",
        category: "Sports",
        date: "Dec 10, 2025",
        status: "Runner Up",
        description: "Ran 100m race and secured second position.",
      },
      {
        id: 3,
        name: "Drawing Competition",
        category: "Art",
        date: "Nov 20, 2025",
        status: "Participated",
        description: "Participated in the inter-class drawing competition.",
      },
      {
        id: 4,
        name: "Math Olympiad",
        category: "Academic",
        date: "Feb 10, 2026",
        status: "Participated",
        description: "Participated as a school representative.",
      },
      {
        id: 5,
        name: "Cultural Dance Performance",
        category: "Cultural",
        date: "Jan 26, 2026",
        status: "Participated",
        description: "Performed classical dance at the Republic Day event.",
      },
      {
        id: 6,
        name: "Chess Tournament",
        category: "Sports",
        date: "Mar 5, 2026",
        status: "Winner",
        description: "Won the inter-house chess tournament.",
      },
      {
        id: 7,
        name: "Essay Writing Competition",
        category: "Academic",
        date: "Apr 15, 2026",
        status: "Upcoming",
        description: "Upcoming essay writing competition.",
      },
      {
        id: 8,
        name: "Science Exhibition",
        category: "Academic",
        date: "Apr 12, 2026",
        status: "Upcoming",
        description: "Upcoming science exhibition participation.",
      },
    ],
    certificates: [
      {
        id: 1,
        title: "Science Quiz Champion",
        eventName: "Inter School Science Quiz",
        date: "Jan 15, 2026",
        icon: "trophy",
      },
      {
        id: 2,
        title: "Chess Tournament Winner",
        eventName: "Inter-House Chess Tournament",
        date: "Mar 5, 2026",
        icon: "medal",
      },
      {
        id: 3,
        title: "Runner Up Sports Day",
        eventName: "Annual Sports Day 100m Race",
        date: "Dec 10, 2025",
        icon: "star",
      },
    ],
  };

  // Initialize notice read status from dummy data
  if (Object.keys(noticeReadStatus).length === 0) {
    const initialStatus = {};
    dummyNotices.forEach((notice) => {
      initialStatus[notice.id] = notice.unread;
    });
  }

  // Mark notice as read
  const handleNoticeClick = useCallback(
    (noticeId) => {
      setSelectedNoticeId(noticeId);
      if (noticeReadStatus[noticeId]) {
        setNoticeReadStatus((prev) => ({
          ...prev,
          [noticeId]: false,
        }));
      }
    },
    [noticeReadStatus]
  );

  // Get unread count
  const unreadCount = dummyNotices.filter((n) => noticeReadStatus[n.id] !== false).length;

  // Filter notices
  const filteredNotices =
    filterCategory === "All"
      ? dummyNotices
      : dummyNotices.filter((n) => n.category === filterCategory);

  // Get category colors
  const getCategoryColor = (category) => {
    const colors = {
      Academic: { icon: "BookmarkCheck", bg: "bg-blue-600", light: "bg-blue-50", text: "text-blue-600" },
      Exam: { icon: "BookmarkCheck", bg: "bg-purple-600", light: "bg-purple-50", text: "text-purple-600" },
      Holiday: { icon: "Calendar", bg: "bg-green-600", light: "bg-green-50", text: "text-green-600" },
      Urgent: { icon: "BookmarkCheck", bg: "bg-rose-600", light: "bg-rose-50", text: "text-rose-600" },
      General: { icon: "BookmarkCheck", bg: "bg-slate-600", light: "bg-slate-50", text: "text-slate-600" },
      Sports: { icon: "Briefcase", bg: "bg-orange-600", light: "bg-orange-50", text: "text-orange-600" },
      Cultural: { icon: "Star", bg: "bg-purple-600", light: "bg-purple-50", text: "text-purple-600" },
      Trip: { icon: "Calendar", bg: "bg-teal-600", light: "bg-teal-50", text: "text-teal-600" },
      Art: { icon: "Star", bg: "bg-pink-600", light: "bg-pink-50", text: "text-pink-600" },
    };
    return colors[category] || colors.General;
  };

  const getEventTopBannerColor = (category) => {
    const colors = {
      Sports: "bg-orange-500",
      Cultural: "bg-purple-500",
      Academic: "bg-blue-500",
      Holiday: "bg-green-500",
      Trip: "bg-teal-500",
    };
    return colors[category] || "bg-slate-500";
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      Winner: "bg-blue-600 text-white",
      "Runner Up": "bg-amber-400 text-slate-800",
      Participated: "bg-emerald-500 text-white",
      Upcoming: "bg-yellow-300 text-slate-800",
    };
    return colors[status] || "bg-slate-100 text-slate-800";
  };

  const handleEventRsvp = (eventId, response) => {
    setEventRsvp((prev) => ({
      ...prev,
      [eventId]: response,
    }));
  };

  const selectedNotice = dummyNotices.find((n) => n.id === selectedNoticeId);

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      {/* --- Tab Navigation --- */}
      <div className="mb-8 flex gap-0">
        <div className="bg-white rounded-[2rem] p-2 border border-slate-100 shadow-sm inline-flex gap-2">
          {[
            { id: "notices", label: "Notices" },
            { id: "events", label: "Events" },
            { id: "activities", label: "Activities" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-xl font-black text-sm transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ========== TAB 1: NOTICES ========== */}
      {activeTab === "notices" && (
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Bell className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-black text-slate-800">School Notices</h2>
            </div>
            <div className="bg-white px-3 py-1 rounded-full border border-slate-100 text-xs font-black text-rose-500">
              {unreadCount} Unread
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {["All", "Academic", "Exam", "Holiday", "Urgent", "General"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  filterCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-slate-100 text-slate-400 hover:text-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Notices List */}
          <div className="space-y-3">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => handleNoticeClick(notice.id)}
                className="bg-white rounded-[2rem] border border-slate-100 p-6 hover:shadow-md transition-all cursor-pointer flex gap-4"
              >
                {/* Left: Category Icon */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      getCategoryColor(notice.category).light
                    }`}
                  >
                    <BookmarkCheck
                      className={`w-7 h-7 ${getCategoryColor(notice.category).text}`}
                    />
                  </div>
                  {noticeReadStatus[notice.id] && (
                    <div className="absolute top-0 right-0 w-4 h-4 bg-blue-600 rounded-full border-2 border-white"></div>
                  )}
                </div>

                {/* Right: Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-black px-2 py-1 rounded-full ${
                          getCategoryColor(notice.category).light
                        } ${getCategoryColor(notice.category).text}`}
                      >
                        {notice.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-black text-slate-800 text-base mb-1">{notice.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2 mb-3">{notice.content.substring(0, 80)}...</p>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>📅 {notice.date}</span>
                    <div className="flex items-center gap-2">
                      <span>{noticeReadStatus[notice.id] ? "Unread" : "Read"}</span>
                      {notice.attachment && <span>📎</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========== TAB 2: EVENTS ========== */}
      {activeTab === "events" && (
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <CalendarRange className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-black text-slate-800">School Events</h2>
            </div>
            <div className="bg-white px-4 py-2 rounded-full border border-slate-100 text-xs font-black text-blue-600">
              April 2026
            </div>
          </div>

          {/* Upcoming Events Section */}
          <div className="mb-12">
            <h3 className="font-bold text-lg text-slate-800 mb-4">Upcoming Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dummyEvents.upcoming.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all"
                >
                  {/* Top Banner */}
                  <div
                    className={`h-3 ${getEventTopBannerColor(event.category)}`}
                  ></div>
                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-black px-2 py-1 rounded-full ${
                          getCategoryColor(event.category).light
                        } ${getCategoryColor(event.category).text}`}
                      >
                        {event.category}
                      </span>
                    </div>
                    <h4 className="font-black text-slate-800 text-lg mb-3">{event.name}</h4>
                    <div className="space-y-2 text-sm text-slate-600 mb-4">
                      <p>📅 {event.date}</p>
                      <p>🕐 {event.time}</p>
                      <p>📍 {event.venue}</p>
                      <p>👥 {event.participants}</p>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <p className="text-xs text-slate-600 font-bold mb-3">Will you attend?</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEventRsvp(event.id, "yes")}
                          className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all ${
                            eventRsvp[event.id] === "yes"
                              ? "bg-emerald-500 text-white"
                              : "border border-emerald-500 text-emerald-600 hover:bg-emerald-50"
                          }`}
                        >
                          ✅ Yes
                        </button>
                        <button
                          onClick={() => handleEventRsvp(event.id, "no")}
                          className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all ${
                            eventRsvp[event.id] === "no"
                              ? "bg-rose-500 text-white"
                              : "border border-rose-500 text-rose-600 hover:bg-rose-50"
                          }`}
                        >
                          ❌ No
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Events Section */}
          <div>
            <h3 className="font-bold text-lg text-slate-800 mb-4">Past Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dummyEvents.past.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-[2rem] border border-slate-100 p-6 hover:shadow-md transition-all"
                >
                  <h4 className="font-bold text-slate-800 text-base mb-2">{event.name}</h4>
                  <p className="text-xs text-slate-400 mb-3">{event.date}</p>
                  {event.hasPhotos && (
                    <button
                      onClick={() => setSelectedEventPhotos(event.id)}
                      className="bg-blue-50 text-blue-600 px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 hover:bg-blue-100 transition-all"
                    >
                      📷 View Photos
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========== TAB 3: ACTIVITIES ========== */}
      {activeTab === "activities" && (
        <div>
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-1">
              <Star className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-black text-slate-800">Activities & Achievements</h2>
            </div>
            <p className="text-slate-400 text-sm">Your child's participation and awards</p>
          </div>

          {/* Participation Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { label: "Total Activities Participated", value: dummyActivities.summary.totalParticipated },
              { label: "Awards Won", value: dummyActivities.summary.awardsWon },
              { label: "Upcoming Activities", value: dummyActivities.summary.upcoming },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm"
              >
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                  {stat.label}
                </p>
                <p className="text-3xl font-black text-blue-600">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Activity Timeline */}
          <div className="mb-12">
            <h3 className="font-bold text-xl text-slate-800 mb-6">Activity Timeline</h3>
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-7 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-slate-200"></div>

              {/* Timeline Items */}
              <div className="space-y-6">
                {dummyActivities.timeline.map((activity, idx) => (
                  <div key={activity.id} className="relative pl-20">
                    {/* Circle Indicator */}
                    <div
                      className={`absolute left-0 w-14 h-14 rounded-full border-2 flex items-center justify-center ${
                        activity.status === "Upcoming"
                          ? "border-amber-400 bg-white"
                          : "border-blue-600 bg-blue-600"
                      }`}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${
                          activity.status === "Upcoming" ? "bg-amber-400" : "bg-blue-600"
                        }`}
                      ></div>
                    </div>

                    {/* Card */}
                    <div className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-black text-slate-800">{activity.name}</h4>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`text-xs font-black px-2 py-1 rounded-full ${
                            getCategoryColor(activity.category).light
                          } ${getCategoryColor(activity.category).text}`}
                        >
                          {activity.category}
                        </span>
                        <span
                          className={`text-xs font-black px-2 py-1 rounded-full ${getStatusBadgeColor(
                            activity.status
                          )}`}
                        >
                          {activity.status === "Winner"
                            ? "🏆 " + activity.status
                            : activity.status === "Runner Up"
                            ? "🥈 " + activity.status
                            : activity.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 mb-2">{activity.date}</p>
                      <p className="text-sm text-slate-400 line-clamp-2">{activity.description}</p>

                      {(activity.status === "Winner" || activity.status === "Runner Up") && (
                        <div className="mt-4 bg-emerald-50 rounded-xl p-3">
                          <p className="text-sm text-emerald-700 font-bold">
                            {activity.status === "Winner"
                              ? "🏆 Achievement: First Place"
                              : "🥈 Achievement: Second Place"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certificates Section */}
          <div>
            <h3 className="font-bold text-xl text-slate-800 mb-6">Certificates & Awards</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dummyActivities.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white rounded-[2rem] border border-slate-100 p-6 text-center hover:shadow-md transition-all"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                      {cert.icon === "trophy" && (
                        <Trophy className="w-8 h-8 text-blue-600" />
                      )}
                      {cert.icon === "medal" && <Medal className="w-8 h-8 text-blue-600" />}
                      {cert.icon === "star" && <Star className="w-8 h-8 text-blue-600" />}
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">{cert.title}</h4>
                  <p className="text-sm text-slate-400 mb-1">{cert.eventName}</p>
                  <p className="text-xs text-slate-400 mb-4">{cert.date}</p>
                  <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-2xl text-xs font-bold inline-flex items-center gap-2 hover:bg-blue-100 transition-all">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========== MODALS ========== */}

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-100 flex items-center justify-between p-6">
              <span
                className={`text-xs font-black px-3 py-1 rounded-full ${
                  getCategoryColor(selectedNotice.category).light
                } ${getCategoryColor(selectedNotice.category).text}`}
              >
                {selectedNotice.category}
              </span>
              <button
                onClick={() => setSelectedNoticeId(null)}
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-black text-slate-800 mb-2">
                {selectedNotice.title}
              </h2>
              <p className="text-slate-400 text-sm mb-4">
                Published on {selectedNotice.date}
              </p>

              <div className="border-t border-b border-slate-100 py-4 my-4">
                <p className="text-slate-600 leading-relaxed">{selectedNotice.content}</p>
              </div>

              {selectedNotice.attachment && (
                <button className="bg-blue-50 text-blue-600 px-4 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2 hover:bg-blue-100 transition-all">
                  <Download className="w-4 h-4" />
                  Download {selectedNotice.attachmentName}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Photo Gallery Modal */}
      {selectedEventPhotos && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[2rem] max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-100 flex items-center justify-between p-6">
              <h2 className="text-xl font-black text-slate-800">
                {dummyEvents.past.find((e) => e.id === selectedEventPhotos)?.name} - Photos
              </h2>
              <button
                onClick={() => setSelectedEventPhotos(null)}
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryPhotos.map((photo, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-100 rounded-2xl aspect-square overflow-hidden hover:opacity-90 transition-all cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackImage;
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
