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

const STORAGE_KEY = "studentpulse_demo_state_v1";

const INITIAL_SKILLS: SkillItem[] = [
  {
    id: "skill-ds-algo",
    name: "Data Structures & Algorithms",
    category: "Core Computer Science",
    description: "Graph algorithms, trees, dynamic programming, and computational complexity analysis.",
    status: "SUFFICIENT_EVIDENCE",
    status_label: "Sufficient evidence",
    estimated_level: 90.5,
    confidence_score: 0.85,
    coverage_tier: "HIGH",
    evidence_count: 2,
    latest_evidence_date: "2026-11-01",
    evidence_breakdown: [
      {
        id: "ev-asmt-1",
        source_type: "assessment",
        title: "CS301 Advanced Data Structures Midterm",
        date: "2026-10-14",
        raw_score: 94.0,
        source_weight: 0.35,
        recency_factor: 1.0,
        effective_weight: 0.35,
        weighted_contribution: 32.9,
      },
      {
        id: "ev-proj-2",
        source_type: "project",
        title: "Distributed KV Cache: LRU doubly linked list",
        date: "2026-11-01",
        raw_score: 87.0,
        source_weight: 0.30,
        recency_factor: 1.0,
        effective_weight: 0.30,
        weighted_contribution: 26.1,
      },
    ],
    calculation_summary: "Robust estimate of 90.5% supported by 2 evidence records across 2 categories.",
  },
  {
    id: "skill-databases",
    name: "Database Systems & SQL",
    category: "Data & Modeling",
    description: "Relational schema design, query optimization, indexing strategies, and ACID transactions.",
    status: "SUFFICIENT_EVIDENCE",
    status_label: "Sufficient evidence",
    estimated_level: 86.0,
    confidence_score: 0.70,
    coverage_tier: "MEDIUM",
    evidence_count: 1,
    latest_evidence_date: "2026-10-28",
    evidence_breakdown: [
      {
        id: "ev-asmt-2",
        source_type: "assessment",
        title: "CS340 Database Systems SQL Lab",
        date: "2026-10-28",
        raw_score: 86.0,
        source_weight: 0.35,
        recency_factor: 1.0,
        effective_weight: 0.35,
        weighted_contribution: 30.1,
      },
    ],
    calculation_summary: "Estimated at 86.0% based on 1 evidence source.",
  },
  {
    id: "skill-sys-design",
    name: "Distributed Systems & Architecture",
    category: "Systems & Infrastructure",
    description: "Scalability, caching patterns, consensus mechanisms, and fault-tolerant service decomposition.",
    status: "SUFFICIENT_EVIDENCE",
    status_label: "Sufficient evidence",
    estimated_level: 78.5,
    confidence_score: 0.75,
    coverage_tier: "MEDIUM",
    evidence_count: 2,
    latest_evidence_date: "2026-11-04",
    evidence_breakdown: [
      {
        id: "ev-asmt-3",
        source_type: "assessment",
        title: "CS420 Distributed Systems Consensus Quiz",
        date: "2026-11-04",
        raw_score: 74.0,
        source_weight: 0.35,
        recency_factor: 1.0,
        effective_weight: 0.35,
        weighted_contribution: 25.9,
      },
      {
        id: "ev-proj-2-sys",
        source_type: "project",
        title: "Distributed KV Cache: Consistent hashing",
        date: "2026-11-01",
        raw_score: 83.0,
        source_weight: 0.30,
        recency_factor: 1.0,
        effective_weight: 0.30,
        weighted_contribution: 24.9,
      },
    ],
    calculation_summary: "Estimated at 78.5% across 2 evidence items.",
  },
  {
    id: "skill-api-dev",
    name: "Backend & REST API Development",
    category: "Software Engineering",
    description: "API design standards, asynchronous request handling, schema validation, and secure authentication.",
    status: "SUFFICIENT_EVIDENCE",
    status_label: "Sufficient evidence",
    estimated_level: 90.0,
    confidence_score: 0.70,
    coverage_tier: "MEDIUM",
    evidence_count: 1,
    latest_evidence_date: "2026-11-01",
    evidence_breakdown: [
      {
        id: "ev-proj-1",
        source_type: "project",
        title: "Campus Pulse: Backend & API Lead (18 REST endpoints)",
        date: "2026-11-01",
        raw_score: 90.0,
        source_weight: 0.30,
        recency_factor: 1.0,
        effective_weight: 0.30,
        weighted_contribution: 27.0,
      },
    ],
    calculation_summary: "Estimated at 90.0% based on verified lead contributor project.",
  },
  {
    id: "skill-cloud-devops",
    name: "Cloud Infrastructure & Containerization",
    category: "Systems & Infrastructure",
    description: "Docker containerization, CI/CD deployment pipelines, and cloud hosting architectures.",
    status: "INSUFFICIENT_EVIDENCE",
    status_label: "Not enough evidence",
    estimated_level: null,
    confidence_score: 0.0,
    coverage_tier: "NONE",
    evidence_count: 0,
    latest_evidence_date: null,
    evidence_breakdown: [],
    calculation_summary: "No verified evidence found. Missing data is not treated as zero mastery.",
  },
  {
    id: "skill-testing",
    name: "Testing & Code Quality",
    category: "Software Engineering",
    description: "Unit testing, integration testing, boundary analysis, and test-driven refactoring.",
    status: "SUFFICIENT_EVIDENCE",
    status_label: "Sufficient evidence",
    estimated_level: 86.2,
    confidence_score: 0.75,
    coverage_tier: "MEDIUM",
    evidence_count: 2,
    latest_evidence_date: "2026-11-12",
    evidence_breakdown: [
      {
        id: "ev-asmt-4",
        source_type: "assessment",
        title: "CS315 Software Testing Practicum",
        date: "2026-11-12",
        raw_score: 88.0,
        source_weight: 0.35,
        recency_factor: 1.0,
        effective_weight: 0.35,
        weighted_contribution: 30.8,
      },
      {
        id: "ev-proj-1-test",
        source_type: "project",
        title: "Campus Pulse: Automated unit test suite",
        date: "2026-11-01",
        raw_score: 84.0,
        source_weight: 0.30,
        recency_factor: 1.0,
        effective_weight: 0.30,
        weighted_contribution: 25.2,
      },
    ],
    calculation_summary: "Estimated at 86.2% across 2 evidence records.",
  },
  {
    id: "skill-communication",
    name: "Technical Communication & Teamwork",
    category: "Professional & Collaboration",
    description: "Clear verbal and written explanation of engineering trade-offs, code reviews, and cross-functional alignment.",
    status: "SPARSE_EVIDENCE",
    status_label: "Sparse evidence",
    estimated_level: 88.0,
    confidence_score: 0.45,
    coverage_tier: "LOW",
    evidence_count: 1,
    latest_evidence_date: "2026-11-15",
    evidence_breakdown: [
      {
        id: "ev-int-1",
        source_type: "interview",
        title: "Technical Interview Drill: Hash Map vs Tree Map Trade-offs",
        date: "2026-11-15",
        raw_score: 88.0,
        source_weight: 0.20,
        recency_factor: 1.0,
        effective_weight: 0.20,
        weighted_contribution: 17.6,
      },
    ],
    calculation_summary: "Estimated at 88.0% based on 1 interview practice record.",
  },
  {
    id: "skill-data-viz",
    name: "Data Visualization & EDA",
    category: "Data & Modeling",
    description: "Exploratory data analysis, interactive dashboards, and statistical interpretation.",
    status: "INSUFFICIENT_EVIDENCE",
    status_label: "Not enough evidence",
    estimated_level: null,
    confidence_score: 0.0,
    coverage_tier: "NONE",
    evidence_count: 0,
    latest_evidence_date: null,
    evidence_breakdown: [],
    calculation_summary: "No verified evidence found. Missing data is not treated as zero mastery.",
  },
  {
    id: "skill-ui-ux",
    name: "User Research & Interaction Design",
    category: "Design & UX",
    description: "User journeys, wireframing, WCAG accessibility, and high-fidelity component prototyping.",
    status: "INSUFFICIENT_EVIDENCE",
    status_label: "Not enough evidence",
    estimated_level: null,
    confidence_score: 0.0,
    coverage_tier: "NONE",
    evidence_count: 0,
    latest_evidence_date: null,
    evidence_breakdown: [],
    calculation_summary: "No verified evidence found. Missing data is not treated as zero mastery.",
  },
];

