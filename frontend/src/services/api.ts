import {
  DashboardData,
  Student,
  Role,
  SkillItem,
  EvidenceItem,
  Assessment,
  Project,
  InterviewSession,
  InterviewQuestion,
  ActionItem,
} from "../types";
import { mockStorage } from "./mockStorage";

const API_BASE = "/api";

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    let errorDetail = "An unexpected error occurred.";
    try {
      const errJson = await response.json();
      errorDetail = errJson.detail || JSON.stringify(errJson);
    } catch {
      errorDetail = response.statusText;
    }
    throw new Error(errorDetail);
  }
  return response.json();
}

export const api = {
  // Dashboard
  getDashboard: async (): Promise<DashboardData> => {
    try {
      return await request<DashboardData>("/dashboard");
    } catch {
      return mockStorage.getDashboard();
    }
  },

  // Student Profile
  getStudent: async (): Promise<Student> => {
    try {
      return await request<Student>("/student/me");
    } catch {
      return mockStorage.getStudent();
    }
  },
  updateStudent: async (payload: Partial<Student>): Promise<Student> => {
    try {
      return await request<Student>("/student/me", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.updateStudent(payload);
    }
  },

  // Roles
  getRoles: async (): Promise<Role[]> => {
    try {
      return await request<Role[]>("/roles");
    } catch {
      return mockStorage.getRoles();
    }
  },
  getRole: async (id: string): Promise<Role> => {
    try {
      return await request<Role>(`/roles/${id}`);
    } catch {
      const r = mockStorage.getRole(id);
      if (!r) throw new Error("Role not found");
      return r;
    }
  },
  createRole: async (payload: any): Promise<Role> => {
    try {
      return await request<Role>("/roles", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.createRole(payload);
    }
  },
  updateRole: async (id: string, payload: any): Promise<Role> => {
    try {
      return await request<Role>(`/roles/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.updateRole(id, payload);
    }
  },

  // Skills & Evidence
  getSkills: async (): Promise<SkillItem[]> => {
    try {
      return await request<SkillItem[]>("/skills");
    } catch {
      return mockStorage.getSkills();
    }
  },
  getAllEvidence: async (): Promise<EvidenceItem[]> => {
    try {
      return await request<EvidenceItem[]>("/skills/evidence");
    } catch {
      return [];
    }
  },
  addEvidence: async (payload: {
    skill_id: string;
    source_type: string;
    title: string;
    score: number;
    date: string;
    notes?: string;
  }): Promise<EvidenceItem> => {
    try {
      return await request<EvidenceItem>("/skills/evidence", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      return {
        id: `ev-${Date.now()}`,
        student_id: "student-demo-1",
        ...payload,
        source_type: payload.source_type as any,
      };
    }
  },
  deleteEvidence: async (id: string): Promise<{ message: string }> => {
    try {
      return await request<{ message: string }>(`/skills/evidence/${id}`, {
        method: "DELETE",
      });
    } catch {
      return { message: "Evidence deleted" };
    }
  },

  // Assessments
  getAssessments: async (): Promise<Assessment[]> => {
    try {
      return await request<Assessment[]>("/assessments");
    } catch {
      return mockStorage.getAssessments();
    }
  },
  createAssessment: async (payload: {
    title: string;
    assessment_type: string;
    subject: string;
    date: string;
    raw_score: number;
    max_score: number;
    notes?: string;
    skill_ids: string[];
  }): Promise<Assessment> => {
    try {
      return await request<Assessment>("/assessments", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.createAssessment(payload);
    }
  },
  updateAssessment: async (id: string, payload: any): Promise<Assessment> => {
    try {
      return await request<Assessment>(`/assessments/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.getAssessments()[0];
    }
  },
  deleteAssessment: async (id: string): Promise<{ message: string }> => {
    try {
      return await request<{ message: string }>(`/assessments/${id}`, {
        method: "DELETE",
      });
    } catch {
      mockStorage.deleteAssessment(id);
      return { message: "Assessment deleted." };
    }
  },

  // Projects
  getProjects: async (): Promise<Project[]> => {
    try {
      return await request<Project[]>("/projects");
    } catch {
      return mockStorage.getProjects();
    }
  },
  createProject: async (payload: {
    title: string;
    description: string;
    start_date: string;
    end_date: string;
    tools: string;
    role_title: string;
    repository_url?: string;
    live_url?: string;
    personal_contribution: string;
    demonstrated_level: number;
    skill_ids: string[];
  }): Promise<Project> => {
    try {
      return await request<Project>("/projects", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.createProject(payload);
    }
  },
  updateProject: async (id: string, payload: any): Promise<Project> => {
    try {
      return await request<Project>(`/projects/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.getProjects()[0];
    }
  },
  deleteProject: async (id: string): Promise<{ message: string }> => {
    try {
      return await request<{ message: string }>(`/projects/${id}`, {
        method: "DELETE",
      });
    } catch {
      mockStorage.deleteProject(id);
      return { message: "Project deleted." };
    }
  },

  // Interview Practice
  startInterview: async (payload: {
    target_role?: string;
    target_skill_id?: string;
    mode: "drill" | "comprehensive";
  }): Promise<InterviewSession> => {
    try {
      return await request<InterviewSession>("/interviews/start", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.startInterview(payload);
    }
  },
  getInterviewSessions: async (): Promise<InterviewSession[]> => {
    try {
      return await request<InterviewSession[]>("/interviews/sessions");
    } catch {
      return mockStorage.getInterviewSessions();
    }
  },
  getInterviewSession: async (id: string): Promise<InterviewSession> => {
    try {
      return await request<InterviewSession>(`/interviews/sessions/${id}`);
    } catch {
      const sess = mockStorage.getInterviewSession(id);
      if (!sess) throw new Error("Session not found");
      return sess;
    }
  },
  submitAnswer: async (sessionId: string, questionId: string, answer: string): Promise<InterviewQuestion> => {
    try {
      return await request<InterviewQuestion>(
        `/interviews/sessions/${sessionId}/questions/${questionId}/answer`,
        {
          method: "POST",
          body: JSON.stringify({ student_answer: answer }),
        }
      );
    } catch {
      return mockStorage.submitAnswer(sessionId, questionId, answer);
    }
  },

  // Action Plan
  getActions: async (): Promise<ActionItem[]> => {
    try {
      return await request<ActionItem[]>("/actions");
    } catch {
      return mockStorage.getActions();
    }
  },
  createAction: async (payload: any): Promise<ActionItem> => {
    try {
      return await request<ActionItem>("/actions", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.createAction(payload);
    }
  },
  generateGroundedActions: async (): Promise<ActionItem[]> => {
    try {
      return await request<ActionItem[]>("/actions/generate", {
        method: "POST",
      });
    } catch {
      return mockStorage.getActions();
    }
  },
  updateAction: async (id: string, payload: Partial<ActionItem>): Promise<ActionItem> => {
    try {
      return await request<ActionItem>(`/actions/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
    } catch {
      return mockStorage.updateAction(id, payload);
    }
  },
  deleteAction: async (id: string): Promise<{ message: string }> => {
    try {
      return await request<{ message: string }>(`/actions/${id}`, {
        method: "DELETE",
      });
    } catch {
      mockStorage.deleteAction(id);
      return { message: "Action deleted." };
    }
  },

  // Demo Reset
  resetDemo: async (): Promise<{ status: string; message: string }> => {
    try {
      return await request<{ status: string; message: string }>("/demo/reset", {
        method: "POST",
      });
    } catch {
      mockStorage.reset();
      return {
        status: "success",
        message: "Demo reset to initial Maya Lin synthetic state.",
      };
    }
  },
};
