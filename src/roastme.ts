export type Answers = Record<string, string>;

export type Proposal = {
  objective: string;
  scope: string;
  deliverables: string;
  exclusions: string;
  assumptions: string;
  dependencies: string;
  acceptanceCriteria: string;
};

export type Intake = {
  understoodGoal: string;
  gaps: string[];
  risks: string[];
  questions: { id: string; label: string; hint: string }[];
};

export type ProposalVersion = { version: number; proposal: Proposal; approved: boolean };

export interface RoastMeAdapter {
  analyse(request: string): Intake;
  propose(request: string, answers: Answers): Proposal;
}

export const intakeQuestions = [
  { id: "business", label: "What kind of business is this?", hint: "For example: bakery, consultancy, local shop." },
  { id: "audience", label: "Who should the website reach?", hint: "Describe the main customer group." },
  { id: "goal", label: "What is the primary website goal?", hint: "For example: enquiries, bookings, visits, or sales." },
  { id: "pages", label: "Which pages or features are essential?", hint: "For example: Home, About, Services, Contact." },
  { id: "brand", label: "Is there an existing brand direction?", hint: "Mention colours, logo, style, or say not decided." }
];

export const mockRoastMe: RoastMeAdapter = {
  analyse(request) {
    const questions = intakeQuestions.filter(q => !request.toLowerCase().includes(q.id));
    return {
      understoodGoal: "Create a modern, responsive website that communicates the business clearly and helps visitors take a useful next step.",
      gaps: ["Business type and offer are unknown.", "Target audience and primary conversion goal are not defined.", "Required pages, content ownership, and brand direction are unspecified."],
      risks: ["A design could look polished but fail to support the actual business goal.", "Scope and acceptance criteria cannot be estimated reliably until key details are confirmed."],
      questions
    };
  },
  propose(request, answers) {
    const get = (key: string, fallback: string) => answers[key]?.trim() || fallback;
    return {
      objective: `Create a responsive website for ${get("business", "a small business")} that serves ${get("audience", "its intended customers")} and aims to ${get("goal", "make the business and its offer clear")}.`,
      scope: `Plan and build a clear, mobile-first website. Include ${get("pages", "a Home, About, Services, and Contact page (assumed; confirm before execution)")}. Use the supplied brief: “${request.trim()}”.`,
      deliverables: "Responsive website interface; agreed page structure; reusable navigation and footer; contact or conversion path; concise hand-off notes.",
      exclusions: "No payment processing, booking engine, customer database, copywriting from unverified business facts, or third-party integrations unless separately approved.",
      assumptions: `Brand direction: ${get("brand", "not supplied; use a neutral visual direction only after approval")}. Any unspecified content, imagery, legal text, and business claims require owner-supplied material.`,
      dependencies: "Business details, approved brand assets, page content, contact information, and access to any required domain or hosting (if applicable).",
      acceptanceCriteria: "Works on common mobile and desktop widths; navigation is usable by keyboard; text has readable contrast; all agreed pages and links work; no placeholder business claims remain; owner approves the final result."
    };
  }
};

export function approveProposal(versions: ProposalVersion[], version: number): ProposalVersion[] {
  const target = versions.find(item => item.version === version);
  if (!target) throw new Error("Proposal version not found.");
  return versions.map(item => ({ ...item, approved: item.version === version }));
}

export function createRevision(versions: ProposalVersion[], proposal: Proposal): ProposalVersion[] {
  return [...versions.map(item => ({ ...item, approved: false })), {
    version: Math.max(0, ...versions.map(item => item.version)) + 1,
    proposal,
    approved: false
  }];
}

export function canHandOff(versions: ProposalVersion[]): boolean {
  return versions.some(item => item.approved);
}