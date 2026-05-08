import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

//other pages
import Login from "./pages/Landing/Login";
import Home from "./pages/Landing/Home";
import Contact from "./pages/Landing/Contact";
import PrivacyPolicy from "./pages/Landing/PrivacyPolicy";
import TermsAndConditions from "./pages/Landing/TermsAndConditions";
import NotFound from "./pages/Common/NotFound";
import StudentAdmissionForm from "./pages/Landing/StudentAdmissionForm";

//all layouts imported here
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import AdminLayout from "./layouts/AdminLayout";
import TeacherLayout from "./layouts/TeacherLayout";
import PrincipalLayout from "./layouts/PrincipalLayout";
import ParentLayout from "./layouts/ParentLayout";
import StudentLayout from "./layouts/StudentLayout";
import GraphuraLayout from "./layouts/GraphuraLayout.jsx";

//super admin pages imported here
import OrganizationSignup from "./components/superAdmin/OrganizationSignup";
import OrganizationLogin from "./components/superAdmin/OrganizationLogin";
import SuperAdminDashboard from "./pages/SuperAdmin/SuperAdminDashboard";
import SuperAdminProfile from "./pages/SuperAdmin/Profile";
import SchoolRequestsPage from "./pages/SuperAdmin/SchoolRequestsPage";
import SchoolAllPage from "./pages/SuperAdmin/SchoolAllPage";
import OrganizationClasses from "./pages/SuperAdmin/Academic/OrganizationClasses";
import OrganizationSubjects from "./pages/SuperAdmin/Academic/OrganizationSubjects";
import OrganizationConfig from "./pages/SuperAdmin/Academic/OrganizationConfig";
import ExamConfig from "./pages/SuperAdmin/Exam/ExamConfig";
import ExamSchedule from "./pages/SuperAdmin/Exam/ExamSchedule";
import ExamStructure from "./pages/SuperAdmin/Exam/ExamStructure";
import OrganizationBoards from "./pages/SuperAdmin/OrganizationBoards";
import SuperadminSupport from "./pages/SuperAdmin/SuperadminSupport";
import SuperadminSettings from "./pages/SuperAdmin/SuperadminSettings";
import FeesStructure from "./pages/SuperAdmin/Finance/Structure";
import RevenueOverview from "./pages/SuperAdmin/Finance/RevenueOverview";
import FeeWaivers from "./pages/SuperAdmin/Finance/FeeWaivers";
import PendingDues from "./pages/SuperAdmin/Finance/PendingDues";
import FinancialAnalytics from "./pages/SuperAdmin/Finance/FinancialAnalytics";
import AllStaff from "./pages/SuperAdmin/Staff/AllStaff";
import StaffTransfers from "./pages/SuperAdmin/Staff/StaffTransfers";
import LeaveApprovals from "./pages/SuperAdmin/Staff/LeaveApprovals";
import StaffPerformance from "./pages/SuperAdmin/Staff/StaffPerformance";
import PayrollSummary from "./pages/SuperAdmin/Hrm/PayrollSummary";
import Resignations from "./pages/SuperAdmin/Hrm/Resignations";
import Benchmarking from "./pages/SuperAdmin/Hrm/Benchmarking";
import BranchComparison from "./pages/SuperAdmin/Analytics/BranchComparison";
import PerformanceTrends from "./pages/SuperAdmin/Analytics/PerformanceTrends";
import AIInsights from "./pages/SuperAdmin/Analytics/AIInsights";
import AdmissionTrends from "./pages/SuperAdmin/Analytics/AdmissionTrends";
import AcademicReports from "./pages/SuperAdmin/Reports/AcademicReports";
import FinancialReports from "./pages/SuperAdmin/Reports/FinancialReports";
import StaffReports from "./pages/SuperAdmin/Reports/StaffReports";
import ReportsExport from "./pages/SuperAdmin/Reports/ReportsExport";
import Broadcast from "./pages/SuperAdmin/Communication/Broadcast";
import PolicyAnnouncements from "./pages/SuperAdmin/Communication/PolicyAnnouncements";
import EmergencyAlerts from "./pages/SuperAdmin/Communication/EmergencyAlerts";
import GlobalEvents from "./pages/SuperAdmin/Events/GlobalEvents";
import BranchEvents from "./pages/SuperAdmin/Events/BranchEvents";
import DisciplinePolicy from "./pages/SuperAdmin/Policies/DisciplinePolicy";
import AttendanceRules from "./pages/SuperAdmin/Policies/AttendanceRules";
import FeeRules from "./pages/SuperAdmin/Policies/FeeRules";
import AllTickets from "./pages/SuperAdmin/Tickets/AllTickets";
import Escalations from "./pages/SuperAdmin/Tickets/Escalations";
import PriorityManagement from "./pages/SuperAdmin/Tickets/PriorityManagement";
import GlobalAlerts from "./pages/SuperAdmin/Notifications/GlobalAlerts";
import AcademicAlerts from "./pages/SuperAdmin/Notifications/AcademicAlerts";
import ComplianceAlerts from "./pages/SuperAdmin/Notifications/ComplianceAlerts";
import AuditLogs from "./pages/SuperAdmin/Audit/AuditLogs";
import StudentChanges from "./pages/SuperAdmin/Audit/StudentChanges";
import FinancialAnomalies from "./pages/SuperAdmin/Audit/FinancialAnomalies";

