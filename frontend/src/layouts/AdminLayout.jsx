import { Outlet, Navigate, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getAdmin, logoutAdmin } from "../features/auth/adminAuthSlice.js";
import { getAllTeachers } from "../features/admin/adminSlice.js";
import Sidebar from "../components/admin/Sidebar.jsx";
import Header from "../components/admin/Header.jsx"; // 1. IMPORT THE HEADER
import { toast } from "react-hot-toast";

export default function AdminLayout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, loading } = useSelector((state) => state.adminAuth);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        dispatch(getAdmin()).finally(() => setInitialized(true));
        dispatch(getAllTeachers());
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(logoutAdmin()).unwrap().then(() => {
            toast.success("Logged out successfully");
            navigate("/login");
        });
    };

    if (!initialized || loading) return <div className="animate-pulse bg-gray-50 h-screen" />;
    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <div className="min-h-screen bg-gray-50 flex overflow-hidden">
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                mobileSidebarOpen={mobileSidebarOpen}
                setMobileSidebarOpen={setMobileSidebarOpen}
                openDropdown={openDropdown}
                setOpenDropdown={setOpenDropdown}
                handleLogout={handleLogout}
            />

            {/* 2. ADD THE HEADER HERE */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-20"}`}>
                <Header setMobileSidebarOpen={setMobileSidebarOpen} />

                <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}