import { Outlet, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useRef } from "react";
import {
    getTeacherProfile,
    selectIsTeacherAuth,
    selectTeacherLoading,
} from "../features/auth/teacherAuthSlice";
import Sidebar from "../components/teacher/Sidebar";
import Navbar from "../components/teacher/Navbar";

export default function TeacherLayout() {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector(selectIsTeacherAuth);
    const loading = useSelector(selectTeacherLoading);
    const hasRequestedProfile = useRef(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    useEffect(() => {
        if (hasRequestedProfile.current) return;
        hasRequestedProfile.current = true;
        dispatch(getTeacherProfile());
    }, [dispatch]);

    if (loading.profile) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-50">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!loading.profile && !isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-gray-50 text-gray-900">
            <Sidebar
                collapsed={sidebarCollapsed}
                setCollapsed={setSidebarCollapsed}
            />
            <div className="flex flex-1 flex-col overflow-hidden bg-gray-50">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}