const INITIAL_ROLES: Role[] = [
  {
    id: "role-swe",
    title: "Software Engineer (Backend & Systems)",
    department: "Engineering",
    description: "Builds scalable backend services, robust APIs, and performant data processing systems.",
    is_custom: false,
    requirements: [
      { skill_id: "skill-ds-algo", skill_name: "Data Structures & Algorithms", importance: "Critical", weight: 1.0, target_score: 85.0 },
      { skill_id: "skill-api-dev", skill_name: "Backend & REST API Development", importance: "Critical", weight: 1.0, target_score: 85.0 },
      { skill_id: "skill-databases", skill_name: "Database Systems & SQL", importance: "High", weight: 0.9, target_score: 80.0 },
      { skill_id: "skill-sys-design", skill_name: "Distributed Systems & Architecture", importance: "High", weight: 0.85, target_score: 80.0 },
      { skill_id: "skill-testing", skill_name: "Testing & Code Quality", importance: "High", weight: 0.8, target_score: 80.0 },
      { skill_id: "skill-communication", skill_name: "Technical Communication & Teamwork", importance: "Medium", weight: 0.7, target_score: 75.0 },
      { skill_id: "skill-cloud-devops", skill_name: "Cloud Infrastructure & Containerization", importance: "High", weight: 0.85, target_score: 80.0 },
    ],
  },
  {
    id: "role-data",
    title: "Data Analyst & Business Intelligence",
    department: "Analytics",
    description: "Transforms raw business data into actionable dashboards, SQL models, and executive insights.",
    is_custom: false,
    requirements: [
      { skill_id: "skill-databases", skill_name: "Database Systems & SQL", importance: "Critical", weight: 1.0, target_score: 90.0 },
      { skill_id: "skill-data-viz", skill_name: "Data Visualization & EDA", importance: "Critical", weight: 1.0, target_score: 85.0 },
      { skill_id: "skill-communication", skill_name: "Technical Communication & Teamwork", importance: "High", weight: 0.85, target_score: 80.0 },
      { skill_id: "skill-testing", skill_name: "Testing & Code Quality", importance: "Medium", weight: 0.7, target_score: 75.0 },
    ],
  },
  {
    id: "role-ux",
    title: "UX / Product Designer",
    department: "Design",
    description: "Crafts intuitive user experiences, conducts student user research, and maintains design systems.",
    is_custom: false,
    requirements: [
      { skill_id: "skill-ui-ux", skill_name: "User Research & Interaction Design", importance: "Critical", weight: 1.0, target_score: 88.0 },
      { skill_id: "skill-communication", skill_name: "Technical Communication & Teamwork", importance: "Critical", weight: 0.95, target_score: 85.0 },
      { skill_id: "skill-data-viz", skill_name: "Data Visualization & EDA", importance: "High", weight: 0.8, target_score: 80.0 },
      { skill_id: "skill-testing", skill_name: "Testing & Code Quality", importance: "Medium", weight: 0.7, target_score: 75.0 },
    ],
  },
  {
    id: "role-cloud",
    title: "Cloud & DevOps Engineer",
    department: "Infrastructure",
    description: "Automates cloud delivery pipelines, monitors system health, and manages container fleets.",
    is_custom: false,
    requirements: [
      { skill_id: "skill-cloud-devops", skill_name: "Cloud Infrastructure & Containerization", importance: "Critical", weight: 1.0, target_score: 88.0 },
      { skill_id: "skill-sys-design", skill_name: "Distributed Systems & Architecture", importance: "Critical", weight: 0.95, target_score: 85.0 },
      { skill_id: "skill-api-dev", skill_name: "Backend & REST API Development", importance: "High", weight: 0.85, target_score: 80.0 },
      { skill_id: "skill-testing", skill_name: "Testing & Code Quality", importance: "High", weight: 0.85, target_score: 82.0 },
      { skill_id: "skill-databases", skill_name: "Database Systems & SQL", importance: "Medium", weight: 0.75, target_score: 78.0 },
    ],
  },
];

