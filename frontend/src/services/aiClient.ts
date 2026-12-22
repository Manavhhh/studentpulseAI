import {
  CriterionScores,
  DifficultyLevel,
  QuestionCategory,
  RoleRequirement,
  SkillItem,
} from "../types";

const AI_ENDPOINT = "/.netlify/functions/ai";

export interface GeneratedQuestionPayload {
  question: string;
  expected_key_points: string[];
  hint: string;
  concept: string;
  model?: string;
}

export interface JudgedAnswerPayload {
  criteria: CriterionScores;
  strongest_line: string;
  weakest_line: string;
  better_sample_answer: string;
  next_steps: string;
  model?: string;
}

async function postAI<T>(payload: Record<string, unknown>, timeoutMs = 12000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error((errBody as { error?: string }).error || `AI HTTP ${res.status}`);
    }
    const json = (await res.json()) as { ok: boolean; model?: string; data: T };
    return json.data;
  } finally {
    clearTimeout(timer);
  }
}

export async function generateQuestionWithAI(params: {
  role: string;
  skill: string;
  category: QuestionCategory;
  difficulty: DifficultyLevel;
  projectSummary: string;
  recentConcepts: string[];
}): Promise<GeneratedQuestionPayload> {
  return postAI<GeneratedQuestionPayload>({
    action: "generate_question",
    ...params,
  });
}

export async function judgeAnswerWithAI(params: {
  question: string;
  category: QuestionCategory;
  keyPoints: string[];
  rubric: string;
  answer: string;
}): Promise<JudgedAnswerPayload> {
  const raw = await postAI<Record<string, unknown>>({
    action: "judge_answer",
    ...params,
  });

  return {
    criteria: {
      accuracy: Number(raw.accuracy ?? 0),
      relevance: Number(raw.relevance ?? 0),
      clarity: Number(raw.clarity ?? 0),
      examples: Number(raw.examples ?? 0),
      accuracy_quote: String(raw.accuracy_quote ?? ""),
      relevance_quote: String(raw.relevance_quote ?? ""),
      clarity_quote: String(raw.clarity_quote ?? ""),
      examples_quote: String(raw.examples_quote ?? ""),
    },
    strongest_line: String(raw.strongest_line ?? ""),
    weakest_line: String(raw.weakest_line ?? ""),
    better_sample_answer: String(raw.better_sample_answer ?? ""),
    next_steps: String(raw.next_steps ?? ""),
  };
}

export async function suggestRoleSkillsWithAI(
  roleTitle: string,
  roleDescription: string,
  availableSkills: SkillItem[]
): Promise<RoleRequirement[]> {
  try {
    const res = await postAI<{ requirements: RoleRequirement[] }>({
      action: "suggest_role_skills",
      roleTitle,
      roleDescription,
      availableSkills: availableSkills.map((s) => ({ id: s.id, name: s.name })),
    });
    if (res.requirements && res.requirements.length > 0) {
      return res.requirements.map((r) => {
        const sk = availableSkills.find((s) => s.id === r.skill_id);
        return {
          skill_id: sk ? sk.id : availableSkills[0]?.id || r.skill_id,
          skill_name: sk?.name || r.skill_id,
          importance: r.importance || "High",
          weight: Number(r.weight) || 0.85,
          target_score: Number(r.target_score) || 80,
        };
      });
    }
  } catch {
    // Deterministic keyword-based fallback suggestion when AI is offline
  }

  const text = `${roleTitle} ${roleDescription}`.toLowerCase();
  const matched = availableSkills.filter((sk) => {
    const tokens = sk.name.toLowerCase().split(/\W+/).filter((t) => t.length > 3);
    return tokens.some((t) => text.includes(t));
  });

  const chosen = matched.length >= 3 ? matched.slice(0, 5) : availableSkills.slice(0, 4);
  return chosen.map((sk, idx) => ({
    skill_id: sk.id,
    skill_name: sk.name,
    importance: idx < 2 ? "Critical" : "High",
    weight: idx < 2 ? 1.0 : 0.85,
    target_score: idx < 2 ? 85 : 78,
  }));
}
