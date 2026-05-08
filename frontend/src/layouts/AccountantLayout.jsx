// AccountantLayout.jsx  — now clean and minimal
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AccountantSidebar from '../components/accountant/AccountantSidebar';
import AccountantHeader from '../components/accountant/AccountantHeader';
import { accountantLogout, getAccountantProfile, selectAccountant, selectAccountantLoading, selectIsAccountantAuth } from '../features/auth/accountantAuthSlice';
import { toast } from "react-hot-toast"

const AccountantLayout = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const accountant = useSelector(selectAccountant);
    const loading = useSelector(selectAccountantLoading);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const isAuthenticated = useSelector(selectIsAccountantAuth);

    // ── Fetch profile on mount so all subpages have access via Redux ──
    useEffect(() => {
        dispatch(getAccountantProfile());
    }, [dispatch]);

    useEffect(() => {
        setIsSidebarOpen(false);
    }, [location]);

    const handleLogout = () => {
        dispatch(accountantLogout())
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
            <div className="flex h-screen items-center justify-center bg-[#f8fafc]">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!loading.profile && !isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden">

            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <AccountantSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                onLogout={handleLogout}
            />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <AccountantHeader
                    onMenuOpen={() => setIsSidebarOpen(true)}
                    accountant={accountant}
                />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 bg-[#f8fafc]">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AccountantLayout;