const INITIAL_STUDENT: Student = {
  id: "student-demo-1",
  name: "Maya Lin",
  email: "maya.lin@pacificcrest.edu",
  university: "Pacific Crest University",
  major: "Computer Science & Data Systems",
  graduation_year: 2027,
  bio: "Junior CS undergraduate passionate about distributed systems, backend reliability, and clean API design. Seeking summer 2027 software engineering internship.",
  target_role_id: "role-swe",
  target_role_title: "Software Engineer (Backend & Systems)",
};

const INITIAL_ASSESSMENTS: Assessment[] = [
  {
    id: "asmt-1",
    student_id: "student-demo-1",
    title: "CS301 Advanced Data Structures Midterm",
    assessment_type: "Course Exam",
    subject: "CS 301 - Data Structures & Algorithms",
    date: "2026-10-14",
    raw_score: 94.0,
    max_score: 100.0,
    normalized_score: 94.0,
    notes: "Top 5% score in cohort. Excellent proofs on amortized complexity for fibonacci heaps.",
    mapped_skills: [{ skill_id: "skill-ds-algo", skill_name: "Data Structures & Algorithms", contribution_weight: 1.0 }],
  },
  {
    id: "asmt-2",
    student_id: "student-demo-1",
    title: "CS340 Database Systems SQL & Schema Lab",
    assessment_type: "Lab Practical",
    subject: "CS 340 - Relational Database Systems",
    date: "2026-10-28",
    raw_score: 86.0,
    max_score: 100.0,
    normalized_score: 86.0,
    notes: "Solid BCNF normalization and complex JOIN queries.",
    mapped_skills: [{ skill_id: "skill-databases", skill_name: "Database Systems & SQL", contribution_weight: 1.0 }],
  },
  {
    id: "asmt-3",
    student_id: "student-demo-1",
    title: "CS420 Distributed Systems Consensus Quiz",
    assessment_type: "Quiz",
    subject: "CS 420 - Distributed Operating Systems",
    date: "2026-11-04",
    raw_score: 74.0,
    max_score: 100.0,
    normalized_score: 74.0,
    notes: "Demonstrated understanding of split-brain scenarios, but struggled with Paxos phase 2 quorum calculations.",
    mapped_skills: [{ skill_id: "skill-sys-design", skill_name: "Distributed Systems & Architecture", contribution_weight: 1.0 }],
  },
  {
    id: "asmt-4",
    student_id: "student-demo-1",
    title: "CS315 Software Verification & Testing Practicum",
    assessment_type: "Technical Certification",
    subject: "CS 315 - Software Engineering Methodology",
    date: "2026-11-12",
    raw_score: 88.0,
    max_score: 100.0,
    normalized_score: 88.0,
    notes: "Constructed comprehensive boundary test cases using pytest with 92% mutation coverage.",
    mapped_skills: [{ skill_id: "skill-testing", skill_name: "Testing & Code Quality", contribution_weight: 1.0 }],
  },
];

const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    student_id: "student-demo-1",
    title: "Campus Pulse: Real-Time Event Booking Platform",
    description: "Collaborative campus web service serving 2,500 active university students for study room and workshop reservations.",
    start_date: "2026-08-20",
    end_date: "2026-10-10",
    tools: "Python, FastAPI, SQLite, React, Vite, Redis",
    role_title: "Backend & API Lead",
    repository_url: "https://github.com/maya-lin-demo/campus-pulse",
    live_url: "https://campus-pulse.demo.university.edu",
    personal_contribution: "Designed and implemented 18 RESTful API endpoints in FastAPI with Pydantic validation. Wrote an automated concurrency testing suite that simulated 50 concurrent seat reservations without double-booking.",
    demonstrated_level: 88.0,
    mapped_skills: [
      { skill_id: "skill-api-dev", skill_name: "Backend & REST API Development", contribution_weight: 1.0 },
      { skill_id: "skill-testing", skill_name: "Testing & Code Quality", contribution_weight: 0.9 },
    ],
  },
  {
    id: "proj-2",
    student_id: "student-demo-1",
    title: "Distributed In-Memory Key-Value Cache",
    description: "High-performance lightweight distributed caching service featuring LRU eviction and consistent hashing ring.",
    start_date: "2026-09-15",
    end_date: "2026-11-01",
    tools: "Go, gRPC, Protocol Buffers, Docker",
    role_title: "Systems Architect (Solo Project)",
    repository_url: "https://github.com/maya-lin-demo/distributed-kv-cache",
    live_url: "",
    personal_contribution: "Authored concurrent safe storage with sync.RWMutex, benchmarked sub-millisecond p99 latency under 2,000 req/sec, and documented architecture trade-offs between linearizable vs eventual consistency.",
    demonstrated_level: 84.0,
    mapped_skills: [
      { skill_id: "skill-sys-design", skill_name: "Distributed Systems & Architecture", contribution_weight: 1.0 },
      { skill_id: "skill-ds-algo", skill_name: "Data Structures & Algorithms", contribution_weight: 0.85 },
    ],
  },
];

