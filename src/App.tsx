import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronRight, CircleHelp, ClipboardCheck, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { canHandOff, createRevision, mockRoastMe, type Answers, type Proposal, type ProposalVersion } from "./roastme";

const initialRequest = "Create a modern, responsive website for a small business.";
const fields: { key: keyof Proposal; label: string; description: string }[] = [
  { key: "objective", label: "Objective", description: "The outcome this work should achieve." },
  { key: "scope", label: "Scope", description: "What is included in this work." },
  { key: "deliverables", label: "Deliverables", description: "What will be handed over." },
  { key: "exclusions", label: "Out of scope", description: "What this proposal does not include." },
  { key: "assumptions", label: "Assumptions", description: "Items that still need confirmation." },
  { key: "dependencies", label: "Dependencies", description: "Inputs or access needed from the requester." },
  { key: "acceptanceCriteria", label: "Acceptance criteria", description: "How completion will be evaluated." }
];

type Stage = "request" | "clarify" | "proposal" | "approved";

export default function App() {
  const [request, setRequest] = useState(initialRequest);
  const [answers, setAnswers] = useState<Answers>({});
  const [stage, setStage] = useState<Stage>("request");
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [versions, setVersions] = useState<ProposalVersion[]>([]);
  const [notice, setNotice] = useState("");
  const intake = useMemo(() => mockRoastMe.analyse(request), [request]);
  const approved = canHandOff(versions);
  const activeVersion = versions[versions.length - 1];

  function analyse() {
    if (!request.trim()) { setNotice("Enter a work order before continuing."); return; }
    setNotice("Demo mode: deterministic mock analysis. No external AI service was called.");
    setStage("clarify");
  }

  function buildProposal() {
    const next = mockRoastMe.propose(request, answers);
    setProposal(next);
    setVersions(createRevision(versions, next));
    setStage("proposal");
    setNotice("Draft proposal created. Review assumptions and edit the fields before approval.");
  }

  function updateField(key: keyof Proposal, value: string) {
    if (!proposal) return;
    setProposal({ ...proposal, [key]: value });
  }

  function saveRevision() {
    if (!proposal) return;
    setVersions(createRevision(versions, proposal));
    setNotice("A new unapproved proposal version was saved. Previous approval, if any, was cleared.");
  }

  function approve() {
    if (!activeVersion) return;
    setVersions(current => current.map(item => ({ ...item, proposal: item.version === activeVersion.version ? proposal! : item.proposal, approved: item.version === activeVersion.version })));
    setStage("approved");
    setNotice("Proposal approved. This demo does not start execution or contact external services.");
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">A</div><div><strong>AgentOS</strong><span>BETTERLABS WORKSPACE</span></div></div>
      <div className="workspace"><span className="workspace-dot" /> Personal workspace <ChevronRight size={15} /></div>
      <div className="nav-label">WORKSPACE</div>
      <div className="nav-item active"><FileText size={17} /> Work orders <span className="nav-count">1</span></div>
      <div className="nav-item muted"><Sparkles size={17} /> Agent directory</div>
      <div className="nav-item muted"><ClipboardCheck size={17} /> Approvals</div>
      <div className="sidebar-bottom"><div className="avatar">BL</div><div><strong>BetterLabs</strong><span>Owner workspace</span></div></div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="breadcrumb">Workspace <ChevronRight size={14} /> Work orders <ChevronRight size={14} /> <strong>New work order</strong></div><div className="top-status"><span className="status-dot" /> Local demo <span className="top-divider" /> <span className="avatar small">BL</span></div></header>
      <div className="content">
        <div className="eyebrow"><span className="eyebrow-line" /> WORK INTAKE</div>
        <div className="page-heading"><div><h1>Turn a request into<br />an approved work plan.</h1><p>RoastMe checks the brief first, clarifies what matters, then prepares a proposal for your approval.</p></div><div className="heading-agent"><div className="agent-icon"><Sparkles size={20} /></div><div><strong>RoastMe</strong><span>Intake analyst <i className="live-dot" /> Demo</span></div></div></div>

        <div className="steps">
          {[["01","Your request"],["02","Clarify"],["03","Proposal"],["04","Approval"]].map(([number,label],index) => {
            const order: Stage[] = ["request","clarify","proposal","approved"];
            const current = order.indexOf(stage);
            return <div className={`step ${index <= current ? "done" : ""} ${index === current ? "current" : ""}`} key={number}><span className="step-number">{index < current ? <Check size={13}/> : number}</span><span>{label}</span>{index < 3 && <div className="step-line"/>}</div>;
          })}
        </div>

        <section className="panel">
          <div className="panel-head"><div><div className="section-kicker">01 / INTAKE</div><h2>{stage === "request" ? "What needs to get done?" : stage === "clarify" ? "Let's make the brief specific." : stage === "proposal" ? "Review the improved proposal." : "Work proposal approved."}</h2><p>{stage === "request" ? "Start with the outcome. RoastMe will identify what is missing before any work begins." : stage === "clarify" ? "Answer the questions that materially change the plan. Unknown details remain visible as assumptions." : stage === "proposal" ? "Edit any field, save a revision, and approve only when the proposal matches your intent." : "The approved proposal is ready for a future Jarvis hand-off."}</p></div><div className="panel-icon"><ShieldCheck size={20}/></div></div>

          {stage === "request" && <div className="form-area"><label htmlFor="request">WORK ORDER</label><textarea id="request" value={request} onChange={e=>setRequest(e.target.value)} rows={5}/><div className="input-foot"><span>Be direct. You can refine the details in the next step.</span><span>{request.length} characters</span></div><div className="action-row"><span className="quiet-note"><CircleHelp size={15}/> No execution happens during intake.</span><button className="primary" onClick={analyse}>Analyse request <ArrowRight size={16}/></button></div></div>}

          {stage === "clarify" && <div className="analysis-layout"><div className="analysis-summary"><div className="mini-label">ROASTME UNDERSTANDS</div><p>{intake.understoodGoal}</p><div className="mini-label gap-top">MISSING OR UNCLEAR</div><ul>{intake.gaps.map(item=><li key={item}>{item}</li>)}</ul><div className="mini-label gap-top">RISKS TO ADDRESS</div><ul>{intake.risks.map(item=><li key={item}>{item}</li>)}</ul></div><div className="questions"><div className="question-title">Clarifying questions <span>{intake.questions.length} questions</span></div>{intake.questions.map((q,i)=><div className="question" key={q.id}><label htmlFor={q.id}><span>{String(i+1).padStart(2,"0")}</span>{q.label}</label><input id={q.id} value={answers[q.id] || ""} onChange={e=>setAnswers({...answers,[q.id]:e.target.value})} placeholder={q.hint}/></div>)}<div className="action-row"><button className="text-button" onClick={()=>setStage("request")}>Back to request</button><button className="primary" onClick={buildProposal}>Create work proposal <ArrowRight size={16}/></button></div></div></div>}

          {stage === "proposal" && proposal && <div className="proposal-area"><div className="proposal-meta"><span><span className="draft-dot"/> DRAFT — NOT APPROVED</span><span>Version {activeVersion?.version ?? 1}</span></div><div className="proposal-fields">{fields.map(field=><div className="proposal-field" key={field.key}><label htmlFor={field.key}>{field.label}<small>{field.description}</small></label><textarea id={field.key} rows={field.key==="objective" || field.key==="scope" ? 3 : 2} value={proposal[field.key]} onChange={e=>updateField(field.key,e.target.value)}/></div>)}</div><div className="version-history"><strong>Version history</strong>{versions.map(v=><span key={v.version} className={v.approved?"version-approved":"version-pill"}>v{v.version} {v.approved?"· Approved":"· Draft"}</span>)}</div><div className="approval-warning"><ShieldCheck size={18}/><div><strong>Nothing will execute until you approve.</strong><span>Approval authorises a future hand-off only in this demo. It does not launch agents or external actions.</span></div></div><div className="action-row"><button className="text-button" onClick={()=>setStage("clarify")}>Edit answers</button><div className="button-group"><button className="secondary" onClick={saveRevision}>Save as new version</button><button className="primary" onClick={approve}>Approve proposal <Check size={16}/></button></div></div></div>}

          {stage === "approved" && <div className="approved-state"><div className="approved-icon"><Check size={25}/></div><h3>Approval recorded</h3><p>Proposal version {activeVersion?.version} is approved. The original request and proposal remain visible in this session.</p><div className="handoff-card"><div><span className="mini-label">NEXT STAGE</span><strong>Jarvis hand-off</strong><span>Not started — awaiting implementation of the orchestration layer.</span></div><span className="ready-pill">Ready for hand-off</span></div><button className="secondary" onClick={()=>{setStage("proposal");setNotice("Editing after approval requires a new proposal version.");}}>Review proposal</button></div>}
          {notice && <div className="notice" role="status">{notice}</div>}
        </section>
        <div className="footer-note"><ShieldCheck size={15}/> Human approval is required before execution. <span>Mock adapter · No model API · No external actions</span></div>
      </div>
    </main>
  </div>;
}