import React from "react";
import {
  MdSearch,
  MdNotifications,
  MdMail,
  MdHelpOutline,
} from "react-icons/md";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  return (
    <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-[#bdc9c8]/50 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
      <div className="flex-1">
        <h1 className="text-xl font-bold text-[#006565]">SIRYAN Portal</h1>
      </div>

      <div className="flex-1 max-w-xl">
        <div className="relative">
          <MdSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5f6f72]"
            size={20}
          />
          <Input
            placeholder="Search patients, reports..."
            className="pl-10 bg-white/50 border-[#bdc9c8]/50 focus:border-[#006565] focus:ring-[#006565]/20"
          />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-end gap-6">
        <div className="flex items-center gap-4 text-[#5f6f72]">
          <button className="relative hover:text-[#006565] transition-colors">
            <MdNotifications size={24} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#ba1a1a] rounded-full"></span>
          </button>
          <button className="hover:text-[#006565] transition-colors">
            <MdMail size={24} />
          </button>
          <button className="hover:text-[#006565] transition-colors">
            <MdHelpOutline size={24} />
          </button>
        </div>
        <div className="w-px h-8 bg-[#bdc9c8]/50"></div>
        <Avatar>
          <AvatarFallback>DR</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
