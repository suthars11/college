import Sidebar from "../components/superAdmin/Sidebar.jsx";
import Navbar from "../components/superAdmin/Navbar.jsx";
import { Outlet, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
    getSuperAdmin,
    selectIsSuperAuthenticated,
} from "../features/auth/superAuthSlice.js";

export default function SuperAdminLayout() {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector(selectIsSuperAuthenticated);
    const [initialized, setInitialized] = useState(false);
    const [isOpen, setIsOpen] = useState(true);
const [isMobileOpen, setMobileOpen] = useState(false);

useEffect(() => {
    const init = async () => {
        try {
            await dispatch(getSuperAdmin()).unwrap();
        } catch (err) {
            console.log("Auth failed:", err);
        } finally {
            setInitialized(true);
        }
    };

    init();
}, [dispatch]);

  if (!initialized) {
    return (
        <div className="flex items-center justify-center h-screen bg-[#eef2f7]">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );
}

if (initialized && !isAuthenticated) {
    return <Navigate to="/organization/login" replace />;
}

    return (
        <div className="min-h-screen bg-[#eef2f7] flex">
            <Sidebar
    isOpen={isOpen} 
    setIsOpen={setIsOpen} 
    isMobileOpen={isMobileOpen} 
    setMobileOpen={setMobileOpen} 
/>
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="ml-64 mt-20 p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}