//all admin pages imported here
import AdminDashboard from "./pages/Admin/Dashboard/Dashboard";
import AddClasses from "./pages/Admin/Dashboard/AddClasses";
import AddTeachers from "./pages/Admin/Dashboard/AddTeachers";
import Task from "./pages/Admin/Dashboard/Task.jsx";
import ManageTeachers from "./pages/Admin/Dashboard/ManageTeachers";
import AdminProfile from "./pages/Admin/Profile";
import AdminSettings from "./pages/Admin/Settings";
import AdminExams from "./pages/Admin/Exams.jsx";
import Leaves from "./pages/Admin/Dashboard/Leaves";
import NoticePage from "./pages/Admin/Dashboard/NoticeBoard.jsx";

// Import all teacher pages
import TeacherDashboard from "./pages/Teacher/Dashboard";
import ClassDetails from "./pages/Teacher/ClassDetails";
import Students from "./pages/Teacher/Students";
import StudentProfile from "./pages/Teacher/StudentProfile";
import Attendance from "./pages/Teacher/Attendance";
import Leave from "./pages/Teacher/Leave";
import Assignments from "./pages/Teacher/Assignments";
import AssignmentSubmissions from "./pages/Teacher/AssignmentSubmissions";
import Exams from "./pages/Teacher/Exams";
import Announcements from "./pages/Teacher/Announcements";
import Messages from "./pages/Teacher/Messages";
import Calendar from "./pages/Teacher/Calendar";
import TeacherProfile from "./pages/Teacher/Profile";
import Settings from "./pages/Teacher/Settings";
import TeacherClasses from "./pages/Teacher/Classes";

// Principal Dashboard Imports
import PrincipalDashboard from "./pages/Principal/Dashboard";
import PrincipalStudents from "./pages/Principal/Students";
import PrincipalIDCards from "./pages/Principal/SubPages/IDCards";
import PrincipalNewAdmission from "./pages/Principal/SubPages/NewAdmission";

import PrincipalAdmissionRequest from "./pages/Principal/SubPages/AdmissionRequest";