const INITIAL_ACTIONS: ActionItem[] = [
  {
    id: "act-1",
    student_id: "student-demo-1",
    skill_id: "skill-cloud-devops",
    skill_name: "Cloud Infrastructure & Containerization",
    title: "Establish Baseline Evidence for Cloud Infrastructure & Containerization",
    description: "Complete a hands-on Docker containerization lab for your FastAPI Campus Pulse project.",
    reason: "Cloud Infrastructure & Containerization is a High-importance requirement for Software Engineer, but has 0 verified evidence records. Baseline evidence is required to evaluate readiness.",
    task: "Write a multi-stage Dockerfile for Campus Pulse, configure docker-compose with Redis and SQLite, and test container startup.",
    estimated_time: "2.5 hours",
    completion_criteria: "Push working Dockerfile and docker-compose.yml to GitHub repository with verified passing health check.",
    priority: "High",
    status: "Not Started",
    created_at: "2026-11-15T00:00:00Z",
  },
  {
    id: "act-2",
    student_id: "student-demo-1",
    skill_id: "skill-sys-design",
    skill_name: "Distributed Systems & Architecture",
    title: "Close Proficiency Gap in Distributed Consensus",
    description: "Deepen understanding of leader election and quorum requirements following recent 74% exam score.",
    reason: "CS420 quiz score showed a gap in Paxos phase 2 quorum calculations (current estimated score 78.5% vs 80.0% target).",
    task: "Review Raft consensus paper (Ongaro & Ousterhout) sections 5.2 and 5.4, and write a 2-page synthesis on split-vote resolution.",
    estimated_time: "3 hours",
    completion_criteria: "Complete 5 self-check practice problems on distributed consensus quorums with >=80% accuracy.",
    priority: "High",
    status: "In Progress",
    created_at: "2026-11-15T00:00:00Z",
  },
  {
    id: "act-3",
    student_id: "student-demo-1",
    skill_id: "skill-testing",
    skill_name: "Testing & Code Quality",
    title: "Implement Automated Integration Test Suite for Campus Pulse",
    description: "Set up CI pipeline running unit tests on GitHub Actions.",
    reason: "Reinforces code quality evidence by establishing continuous automated verification.",
    task: "Add GitHub Actions workflow `.github/workflows/test.yml` running pytest across all backend endpoints on pull requests.",
    estimated_time: "1.5 hours",
    completion_criteria: "GitHub Actions badge displays green passing status across all 24 unit tests.",
    priority: "Medium",
    status: "Completed",
    completed_at: "2026-11-08T00:00:00Z",
    created_at: "2026-11-01T00:00:00Z",
  },
  {
    id: "act-4",
    student_id: "student-demo-1",
    skill_id: "skill-databases",
    skill_name: "Database Systems & SQL",
    title: "Conduct SQL Indexing & Query Plan Optimization Drill",
    description: "Practice analyzing PostgreSQL and SQLite EXPLAIN QUERY PLAN outputs on multi-table joins.",
    reason: "Supports database mastery goals before upcoming technical phone screens.",
    task: "Analyze query execution plans for 3 complex analytic queries with subqueries and verify covering index performance.",
    estimated_time: "2 hours",
    completion_criteria: "Generate query plan execution diff showing zero sequential scans on indexed tables.",
    priority: "Medium",
    status: "Not Started",
    created_at: "2026-11-15T00:00:00Z",
  },
];

