import React, { useState } from "react";
import {
  Calculator,
  CheckCircle2,
  Circle,
  Clock,
  GraduationCap,
  FolderGit2,
  Mic,
  ArrowRight,
} from "lucide-react";
import { DashboardData } from "../types";
import { TrendChart } from "../components/TrendChart";
import { ScoreBadge } from "../components/ScoreBadge";
import { EvidenceBar } from "../components/EvidenceBar";
import { CalculationExplainerModal } from "../components/CalculationExplainerModal";

interface DashboardPageProps {
  data: DashboardData;
  onNavigate: (tab: any) => void;
  onToggleAction: (actionId: string, currentStatus: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  data,
  onNavigate,
  onToggleAction,
}) => {
  const [showExplainer, setShowExplainer] = useState(false);
  const [skillFilter, setSkillFilter] = useState<"all" | "strengths" | "gaps">("all");

  const {
    target_role,
    readiness_score,
    evidence_coverage,
    total_required_skills,
    measured_skills_count,
    unmeasured_skills_count,
    skills_with_insufficient_evidence,
    strongest_skills,
    priority_improvement_areas,
    all_role_skills,
    next_best_actions,
    recent_activity,
    progress_history,
    scoring_audit,
  } = data;

  const displayedSkills =
    skillFilter === "strengths"
      ? strongest_skills
      : skillFilter === "gaps"
      ? [...skills_with_insufficient_evidence, ...priority_improvement_areas]
      : all_role_skills;

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "assessment":
        return <GraduationCap className="w-3.5 h-3.5 text-zinc-300" />;
      case "project":
        return <FolderGit2 className="w-3.5 h-3.5 text-teal-400" />;
      case "interview":
        return <Mic className="w-3.5 h-3.5 text-amber-400" />;
      default:
        return <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Slim Goal Context Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-teal-400 mb-1">
            {target_role.department} • {total_required_skills} required skills
          </div>
          <h2 className="text-2xl font-bold text-zinc-50 tracking-tight">
            {target_role.title}
          </h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
            {target_role.description}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setShowExplainer(true)}
            className="px-3.5 py-2 text-xs font-medium text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Calculator className="w-3.5 h-3.5 text-teal-400" />
            How scores work
          </button>
          <button
            onClick={() => onNavigate("profile")}
            className="px-3.5 py-2 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            Edit Goal
          </button>
        </div>
      </div>

      {/* 3 Clean Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
          <div className="text-xs font-medium text-zinc-400 mb-3">
            Estimated Readiness
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-zinc-50 tracking-tight tabular-nums">
              {measured_skills_count > 0 ? `${readiness_score}%` : "—"}
            </span>
            <span className="text-xs font-medium text-teal-400">
              {measured_skills_count} measured
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-2">
            Based on available evidence, not a hiring prediction.
          </p>
        </div>

        <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
          <div className="text-xs font-medium text-zinc-400 mb-3">
            Evidence Coverage
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-zinc-50 tracking-tight tabular-nums">
              {evidence_coverage}%
            </span>
            <span className="text-xs font-medium text-zinc-400 tabular-nums">
              {measured_skills_count} of {total_required_skills} skills
            </span>
          </div>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-3.5">
            <div
              className="bg-teal-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${evidence_coverage}%` }}
            />
          </div>
        </div>

        <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
          <div className="text-xs font-medium text-zinc-400 mb-3">
            Missing Baseline
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-zinc-50 tracking-tight tabular-nums">
              {unmeasured_skills_count}
            </span>
            <span
              className={`text-xs font-medium ${
                unmeasured_skills_count > 0 ? "text-amber-400" : "text-teal-400"
              }`}
            >
              {unmeasured_skills_count > 0 ? "Needs evidence" : "All measured"}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-2">
            Excluded from average so missing data isn’t penalized as zero.
          </p>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Role Skills + Trend */}
        <div className="lg:col-span-7 space-y-6">
          {/* Unified Skill Breakdown Card */}
          <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h3 className="text-sm font-semibold text-zinc-100">
                Role Competency Alignment
              </h3>
              <div className="inline-flex bg-zinc-900 p-1 rounded-lg border border-zinc-800 text-xs">
                {[
                  { id: "all", label: `All (${all_role_skills.length})` },
                  { id: "strengths", label: `Strengths (${strongest_skills.length})` },
                  {
                    id: "gaps",
                    label: `Gaps & Missing (${
                      skills_with_insufficient_evidence.length + priority_improvement_areas.length
                    })`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSkillFilter(tab.id as any)}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
                      skillFilter === tab.id
                        ? "bg-zinc-800 text-zinc-100"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {displayedSkills.length === 0 ? (
              <div className="py-8 text-center text-xs text-zinc-500">
                No competencies match this filter for {target_role.title}.
              </div>
            ) : (
              <div className="divide-y divide-zinc-800/70">
                {displayedSkills.map((skill) => (
                  <div key={skill.skill_id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-zinc-200">
                        {skill.skill_name}
                      </span>
                      <ScoreBadge status={skill.status} label={skill.status_label} />
                    </div>
                    <EvidenceBar
                      score={skill.estimated_level}
                      target={skill.target_score}
                      showNumbers={true}
                    />
                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span>
                        {skill.is_measured
                          ? `${skill.evidence_count} evidence item${skill.evidence_count === 1 ? "" : "s"}`
                          : "No evidence logged yet"}
                      </span>
                      {skill.is_measured && skill.gap_to_target !== null ? (
                        <span
                          className={
                            skill.gap_to_target > 0 ? "text-amber-400" : "text-teal-400"
                          }
                        >
                          {skill.gap_to_target > 0
                            ? `${skill.estimated_level}% / ${skill.target_score}% target`
                            : `${skill.estimated_level}% (Meets target)`}
                        </span>
                      ) : (
                        <button
                          onClick={() => onNavigate("assessments")}
                          className="text-amber-400 hover:text-amber-300 font-medium"
                        >
                          Log baseline →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Progress Over Time */}
          <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-zinc-100">
                Progress Over Time
              </h3>
              <span className="text-xs text-zinc-500">Monthly snapshots</span>
            </div>
            <TrendChart data={progress_history} />
          </div>
        </div>

        {/* Right 5 Columns: Next Best Actions + Recent Activity */}
        <div className="lg:col-span-5 space-y-6">
          {/* Next Best Actions */}
          <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Next Best Actions
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Synced to {target_role.title}
                </p>
              </div>
              <button
                onClick={() => onNavigate("actions")}
                className="text-xs font-medium text-teal-400 hover:text-teal-300 inline-flex items-center gap-1 whitespace-nowrap"
              >
                All tasks
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {next_best_actions.length === 0 ? (
              <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 text-center">
                All active tasks for this goal are complete.
              </div>
            ) : (
              <div className="space-y-3">
                {next_best_actions.slice(0, 3).map((act) => (
                  <div
                    key={act.id}
                    className="p-4 bg-zinc-900/60 border border-zinc-800/90 rounded-lg hover:border-zinc-700 transition-colors flex items-start gap-3"
                  >
                    <button
                      onClick={() => onToggleAction(act.id, act.status)}
                      className="mt-0.5 text-zinc-500 hover:text-teal-400 transition-colors shrink-0"
                      title="Mark task completed"
                      aria-label={`Mark ${act.title} completed`}
                    >
                      {act.status === "Completed" ? (
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                      ) : (
                        <Circle className="w-4 h-4" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-zinc-100 leading-snug">
                        {act.title}
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {act.estimated_time}
                        </span>
                        <span
                          className={
                            act.priority === "High"
                              ? "text-rose-400 font-medium"
                              : "text-zinc-400"
                          }
                        >
                          {act.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-zinc-100 mb-4">
              Recent Activity
            </h3>
            {recent_activity && recent_activity.length > 0 ? (
              <div className="divide-y divide-zinc-800/70">
                {recent_activity.slice(0, 4).map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 shrink-0">
                      {getActivityIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-zinc-200 truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-zinc-500 truncate mt-0.5">
                        {item.detail}
                      </div>
                    </div>
                    <span className="text-[11px] text-zinc-500 shrink-0 tabular-nums">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500">No recent activity logged.</p>
            )}
          </div>
        </div>
      </div>

      <CalculationExplainerModal
        isOpen={showExplainer}
        onClose={() => setShowExplainer(false)}
        auditData={scoring_audit}
      />
    </div>
  );
};
