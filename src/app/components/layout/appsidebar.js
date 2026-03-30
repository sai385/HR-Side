"use client";
import Image from "next/image";

import { Building2 } from "lucide-react";
import SidebarItem from "./sideiteams";
import { sidebarMenu } from "@/app/data/menu";

export default function AppSidebar() {
  return (
    <aside className="w-72 bg-slate-50 border-r border-slate-200 min-h-screen sticky top-0 flex flex-col">

      {/* Logo Section */}
      <div className="px-6 py-6 border-b border-slate-200">
        <div className="flex items-center gap-3">

          <div className="flex items-center justify-center">
  <Image
    src="/ameya.png"
    alt="Ameya Logo"
    width={70}
    height={100}
    priority
  />
</div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              HRFlow
            </h2>
          </div>

        </div>
      </div>

      {/* Menu Section */}
      <div className="flex-1 px-4 py-6">

        <p className="px-2 text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">
          Administration
        </p>

        <nav className="space-y-1">
          {sidebarMenu.map((item) => (
            <SidebarItem key={item.href} item={item} />
          ))}
        </nav>

      </div>

    </aside>
  );
}