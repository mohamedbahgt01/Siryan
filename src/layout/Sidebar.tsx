import React from "react";
import {
  MdDashboard,
  MdCalendarToday,
  MdPeople,
  MdAssessment,
  MdSettings,
  MdLogout,
  MdWarning,
  MdMedicalServices,
} from "react-icons/md";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Sidebar() {
  const navItems = [
    { name: "Dashboard", icon: MdDashboard, active: true },
    { name: "Calendar", icon: MdCalendarToday, active: false },
    { name: "Patients", icon: MdPeople, active: false },
    { name: "Reports", icon: MdAssessment, active: false },
  ];

  return (
    <aside className="w-64 bg-white/70 backdrop-blur-xl border-r border-[#bdc9c8]/50 flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 border-b border-[#bdc9c8]/50">
        <div className="flex items-center gap-4">
          <div className="bg-[#006565] p-2 rounded-full text-white">
            <MdMedicalServices size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-[#181c1c]">Dr. Richardson</h2>
            <p className="text-xs text-[#5f6f72]">Senior Cardiologist</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors w-full text-left ${
              item.active
                ? "bg-[#006565] text-white"
                : "text-[#5f6f72] hover:bg-[#d9e6da]/50 hover:text-[#006565]"
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-[#bdc9c8]/50 flex flex-col gap-2">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors w-full text-left text-[#ba1a1a] bg-[#ffdad6] hover:bg-[#ffdad6]/80 font-medium text-sm">
          <MdWarning size={20} />
          <span>Emergency Alert</span>
        </button>

        <button className="flex items-center gap-3 px-4 py-2 mt-2 rounded-xl transition-colors w-full text-left text-[#5f6f72] hover:bg-black/5 text-sm">
          <MdSettings size={20} />
          <span>Settings</span>
        </button>
        <button className="flex items-center gap-3 px-4 py-2 rounded-xl transition-colors w-full text-left text-[#5f6f72] hover:bg-black/5 text-sm">
          <MdLogout size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
