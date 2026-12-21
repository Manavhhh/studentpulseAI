import React, { useState, useEffect, useCallback } from "react";
import { AppShell, TabKey } from "./components/AppShell";
import { DashboardPage } from "./pages/DashboardPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AssessmentsPage } from "./pages/AssessmentsPage";
import { SkillsPage } from "./pages/SkillsPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { InterviewPracticePage } from "./pages/InterviewPracticePage";
import { ActionPlanPage } from "./pages/ActionPlanPage";
import { ConfirmModal } from "./components/ConfirmModal";
import { DashboardData, Role, Student } from "./types";
import { api } from "./services/api";

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabKey>("dashboard");
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [student, setStudent] = useState<Student | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [openActionCount, setOpenActionCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSwitchingGoal, setIsSwitchingGoal] = useState<boolean>(false);
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  const showToast = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3500);
  }, []);

  const loadAll = useCallback(async (toastMsg?: string) => {
    try {
      const [dash, stu, roleList, actionList] = await Promise.all([
        api.getDashboard(),
        api.getStudent(),
        api.getRoles(),
        api.getActions(),
      ]);
      setDashboardData(dash);
      setStudent(stu);
      setRoles(roleList);
      setOpenActionCount(actionList.filter((a) => a.status !== "Completed").length);
      if (toastMsg) {
        showToast(toastMsg);
      }
    } catch (err: any) {
      console.error("Failed to load StudentPulse data:", err);
      showToast("Unable to refresh data. Please retry.", true);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSwitchGoal = async (roleId: string) => {
    if (!roleId || roleId === student?.target_role_id) return;
    setIsSwitchingGoal(true);
    try {
      const targetRole = roles.find((r) => r.id === roleId);
      await api.updateStudent({ target_role_id: roleId });
      await loadAll(
        `Switched career goal to "${targetRole?.title || roleId}" — Action Plan updated.`
      );
    } catch (err: any) {
      showToast(err.message || "Failed to switch career goal.", true);
    } finally {
      setIsSwitchingGoal(false);
    }
  };

  const handleResetDemoConfirm = async () => {
    setConfirmResetOpen(false);
    setIsResetting(true);
    try {
      const resp = await api.resetDemo();
      await loadAll(resp.message);
    } catch (err: any) {
      showToast("Error resetting demo: " + err.message, true);
    } finally {
      setIsResetting(false);
    }
  };

  const handleToggleAction = async (actionId: string, currentStatus: string) => {
    const nextStatus = currentStatus === "Completed" ? "Not Started" : "Completed";
    try {
      await api.updateAction(actionId, { status: nextStatus as any });
      await loadAll(
        nextStatus === "Completed" ? "Task marked complete!" : "Task reopened."
      );
    } catch (err: any) {
      showToast("Failed to update action: " + err.message, true);
    }
  };

  return (
    <>
      <AppShell
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        student={student}
        roles={roles}
        openActionCount={openActionCount}
        isSwitchingGoal={isSwitchingGoal}
        onSwitchGoal={handleSwitchGoal}
        onResetDemo={async () => setConfirmResetOpen(true)}
        isResetting={isResetting}
      >
        {loading && !dashboardData ? (
          <div className="h-72 flex flex-col items-center justify-center text-zinc-500 text-xs">
            <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mb-3" />
            Loading your competency profile...
          </div>
        ) : (
          <>
            {currentTab === "dashboard" && dashboardData && (
              <DashboardPage
                data={dashboardData}
                onNavigate={(tab) => setCurrentTab(tab)}
                onToggleAction={handleToggleAction}
              />
            )}

            {currentTab === "profile" && student && (
              <ProfilePage
                student={student}
                roles={roles}
                onStudentUpdated={loadAll}
                onNavigate={(tab) => setCurrentTab(tab)}
              />
            )}

            {currentTab === "assessments" && (
              <AssessmentsPage onDataChanged={loadAll} onNotify={showToast} />
            )}

            {currentTab === "skills" && (
              <SkillsPage onDataChanged={loadAll} onNotify={showToast} />
            )}

            {currentTab === "projects" && (
              <ProjectsPage onDataChanged={loadAll} onNotify={showToast} />
            )}

            {currentTab === "interviews" && (
              <InterviewPracticePage
                activeRoleTitle={dashboardData?.target_role?.title}
                onDataChanged={loadAll}
                onNotify={showToast}
              />
            )}

            {currentTab === "actions" && (
              <ActionPlanPage
                targetRoleId={student?.target_role_id}
                targetRoleTitle={dashboardData?.target_role?.title}
                onDataChanged={loadAll}
                onNotify={showToast}
              />
            )}
          </>
        )}
      </AppShell>

      {/* Non-blocking Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 text-zinc-100 text-xs font-medium px-4 py-3 rounded-xl shadow-2xl border flex items-center gap-2.5 max-w-sm ${
            toast.isError
              ? "bg-rose-950 border-rose-700"
              : "bg-zinc-900 border-zinc-700"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              toast.isError ? "bg-rose-400" : "bg-teal-400"
            }`}
          />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Demo Reset Confirmation */}
      <ConfirmModal
        isOpen={confirmResetOpen}
        title="Reset Synthetic Demo Data"
        message="This restores Maya Lin's default assessments, projects, career goal, and action plan. Any edits you made will be cleared."
        confirmLabel="Restore Defaults"
        variant="primary"
        onConfirm={handleResetDemoConfirm}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </>
  );
};

export default App;