const INITIAL_INTERVIEW: InterviewSession = {
  id: "int-sess-demo-1",
  student_id: "student-demo-1",
  target_role: "Software Engineer (Backend & Systems)",
  target_skill_id: "skill-communication",
  mode: "drill",
  overall_score: 88.0,
  summary: "Completed 1 of 3 questions with an average score of 88.0%.",
  provider_used: "StudentPulse Deterministic Fallback Engine (Grounded Rubric)",
  is_fallback: true,
  created_at: "2026-11-15T00:00:00Z",
  questions: [
    {
      id: "int-q-1",
      question_text: "Can you describe a scenario where you chose between a Hash Map and a Tree Map? What were the time/space trade-offs?",
      category: "Technical",
      difficulty: "Intermediate",
      tip: "Explain average vs worst-case time complexities (O(1) vs O(log n)) and ordered vs unordered key traversal.",
      student_answer: "In my Distributed KV Cache project, I used a Hash Map for primary key lookups because our primary SLA was O(1) average lookup latency. However, when implementing range scans for prefix-based keys, a Hash Map would require O(N) full-table scans. We evaluated a balanced Tree Map (or B-Tree) which guarantees O(log N) worst-case time and allows ordered range iteration. We chose a dual-layer approach: Hash Map for point reads and a small in-memory skiplist for sorted prefix range queries.",
      score: 88.0,
      feedback_clarity: "Well-structured, comprehensive answer. Logical flow from problem setup to solution.",
      feedback_relevance: "Thoroughly answers the prompt while demonstrating practical engineering awareness.",
      feedback_examples: "Strong illustrative examples citing your Distributed KV Cache project and range queries.",
      feedback_technical: "High technical maturity: good attention to trade-offs (O(1) point vs O(log N) ordered range queries).",
      next_steps: "Mention hash collision handling (chaining vs open addressing) to make this answer perfect.",
    },
    {
      id: "int-q-2",
      question_text: "Walk me through how you would design a rate limiter for an external public REST API. Where would it sit in your architecture?",
      category: "System Design",
      difficulty: "Intermediate",
      tip: "Consider token bucket or sliding window algorithms, Redis or in-memory stores, and returning HTTP 429 Too Many Requests.",
      student_answer: null,
      score: null,
    },
    {
      id: "int-q-3",
      question_text: "How do you decide between indexing a database column versus avoiding excessive indexes in a high-write application?",
      category: "Technical",
      difficulty: "Intermediate",
      tip: "Discuss read amplification vs write overhead, B-tree index maintenance, and query execution plans (EXPLAIN).",
      student_answer: null,
      score: null,
    },
  ],
};

function getState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const fresh = {
      student: INITIAL_STUDENT,
      roles: INITIAL_ROLES,
      skills: INITIAL_SKILLS,
      assessments: INITIAL_ASSESSMENTS,
      projects: INITIAL_PROJECTS,
      actions: INITIAL_ACTIONS,
      sessions: [INITIAL_INTERVIEW],
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
  return JSON.parse(raw);
}

function saveState(s: any) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

function regenerateActionsForRole(s: any, role: Role) {
  // Keep completed and custom tasks, replace pending auto tasks
  const preserved = (s.actions || []).filter(
    (a: ActionItem) => a.status === "Completed" || a.source === "custom"
  );
  const newTasks: ActionItem[] = [];
  for (const req of role.requirements) {
    const sk = s.skills.find((x: SkillItem) => x.id === req.skill_id);
    const sName = req.skill_name || sk?.name || req.skill_id;
    if (!sk || sk.estimated_level === null) {
      newTasks.push({
        id: `act-${Date.now()}-${req.skill_id}`,
        student_id: s.student.id,
        skill_id: req.skill_id,
        skill_name: sName,
        role_id: role.id,
        source: "auto",
        title: `Establish Baseline Evidence for ${sName}`,
        description: `Baseline evidence needed for ${role.title}.`,
        reason: `${sName} is required for ${role.title} (${req.importance} priority), but has no verified evidence records yet.`,
        task: `Complete a diagnostic assessment or hands-on mini-project covering ${sName} fundamentals.`,
        estimated_time: "2 hours",
        completion_criteria: `Log a verified assessment score or project contribution for ${sName}.`,
        priority: req.importance === "Critical" || req.importance === "High" ? "High" : "Medium",
        status: "Not Started",
        created_at: new Date().toISOString(),
      });
    } else if (sk.estimated_level < req.target_score) {
      const gap = Math.round((req.target_score - sk.estimated_level) * 10) / 10;
      newTasks.push({
        id: `act-${Date.now()}-${req.skill_id}`,
        student_id: s.student.id,
        skill_id: req.skill_id,
        skill_name: sName,
        role_id: role.id,
        source: "auto",
        title: `Close Proficiency Gap in ${sName}`,
        description: `Raise proficiency toward ${role.title} benchmark.`,
        reason: `Current estimated score is ${sk.estimated_level}%, which is ${gap} points below the ${role.title} target of ${req.target_score}%.`,
        task: `Review core principles of ${sName}, complete 3 targeted practice exercises, and validate with an assessment.`,
        estimated_time: "3 hours",
        completion_criteria: `Score >= ${req.target_score}% on a follow-up evaluation or technical drill.`,
        priority: req.importance === "Critical" || req.importance === "High" ? "High" : "Medium",
        status: "Not Started",
        created_at: new Date().toISOString(),
      });
    } else if (sk.status === "SPARSE_EVIDENCE") {
      newTasks.push({
        id: `act-${Date.now()}-${req.skill_id}`,
        student_id: s.student.id,
        skill_id: req.skill_id,
        skill_name: sName,
        role_id: role.id,
        source: "auto",
        title: `Reinforce ${sName} with Interview Practice`,
        description: `Increase evidence confidence for ${role.title}.`,
        reason: `Demonstrated level (${sk.estimated_level}%) is promising, but supported by only 1 evidence record.`,
        task: `Complete a 3-question interview drill focused on ${sName} for ${role.title}.`,
        estimated_time: "45 minutes",
        completion_criteria: "Earn >= 75% clarity and technical rubric ratings.",
        priority: "Medium",
        status: "Not Started",
        created_at: new Date().toISOString(),
      });
    }
  }
  s.actions = [...newTasks, ...preserved];
}

