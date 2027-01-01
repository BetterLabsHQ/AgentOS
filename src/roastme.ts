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

/** Conservative signals: vague phrases such as "small business" must not count as a known business type. */
const suppliedDetailSignals: Record<string, RegExp> = {
  business: /\b(bakery|cafe|coffee shop|restaurant|consultancy|consulting firm|local shop|retail store|salon|gym|studio|agency|law firm|dentist|clinic|plumber|electrician|photographer)\b|\bbusiness type\s*[:=]/i,
  audience: /\b(target audience|target customers|audience\s*[:=]|customers\s*[:=]|customer group)\b/i,
  goal: /\b(primary goal|website goal|goal\s*[:=]|purpose\s*[:=]|enquiries|bookings|appointments|online sales|sell products|generate leads)\b/i,
  pages: /\b(pages?\s*[:=]|homepage|home page|about us|services page|contact page|portfolio page|landing page)\b/i,
  brand: /\b(brand direction|brand identity|logo|visual style|colour palette|color palette|brand colours|brand colors)\b/i
};

export const mockRoastMe: RoastMeAdapter = {
  analyse(request) {
    const questions = intakeQuestions.filter(question =>
      !suppliedDetailSignals[question.id].test(request)
    );
    const missingLabels: Record<string, string> = {
      business: "Business type and offer are not defined.",
      audience: "Target audience is not defined.",
      goal: "Primary website goal is not defined.",
      pages: "Required pages and features are not defined.",
      brand: "Brand direction is not defined."
    };
    return {
      understoodGoal: "Create a modern, responsive website that communicates the business clearly and helps visitors take a useful next step.",
      gaps: questions.map(question => missingLabels[question.id]),
      risks: [
        "A design could look polished but fail to support the actual business goal.",
        "Scope and acceptance criteria cannot be estimated reliably until key details are confirmed."
      ],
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


/** Approves current editor contents without overwriting an existing version. */
export function approveCurrentProposal(versions: ProposalVersion[], currentProposal: Proposal): ProposalVersion[] {
  if (versions.length === 0) throw new Error("No proposal version exists.");
  const latest = versions.reduce((a, b) => a.version > b.version ? a : b);
  const sameContent = (Object.keys(currentProposal) as (keyof Proposal)[])
    .every(key => currentProposal[key] === latest.proposal[key]);
  const nextVersions = sameContent ? versions : createRevision(versions, currentProposal);
  const versionToApprove = sameContent ? latest.version : Math.max(...nextVersions.map(item => item.version));
  return approveProposal(nextVersions, versionToApprove);
}