import PrincipalAdmissionList from "./pages/Principal/SubPages/AdmissionList";
import PrincipalCancelAdmission from "./pages/Principal/SubPages/CancelAdmission";
import PrincipalTransfer from "./pages/Principal/SubPages/Transfer";
import PrincipalClasses from "./pages/Principal/SubPages/Classes";
import PrincipalClassesSections from "./pages/Principal/SubPages/ClassesSections";
import PrincipalSubjects from "./pages/Principal/SubPages/Subjects";
import PrincipalTimetable from "./pages/Principal/SubPages/Timetable";
import PrincipalMarkAttendance from "./pages/Principal/SubPages/MarkAttendance";
import PrincipalAttendanceReport from "./pages/Principal/SubPages/AttendanceReport";
import PrincipalCreateExam from "./pages/Principal/SubPages/CreateExam";
import PrincipalMarksEntry from "./pages/Principal/SubPages/MarksEntry";
import PrincipalResults from "./pages/Principal/SubPages/Results";
import PrincipalMarksheet from "./pages/Principal/SubPages/Marksheet";
import PrincipalAdmitCard from "./pages/Principal/SubPages/AdmitCard";
import PrincipalFeeStructure from "./pages/Principal/SubPages/FeeStructure";
import PrincipalFeeCollection from "./pages/Principal/SubPages/FeeCollection";
import PrincipalDueReports from "./pages/Principal/SubPages/DueReports";
import PrincipalTransactions from "./pages/Principal/SubPages/Transactions";
import PrincipalAllTeachers from "./pages/Principal/SubPages/AllTeachers";
import PrincipalAssignSubjects from "./pages/Principal/SubPages/AssignSubjects";
import PrincipalTeacherSchedule from "./pages/Principal/SubPages/TeacherSchedule";
import PrincipalNotices from "./pages/Principal/SubPages/Notices";
import PrincipalEvents from "./pages/Principal/SubPages/Events";
import PrincipalMeetings from "./pages/Principal/SubPages/Meetings";
import PrincipalAcademicReports from "./pages/Principal/SubPages/AcademicReports";
import PrincipalFinancialReports from "./pages/Principal/SubPages/FinancialReports";
import PrincipalAcademicYear from "./pages/Principal/SubPages/AcademicYear";
import PrincipalPromotionSettings from "./pages/Principal/SubPages/PromotionSettings";
import PrincipalAcademicSetup from "./pages/Principal/AcademicSetup";
import PrincipalAttendance from "./pages/Principal/Attendance";
import PrincipalExaminations from "./pages/Principal/Examinations";
import PrincipalStaffManagement from "./pages/Principal/StaffManagement";
import PrincipalCommunication from "./pages/Principal/Communication";
import PrincipalReports from "./pages/Principal/Reports";
import PrincipalComplaints from "./pages/Principal/Complaints";
import PrincipalProfile from "./pages/Principal/Profile";

// --- Accountant Imports ---
import AccountantLayout from "./layouts/AccountantLayout";
import AccountantDashboard from "./pages/Accountant/Dashboard";
import Fees from "./pages/Accountant/Fees";
import StudentDuesList from "./pages/Accountant/StudentDuesList";
import Expenses from "./pages/Accountant/Expenses";
import Payroll from "./pages/Accountant/Payroll";
import HRM from "./pages/Accountant/HRM";
import FeeStructures from "./pages/Accountant/FeeStructures";
import CollectionReports from "./pages/Accountant/CollectionReports";
// Student Imports
import StudentDashboard from "./pages/Student/StudentDashboard";
import StudentAttendance from "./pages/Student/StudentAttendance";
import StudentPerformance from "./pages/Student/StudentPerformance";
import StudentHomework from "./pages/Student/StudentHomework";
import StudentExams from "./pages/Student/StudentExams";
import StudentBusTiming from "./pages/Student/StudentBusTiming";
import StudentEvents from "./pages/Student/StudentEvents";
import StudentStudyMaterial from "./pages/Student/StudentStudyMaterial";
import StudentSupportTicket from "./pages/Student/StudentSupportTicket";
import StudentIdCard from "./pages/Student/StudentIdCard";
import StudentAdmitCard from "./pages/Student/StudentAdmitCard";
import StudentHealthCheckup from "./pages/Student/StudentHealthCheckup";
import StudentResults from "./pages/Student/StudentResults";
import StudentTimetable from "./pages/Student/StudentTimetable";
import StudentMarksheet from "./pages/Student/StudentMarkSheet";
import StudentLeave from "./pages/Student/StudentLeave";
import StudentSettings from "./pages/Student/StudentSettings";
import StudentsProfile from "./pages/Student/StudentProfile";

//import parent pages
import ParentDashboard from "./pages/Parent/ParentDashboard";
import ParentAttendance from "./pages/Parent/ParentAttendance";
import ParentHomework from "./pages/Parent/ParentHomework";
import ParentMeetings from "./pages/Parent/ParentMeetings";
import ParentFeeStatus from "./pages/Parent/ParentFeeStatus";
import ParentPayFee from "./pages/Parent/ParentPayFee";
import ParentNotices from "./pages/Parent/ParentNotices";
import ParentAIInsights from "./pages/Parent/ParentAIInsights";
import ParentIDCard from "./pages/Parent/ParentIDCard";
import ParentDriver from "./pages/Parent/ParentDriver";
import ParentExam from "./pages/Parent/ParentExam";
import ParentProfile from "./pages/Parent/ParentProfile";
import ParentTerm from "./pages/Parent/Term";
import ParentPolicy from "./pages/Parent/Policy";
import ParentCommunity from "./pages/Parent/ParentCommunity";

