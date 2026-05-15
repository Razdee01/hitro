import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import LogoutModal from "./components/LogoutModal";
import Dashboard from "./pages/Dashboard";
import { useDashboard } from "./hooks/useDashboard";

// ── User switcher for testing both u1 and u2 states ──────────────────────────
function UserSwitcher({ userId, onChange }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
      <span className="text-xs text-gray-500 font-medium">Test user:</span>
      <div className="flex gap-1">
        {["u1", "u2"].map((id) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`btn btn-xs rounded-lg ${
              userId === id ? "btn-neutral" : "btn-outline"
            }`}
          >
            {id}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Loading screen ────────────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-3">
        <span className="loading loading-spinner loading-md text-violet-600" />
        <p className="text-sm text-gray-500">Loading your dashboard...</p>
      </div>
    </div>
  );
}

// ── Error screen ──────────────────────────────────────────────────────────────
function ErrorScreen({ message }) {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-sm text-center">
        <p className="text-sm font-semibold text-red-600 mb-1">
          Could not connect to server
        </p>
        <p className="text-xs text-red-400 leading-relaxed">
          {message}. Make sure the mock server is running on port 3001.
        </p>
        <code className="block mt-3 text-xs bg-red-100 rounded-lg px-3 py-2 text-red-500">
          cd mock-server && node index.js
        </code>
      </div>
    </div>
  );
}

// ── Logged out screen ─────────────────────────────────────────────────────────
function LoggedOutScreen({ onLoginBack }) {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-400 to-violet-700 flex items-center justify-center text-white text-2xl font-black">
          H
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            You've been logged out
          </h2>
          <p className="text-sm text-gray-500 mt-1">See you next time!</p>
        </div>
        <button
          onClick={onLoginBack}
          className="btn btn-neutral btn-sm rounded-lg mt-1"
        >
          Log back in
        </button>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [userId, setUserId] = useState("u2");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const { profile, stats, calls, loading, error } = useDashboard(userId);

  // ── Handle states ───────────────────────────────────────────────────────────
  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (isLoggedOut)
    return <LoggedOutScreen onLoginBack={() => setIsLoggedOut(false)} />;

  // ── Main layout ─────────────────────────────────────────────────────────────
  return (
    <div className="h-screen flex bg-gray-50 font-sans overflow-hidden">
      {/* ── Logout modal ── */}
      {showLogoutModal && (
        <LogoutModal
          onCancel={() => setShowLogoutModal(false)}
          onConfirm={() => {
            setShowLogoutModal(false);
            setIsLoggedOut(true);
          }}
        />
      )}

      {/* ── Mobile sidebar overlay ── */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          {/* dark backdrop */}
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileNavOpen(false)}
          />
          {/* sidebar panel */}
          <div className="relative z-50 h-full">
            <Sidebar
              activeNav={activeNav}
              onNavChange={setActiveNav}
              onClose={() => setMobileNavOpen(false)}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* ── Desktop sidebar — hidden on mobile ── */}
      <div className="hidden md:flex">
        <Sidebar
          activeNav={activeNav}
          onNavChange={setActiveNav}
          onClose={() => {}}
          isMobile={false}
        />
      </div>

      {/* ── Right side: navbar + page content ── */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar
          profile={profile}
          onLogoutClick={() => setShowLogoutModal(true)}
          onMobileMenuClick={() => setMobileNavOpen(true)}
        />

        {/* Page content — only dashboard for now */}
        <Dashboard profile={profile} stats={stats} calls={calls} />
      </div>

      {/* ── Dev tool: switch between u1 / u2 ── */}
      <UserSwitcher userId={userId} onChange={setUserId} />
    </div>
  );
}
