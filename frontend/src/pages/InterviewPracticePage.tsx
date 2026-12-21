import React, { useState, useEffect } from "react";
import { Mic, Play, Send, BookOpen, ChevronRight, Award } from "lucide-react";
import { InterviewSession, InterviewQuestion, SkillItem } from "../types";
import { api } from "../services/api";

interface InterviewPracticePageProps {
  activeRoleTitle?: string;
  onDataChanged: (toastMsg?: string) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

export const InterviewPracticePage: React.FC<InterviewPracticePageProps> = ({
  activeRoleTitle,
  onDataChanged,
  onNotify,
}) => {
  const [sessions, setSessions] = useState<InterviewSession[]>([]);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [activeSession, setActiveSession] = useState<InterviewSession | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [studentAnswerText, setStudentAnswerText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [selectedRole, setSelectedRole] = useState(
    activeRoleTitle || "Software Engineer (Backend & Systems)"
  );
  const [selectedSkillId, setSelectedSkillId] = useState<string>("");
  const [mode, setMode] = useState<"drill" | "comprehensive">("drill");
  const [activeTab, setActiveTab] = useState<"practice" | "history">("practice");

  useEffect(() => {
    if (activeRoleTitle) setSelectedRole(activeRoleTitle);
  }, [activeRoleTitle]);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const [sessList, skillList] = await Promise.all([
        api.getInterviewSessions(),
        api.getSkills(),
      ]);
      setSessions(sessList);
      setSkills(skillList);
      if (sessList.length > 0 && !activeSession) {
        setActiveSession(sessList[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartSession = async () => {
    setIsStarting(true);
    try {
      const sess = await api.startInterview({
        target_role: selectedRole,
        target_skill_id: selectedSkillId || undefined,
        mode,
      });
      setActiveSession(sess);
      setCurrentQuestionIdx(0);
      setStudentAnswerText("");
      setActiveTab("practice");
      await loadSessions();
      onDataChanged("Practice session started.");
    } catch (err: any) {
      onNotify("Error starting session: " + err.message, true);
    } finally {
      setIsStarting(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!activeSession || !activeSession.questions[currentQuestionIdx]) return;
    if (!studentAnswerText.trim() || studentAnswerText.trim().length < 5) {
      onNotify("Please enter an answer (at least 5 characters) for rubric feedback.", true);
      return;
    }

    const currentQ = activeSession.questions[currentQuestionIdx];
    setIsSubmitting(true);
    try {
      await api.submitAnswer(activeSession.id, currentQ.id, studentAnswerText);
      const refreshed = await api.getInterviewSession(activeSession.id);
      setActiveSession(refreshed);
      await loadSessions();
      onDataChanged("Answer evaluated and saved.");
    } catch (err: any) {
      onNotify("Error evaluating response: " + err.message, true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentQ: InterviewQuestion | undefined = activeSession?.questions[currentQuestionIdx];
  const isAnswered = currentQ?.score !== null && currentQ?.score !== undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-zinc-400">
          {sessions.length} saved practice session{sessions.length === 1 ? "" : "s"} • Structured STAR & technical rubric
        </p>
        <div className="inline-flex bg-[#121215] p-1 rounded-lg border border-zinc-800 text-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab("practice")}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
              activeTab === "practice"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Practice Studio
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
              activeTab === "history"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            History ({sessions.length})
          </button>
        </div>
      </div>

      {activeTab === "history" ? (
        <div className="space-y-3">
          {sessions.map((sess) => (
            <div
              key={sess.id}
              onClick={() => {
                setActiveSession(sess);
                setCurrentQuestionIdx(0);
                setActiveTab("practice");
              }}
              className="bg-[#121215] border border-zinc-800/90 rounded-xl p-5 hover:border-teal-500/50 cursor-pointer transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-semibold text-sm text-zinc-100">{sess.target_role}</span>
                  <span className="text-[11px] font-medium text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded-full border border-teal-500/20">
                    {sess.mode === "drill" ? "Quick Drill" : "Comprehensive"}
                  </span>
                </div>
                <p className="text-xs text-zinc-400">{sess.summary}</p>
                <div className="text-[11px] text-zinc-500 mt-2">
                  {sess.created_at.slice(0, 10)} • {sess.questions.length} questions
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <div className="text-[11px] text-zinc-500">Score</div>
                  <div className="text-xl font-bold text-zinc-100 tabular-nums">{sess.overall_score}%</div>
                </div>
                <ChevronRight className="w-5 h-5 text-zinc-500" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-[#121215] border border-zinc-800/90 rounded-xl p-6 space-y-4 h-fit">
            <div className="flex items-center gap-2 pb-3 border-b border-zinc-800">
              <Play className="w-4 h-4 text-teal-400" />
              <h2 className="text-sm font-semibold text-zinc-100">New Session</h2>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-zinc-400 mb-1.5">Target Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 outline-none"
                >
                  <option value="Software Engineer (Backend & Systems)">Software Engineer</option>
                  <option value="Data Analyst & Business Intelligence">Data Analyst</option>
                  <option value="UX / Product Designer">UX Designer</option>
                  <option value="Cloud & DevOps Engineer">Cloud & DevOps</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-zinc-400 mb-1.5">Skill Focus</label>
                <select
                  value={selectedSkillId}
                  onChange={(e) => setSelectedSkillId(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 outline-none"
                >
                  <option value="">All Role Skills</option>
                  {skills.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium text-zinc-400 mb-1.5">Format</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMode("drill")}
                    className={`py-2 px-3 text-xs rounded-lg border font-medium transition-colors ${
                      mode === "drill"
                        ? "bg-teal-500/15 border-teal-500/50 text-teal-300"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    Quick (3 Qs)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("comprehensive")}
                    className={`py-2 px-3 text-xs rounded-lg border font-medium transition-colors ${
                      mode === "comprehensive"
                        ? "bg-teal-500/15 border-teal-500/50 text-teal-300"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    Mock (5 Qs)
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartSession}
                disabled={isStarting}
                className="w-full py-2.5 px-4 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Mic className="w-4 h-4" />
                {isStarting ? "Starting..." : "Start Session"}
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            {activeSession && currentQ ? (
              <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold text-teal-300 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                      Question {currentQuestionIdx + 1} / {activeSession.questions.length}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {currentQ.category} • {currentQ.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {activeSession.questions.map((q, idx) => (
                      <button
                        key={q.id}
                        onClick={() => {
                          setCurrentQuestionIdx(idx);
                          setStudentAnswerText(q.student_answer || "");
                        }}
                        className={`w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center transition-colors ${
                          currentQuestionIdx === idx
                            ? "bg-zinc-100 text-zinc-950"
                            : q.score !== null
                            ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                            : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-zinc-100 leading-relaxed">
                    {currentQ.question_text}
                  </h3>
                  {currentQ.tip && (
                    <div className="mt-3 p-3.5 bg-zinc-900/70 border border-zinc-800 rounded-lg text-xs text-zinc-400 flex items-start gap-2.5">
                      <BookOpen className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-zinc-200">Tip:</strong> {currentQ.tip}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Your Answer
                  </label>
                  <textarea
                    rows={5}
                    value={isAnswered ? currentQ.student_answer || studentAnswerText : studentAnswerText}
                    onChange={(e) => setStudentAnswerText(e.target.value)}
                    disabled={isAnswered}
                    placeholder="Structure your answer using Situation, Task, Action, and Result..."
                    className="w-full p-3.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-100 focus:border-teal-500 outline-none leading-relaxed disabled:opacity-80"
                  />
                  {!isAnswered && (
                    <div className="flex justify-end mt-3">
                      <button
                        type="button"
                        onClick={handleSubmitAnswer}
                        disabled={isSubmitting}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        {isSubmitting ? "Evaluating..." : "Submit Answer"}
                      </button>
                    </div>
                  )}
                </div>

                {isAnswered && (
                  <div className="p-5 bg-zinc-900/70 border border-zinc-800 rounded-xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-teal-400" />
                        <span className="font-semibold text-xs text-zinc-100">
                          Rubric Evaluation
                        </span>
                      </div>
                      <span className="text-base font-bold text-teal-400 font-mono">
                        {currentQ.score}%
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        ["Clarity", currentQ.feedback_clarity],
                        ["Relevance", currentQ.feedback_relevance],
                        ["Examples", currentQ.feedback_examples],
                        ["Technical Depth", currentQ.feedback_technical],
                      ].map(([label, val]) => (
                        <div key={label} className="p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-lg">
                          <div className="font-medium text-zinc-200 mb-1">{label}</div>
                          <div className="text-zinc-400 leading-relaxed">{val}</div>
                        </div>
                      ))}
                    </div>

                    {currentQ.next_steps && (
                      <div className="p-3.5 bg-teal-500/10 border border-teal-500/20 rounded-lg text-xs text-teal-200 leading-relaxed">
                        <strong className="block mb-0.5 text-teal-100">Next Step</strong>
                        {currentQ.next_steps}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-10 text-center bg-[#121215] border border-zinc-800 rounded-xl text-xs text-zinc-500">
                Select a role and start a practice session on the left.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
