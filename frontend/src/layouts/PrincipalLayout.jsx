import { Outlet, Navigate, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useRef } from "react";
import {
    getPrincipalProfile,
    selectIsPrincipalAuth,
    selectPrincipalLoading,
} from "../features/auth/principalAuthSlice.js";
import PrincipalHeader from "../components/principal/Header";
import PrincipalSidebar from "../components/principal/Sidebar";
import { principalLogout } from "../features/auth/principalAuthSlice.js";
import { toast } from "react-hot-toast";

export default function PrincipalLayout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isAuthenticated = useSelector(selectIsPrincipalAuth);
    const loading = useSelector(selectPrincipalLoading);
    const hasRequestedProfile = useRef(false);

    useEffect(() => {
        if (hasRequestedProfile.current) return;
        hasRequestedProfile.current = true;
        dispatch(getPrincipalProfile());
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(principalLogout())
            .unwrap()
            .then(() => {
                toast.success("Logged out successfully");
                navigate("/login");
            })
            .catch(() => {
                toast.error("Logout failed");
            });
    };

    if (loading.profile) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-50">
                <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!loading.profile && !isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-gray-50 text-gray-900">
            <PrincipalSidebar
                handleLogout={() => handleLogout()}
            />
            <div className="flex flex-1 flex-col overflow-hidden bg-gray-50">
                <PrincipalHeader />
                <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}