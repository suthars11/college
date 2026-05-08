import { useState } from "react";
import { Outlet } from "react-router-dom";
import ParentSidebar from "../components/Parent/ParentSidebar";
import ParentNavbar from "../components/Parent/ParentNavbar";

export default function ParentLayout() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
            {/* Fixed Sidebar */}
            <ParentSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

            {/* Main Content Container */}
            <div className="flex-1 h-screen flex flex-col overflow-hidden transition-all duration-300">
                <ParentNavbar />
                <div className="flex-1 overflow-y-auto bg-slate-50 px-6 py-4">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}