// All GraphuraAdmin pages  and routes
// Graphura Admin Pages
import GraphuraDashboard from "./pages/GraphuraAdmin/GraphuraDashboard";
import SchoolRequests from "./pages/GraphuraAdmin/SchoolRequests";
import SchoolsManagement from "./pages/GraphuraAdmin/SchoolsManagement";
import SchoolDetails from "./pages/GraphuraAdmin/SchoolDetails.jsx";
import UsersManagement from "./pages/GraphuraAdmin/UsersManagement";
import Subscriptions from "./pages/GraphuraAdmin/Subscriptions";
import PlatformAnalytics from "./pages/GraphuraAdmin/PlatformAnalytics";
import SystemSettings from "./pages/GraphuraAdmin/SystemSettings";
import Notifications from "./pages/GraphuraAdmin/Notifications";
import GraphuraProfile from "./pages/GraphuraAdmin/GraphuraProfile";
import GraphuraSupport from "./pages/GraphuraAdmin/GraphuraSupport.jsx";
import GraphuraAdminLogin from "./pages/GraphuraAdmin/GraphuraAdminLogin.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact-us" element={<Contact />} />

        <Route path="/organization/signup" element={<OrganizationSignup />} />
        <Route path="/organization/login" element={<OrganizationLogin />} />
        <Route path="/graphura-admin/login" element={<GraphuraAdminLogin />} />

        {/* Graphura Admin Routes */}
        <Route path="/graphura-admin" element={<GraphuraLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<GraphuraDashboard />} />
          <Route path="organization-requests" element={<SchoolRequests />} />
          <Route path="schools" element={<SchoolsManagement />} />
          <Route path="school-details/:id?" element={<SchoolDetails />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="users/students" element={<UsersManagement type="student" />} />
          <Route path="users/teachers" element={<UsersManagement type="teacher" />} />
          <Route path="users/admins" element={<UsersManagement />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="analytics" element={<PlatformAnalytics />} />
          <Route path="settings" element={<SystemSettings />} />
          <Route path="settings/:section" element={<SystemSettings />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<GraphuraProfile />} />
          <Route path="support" element={<GraphuraSupport />} />
        </Route>

        {/*Super admin routes*/}
        <Route path="/superadmin" element={<SuperAdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<SuperAdminDashboard />} />
          <Route path="school-requests" element={<SchoolRequestsPage />} />
          <Route path="all-school" element={<SchoolAllPage />} />
          <Route path="profile" element={<SuperAdminProfile />} />
          <Route path="support" element={<SuperadminSupport />} />
          <Route path="settings" element={<SuperadminSettings />} />
          <Route path="board" element={<OrganizationBoards />} />
          <Route path="academic/classes" element={<OrganizationClasses />} />
          <Route path="academic/subjects" element={<OrganizationSubjects />} />
          <Route path="academic/config" element={<OrganizationConfig />} />
          <Route path="exam/structure" element={<ExamStructure />} />
          <Route path="exam/schedule" element={<ExamSchedule />} />
          <Route path="exam/config" element={<ExamConfig />} />
          <Route path="finance/revenue" element={<RevenueOverview />} />
          <Route path="finance/waivers" element={<FeeWaivers />} />
          <Route path="finance/dues" element={<PendingDues />} />
          <Route path="finance/fees" element={<FeesStructure />} />
          <Route path="finance/analytics" element={<FinancialAnalytics />} />
          <Route path="staff/all" element={<AllStaff />} />
          <Route path="staff/transfers" element={<StaffTransfers />} />
          <Route path="staff/leaves" element={<LeaveApprovals />} />
          <Route path="staff/performance" element={<StaffPerformance />} />
          <Route path="hrm/payroll" element={<PayrollSummary />} />
          <Route path="hrm/resignations" element={<Resignations />} />
          <Route path="hrm/benchmarking" element={<Benchmarking />} />
          <Route path="analytics/branch" element={<BranchComparison />} />
          <Route path="analytics/trends" element={<PerformanceTrends />} />
          <Route path="analytics/ai" element={<AIInsights />} />
          <Route path="analytics/admissions" element={<AdmissionTrends />} />
          <Route path="reports/academic" element={<AcademicReports />} />
          <Route path="reports/financial" element={<FinancialReports />} />
          <Route path="reports/staff" element={<StaffReports />} />
          <Route path="reports/export" element={<ReportsExport />} />
          <Route path="communication/broadcast" element={<Broadcast />} />
          <Route
            path="communication/policy"
            element={<PolicyAnnouncements />}
          />
          <Route path="communication/emergency" element={<EmergencyAlerts />} />
          <Route path="events/global" element={<GlobalEvents />} />
          <Route path="events/branch" element={<BranchEvents />} />
          <Route path="policies/discipline" element={<DisciplinePolicy />} />
          <Route path="policies/attendance" element={<AttendanceRules />} />
          <Route path="policies/fees" element={<FeeRules />} />
          <Route path="tickets/all" element={<AllTickets />} />
          <Route path="tickets/escalations" element={<Escalations />} />
          <Route path="tickets/priority" element={<PriorityManagement />} />
          <Route path="notifications/global" element={<GlobalAlerts />} />
          <Route path="notifications/academic" element={<AcademicAlerts />} />
          <Route
            path="notifications/compliance"
            element={<ComplianceAlerts />}
          />
          <Route path="audit/logs" element={<AuditLogs />} />
          <Route path="audit/students" element={<StudentChanges />} />
          <Route path="audit/financial" element={<FinancialAnomalies />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="classes" element={<AddClasses />} />
          {/* <Route path="subjects" element={<AddSubjects />} /> */}
          <Route path="teachers" element={<AddTeachers />} />
          <Route path="teachers/manage" element={<ManageTeachers />} />
          <Route path="leaves" element={<Leaves />} />
          <Route path="tasks" element={<Task />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="exam" element={<AdminExams />} />
          <Route path="notice" element={<NoticePage />} />
        </Route>

        {/* Teacher Routes */}
        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="my-classes" element={<TeacherClasses />} />
          <Route path="class/:id" element={<ClassDetails />} />
          <Route path="students" element={<Students />} />
          <Route path="student/:id" element={<StudentProfile />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="leave" element={<Leave />} />
          <Route path="assignments" element={<Assignments />} />
          <Route
            path="assignments/:id/submissions"
            element={<AssignmentSubmissions />}
          />
          <Route path="exams-grades" element={<Exams />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="messages" element={<Messages />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="profile" element={<TeacherProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Principal Routes */}
        <Route path="/principal" element={<PrincipalLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<PrincipalDashboard />} />
          <Route path="students" element={<PrincipalStudents />} />
          <Route path="admissions/id-cards" element={<PrincipalIDCards />} />
          <Route path="admissions/new" element={<PrincipalNewAdmission />} />
          <Route
            path="admissions/request"
            element={<PrincipalAdmissionRequest />}
          />
          <Route path="admissions/list" element={<PrincipalAdmissionList />} />
          <Route
            path="admissions/cancel"
            element={<PrincipalCancelAdmission />}
          />
          <Route path="admissions/transfer" element={<PrincipalTransfer />} />
          <Route path="academic/classes" element={<PrincipalClasses />} />
          <Route
            path="academic/classes-sections"
            element={<PrincipalClassesSections />}
          />
          <Route path="academic/subjects" element={<PrincipalSubjects />} />
          <Route path="academic/timetable" element={<PrincipalTimetable />} />
          <Route path="attendance/mark" element={<PrincipalMarkAttendance />} />
          <Route
            path="attendance/report"
            element={<PrincipalAttendanceReport />}
          />
          <Route path="examinations/create" element={<PrincipalCreateExam />} />
          <Route
            path="examinations/marks-entry"
            element={<PrincipalMarksEntry />}
          />
          <Route path="examinations/results" element={<PrincipalResults />} />
          <Route
            path="examinations/marksheet"
            element={<PrincipalMarksheet />}
          />
          <Route
            path="examinations/admit-card"
            element={<PrincipalAdmitCard />}
          />
          <Route path="fees/structure" element={<PrincipalFeeStructure />} />
          <Route path="fees/collection" element={<PrincipalFeeCollection />} />
          <Route path="fees/due-reports" element={<PrincipalDueReports />} />
          <Route path="fees/transactions" element={<PrincipalTransactions />} />
          <Route path="teachers/all" element={<PrincipalAllTeachers />} />
          <Route
            path="teachers/assign-subjects"
            element={<PrincipalAssignSubjects />}
          />
          <Route
            path="teachers/schedule"
            element={<PrincipalTeacherSchedule />}
          />
          <Route path="communication/notices" element={<PrincipalNotices />} />
          <Route path="communication/events" element={<PrincipalEvents />} />
          <Route
            path="communication/meetings"
            element={<PrincipalMeetings />}
          />
          <Route
            path="reports/academic"
            element={<PrincipalAcademicReports />}
          />
          <Route
            path="reports/financial"
            element={<PrincipalFinancialReports />}
          />
          <Route
            path="settings/academic-year"
            element={<PrincipalAcademicYear />}
          />
          <Route
            path="settings/promotion"
            element={<PrincipalPromotionSettings />}
          />
          <Route path="academic-setup" element={<PrincipalAcademicSetup />} />
          <Route path="attendance" element={<PrincipalAttendance />} />
          <Route path="examinations" element={<PrincipalExaminations />} />
          <Route
            path="staff-management"
            element={<PrincipalStaffManagement />}
          />
          <Route path="communication" element={<PrincipalCommunication />} />
          <Route path="reports" element={<PrincipalReports />} />
          <Route path="complaints" element={<PrincipalComplaints />} />
          <Route path="profile" element={<PrincipalProfile />} />
          <Route
            path="admission-requests"
            element={<PrincipalAdmissionRequest />}
          />
        </Route>

        {/* Accountant */}
        <Route path="/accountant" element={<AccountantLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AccountantDashboard />} />
          <Route path="fees" element={<Fees />} />
          <Route path="students" element={<StudentDuesList />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="payroll" element={<Payroll />} />
          <Route path="hrm" element={<HRM />} />
          <Route path="structure" element={<FeeStructures />} />
          <Route path="reports" element={<CollectionReports />} />
        </Route>

        {/* Student Routes - All under StudentLayout */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="profile" element={<StudentsProfile />} />
          <Route path="settings" element={<StudentSettings />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="homework" element={<StudentHomework />} />
          <Route path="results" element={<StudentResults />} />
          <Route path="bus-timing" element={<StudentBusTiming />} />
          <Route path="leave" element={<StudentLeave />} />
          <Route path="support-ticket" element={<StudentSupportTicket />} />
          <Route path="timetable" element={<StudentTimetable />} />
          <Route path="exams" element={<StudentExams />} />
          <Route path="study-material" element={<StudentStudyMaterial />} />
          <Route path="performance" element={<StudentPerformance />} />
          <Route path="events" element={<StudentEvents />} />
          <Route path="id-card" element={<StudentIdCard />} />
          <Route path="admit-card" element={<StudentAdmitCard />} />
          <Route path="health-checkup" element={<StudentHealthCheckup />} />
          <Route path="marksheet" element={<StudentMarksheet />} />
        </Route>

        {/* Parent Routes - All under ParentLayout */}
        <Route path="/parent" element={<ParentLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<ParentDashboard />} />
          <Route path="attendance" element={<ParentAttendance />} />
          <Route path="homework" element={<ParentHomework />} />
          <Route path="exam" element={<ParentExam />} />
          <Route path="fee-status" element={<ParentFeeStatus />} />
          <Route path="pay-fee" element={<ParentPayFee />} />
          <Route path="meetings" element={<ParentMeetings />} />
          <Route path="notices" element={<ParentNotices />} />
          <Route path="community" element={<ParentCommunity />} />
          <Route path="results" element={<ParentExam />} />
          <Route path="ai-insights" element={<ParentAIInsights />} />
          <Route path="id-card" element={<ParentIDCard />} />
          <Route path="health" element={<ParentDashboard />} />
          <Route path="transport" element={<ParentDashboard />} />
          <Route path="driver" element={<ParentDriver />} />
          <Route path="profile" element={<ParentProfile />} />
          <Route path="term" element={<ParentTerm />} />
          <Route path="policy" element={<ParentPolicy />} />
        </Route>

        {/* Static pages */}
        <Route path="/student-admission" element={<StudentAdmissionForm />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
