import { useState } from "react";
import { Play, ChevronDown, Menu, LogOut } from "lucide-react";

export default function Navbar({ profile, onLogoutClick, onMobileMenuClick }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const firstName = profile?.firstName || "";
  const initial = firstName?.[0]?.toUpperCase() || "U";

  return (
    <header className="h-14 bg-white border-b border-gray-200 px-5 flex items-center justify-between flex-shrink-0">
      {/* Left side */}
      <div className="flex items-center gap-3">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMobileMenuClick}
          className="btn btn-ghost btn-sm btn-circle md:hidden"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-base font-bold text-gray-900">Dashboard</h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Watch Tutorial button */}
        <button className="btn btn-outline btn-sm gap-1.5 text-xs font-medium hidden sm:flex">
          <Play size={11} fill="currentColor" />
          Watch Tutorial
        </button>

        {/* Avatar + dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen((v) => !v)}
            className="flex items-center gap-1.5 px-2 py-1.5 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {/* Avatar circle */}
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-violet-700 flex items-center justify-center text-white text-xs font-bold">
              {initial}
            </div>
            <ChevronDown size={13} className="text-gray-500" />
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <>
              {/* Backdrop to close */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setDropdownOpen(false)}
              />
              <div className="absolute right-0 top-11 z-50 bg-white border border-gray-200 rounded-xl shadow-lg min-w-32 p-1">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    onLogoutClick();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <LogOut size={13} />
                  Log out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
