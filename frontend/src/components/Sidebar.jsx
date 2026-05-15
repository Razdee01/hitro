import {
  LayoutDashboard,
  Phone,
  BookOpen,
  Zap,
  Settings,
  MessageSquare,
  History,
  ChevronUp,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "call-insights", label: "Call Insights", icon: Phone },
  {
    id: "knowledge-base",
    label: "Knowledge Base",
    icon: BookOpen,
    hasSettings: true,
  },
  { id: "prompts", label: "Prompts", icon: Zap, hasSettings: true },
  {
    id: "boxy-controls",
    label: "Boxy Controls",
    icon: Settings,
    hasSettings: true,
  },
];

export default function Sidebar({
  activeNav,
  onNavChange,
  onClose,
  isMobile = false,
}) {
  return (
    <aside className="w-52 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-400 to-violet-700 flex items-center justify-center text-white font-black text-sm">
            H
          </div>
          <span className="font-bold text-gray-900 text-base">Hintro</span>
        </div>

        {/* Close button — only on mobile */}
        {isMobile && (
          <button onClick={onClose} className="btn btn-ghost btn-xs btn-circle">
            ✕
          </button>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-2 py-3 flex flex-col gap-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                onNavChange(item.id);
                if (isMobile) onClose();
              }}
              className={`
                w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer
                ${
                  isActive
                    ? "bg-violet-100 text-violet-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100 font-normal"
                }
              `}
            >
              <div className="flex items-center gap-2">
                <Icon size={15} />
                <span>{item.label}</span>
              </div>
              {item.hasSettings && (
                <Settings size={12} className="text-gray-300" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-2 py-3 border-t border-gray-200 flex flex-col gap-0.5">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors">
          <History size={15} />
          <span>Feedback History</span>
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors">
          <MessageSquare size={15} />
          <span>Feedback</span>
        </button>
        <button className="btn btn-neutral btn-sm w-full mt-2 rounded-lg">
          Upgrade
        </button>
      </div>
    </aside>
  );
}
