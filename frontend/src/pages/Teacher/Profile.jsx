import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Award,
  Edit,
  Camera,
  BookOpen,
  Users,
  Clock,
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import { useSelector } from "react-redux"
import { selectTeacher } from '../../features/auth/teacherAuthSlice';

const Profile = () => {
  const teacher = useSelector(selectTeacher);
  console.log(teacher);

  const stats = [
    { label: 'Active Classes', value: '8' },
    { label: 'Students Mentored', value: '245' },
    { label: 'Courses Managed', value: '4' },
    { label: 'Weekly Hours', value: '32' },
  ];

  const profileFacts = [
    { icon: Mail, label: 'Email', value: teacher?.email },
    { icon: Phone, label: 'Phone', value: teacher?.phone },
    { icon: Briefcase, label: 'Department', value: teacher?.department },
    { icon: GraduationCap, label: 'Qualifications', value: teacher?.qualifications },
    { icon: Calendar, label: 'Joined', value: new Date(teacher?.joiningDate).toLocaleDateString() },
    { icon: Award, label: 'Experience', value: teacher?.experience },
  ];

  const teachingFocus = [
    'Algebra and calculus instruction for Grades 10 to 12',
    'Exam preparation and revision planning',
    'Performance tracking for at-risk students',
    'Problem-solving workshops and doubt clearing sessions',
  ];

  const weeklyRhythm = [
    { label: 'Classroom Sessions', value: '18 slots', icon: BookOpen },
    { label: 'Student Mentoring', value: '6 hours', icon: Users },
    { label: 'Planning and Review', value: '8 hours', icon: Clock },
  ];

  const achievements = [
    {
      title: 'Teacher of the Year',
      year: '2023',
      issuer: 'School District',
      summary: 'Recognized for board exam outcomes, classroom consistency, and mentoring impact.',
    },
    {
      title: 'Best Mathematics Educator',
      year: '2022',
      issuer: 'Education Board',
      summary: 'Awarded for curriculum delivery and sustained student improvement across sections.',
    },
    {
      title: 'Innovative Teaching Award',
      year: '2021',
      issuer: 'Teachers Association',
      summary: 'Introduced structured revision systems and blended assessment workflows.',
    },
  ];

  const initials = teacher?.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="mt-1 max-w-2xl text-gray-500">
            A cleaner academic profile with teaching focus, operational summary, and recent recognition.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
            <Camera className="mr-2 h-4 w-4" />
            Update Photo
          </button>
          <button className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
          </button>
        </div>
      </div>

      <Card className="overflow-hidden border border-blue-100 shadow-lg shadow-blue-100/60">
        <div className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-6 py-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                Faculty Profile
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {teacher?.name}
              </h2>
              <p className="mt-2 text-lg font-medium text-blue-700">{teacher?.title}</p>
            </div>
            <span className="rounded-full border border-blue-200 bg-white px-3 py-1 text-sm font-medium text-gray-700 shadow-sm">
              Employee ID: {teacher?.teacherId}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative shrink-0">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-3xl font-bold text-white shadow-xl sm:h-32 sm:w-32">
                  {initials}
                </div>
                <button className="absolute bottom-1 right-1 rounded-full bg-white p-2 text-blue-600 shadow-md transition-colors hover:bg-blue-50">
                  <Camera className="h-4 w-4" />
                </button>
              </div>

              <div className="max-w-3xl">
                <p className="text-sm leading-6 text-gray-600 sm:text-base">
                  {teacher?.bio}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700 shadow-sm">Senior Secondary Mathematics</span>
                  <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700 shadow-sm">Assessment Strategy</span>
                  <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700 shadow-sm">Student Mentoring</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white bg-white/90 p-4 shadow-sm">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.45fr,0.95fr]">
        <div className="space-y-6">
          <Card>
            <div className="p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Professional Snapshot</h3>
                  <p className="mt-1 text-sm text-gray-500">Core academic details and faculty contact information.</p>
                </div>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gray-600">
                  Verified
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {profileFacts.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-4 shadow-sm">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">{item.label}</p>
                          <p className="mt-1 font-medium text-gray-900">{item.value}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="mt-1 font-medium text-gray-900">{teacher?.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr,0.9fr]">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Teaching Focus</h3>
                <p className="mt-1 text-sm text-gray-500">The strongest contribution areas in the current academic cycle.</p>
                <div className="mt-5 space-y-3">
                  {teachingFocus.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl bg-blue-50/70 p-4">
                      <div className="mt-0.5 h-2.5 w-2.5 rounded-full bg-blue-500" />
                      <p className="text-sm font-medium text-gray-800">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">Weekly Rhythm</h3>
                <p className="mt-1 text-sm text-gray-500">How teaching time is currently distributed.</p>
                <div className="mt-5 space-y-3">
                  {weeklyRhythm.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">{item.label}</p>
                            <p className="font-semibold text-gray-900">{item.value}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900">Recognition Timeline</h3>
              <p className="mt-1 text-sm text-gray-500">Recent awards and professional highlights.</p>
              <div className="mt-6 space-y-5">
                {achievements.map((achievement, index) => (
                  <div key={achievement.title} className="relative pl-8">
                    {index !== achievements.length - 1 && (
                      <span className="absolute left-[11px] top-7 h-[calc(100%+16px)] w-px bg-gray-200" />
                    )}
                    <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
                      <Award className="h-3.5 w-3.5" />
                    </span>
                    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-gray-900">{achievement.title}</p>
                          <p className="mt-1 text-sm text-gray-500">{achievement.issuer}</p>
                        </div>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-600 shadow-sm">
                          {achievement.year}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-gray-600">{achievement.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900">Current Priorities</h3>
              <p className="mt-1 text-sm text-gray-500">Immediate areas of focus for this term.</p>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Student Support</p>
                  <p className="mt-2 text-sm font-medium text-emerald-900">Strengthen intervention plans for low-attendance learners.</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Assessment</p>
                  <p className="mt-2 text-sm font-medium text-blue-900">Refine revision tests and weekly performance reviews.</p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Parent Engagement</p>
                  <p className="mt-2 text-sm font-medium text-amber-900">Increase parent update cadence for exam preparation classes.</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
