// Every tool the app supports
export type ToolName =
  | "cursor"
  | "github-copilot"
  | "claude"
  | "chatgpt"
  | "anthropic-api"
  | "openai-api"
  | "gemini"
  | "windsurf";

// Use cases a team might have
export type UseCase = "coding" | "writing" | "data" | "research" | "mixed";

// A single tool entry from the form
export interface ToolInput {
  name: ToolName;
  plan: string;
  seats: number;
  monthlySpend: number; // what they currently pay
}

// The full form submission
export interface AuditInput {
  teamSize: number;
  useCase: UseCase;
  tools: ToolInput[];
}

// Recommendation severity
export type RecommendationType =
  | "downgrade"       // cheaper plan, same tool
  | "switch"          // different tool entirely
  | "optimize-seats"  // too many seats
  | "already-optimal" // no savings found
  | "use-credits";    // Credex opportunity

// Per-tool audit result
export interface ToolAuditResult {
  toolName: ToolName;
  currentPlan: string;
  currentMonthlySpend: number;
  recommendedAction: RecommendationType;
  recommendedPlan?: string;
  recommendedTool?: ToolName;
  projectedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  reasoning: string; // the 1-sentence explanation
}

// Full audit output
export interface AuditResult {
  input: AuditInput;
  results: ToolAuditResult[];
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  aiSummary?: string;
  createdAt: string;
  id?: string; // set after DB save
}