export const mockStorage = {
  reset() {
    localStorage.removeItem(STORAGE_KEY);
    return getState();
  },

  getStudent(): Student {
    return getState().student;
  },

  updateStudent(patch: Partial<Student>): Student {
    const s = getState();
    const prevRoleId = s.student.target_role_id;
    s.student = { ...s.student, ...patch };
    if (patch.target_role_id) {
      const role = s.roles.find((r: Role) => r.id === patch.target_role_id);
      if (role) {
        s.student.target_role_title = role.title;
        if (patch.target_role_id !== prevRoleId) {
          regenerateActionsForRole(s, role);
        }
      }
    }
    saveState(s);
    return s.student;
  },

  getRoles(): Role[] {
    return getState().roles;
  },

  getRole(id: string): Role | undefined {
    return getState().roles.find((r: Role) => r.id === id);
  },

  createRole(roleData: any): Role {
    const s = getState();
    const newRole = { ...roleData, is_custom: true };
    s.roles.push(newRole);
    saveState(s);
    return newRole;
  },

  updateRole(id: string, patch: any): Role {
    const s = getState();
    const idx = s.roles.findIndex((r: Role) => r.id === id);
    if (idx === -1) throw new Error("Role not found");
    s.roles[idx] = { ...s.roles[idx], ...patch };
    if (s.student.target_role_id === id) {
      regenerateActionsForRole(s, s.roles[idx]);
    }
    saveState(s);
    return s.roles[idx];
  },

  getSkills(): SkillItem[] {
    return getState().skills;
  },

  getAssessments(): Assessment[] {
    return getState().assessments;
  },

  createAssessment(data: any): Assessment {
    const s = getState();
    const normalized = Math.min(100, Math.round((data.raw_score / data.max_score) * 1000) / 10);
    const newAsmt: Assessment = {
      id: `asmt-${Date.now()}`,
      student_id: s.student.id,
      title: data.title,
      assessment_type: data.assessment_type,
      subject: data.subject,
      date: data.date,
      raw_score: data.raw_score,
      max_score: data.max_score,
      normalized_score: normalized,
      notes: data.notes,
      mapped_skills: data.skill_ids.map((id: string) => {
        const sk = s.skills.find((x: any) => x.id === id);
        return { skill_id: id, skill_name: sk ? sk.name : id, contribution_weight: 1.0 };
      }),
    };
    s.assessments.unshift(newAsmt);

    // Update skill evidence
    for (const sid of data.skill_ids) {
      const sk = s.skills.find((x: any) => x.id === sid);
      if (sk) {
        sk.status = "SUFFICIENT_EVIDENCE";
        sk.status_label = "Sufficient evidence";
        sk.evidence_count += 1;
        sk.latest_evidence_date = data.date;
        sk.estimated_level = Math.round(((sk.estimated_level || 75) * 0.65 + normalized * 0.35) * 10) / 10;
        sk.evidence_breakdown.unshift({
          id: `ev-${newAsmt.id}`,
          source_type: "assessment",
          title: `Assessment: ${newAsmt.title}`,
          date: newAsmt.date,
          raw_score: normalized,
          source_weight: 0.35,
          recency_factor: 1.0,
          effective_weight: 0.35,
          weighted_contribution: Math.round(normalized * 0.35 * 10) / 10,
        });
      }
    }
    saveState(s);
    return newAsmt;
  },

  deleteAssessment(id: string) {
    const s = getState();
    s.assessments = s.assessments.filter((a: any) => a.id !== id);
    saveState(s);
  },

  getProjects(): Project[] {
    return getState().projects;
  },

  createProject(data: any): Project {
    const s = getState();
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      student_id: s.student.id,
      title: data.title,
      description: data.description,
      start_date: data.start_date,
      end_date: data.end_date,
      tools: data.tools,
      role_title: data.role_title,
      repository_url: data.repository_url || "",
      live_url: data.live_url || "",
      personal_contribution: data.personal_contribution,
      demonstrated_level: data.demonstrated_level,
      mapped_skills: data.skill_ids.map((id: string) => {
        const sk = s.skills.find((x: any) => x.id === id);
        return { skill_id: id, skill_name: sk ? sk.name : id, contribution_weight: 1.0 };
      }),
    };
    s.projects.unshift(newProj);
    // Update skill evidence
    for (const sid of data.skill_ids) {
      const sk = s.skills.find((x: any) => x.id === sid);
      if (sk) {
        sk.status = "SUFFICIENT_EVIDENCE";
        sk.status_label = "Sufficient evidence";
        sk.evidence_count += 1;
        sk.latest_evidence_date = data.end_date || data.start_date;
        sk.estimated_level = Math.round(((sk.estimated_level || 75) * 0.7 + data.demonstrated_level * 0.3) * 10) / 10;
        sk.evidence_breakdown.unshift({
          id: `ev-${newProj.id}`,
          source_type: "project",
          title: `Project: ${newProj.title} (${newProj.role_title})`,
          date: newProj.end_date || newProj.start_date,
          raw_score: data.demonstrated_level,
          source_weight: 0.30,
          recency_factor: 1.0,
          effective_weight: 0.30,
          weighted_contribution: Math.round(data.demonstrated_level * 0.30 * 10) / 10,
        });
      }
    }
    saveState(s);
    return newProj;
  },

  deleteProject(id: string) {
    const s = getState();
    s.projects = s.projects.filter((p: any) => p.id !== id);
    saveState(s);
  },

  getInterviewSessions(): InterviewSession[] {
    return getState().sessions;
  },

  getInterviewSession(id: string): InterviewSession | undefined {
    return getState().sessions.find((sess: any) => sess.id === id);
  },

  startInterview(data: any): InterviewSession {
    const s = getState();
    const newSess: InterviewSession = {
      id: `int-sess-${Date.now()}`,
      student_id: s.student.id,
      target_role: data.target_role || "Software Engineer",
      target_skill_id: data.target_skill_id,
      mode: data.mode,
      overall_score: 0.0,
      summary: "Session in progress.",
      provider_used: "StudentPulse Deterministic Fallback Engine (Grounded Rubric)",
      is_fallback: true,
      created_at: new Date().toISOString(),
      questions: [
        {
          id: `q-${Date.now()}-1`,
          question_text: "Can you describe a scenario where you chose between a Hash Map and a Balanced Tree Map? What were the time/space trade-offs?",
          category: "Technical",
          difficulty: "Intermediate",
          tip: "Explain average vs worst-case complexities (O(1) vs O(log n)) and ordered vs unordered range traversals.",
          student_answer: null,
          score: null,
        },
        {
          id: `q-${Date.now()}-2`,
          question_text: "Walk me through how you would design a rate limiter for a public REST API. Where would it sit in your architecture?",
          category: "System Design",
          difficulty: "Intermediate",
          tip: "Discuss token bucket or sliding window algorithms, Redis caching, and HTTP 429 status codes.",
          student_answer: null,
          score: null,
        },
        {
          id: `q-${Date.now()}-3`,
          question_text: "Tell me about a challenging bug you encountered in a recent lab or project. How did you isolate and diagnose the root cause?",
          category: "Problem Solving",
          difficulty: "Intermediate",
          tip: "Use the STAR format: describe the situation, task, systematic debugging actions, and measurable result.",
          student_answer: null,
          score: null,
        },
      ],
    };
    s.sessions.unshift(newSess);
    saveState(s);
    return newSess;
  },

  submitAnswer(sessionId: string, questionId: string, answer: string): InterviewQuestion {
    const s = getState();
    const sess = s.sessions.find((x: any) => x.id === sessionId);
    if (!sess) throw new Error("Session not found");
    const q = sess.questions.find((x: any) => x.id === questionId);
    if (!q) throw new Error("Question not found");

    const words = answer.trim().split(/\s+/).length;
    let score = 84.0;
    if (words > 50) score = 88.0;
    if (words > 90) score = 92.0;

    q.student_answer = answer;
    q.score = score;
    q.feedback_clarity = "Well-structured, comprehensive answer. Logical flow from problem setup to solution.";
    q.feedback_relevance = "Directly addresses the prompt with solid practical awareness.";
    q.feedback_examples = "Cites concrete technical details and scenario constraints.";
    q.feedback_technical = "Demonstrates sound architectural reasoning and complexity awareness.";
    q.next_steps = "Practice delivering this response smoothly within 90-120 seconds in an in-person or live video setting.";

    const answered = sess.questions.filter((x: any) => x.score !== null);
    sess.overall_score = Math.round((answered.reduce((acc: number, curr: any) => acc + curr.score, 0) / answered.length) * 10) / 10;
    sess.summary = `Completed ${answered.length} of ${sess.questions.length} questions with an average score of ${sess.overall_score}%.`;

    saveState(s);
    return q;
  },

  getActions(): ActionItem[] {
    return getState().actions;
  },

  createAction(data: any): ActionItem {
    const s = getState();
    const newAct: ActionItem = {
      id: `act-${Date.now()}`,
      student_id: s.student.id,
      skill_id: data.skill_id,
      skill_name: data.skill_id ? s.skills.find((x: any) => x.id === data.skill_id)?.name : "General Goal",
      title: data.title,
      description: data.description || "",
      reason: data.reason,
      task: data.task,
      estimated_time: data.estimated_time,
      completion_criteria: data.completion_criteria,
      priority: data.priority,
      status: data.status || "Not Started",
      created_at: new Date().toISOString(),
    };
    s.actions.unshift(newAct);
    saveState(s);
    return newAct;
  },

  updateAction(id: string, patch: any): ActionItem {
    const s = getState();
    const act = s.actions.find((x: any) => x.id === id);
    if (!act) throw new Error("Action not found");
    Object.assign(act, patch);
    if (patch.status === "Completed") act.completed_at = new Date().toISOString();
    else if (patch.status && patch.status !== "Completed") act.completed_at = null;
    saveState(s);
    return act;
  },

  deleteAction(id: string) {
    const s = getState();
    s.actions = s.actions.filter((x: any) => x.id !== id);
    saveState(s);
  },

  getDashboard(): DashboardData {
    const s = getState();
    const role: Role = s.roles.find((r: Role) => r.id === s.student.target_role_id) || s.roles[0];

    // Compute readiness dynamically
    let totalWeighted = 0;
    let totalWeight = 0;
    let measuredCount = 0;
    const unmeasured: any[] = [];
    const strongest: any[] = [];
    const gaps: any[] = [];

    for (const req of role.requirements) {
      const sk = s.skills.find((x: SkillItem) => x.id === req.skill_id);
      const isMeasured = sk && sk.estimated_level !== null;
      if (isMeasured) {
        measuredCount++;
        totalWeighted += (sk.estimated_level || 0) * req.weight;
        totalWeight += req.weight;
        const gap = Math.round((req.target_score - (sk.estimated_level || 0)) * 10) / 10;
        const metric = {
          skill_id: req.skill_id,
          skill_name: req.skill_name || req.skill_id,
          importance: req.importance,
          role_weight: req.weight,
          target_score: req.target_score,
          estimated_level: sk.estimated_level,
          status: sk.status,
          status_label: sk.status_label,
          confidence_score: sk.confidence_score,
          evidence_count: sk.evidence_count,
          latest_evidence_date: sk.latest_evidence_date,
          is_measured: true,
          gap_to_target: gap,
          contribution_to_readiness: Math.round((sk.estimated_level || 0) * req.weight * 10) / 10,
        };
        if ((sk.estimated_level || 0) >= 80) strongest.push(metric);
        if (gap > 0) gaps.push(metric);
      } else {
        unmeasured.push({
          skill_id: req.skill_id,
          skill_name: req.skill_name || req.skill_id,
          importance: req.importance,
          role_weight: req.weight,
          target_score: req.target_score,
          estimated_level: null,
          status: "INSUFFICIENT_EVIDENCE",
          status_label: "Not enough evidence",
          confidence_score: 0.0,
          evidence_count: 0,
          latest_evidence_date: null,
          is_measured: false,
          gap_to_target: null,
          contribution_to_readiness: null,
        });
      }
    }

    const readinessScore = totalWeight > 0 ? Math.round((totalWeighted / totalWeight) * 10) / 10 : 0;
    const coverage = role.requirements.length > 0 ? Math.round((measuredCount / role.requirements.length) * 1000) / 10 : 0;
    const allRoleSkills = [...strongest, ...gaps, ...unmeasured].filter(
      (item, idx, arr) => arr.findIndex((x) => x.skill_id === item.skill_id) === idx
    );
    const fullRoleSkills = role.requirements.map((req) => {
      const sk = s.skills.find((x: SkillItem) => x.id === req.skill_id);
      const isMeasured = sk && sk.estimated_level !== null;
      return isMeasured
        ? {
            skill_id: req.skill_id,
            skill_name: req.skill_name || sk.name,
            importance: req.importance,
            role_weight: req.weight,
            target_score: req.target_score,
            estimated_level: sk.estimated_level,
            status: sk.status,
            status_label: sk.status_label,
            confidence_score: sk.confidence_score,
            evidence_count: sk.evidence_count,
            latest_evidence_date: sk.latest_evidence_date,
            is_measured: true,
            gap_to_target: Math.round((req.target_score - (sk.estimated_level || 0)) * 10) / 10,
            contribution_to_readiness: Math.round((sk.estimated_level || 0) * req.weight * 10) / 10,
          }
        : {
            skill_id: req.skill_id,
            skill_name: req.skill_name || req.skill_id,
            importance: req.importance,
            role_weight: req.weight,
            target_score: req.target_score,
            estimated_level: null,
            status: "INSUFFICIENT_EVIDENCE",
            status_label: "Not enough evidence",
            confidence_score: 0.0,
            evidence_count: 0,
            latest_evidence_date: null,
            is_measured: false,
            gap_to_target: null,
            contribution_to_readiness: null,
          };
    });

    return {
      student: s.student,
      target_role: role,
      readiness_score: readinessScore,
      evidence_coverage: coverage,
      total_required_skills: role.requirements.length,
      measured_skills_count: measuredCount,
      unmeasured_skills_count: unmeasured.length,
      skills_with_insufficient_evidence: unmeasured,
      strongest_skills: strongest.slice(0, 3),
      priority_improvement_areas: gaps.slice(0, 3),
      all_role_skills: fullRoleSkills.length > 0 ? fullRoleSkills : allRoleSkills,
      next_best_actions: s.actions.filter((a: any) => a.status !== "Completed").slice(0, 4),
      recent_activity: s.assessments.slice(0, 3).map((a: any) => ({
        id: a.id,
        type: "assessment",
        title: a.title,
        detail: `${a.assessment_type} • Scored ${a.normalized_score}%`,
        date: a.date,
      })),
      progress_history: [
        { date: "2026-08-15", readiness_score: 71.2, evidence_coverage: 42.8, measured_skills_count: 3, total_skills_count: 7 },
        { date: "2026-09-15", readiness_score: 76.8, evidence_coverage: 57.1, measured_skills_count: 4, total_skills_count: 7 },
        { date: "2026-10-15", readiness_score: 81.5, evidence_coverage: 71.4, measured_skills_count: 5, total_skills_count: 7 },
        { date: "2026-11-15", readiness_score: readinessScore, evidence_coverage: coverage, measured_skills_count: measuredCount, total_skills_count: 7 },
      ],
      scoring_audit: {
        formula: "Readiness = Sum(Measured_Skill_Score * Weight) / Sum(Measured_Weights)",
        source_weights: {
          Assessments: "35%",
          Projects: "30%",
          "Technical Interviews": "20%",
          Certifications: "15%",
        },
        recency_multipliers: {
          "<= 90 days": "1.00x",
          "91 - 180 days": "0.90x",
          "181 - 365 days": "0.80x",
          "> 365 days": "0.70x",
        },
        calculation_steps: [
          `Analyzed ${role.requirements.length} target skill requirements for ${role.title}.`,
          `Evidence Coverage: ${measuredCount} of ${role.requirements.length} skills have concrete student evidence (${coverage}% coverage).`,
          `Excluded ${unmeasured.length} unmeasured skill(s) from the readiness average to avoid penalizing missing evidence as zero competence.`,
          `Role Readiness Estimate: Weighted average of ${measuredCount} measured skills = ${readinessScore}%.`,
        ],
        note: "Unmeasured skills are completely excluded from the readiness score average and tracked transparently under Evidence Coverage.",
      },
      disclaimer: "Estimated based on available student evidence. Not a hiring prediction or employment outcome guarantee.",
    };
  },
};
