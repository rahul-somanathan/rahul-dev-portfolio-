export type KPI = { label: string; value: string; context?: string };
export type Role = "Lead Engineer" | "Software Engineer" | "Consultant";
export type Tag =
  | "distributed-systems"
  | "ai-automation"
  | "modernization"
  | "devops"
  | "observability"
  | "security"
  | "frontend"
  | "performance";

export type Project = {
  slug: string;
  title: string;
  client?: string;
  role: Role;
  period: { start: string; end?: string };
  summary: string;
  problem: string;
  approach: string[]; // decisions bullets
  impact: KPI[];
  stack: string[];
  tags: Tag[];
  artifacts?: { type: "diagram" | "link" | "image" | "code"; src: string; caption?: string }[];
  privacy?: string;

  // 👇 added for case template
  constraints?: string[];
  reflection?: string;
};

