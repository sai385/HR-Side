"use client";

import { PanelLeft } from "lucide-react";

export default function AppHeader() {
  return (
    <header className="h-15  border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <PanelLeft size={18} className="text-slate-500" />
        <p className="text-slate-600 text-lg">HR Management System</p>
      </div>

     
    </header>
  );
}