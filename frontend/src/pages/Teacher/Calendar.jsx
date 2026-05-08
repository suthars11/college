import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  BookOpen,
  GraduationCap,
  FileText,
  Users,
  Plus,
} from 'lucide-react';
import Card from '../../components/teacher/Card';

const weekdayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const formatDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');

  const today = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const createMonthDate = (day, hour = 9) => new Date(currentYear, currentMonth, day, hour, 0, 0, 0);

  const events = [
    {
      id: 1,
      title: 'Mathematics Masterclass',
      type: 'class',
      date: formatDateKey(createMonthDate(4)),
      time: '09:00 - 10:30',
      location: 'Room 101',
      audience: 'Grade 10-A',
      color: 'blue',
    },
    {
      id: 2,
      title: 'Physics Lab Supervision',
      type: 'class',
      date: formatDateKey(createMonthDate(8, 11)),
      time: '11:00 - 12:30',
      location: 'Lab 3',
      audience: 'Grade 11-B',
      color: 'violet',
    },
    {
      id: 3,
      title: 'Mid-Term Examination',
      type: 'exam',
      date: formatDateKey(createMonthDate(12, 10)),
      time: '10:00 - 12:00',
      location: 'Hall A',
      audience: 'Mathematics',
      color: 'rose',
    },
    {
      id: 4,
      title: 'Assignment Deadline',
      type: 'assignment',
      date: formatDateKey(createMonthDate(16, 16)),
      time: '16:00',
      location: 'Online Submission',
      audience: 'Physics Essay',
      color: 'emerald',
    },
    {
      id: 5,
      title: 'Parent Connect Window',
      type: 'meeting',
      date: formatDateKey(createMonthDate(18, 14)),
      time: '14:00 - 16:00',
      location: 'Conference Room',
      audience: 'Parents of Grade 10',
      color: 'amber',
    },
    {
      id: 6,
      title: 'Revision Workshop',
      type: 'class',
      date: formatDateKey(createMonthDate(22, 8)),
      time: '08:00 - 09:30',
      location: 'Room 204',
      audience: 'Grade 12-C',
      color: 'blue',
    },
    {
      id: 7,
      title: 'Department Planning Review',
      type: 'meeting',
      date: formatDateKey(createMonthDate(25, 13)),
      time: '13:00 - 14:00',
      location: 'Academic Office',
      audience: 'Math Department',
      color: 'amber',
    },
    {
      id: 8,
      title: 'Unit Test Grading Block',
      type: 'assignment',
      date: formatDateKey(createMonthDate(27, 15)),
      time: '15:00 - 17:00',
      location: 'Faculty Room',
      audience: 'Grade 11 Scripts',
      color: 'emerald',
    },
  ];

  const getEventIcon = (type) => {
    switch (type) {
      case 'class':
        return BookOpen;
      case 'exam':
        return GraduationCap;
      case 'assignment':
        return FileText;
      case 'meeting':
        return Users;
      default:
        return CalendarIcon;
    }
  };

  const getEventTone = (color) => {
    switch (color) {
      case 'blue':
        return {
          chip: 'border-blue-200 bg-blue-50 text-blue-700',
          dot: 'bg-blue-500',
          panel: 'bg-blue-50 text-blue-700',
        };
      case 'violet':
        return {
          chip: 'border-violet-200 bg-violet-50 text-violet-700',
          dot: 'bg-violet-500',
          panel: 'bg-violet-50 text-violet-700',
        };
      case 'rose':
        return {
          chip: 'border-rose-200 bg-rose-50 text-rose-700',
          dot: 'bg-rose-500',
          panel: 'bg-rose-50 text-rose-700',
        };
      case 'emerald':
        return {
          chip: 'border-emerald-200 bg-emerald-50 text-emerald-700',
          dot: 'bg-emerald-500',
          panel: 'bg-emerald-50 text-emerald-700',
        };
      case 'amber':
        return {
          chip: 'border-amber-200 bg-amber-50 text-amber-700',
          dot: 'bg-amber-500',
          panel: 'bg-amber-50 text-amber-700',
        };
      default:
        return {
          chip: 'border-gray-200 bg-gray-50 text-gray-700',
          dot: 'bg-gray-400',
          panel: 'bg-gray-50 text-gray-700',
        };
    }
  };

  const startOfMonth = new Date(currentYear, currentMonth, 1);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = startOfMonth.getDay();
  const monthLabel = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const monthEvents = [...events].sort((left, right) => new Date(left.date) - new Date(right.date));
  const todayEvents = monthEvents.filter((event) => event.date === formatDateKey(today));

  const weekStart = new Date(currentDate);
  weekStart.setDate(currentDate.getDate() - currentDate.getDay());
  weekStart.setHours(0, 0, 0, 0);

  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + index);
    return day;
  });

  const summaryCards = [
    { label: 'Events This Month', value: monthEvents.length },
    { label: 'Classes Scheduled', value: monthEvents.filter((event) => event.type === 'class').length },
    { label: 'Assessment Blocks', value: monthEvents.filter((event) => event.type === 'assignment' || event.type === 'exam').length },
    { label: 'Meetings Planned', value: monthEvents.filter((event) => event.type === 'meeting').length },
  ];

  const shiftMonth = (offset) => {
    setCurrentDate(new Date(currentYear, currentMonth + offset, 1));
  };

  const renderMonthView = () => {
    const cells = [];

    for (let index = 0; index < firstDayOfMonth; index += 1) {
      cells.push(
        <div key={`empty-${index}`} className="min-h-[150px] border border-gray-100 bg-gray-50/70 p-3" />
      );
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(currentYear, currentMonth, day);
      const dateKey = formatDateKey(date);
      const dayEvents = monthEvents.filter((event) => event.date === dateKey);
      const isToday = dateKey === formatDateKey(today);

      cells.push(
        <div
          key={dateKey}
          className={`min-h-[150px] border p-3 transition-colors ${
            isToday ? 'border-blue-200 bg-blue-50/60' : 'border-gray-100 bg-white hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                isToday ? 'bg-blue-600 text-white' : 'text-gray-700'
              }`}
            >
              {day}
            </span>
            {isToday && (
              <span className="rounded-full bg-blue-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-700">
                Today
              </span>
            )}
          </div>

          <div className="mt-3 space-y-2">
            {dayEvents.slice(0, 3).map((event) => {
              const Icon = getEventIcon(event.type);
              const tone = getEventTone(event.color);
              return (
                <div key={event.id} className={`rounded-xl border px-2.5 py-2 text-xs shadow-sm ${tone.chip}`}>
                  <div className="flex items-start gap-2">
                    <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{event.title}</p>
                      <p className="mt-0.5 truncate opacity-80">{event.time}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {dayEvents.length > 3 && (
              <div className="rounded-xl bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600">
                +{dayEvents.length - 3} more events
              </div>
            )}
          </div>
        </div>
      );
    }

    return cells;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="mt-1 max-w-2xl text-gray-500">
            Plan classes, assessments, and meetings with a cleaner month view and a focused weekly agenda.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Sync Schedule
          </button>
          <button className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add Event
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item, index) => (
          <Card key={item.label}>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-gray-500">{item.label}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{item.value}</p>
              </div>
              <div
                className={`rounded-2xl p-3 ${
                  index === 0
                    ? 'bg-blue-50 text-blue-600'
                    : index === 1
                      ? 'bg-violet-50 text-violet-600'
                      : index === 2
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-amber-50 text-amber-600'
                }`}
              >
                <CalendarIcon className="h-5 w-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr,0.95fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Academic Planner</p>
                <h2 className="mt-2 text-2xl font-semibold text-gray-900">{monthLabel}</h2>
                <p className="mt-1 text-sm text-gray-500">Structured visibility for instructional and assessment activity.</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
                  <button
                    onClick={() => shiftMonth(-1)}
                    className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => shiftMonth(1)}
                    className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex items-center rounded-xl bg-gray-100 p-1">
                  <button
                    onClick={() => setViewMode('month')}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      viewMode === 'month' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                    }`}
                  >
                    Month
                  </button>
                  <button
                    onClick={() => setViewMode('week')}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      viewMode === 'week' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                    }`}
                  >
                    Week
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'Classes', color: 'blue' },
                { label: 'Exams', color: 'rose' },
                { label: 'Assignments', color: 'emerald' },
                { label: 'Meetings', color: 'amber' },
              ].map((item) => {
                const tone = getEventTone(item.color);
                return (
                  <span key={item.label} className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tone.chip}`}>
                    <span className={`mr-2 h-2 w-2 rounded-full ${tone.dot}`} />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {viewMode === 'month' ? (
              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
                <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50">
                  {weekdayLabels.map((day) => (
                    <div key={day} className="px-3 py-3 text-center text-sm font-semibold text-gray-600">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7">{renderMonthView()}</div>
              </div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {weekDays.map((day) => {
                  const dateKey = formatDateKey(day);
                  const dayEvents = monthEvents.filter((event) => event.date === dateKey);
                  const isToday = dateKey === formatDateKey(today);

                  return (
                    <div key={dateKey} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                            {day.toLocaleDateString('default', { weekday: 'long' })}
                          </p>
                          <p className="mt-1 text-lg font-semibold text-gray-900">
                            {day.toLocaleDateString('default', { day: 'numeric', month: 'short' })}
                          </p>
                        </div>
                        {isToday && (
                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">Today</span>
                        )}
                      </div>

                      <div className="space-y-3">
                        {dayEvents.length > 0 ? (
                          dayEvents.map((event) => {
                            const Icon = getEventIcon(event.type);
                            const tone = getEventTone(event.color);
                            return (
                              <div key={event.id} className={`rounded-2xl p-4 ${tone.panel}`}>
                                <div className="flex items-start gap-3">
                                  <div className="rounded-xl bg-white/70 p-2">
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="font-semibold">{event.title}</p>
                                    <div className="mt-2 space-y-1 text-xs opacity-90">
                                      <p className="flex items-center gap-2">
                                        <Clock className="h-3.5 w-3.5" />
                                        {event.time}
                                      </p>
                                      <p className="flex items-center gap-2">
                                        <MapPin className="h-3.5 w-3.5" />
                                        {event.location}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
                            No scheduled items for this day.
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <div className="p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Agenda Feed</h3>
                  <p className="mt-1 text-sm text-gray-500">All scheduled items in this month.</p>
                </div>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                  {monthEvents.length} items
                </span>
              </div>

              <div className="space-y-3">
                {monthEvents.map((event) => {
                  const Icon = getEventIcon(event.type);
                  const tone = getEventTone(event.color);
                  return (
                    <div key={event.id} className="rounded-2xl border border-gray-100 p-4 transition-shadow hover:shadow-md">
                      <div className="flex items-start gap-3">
                        <div className={`rounded-xl p-2 ${tone.panel}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold text-gray-900">{event.title}</p>
                              <p className="mt-1 text-sm text-gray-500">{event.audience}</p>
                            </div>
                            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${tone.chip}`}>
                              {event.type}
                            </span>
                          </div>
                          <div className="mt-3 grid gap-2 text-xs text-gray-500 sm:grid-cols-2">
                            <p className="flex items-center gap-2">
                              <CalendarIcon className="h-3.5 w-3.5" />
                              {new Date(event.date).toLocaleDateString()}
                            </p>
                            <p className="flex items-center gap-2">
                              <Clock className="h-3.5 w-3.5" />
                              {event.time}
                            </p>
                            <p className="flex items-center gap-2 sm:col-span-2">
                              <MapPin className="h-3.5 w-3.5" />
                              {event.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900">Today at a Glance</h3>
              <p className="mt-1 text-sm text-gray-500">Immediate schedule visibility for the current day.</p>
              <div className="mt-5 space-y-3">
                {todayEvents.length > 0 ? (
                  todayEvents.map((event) => {
                    const tone = getEventTone(event.color);
                    return (
                      <div key={event.id} className={`rounded-2xl p-4 ${tone.panel}`}>
                        <p className="font-semibold">{event.title}</p>
                        <p className="mt-2 text-sm opacity-90">{event.time}</p>
                        <p className="mt-1 text-sm opacity-90">{event.location}</p>
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
                    No events scheduled for today.
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
