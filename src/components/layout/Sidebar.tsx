"use client";

import { usePathname, useRouter } from "next/navigation";
import { Store, Home, PieChart, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

const navItems = [
  { icon: Home, path: "/" },
  { icon: PieChart, path: "/dashboard" },
  { icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [showLogout, setShowLogout] = useState(false);

  return (
    <>
      <aside className="fixed left-0 top-0 w-[104px] h-screen flex flex-col items-center py-8 bg-[#1F1D2B] rounded-r-[24px] z-50">
        <div className="mb-12 w-16 h-16 flex items-center justify-center bg-[#FFCA40]/10 rounded-2xl border border-[#FFCA40]/20 shadow-lg shadow-[#FFCA40]/5">
          <Store size={32} className="text-[#FFCA40]" />
        </div>
        <nav className="flex flex-col gap-4 w-full">
          {navItems.map(({ icon: Icon, path }) => {
            const isActive = pathname === path;
            return (
              <div key={path} className="relative w-full flex justify-center py-2 group">
                {isActive && (
                  <div className="absolute right-0 top-0 bottom-0 w-[92px] bg-[#252836] rounded-l-[16px] -z-10">
                    <div className="absolute right-0 -top-[20px] w-5 h-5 bg-[#252836]">
                      <div className="w-full h-full bg-[#1F1D2B] rounded-br-[20px]" />
                    </div>
                    <div className="absolute right-0 -bottom-[20px] w-5 h-5 bg-[#252836]">
                      <div className="w-full h-full bg-[#1F1D2B] rounded-tr-[20px]" />
                    </div>
                  </div>
                )}
                <button
                  onClick={() => router.push(path)}
                  className={clsx(
                    "w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300",
                    isActive
                      ? "bg-[#FFCA40] text-white shadow-[0_8px_24px_rgba(255,181,71,0.4)] translate-x-1"
                      : "text-[#FFCA40] hover:bg-[#FFCA40]/10"
                  )}
                >
                  <Icon size={28} strokeWidth={isActive ? 2.5 : 2} />
                </button>
              </div>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="mt-auto pb-6">
          <button
            onClick={() => setShowLogout(true)}
            className="w-14 h-14 rounded-xl flex items-center justify-center text-[#FFCA40] hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut size={28} />
          </button>
        </div>
      </aside>

      {/* Modal Logout */}
      {showLogout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#1F1D2B] border border-gray-800 rounded-3xl p-8 w-full max-w-sm flex flex-col gap-6 text-center shadow-2xl">
            <p className="text-white font-semibold text-xl">Do you really want to Log Out?</p>
            <div className="flex gap-4">
              <button
                onClick={() => router.push("/login")}
                className="flex-1 py-4 rounded-xl font-bold border border-gray-700 text-gray-400 hover:bg-gray-800"
              >
                Yes
              </button>
              <button
                onClick={() => setShowLogout(false)}
                className="flex-1 py-4 rounded-xl font-bold text-[#1F1D2B] bg-[#FFCA40] hover:bg-[#ffc670] transition-colors"
              >
                Cancle
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}