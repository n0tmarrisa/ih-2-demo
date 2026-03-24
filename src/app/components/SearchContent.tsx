import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface SubjectResult {
  id: string;
  name: string;
  risk: "Critical" | "High" | "Medium" | "Low";
  activeInvestigations: number;
  openDetections: number;
  lastActivity: string;
  linkedEntities?: number;
}

interface InvestigationResult {
  id: string;
  subject: string;
  subjectId: string;
  type: string;
  status: "Open" | "In Review" | "Escalated" | "Pending";
  aiRecommendation: "FILE SAR" | "NOT SUSPICIOUS" | null;
  created: string;
}

interface DetectionResult {
  id: string;
  title: string;
  amount: string;
  risk: "Critical" | "High" | "Medium" | "Low";
  type: "AML" | "KYC" | "WLM";
  timeAgo: string;
  investigationId: string | null;
}

interface TransactionResult {
  id: string;
  date: string;
  amount: string;
  beneficiary: string;
  country: string;
  countryFlag: string;
  hasDetection: boolean;
}

interface SavedSearch {
  id: string;
  label: string;
  query: string;
}

interface BriefingCard {
  id: string;
  urgency: "red" | "amber" | "blue";
  title: string;
  context: string;
  subjectId: string;
  subjectName: string;
  action: "subject" | "investigation";
  investigationId?: string;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const mockSubjects: SubjectResult[] = [
  { id: "SUB-1001", name: "Williams & Torres", risk: "Critical", activeInvestigations: 2, openDetections: 5, lastActivity: "12 min ago", linkedEntities: 2 },
  { id: "SUB-1002", name: "John Rolands", risk: "High", activeInvestigations: 1, openDetections: 3, lastActivity: "1 hour ago" },
  { id: "SUB-1003", name: "David Kowalski", risk: "High", activeInvestigations: 1, openDetections: 2, lastActivity: "3 hours ago", linkedEntities: 1 },
  { id: "SUB-1004", name: "Marcus Chen", risk: "High", activeInvestigations: 1, openDetections: 4, lastActivity: "45 min ago" },
  { id: "SUB-1005", name: "Elena Marchetti", risk: "Medium", activeInvestigations: 1, openDetections: 1, lastActivity: "2 days ago" },
  { id: "SUB-1006", name: "Greta Steinfeld", risk: "Medium", activeInvestigations: 0, openDetections: 3, lastActivity: "5 hours ago" },
  { id: "SUB-1007", name: "Patricia Okonkwo", risk: "Medium", activeInvestigations: 1, openDetections: 2, lastActivity: "1 day ago" },
];

const mockInvestigations: InvestigationResult[] = [
  { id: "INV-2024-0042", subject: "Williams & Torres", subjectId: "SUB-1001", type: "Structuring", status: "Open", aiRecommendation: "FILE SAR", created: "Mar 12, 2026" },
  { id: "INV-2024-0043", subject: "Williams & Torres", subjectId: "SUB-1001", type: "Layering", status: "Escalated", aiRecommendation: "FILE SAR", created: "Mar 8, 2026" },
  { id: "INV-2024-0038", subject: "John Rolands", subjectId: "SUB-1002", type: "TBML", status: "In Review", aiRecommendation: "NOT SUSPICIOUS", created: "Feb 28, 2026" },
  { id: "INV-2024-0035", subject: "David Kowalski", subjectId: "SUB-1003", type: "Structuring", status: "Open", aiRecommendation: null, created: "Feb 20, 2026" },
  { id: "INV-2024-0041", subject: "Marcus Chen", subjectId: "SUB-1004", type: "Layering", status: "Pending", aiRecommendation: "FILE SAR", created: "Mar 10, 2026" },
];

const mockDetections: DetectionResult[] = [
  { id: "DET-5501", title: "Unusual wire pattern — multiple sub-$10K transfers", amount: "$47,200", risk: "Critical", type: "AML", timeAgo: "20 min ago", investigationId: "INV-2024-0042" },
  { id: "DET-5502", title: "KYC document expiry — passport", amount: "—", risk: "Medium", type: "KYC", timeAgo: "2 hours ago", investigationId: null },
  { id: "DET-5503", title: "Watchlist partial match — OFAC SDN", amount: "—", risk: "High", type: "WLM", timeAgo: "4 hours ago", investigationId: null },
  { id: "DET-5504", title: "Rapid movement of funds across jurisdictions", amount: "$132,800", risk: "High", type: "AML", timeAgo: "1 day ago", investigationId: "INV-2024-0043" },
  { id: "DET-5505", title: "Structuring alert — 4 cash deposits in 48 hrs", amount: "$38,500", risk: "High", type: "AML", timeAgo: "3 days ago", investigationId: "INV-2024-0035" },
];

const mockTransactions: TransactionResult[] = [
  { id: "TXN-990112", date: "Mar 22, 2026", amount: "$9,800.00", beneficiary: "Torres Holdings LLC", country: "United States", countryFlag: "🇺🇸", hasDetection: true },
  { id: "TXN-990108", date: "Mar 21, 2026", amount: "$24,500.00", beneficiary: "Meridian Trade Corp", country: "United Kingdom", countryFlag: "🇬🇧", hasDetection: false },
  { id: "TXN-990095", date: "Mar 20, 2026", amount: "$9,950.00", beneficiary: "Williams & Torres", country: "United States", countryFlag: "🇺🇸", hasDetection: true },
  { id: "TXN-990087", date: "Mar 19, 2026", amount: "$67,300.00", beneficiary: "Chen Import/Export", country: "Hong Kong", countryFlag: "🇭🇰", hasDetection: false },
  { id: "TXN-990071", date: "Mar 18, 2026", amount: "$15,200.00", beneficiary: "Steinfeld GmbH", country: "Germany", countryFlag: "🇩🇪", hasDetection: false },
  { id: "TXN-990063", date: "Mar 17, 2026", amount: "$8,400.00", beneficiary: "Okonkwo & Partners", country: "Nigeria", countryFlag: "🇳🇬", hasDetection: true },
];

const recentChips = [
  { id: "SUB-1001", name: "Williams & Torres", dotColor: "#16a34a" },
  { id: "SUB-1003", name: "Kowalski", dotColor: "#0074e8", fullName: "David Kowalski" },
  { id: "SUB-1002", name: "Rolands", dotColor: "#f59e0b", fullName: "John Rolands" },
  { id: "SUB-1004", name: "Chen", dotColor: "#dc2626", fullName: "Marcus Chen" },
];

const savedSearches: SavedSearch[] = [
  { id: "ss-1", label: "Overdue investigations", query: "status:overdue" },
  { id: "ss-2", label: "TM detections > $100K", query: "type:AML amount:>100000" },
  { id: "ss-3", label: "Expired KYC", query: "kyc:expired" },
];

const briefingCards: BriefingCard[] = [
  { id: "b1", urgency: "red", title: "KYC Docs Overdue", context: "Marcus Chen · Due today, 0 days remaining", subjectId: "SUB-1004", subjectName: "Marcus Chen", action: "subject" },
  { id: "b2", urgency: "red", title: "Review SAR Draft", context: "Williams & Torres · Ready for your review", subjectId: "SUB-1001", subjectName: "Williams & Torres", action: "investigation", investigationId: "INV-2024-0042" },
  { id: "b3", urgency: "amber", title: "Resume Investigation", context: "David Kowalski · Last active yesterday", subjectId: "SUB-1003", subjectName: "David Kowalski", action: "investigation", investigationId: "INV-2024-0035" },
  { id: "b4", urgency: "blue", title: "New Detection Assigned", context: "Greta Steinfeld · AML alert, 5d ago", subjectId: "SUB-1006", subjectName: "Greta Steinfeld", action: "subject" },
];

const urgencyDot: Record<string, string> = { red: "#dc2626", amber: "#f59e0b", blue: "#0074e8" };

// ─── Helpers ─────────────────────────────────────────────────────────────────

const riskColors: Record<string, { bg: string; text: string }> = {
  Critical: { bg: "#fff2f0", text: "#dc2626" },
  High: { bg: "#fff7ed", text: "#ea580c" },
  Medium: { bg: "#fef3c7", text: "#f59e0b" },
  Low: { bg: "#f0fdf4", text: "#16a34a" },
};

const typeColors: Record<string, { bg: string; text: string }> = {
  AML: { bg: "#fff2f0", text: "#dc2626" },
  KYC: { bg: "#fef3c7", text: "#f59e0b" },
  WLM: { bg: "#f0f4f8", text: "#656c78" },
};

const statusColors: Record<string, { bg: string; text: string }> = {
  Open: { bg: "#e6f7ff", text: "#0074e8" },
  "In Review": { bg: "#fef3c7", text: "#f59e0b" },
  Escalated: { bg: "#fff2f0", text: "#dc2626" },
  Pending: { bg: "#f0f4f8", text: "#656c78" },
};

function Badge({ label, colors }: { label: string; colors: { bg: string; text: string } }) {
  return (
    <span
      className="inline-flex items-center px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] text-[11px] font-semibold leading-[16px] whitespace-nowrap"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {label}
    </span>
  );
}

// ─── Icons ───────────────────────────────────────────────────────────────────

function SearchIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 18 18">
      <path d="M7.5 1.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 1a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm4.65 9.15 4.35 4.35-.7.7-4.35-4.35.7-.7Z" fill="currentColor" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d="M8 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 1a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 12.5C4 10.567 5.567 9 7.5 9h1c1.933 0 3.5 1.567 3.5 3.5v.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-.5Z" fill="currentColor" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h2.879a1.5 1.5 0 0 1 1.06.44L8.562 3.56A.5.5 0 0 0 8.915 3.7H12.5A1.5 1.5 0 0 1 14 5.2v7.3a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12.5v-9Z" fill="currentColor" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d="M3 2v12h1V9h8l-2-3.5L12 2H3Z" fill="currentColor" />
    </svg>
  );
}

function ArrowsIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d="M4.5 2 1 5.5 4.5 9M11.5 7l3.5 3.5L11.5 14M1 5.5h14M1 10.5h14" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon({ className = "size-[12px]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 16 16">
      <path d="M8 1l1.796 4.204L14 7l-4.204 1.796L8 13l-1.796-4.204L2 7l4.204-1.796L8 1Z" fill="url(#sg)" />
      <path d="M12.5 0l.75 1.75L15 2.5l-1.75.75L12.5 5l-.75-1.75L10 2.5l1.75-.75L12.5 0Z" fill="url(#sg)" opacity="0.5" />
      <defs><linearGradient id="sg" x1="0" y1="0" x2="16" y2="16"><stop stopColor="#0074E8" /><stop offset="1" stopColor="#A933FB" /></linearGradient></defs>
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg className={`size-[12px] transition-transform duration-150 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 14 14">
      <path d="M3.5 5.25 7 8.75l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MoreDotsIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <circle cx="8" cy="3" r="1.25" fill="currentColor" />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <circle cx="8" cy="13" r="1.25" fill="currentColor" />
    </svg>
  );
}

// ─── Action buttons on hover ─────────────────────────────────────────────────

function HoverActions({ actions }: { actions: { label: string; primary?: boolean; gradient?: boolean; onClick?: () => void }[] }) {
  return (
    <div className="hidden md:flex items-center gap-[6px] opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
      {actions.map(a => (
        <button
          key={a.label}
          onClick={e => { e.stopPropagation(); a.onClick?.(); }}
          className={`px-[10px] py-[4px] rounded-[5px] font-['Inter',sans-serif] text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
            a.primary
              ? "bg-[#0074e8] text-white hover:bg-[#005ac2]"
              : "border border-[#e7ecf1] bg-white hover:bg-[#f0f4f8] text-[#656c78]"
          }`}
          style={a.gradient ? { background: "linear-gradient(90deg, #0074E8, #A933FB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", borderColor: "#d1d5db" } : undefined}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

interface SearchContentProps {
  onOpenSubject: (subject: { id: string; name: string }) => void;
  onOpenInvestigation: (investigation: { id: string; name: string; subject: string }, startView?: string) => void;
  onViewChange: (view: string) => void;
}

export function SearchContent({ onOpenSubject, onOpenInvestigation }: SearchContentProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const q = query.toLowerCase().trim();

  const filteredSubjects = useMemo(() => q ? mockSubjects.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)) : [], [q]);
  const filteredInvestigations = useMemo(() => q ? mockInvestigations.filter(i => i.subject.toLowerCase().includes(q) || i.id.toLowerCase().includes(q) || i.type.toLowerCase().includes(q)) : [], [q]);
  const filteredDetections = useMemo(() => q ? mockDetections.filter(d => d.title.toLowerCase().includes(q) || d.id.toLowerCase().includes(q) || d.type.toLowerCase().includes(q)) : [], [q]);
  const filteredTransactions = useMemo(() => q ? mockTransactions.filter(t => t.beneficiary.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.country.toLowerCase().includes(q)) : [], [q]);

  const hasResults = filteredSubjects.length > 0 || filteredInvestigations.length > 0 || filteredDetections.length > 0 || filteredTransactions.length > 0;

  // Smart grouping order
  const sectionOrder = useMemo(() => {
    if (!q) return ["subjects", "investigations", "detections", "transactions"];
    if (/^inv-/i.test(q)) return ["investigations", "subjects", "detections", "transactions"];
    if (/^det-/i.test(q)) return ["detections", "subjects", "investigations", "transactions"];
    if (/^txn-/i.test(q) || /^\$/.test(q) || /^\d{4,}/.test(q)) return ["transactions", "subjects", "investigations", "detections"];
    // Check if query matches a country name → transactions first
    const countryMatch = mockTransactions.some(t => t.country.toLowerCase().includes(q));
    const subjectMatch = filteredSubjects.length > 0;
    if (countryMatch && !subjectMatch) return ["transactions", "subjects", "investigations", "detections"];
    return ["subjects", "investigations", "detections", "transactions"];
  }, [q, filteredSubjects.length]);

  const sectionData: Record<string, { items: unknown[]; icon: React.ReactNode; label: string; color: string }> = {
    subjects: { items: filteredSubjects, icon: <PersonIcon />, label: "Subjects", color: "#0074e8" },
    investigations: { items: filteredInvestigations, icon: <FolderIcon />, label: "Investigations", color: "#0074e8" },
    detections: { items: filteredDetections, icon: <FlagIcon />, label: "Detections", color: "#dc2626" },
    transactions: { items: filteredTransactions, icon: <ArrowsIcon />, label: "Transactions", color: "#656c78" },
  };

  // Flat list for keyboard nav
  const flatResults = useMemo(() => {
    if (!q) return [];
    const items: { type: string; index: number }[] = [];
    for (const section of sectionOrder) {
      const count = sectionData[section].items.length;
      for (let i = 0; i < Math.min(count, 3); i++) items.push({ type: section, index: i });
    }
    return items;
  }, [q, sectionOrder, filteredSubjects, filteredInvestigations, filteredDetections, filteredTransactions]);

  const handleSelect = useCallback((type: string, index: number) => {
    if (type === "subjects") {
      const s = filteredSubjects[index];
      if (s) onOpenSubject({ id: s.id, name: s.name });
    } else if (type === "investigations") {
      const inv = filteredInvestigations[index];
      if (inv) onOpenInvestigation({ id: inv.id, name: inv.id, subject: inv.subject });
    }
  }, [filteredSubjects, filteredInvestigations, onOpenSubject, onOpenInvestigation]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, flatResults.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && flatResults[selectedIndex]) {
      e.preventDefault();
      handleSelect(flatResults[selectedIndex].type, flatResults[selectedIndex].index);
    } else if (e.key === "Escape") {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [flatResults, selectedIndex, handleSelect]);

  useEffect(() => { setSelectedIndex(0); }, [query]);

  // Flat position counter for keyboard highlighting
  let flatPos = 0;

  // ── Result Rows ────────────────────────────────────────────────────────────

  const renderSubjectCard = (s: SubjectResult) => {
    const pos = flatPos++;
    const isSelected = pos === selectedIndex;
    return (
      <div
        key={s.id}
        onClick={() => onOpenSubject({ id: s.id, name: s.name })}
        onMouseEnter={() => setSelectedIndex(pos)}
        className={`flex items-center gap-[12px] px-[16px] py-[12px] cursor-pointer group transition-colors ${isSelected ? "bg-[#f0f4f8]" : "hover:bg-[#f9fafb]"}`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#25282e]">{s.name}</span>
            <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{s.id}</span>
          </div>
          <div className="flex items-center gap-[8px] mt-[3px]">
            <Badge label={s.risk} colors={riskColors[s.risk]} />
            <span className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{s.activeInvestigations} active investigation{s.activeInvestigations !== 1 ? "s" : ""} · {s.openDetections} detection{s.openDetections !== 1 ? "s" : ""}</span>
            {s.linkedEntities && (
              <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">· {s.linkedEntities} linked entities</span>
            )}
          </div>
        </div>
        <HoverActions actions={[
          { label: "Open", primary: true, onClick: () => onOpenSubject({ id: s.id, name: s.name }) },
          { label: "Ask Agent ✦", gradient: true },
        ]} />
        <div className="text-[#d1d5db] md:group-hover:hidden shrink-0"><MoreDotsIcon /></div>
      </div>
    );
  };

  const renderInvestigationCard = (inv: InvestigationResult) => {
    const pos = flatPos++;
    const isSelected = pos === selectedIndex;
    return (
      <div
        key={inv.id}
        onClick={() => onOpenInvestigation({ id: inv.id, name: inv.id, subject: inv.subject })}
        onMouseEnter={() => setSelectedIndex(pos)}
        className={`flex items-center gap-[12px] px-[16px] py-[12px] cursor-pointer group transition-colors ${isSelected ? "bg-[#f0f4f8]" : "hover:bg-[#f9fafb]"}`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#25282e]">{inv.id}</span>
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">{inv.subject}</span>
          </div>
          <div className="flex items-center gap-[6px] mt-[3px]">
            <Badge label={inv.type} colors={{ bg: "#f0f4f8", text: "#656c78" }} />
            <Badge label={inv.status} colors={statusColors[inv.status]} />
            {inv.aiRecommendation && (
              <Badge
                label={inv.aiRecommendation}
                colors={inv.aiRecommendation === "FILE SAR" ? { bg: "#dc2626", text: "#ffffff" } : { bg: "#deffe7", text: "#006529" }}
              />
            )}
          </div>
        </div>
        <HoverActions actions={[
          { label: "Open", primary: true, onClick: () => onOpenInvestigation({ id: inv.id, name: inv.id, subject: inv.subject }) },
          { label: "View Narrative", onClick: () => onOpenInvestigation({ id: inv.id, name: inv.id, subject: inv.subject }, "narrative") },
          { label: "Ask Agent ✦", gradient: true },
        ]} />
        <div className="text-[#d1d5db] md:group-hover:hidden shrink-0"><MoreDotsIcon /></div>
      </div>
    );
  };

  const renderDetectionCard = (d: DetectionResult) => {
    const pos = flatPos++;
    const isSelected = pos === selectedIndex;
    return (
      <div
        key={d.id}
        onMouseEnter={() => setSelectedIndex(pos)}
        className={`flex items-center gap-[12px] px-[16px] py-[12px] cursor-pointer group transition-colors ${isSelected ? "bg-[#f0f4f8]" : "hover:bg-[#f9fafb]"}`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#25282e]">{d.id}</span>
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78] truncate">{d.title}</span>
          </div>
          <div className="flex items-center gap-[6px] mt-[3px]">
            {d.amount !== "—" && <span className="font-['Inter',sans-serif] text-[13px] font-semibold text-[#25282e]">{d.amount}</span>}
            <Badge label={d.risk} colors={riskColors[d.risk]} />
            <Badge label={d.type} colors={typeColors[d.type]} />
            <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{d.timeAgo}</span>
          </div>
        </div>
        <HoverActions actions={[
          { label: "Open", primary: true },
          { label: "Pin to Narrative" },
          { label: "Flag" },
        ]} />
        <div className="text-[#d1d5db] md:group-hover:hidden shrink-0"><MoreDotsIcon /></div>
      </div>
    );
  };

  const renderTransactionCard = (t: TransactionResult) => {
    const pos = flatPos++;
    const isSelected = pos === selectedIndex;
    return (
      <div
        key={t.id}
        onMouseEnter={() => setSelectedIndex(pos)}
        className={`flex items-center gap-[12px] px-[16px] py-[12px] cursor-pointer group transition-colors ${isSelected ? "bg-[#f0f4f8]" : "hover:bg-[#f9fafb]"}`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#25282e]">{t.beneficiary}</span>
            <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#25282e]">{t.amount}</span>
            {t.hasDetection && <span className="size-[6px] rounded-full bg-[#dc2626] shrink-0" />}
          </div>
          <div className="flex items-center gap-[8px] mt-[2px]">
            <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{t.id}</span>
            <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{t.date}</span>
            <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{t.countryFlag} {t.country}</span>
          </div>
        </div>
        <HoverActions actions={[
          { label: "Open", primary: true },
          { label: "Flag" },
        ]} />
        <div className="text-[#d1d5db] md:group-hover:hidden shrink-0"><MoreDotsIcon /></div>
      </div>
    );
  };

  const renderMap: Record<string, (item: any, idx: number) => React.ReactNode> = {
    subjects: (item) => renderSubjectCard(item as SubjectResult),
    investigations: (item) => renderInvestigationCard(item as InvestigationResult),
    detections: (item) => renderDetectionCard(item as DetectionResult),
    transactions: (item) => renderTransactionCard(item as TransactionResult),
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="bg-white h-full overflow-y-auto">
      <div className="max-w-[680px] mx-auto px-[16px] md:px-[24px] pt-[40px] md:pt-[80px] pb-[64px]">

        {/* Agent whisper line */}
        <div className="flex justify-center mb-[16px]">
          <button
            onClick={() => setBriefingOpen(o => !o)}
            className="inline-flex items-center gap-[6px] cursor-pointer group"
          >
            <SparkleIcon />
            <span
              className="font-['Inter',sans-serif] text-[12px] font-medium"
              style={{ background: "linear-gradient(90deg, #0074E8, #A933FB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              3 items need attention · 2 overdue · 1 new detection
            </span>
            <span className="text-[#9ca3af]"><ChevronIcon open={briefingOpen} /></span>
          </button>
        </div>

        {/* Briefing expansion */}
        {briefingOpen && (
          <div className="mb-[20px] grid grid-cols-2 md:grid-cols-4 gap-[10px]">
            {briefingCards.map(card => (
              <button
                key={card.id}
                onClick={() => {
                  if (card.action === "subject") onOpenSubject({ id: card.subjectId, name: card.subjectName });
                  else if (card.investigationId) onOpenInvestigation({ id: card.investigationId, name: card.investigationId, subject: card.subjectName });
                }}
                className="flex flex-col gap-[6px] p-[12px] rounded-[8px] border border-[#e7ecf1] hover:border-[#d1d5db] hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-all cursor-pointer text-left group bg-white"
              >
                <div className="flex items-center gap-[6px]">
                  <span className="size-[6px] rounded-full shrink-0" style={{ backgroundColor: urgencyDot[card.urgency] }} />
                  <span className="font-['Inter',sans-serif] text-[12px] font-semibold text-[#25282e] leading-[15px] group-hover:text-[#0074e8] transition-colors">{card.title}</span>
                </div>
                <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] leading-[14px]">{card.context}</span>
              </button>
            ))}
          </div>
        )}

        {/* Search Input — the hero */}
        <div className="relative">
          <SearchIcon className="absolute left-[18px] top-1/2 -translate-y-1/2 size-[22px] text-[#9ca3af]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search subjects, investigations, detections..."
            className={`w-full h-[48px] md:h-[56px] pl-[44px] md:pl-[50px] pr-[60px] md:pr-[72px] rounded-[10px] md:rounded-[12px] font-['Inter',sans-serif] text-[15px] md:text-[16px] text-[#25282e] placeholder:text-[#b0b7c3] focus:outline-none transition-all ${
              focused
                ? "bg-white border-[2px] border-[#0074e8] shadow-[0_0_0_3px_rgba(0,116,232,0.1)]"
                : "bg-[#f5f7fa] border-[2px] border-transparent shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            }`}
          />
          <div className="absolute right-[16px] top-1/2 -translate-y-1/2 flex items-center gap-[4px] px-[7px] py-[3px] rounded-[6px] border border-[#e7ecf1] bg-white">
            <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] font-medium">⌘K</span>
          </div>

          {/* ── Dropdown Results Panel ──────────────────────────────────── */}
          {q && (
            <div className="absolute left-0 right-0 top-[calc(100%+6px)] bg-white rounded-[12px] border border-[#e7ecf1] shadow-[0_8px_30px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] z-50 overflow-hidden max-h-[60vh] md:max-h-[480px] overflow-y-auto">
              {hasResults ? (
                <>
                  {(() => { flatPos = 0; return null; })()}
                  {sectionOrder.map(sectionKey => {
                    const section = sectionData[sectionKey];
                    if (section.items.length === 0) return null;
                    return (
                      <div key={sectionKey}>
                        {/* Section header */}
                        <div className="flex items-center gap-[6px] px-[16px] py-[8px] bg-[#f9fafb] border-b border-[#f0f2f5]">
                          <span style={{ color: section.color }} className="shrink-0">{section.icon}</span>
                          <span className="font-['Inter',sans-serif] text-[11px] font-semibold text-[#9ca3af] uppercase tracking-[0.5px]">{section.label}</span>
                          <span className="font-['Inter',sans-serif] text-[11px] text-[#c4c9d1]">{section.items.length}</span>
                        </div>
                        {/* Items */}
                        {(section.items as any[]).slice(0, 3).map((item, idx) => renderMap[sectionKey](item, idx))}
                        {section.items.length > 3 && (
                          <div className="px-[16px] py-[8px] border-t border-[#f0f2f5]">
                            <button className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] hover:text-[#005ac2] cursor-pointer">
                              View all {section.items.length} results →
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              ) : (
                /* No results */
                <div className="p-[20px]">
                  <p className="font-['Inter',sans-serif] text-[14px] text-[#656c78] mb-[16px]">
                    No results for "<span className="font-medium text-[#25282e]">{query}</span>"
                  </p>
                  <button
                    onClick={() => {/* would create subject */}}
                    className="flex items-center gap-[12px] w-full px-[16px] py-[14px] rounded-[8px] border-[1.5px] border-[#0074e8] hover:bg-[#f0f7ff] transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center justify-center size-[32px] rounded-[8px] bg-[#0074e8] text-white shrink-0">
                      <PlusIcon />
                    </div>
                    <div>
                      <p className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#0074e8]">Create new subject</p>
                      <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">Add "{query}" as a new subject record</p>
                    </div>
                  </button>
                  <div className="mt-[14px] flex items-center gap-[8px]">
                    <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">Or try:</span>
                    {["Williams & Torres", "Structuring", "OFAC"].map(s => (
                      <button
                        key={s}
                        onClick={() => setQuery(s)}
                        className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] hover:underline cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Below input — only when not typing */}
        {!q && (
          <div className="mt-[20px] space-y-[14px]">
            {/* Recent chips */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-[8px]">
              <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] uppercase tracking-[0.5px] font-semibold shrink-0">Recent</span>
              <div className="flex items-center gap-[6px] flex-wrap">
                {recentChips.map(c => (
                  <button
                    key={c.id}
                    onClick={() => onOpenSubject({ id: c.id, name: c.fullName || c.name })}
                    className="inline-flex items-center gap-[6px] px-[10px] py-[5px] rounded-[16px] bg-[#f5f7fa] hover:bg-[#edf0f4] transition-colors cursor-pointer"
                  >
                    <span className="size-[6px] rounded-full shrink-0" style={{ backgroundColor: c.dotColor }} />
                    <span className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Saved search chips */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-[8px]">
              <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] uppercase tracking-[0.5px] font-semibold shrink-0">Saved</span>
              <div className="flex items-center gap-[6px] flex-wrap">
                {savedSearches.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setQuery(s.label)}
                    className="inline-flex items-center gap-[5px] px-[10px] py-[5px] rounded-[16px] border border-[#e7ecf1] hover:bg-[#f5f7fa] transition-colors cursor-pointer"
                  >
                    <SearchIcon className="size-[11px] text-[#b0b7c3]" />
                    <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
