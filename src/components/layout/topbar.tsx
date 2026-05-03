"use client";

import React from "react";
import { Bell, Mail, HelpCircle, Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TopbarProps {
  title?: string;
  onMenuClick?: () => void;
}

export function Topbar({ title, onMenuClick }: TopbarProps) {
  return (
    <header className="h-16 bg-white/60 backdrop-blur-xl border-b border-brand-outline/20 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-20">
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-brand-surface text-brand-muted"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        {title && (
          <h1 className="text-lg font-semibold text-brand-text hidden sm:block">
            {title}
          </h1>
        )}
      </div>

      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted/50 h-4 w-4" />
          <Input
            placeholder="Search patients, records, departments..."
            className="pl-10 h-9 bg-white/60 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            className="relative p-2 rounded-xl hover:bg-brand-surface text-brand-muted transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-error rounded-full" />
          </button>
          <button
            className="p-2 rounded-xl hover:bg-brand-surface text-brand-muted transition-colors hidden sm:flex"
            aria-label="Messages"
          >
            <Mail className="h-5 w-5" />
          </button>
          <button
            className="p-2 rounded-xl hover:bg-brand-surface text-brand-muted transition-colors hidden sm:flex"
            aria-label="Help"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
        </div>

        <div className="w-px h-8 bg-brand-outline/30 hidden sm:block" />

        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="text-xs">PA</AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-brand-text leading-tight">
              Patricia Moore
            </p>
            <p className="text-[11px] text-brand-muted">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
