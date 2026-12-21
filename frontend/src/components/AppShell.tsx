import React, { useState } from "react";
import {
  LayoutDashboard,
  User,
  GraduationCap,
  Sparkles,
  FolderGit2,
  Mic,
  CheckSquare,
  RotateCcw,
  Target,
  Menu,
  X,
  ChevronDown,
  Activity,
} from "lucide-react";
import { Role, Student } from "../types";

export type TabKey =
  | "dashboard"
  | "profile"
  | "assessments"
  | "skills"
  | "projects"
  | "interviews"
  | "actions";

interface AppShellProps {
  currentTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  student: Student | null;
  roles: Role[];
  openActionCount: number;
  isSwitchingGoal: boolean;
  onSwitchGoal: (roleId: string) => Promise<void>;
  onResetDemo: () => Promise<void>;
  isResetting: boolean;
  children: React.ReactNode;
}

const TAB_TITLES: Record<TabKey, string> = {
  dashboard: "Overview",
  actions: "Action Plan",
  skills: "Skills & Evidence",
  assessments: "Assessments",
  projects: "Projects",
  interviews: "Interview Practice",
  profile: "Career Goal & Profile",
};

export const AppShell: React.FC<AppShellProps> = ({
  currentTab,
  onSelectTab,
  student,
  roles,
  openActionCount,
  isSwitchingGoal,
  onSwitchGoal,
  onResetDemo,
  isResetting,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    key: TabKey;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[] = [
    { key: "dashboard", label: "Overview", icon: LayoutDashboard },
    {
      key: "actions",
      label: "Action Plan",
      icon: CheckSquare,
      badge: openActionCount > 0 ? openActionCount : undefined,
    },
    { key: "skills", label: "Skills & Evidence", icon: Sparkles },
    { key: "assessments", label: "Assessments", icon: GraduationCap },
    { key: "projects", label: "Projects", icon: FolderGit2 },
    { key: "interviews", label: "Interview Practice", icon: Mic },
    { key: "profile", label: "Career Goal", icon: User },
  ];

  const handleNavClick = (tab: TabKey) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0C0C0E] border-r border-zinc-800/80">
      {/* Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800/80 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700/80 text-teal-400 flex items-center justify-center">
            <Activity className="w-4 h-4 stroke-[2.25]" />
          </div>
          <span className="font-semibold text-[15px] text-zinc-100 tracking-tight">
            StudentPulse
          </span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-zinc-400 hover:text-zinc-100 rounded-lg"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1" aria-label="Main Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.key;
          return (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              aria-current={isActive ? "page" : undefined}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-zinc-800/90 text-white border border-zinc-700/70"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-teal-400" : "text-zinc-500"
                  }`}
                />
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span
                  className={`text-[11px] font-medium px-2 py-0.5 rounded-full tabular-nums ${
                    isActive
                      ? "bg-teal-500/20 text-teal-300"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Profile & Reset */}
      <div className="p-4 border-t border-zinc-800/80 space-y-3 shrink-0">
        {student && (
          <button
            onClick={() => handleNavClick("profile")}
            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-900 transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-200 flex items-center justify-center font-medium text-xs shrink-0">
              {student.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-zinc-100 truncate">
                {student.name}
              </div>
              <div className="text-[11px] text-zinc-500 truncate">
                {student.university}
              </div>
            </div>
          </button>
        )}

        <div className="flex items-center justify-between px-2 pt-2 border-t border-zinc-800/60">
          <span className="text-[11px] text-zinc-500">Demo Sandbox</span>
          <button
            onClick={onResetDemo}
            disabled={isResetting}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 hover:text-zinc-100 px-2 py-1 rounded hover:bg-zinc-800 transition-colors disabled:opacity-50"
            title="Restore default synthetic data"
          >
            <RotateCcw className={`w-3 h-3 ${isResetting ? "animate-spin" : ""}`} />
            {isResetting ? "Resetting" : "Reset"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#09090B] flex font-sans text-zinc-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Slim Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/80 px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-zinc-400 hover:text-zinc-100 rounded-lg hover:bg-zinc-900"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base font-semibold text-zinc-100 truncate">
              {TAB_TITLES[currentTab]}
            </h1>
          </div>

          {/* Goal Switcher */}
          {student && roles.length > 0 && (
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <Target className="w-3.5 h-3.5 text-teal-400" />
                Target Goal
              </span>
              <div className="relative">
                <select
                  id="global-goal-switcher"
                  aria-label="Switch active career goal"
                  value={student.target_role_id || ""}
                  disabled={isSwitchingGoal}
                  onChange={(e) => onSwitchGoal(e.target.value)}
                  style={{ WebkitAppearance: "none", appearance: "none" }}
                  className="bg-zinc-900 hover:bg-zinc-800/90 border border-zinc-700/80 text-zinc-100 text-xs font-medium rounded-lg pl-3.5 pr-9 py-2 cursor-pointer transition-colors focus:border-teal-500 outline-none max-w-[210px] sm:max-w-[270px] truncate disabled:opacity-60"
                >
                  {roles.map((r) => (
                    <option key={r.id} value={r.id} className="bg-zinc-900 text-zinc-100">
                      {r.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}
        </header>

        {/* Main Workspace */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-8">
          {children}
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-zinc-800/70 py-4 px-5 sm:px-8 text-xs text-zinc-500">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>StudentPulse • Career Readiness & Evidence Tracking</span>
            <span className="text-zinc-600">
              Based on student coursework & projects, not an employment guarantee.
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
