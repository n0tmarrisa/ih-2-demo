import { useState, useMemo } from "react";
import imgAvatar3 from "figma:asset/e73d3f2dd7ffe8ed40d7ddaf92cfd8b6b061a1ed.png";
import imgAvatar4 from "figma:asset/a8f256dffb7b48b69e4c286b107771bb4afd0ebe.png";
import imgAvatar5 from "figma:asset/62b8752202c74bc722402e32654188a28bc9c804.png";
import imgAvatar1 from "figma:asset/5745c570278b3f0eecb319f62c521279924509b0.png";
import imgAvatar2 from "figma:asset/8a87d9a350a8da48fa7d684e301797031180f223.png";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ActiveSubject {
  id: string;
  name: string;
}

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

type TabId = "timeline" | "evidence";
type ActorType = "investigator" | "agent" | "system" | "supervisor";
type EventCategory = "workflow" | "data" | "analysis" | "review" | "evidence" | "communication" | "decision" | "screening";

interface TimelineEvent {
  id: string;
  title: string;
  actor: { name: string; role?: string; avatar?: string; type: ActorType };
  timestamp: string;
  description: string;
  category: EventCategory;
  details?: string[];
  duration?: string;
  attachments?: number;
}

interface EvidenceChainItem {
  id: string;
  label: string;
  type: "document" | "data" | "analysis" | "report";
  updateCount: number;
  lastUpdated: string;
  entries: { date: string; time: string; actor: string; actorType: ActorType; action: string }[];
}

// ─── Category config ─────────────────────────────────────────────────────────

const CATEGORY_CONFIG: Record<EventCategory, { label: string; color: string; bg: string }> = {
  workflow: { label: "Workflow", color: "#7c3aed", bg: "#f3f0ff" },
  data: { label: "Data", color: "#0074e8", bg: "#e6f7ff" },
  analysis: { label: "Analysis", color: "#0891b2", bg: "#ecfeff" },
  review: { label: "Review", color: "#d97706", bg: "#fefce8" },
  evidence: { label: "Evidence", color: "#059669", bg: "#ecfdf5" },
  communication: { label: "Communication", color: "#6366f1", bg: "#eef2ff" },
  decision: { label: "Decision", color: "#dc2626", bg: "#fef2f2" },
  screening: { label: "Screening", color: "#8b5cf6", bg: "#f5f3ff" },
};

const ACTOR_TYPE_CONFIG: Record<ActorType, { label: string; color: string; bg: string; border: string }> = {
  investigator: { label: "Investigator", color: "#25282e", bg: "#ffffff", border: "#d0d7de" },
  agent: { label: "AI Agent", color: "#005ac2", bg: "#e6f7ff", border: "#bfdbfe" },
  system: { label: "System", color: "#656c78", bg: "#f0f4f8", border: "#e7ecf1" },
  supervisor: { label: "Supervisor", color: "#92400e", bg: "#fef3c7", border: "#fcd34d" },
};

// ─── Investigation-level mock data ───────────────────────────────────────────

const INVESTIGATION_EVENTS: TimelineEvent[] = [
  {
    id: "t1",
    title: "Case Closed — SAR Filed",
    actor: { name: "John Doe", role: "Supervisor", avatar: imgAvatar3, type: "supervisor" },
    timestamp: "2025-01-15 14:35:12 UTC",
    description: "Investigation concluded with SAR filing. All workflow steps completed and approved.",
    category: "decision",
    details: [
      "SAR Reference: SAR-2025-00412",
      "Filing status: Submitted to FinCEN",
      "Closing disposition: Suspicious Activity Confirmed",
      "Final risk score: 82/100",
    ],
  },
  {
    id: "t2",
    title: "Supervisor Review Completed",
    actor: { name: "John Doe", role: "Supervisor", avatar: imgAvatar3, type: "supervisor" },
    timestamp: "2025-01-15 13:20:45 UTC",
    description: "Reviewed L3 findings, validated narrative, and approved case for closure.",
    category: "review",
    duration: "1h 14m",
    details: [
      "Approved SAR narrative (v3)",
      "Confirmed transaction pattern classification: Layering",
      "Validated evidence board completeness",
    ],
  },
  {
    id: "t3",
    title: "Narrative Updated (v3 — Final)",
    actor: { name: "AI Agent — Narrative", type: "agent" },
    timestamp: "2025-01-15 12:05:33 UTC",
    description: "Regenerated SAR narrative incorporating supervisor feedback on transaction descriptions and counterparty details.",
    category: "analysis",
    details: [
      "Updated 3 transaction descriptions per supervisor notes",
      "Added counterparty relationship diagram reference",
      "Revised suspicious activity summary paragraph",
    ],
  },
  {
    id: "t4",
    title: "Supervisor Requested Narrative Revision",
    actor: { name: "John Doe", role: "Supervisor", avatar: imgAvatar3, type: "supervisor" },
    timestamp: "2025-01-15 11:42:10 UTC",
    description: "Requested more specific transaction descriptions and counterparty relationship detail in SAR narrative.",
    category: "communication",
  },
  {
    id: "t5",
    title: "L3 Analysis Completed — Escalated to Supervisor",
    actor: { name: "Marcus Webb", role: "L3 Analyst", avatar: imgAvatar5, type: "investigator" },
    timestamp: "2025-01-12 16:52:18 UTC",
    description: "Completed deep-dive analysis. Identified TBML typology with layering pattern. Recommended SAR filing.",
    category: "decision",
    duration: "6d 3h",
    details: [
      "Typology classification: Trade-Based Money Laundering (TBML)",
      "Pattern: Multi-layered structuring through 4 counterparties",
      "Total suspicious value: $311,000 across 14 transactions",
      "Added 12 transaction records and 3 wire confirmations to evidence board",
    ],
    attachments: 15,
  },
  {
    id: "t6",
    title: "Evidence Board Updated — Wire Transfer Records",
    actor: { name: "Marcus Webb", role: "L3 Analyst", avatar: imgAvatar5, type: "investigator" },
    timestamp: "2025-01-09 11:20:05 UTC",
    description: "Added wire transfer confirmations and correspondent bank records to evidence board.",
    category: "evidence",
    attachments: 15,
    details: [
      "3 wire transfer confirmations (SWIFT MT103)",
      "4 correspondent bank statements",
      "5 transaction detail records from core banking",
      "3 counterparty KYC documents",
    ],
  },
  {
    id: "t7",
    title: "Screening Results Returned",
    actor: { name: "AI Agent — Screening", type: "agent" },
    timestamp: "2025-01-08 09:15:00 UTC",
    description: "Automated screening against PEP, sanctions, and adverse media databases completed.",
    category: "screening",
    details: [
      "PEP screening: No matches",
      "Sanctions screening: No matches",
      "Adverse media: 1 medium-risk match — securities investigation (Oct 2025)",
      "Screening sources: Dow Jones, World-Check, LexisNexis",
    ],
  },
  {
    id: "t8",
    title: "L2 Review Completed — Escalated to L3",
    actor: { name: "Sarah Chen", role: "L2 Analyst", avatar: imgAvatar4, type: "investigator" },
    timestamp: "2025-01-06 14:45:22 UTC",
    description: "Validated initial findings. Identified 3 additional suspicious transaction patterns requiring deeper analysis.",
    category: "review",
    duration: "3d 2h",
    details: [
      "Validated 8 flagged transactions from AI agent",
      "Identified 3 additional structuring patterns below CTR threshold",
      "Updated risk score from 68 → 78",
      "Recommended escalation to L3 for TBML analysis",
    ],
  },
  {
    id: "t9",
    title: "Narrative Generated (v1 — Draft)",
    actor: { name: "AI Agent — Narrative", type: "agent" },
    timestamp: "2025-01-04 10:30:00 UTC",
    description: "Generated initial SAR narrative draft based on transaction patterns, customer profile, and identified typologies.",
    category: "analysis",
    details: [
      "Narrative sections: Subject info, Activity summary, Supporting evidence",
      "Auto-populated 14 transactions with descriptions",
      "Included 2 pattern visualizations",
    ],
  },
  {
    id: "t10",
    title: "Risk Score Generated",
    actor: { name: "AI Agent — Risk Engine", type: "agent" },
    timestamp: "2025-01-03 16:45:00 UTC",
    description: "Initial risk assessment completed based on transaction behavior, customer profile, and peer analysis.",
    category: "analysis",
    details: [
      "Risk score: 68/100 (High)",
      "Key risk factors: Cash intensity (32/100), Geographic risk (18/100), Behavioral anomaly (18/100)",
      "Peer comparison: Subject in top 2% of risk cohort",
    ],
  },
  {
    id: "t11",
    title: "Data Collection Completed",
    actor: { name: "AI Agent — Data Gathering", type: "agent" },
    timestamp: "2025-01-03 15:12:48 UTC",
    description: "Automated data collection from 8 internal and external sources completed.",
    category: "data",
    attachments: 47,
    details: [
      "Core Banking: 142 transactions (90-day window)",
      "CRM: Customer profile, account history, contact records",
      "KYC: Identity documents, beneficial ownership",
      "Transaction monitoring: 3 triggered alerts",
      "SWIFT: 12 wire transfer records",
      "Correspondent banking: 4 nostro/vostro records",
      "Public records: Corporate filings, UBO registry",
      "Adverse media: News articles, regulatory actions",
    ],
  },
  {
    id: "t12",
    title: "Workflow Merged — Detection AML-2025-2891-B",
    actor: { name: "System", type: "system" },
    timestamp: "2025-01-03 14:00:00 UTC",
    description: "New detection merged into active investigation. 5 additional transactions and updated screening data integrated.",
    category: "workflow",
    details: [
      "Source detection: AML-2025-2891-B",
      "New transactions: 5 wire transfers ($87,000 total)",
      "Agent re-analysis triggered for risk score and narrative",
    ],
  },
  {
    id: "t13",
    title: "Case Created — Assigned to L2 Queue",
    actor: { name: "System", type: "system" },
    timestamp: "2025-01-03 08:00:00 UTC",
    description: "Case auto-created from detection alert AML-2025-2891. Assigned to L2 review queue based on alert routing rules.",
    category: "workflow",
    details: [
      "Source alert: AML-2025-2891",
      "Alert type: Unusual Cash Activity",
      "Routing rule: Cash > $100K → L2 Queue",
      "Assignment: Round-robin to Sarah Chen",
    ],
  },
];

const EVIDENCE_CHAIN: EvidenceChainItem[] = [
  {
    id: "ec1",
    label: "SAR Narrative",
    type: "report",
    updateCount: 3,
    lastUpdated: "Jan 15, 2025 14:35",
    entries: [
      { date: "Jan 15", time: "14:35", actor: "John Doe", actorType: "supervisor", action: "Approved final narrative (v3) for filing" },
      { date: "Jan 15", time: "12:05", actor: "AI Agent — Narrative", actorType: "agent", action: "Regenerated narrative with supervisor feedback (v3)" },
      { date: "Jan 15", time: "11:42", actor: "John Doe", actorType: "supervisor", action: "Requested revision — more specific transaction descriptions" },
      { date: "Jan 04", time: "10:30", actor: "AI Agent — Narrative", actorType: "agent", action: "Generated initial draft (v1)" },
    ],
  },
  {
    id: "ec2",
    label: "Evidence Board",
    type: "data",
    updateCount: 4,
    lastUpdated: "Jan 12, 2025 16:52",
    entries: [
      { date: "Jan 12", time: "16:52", actor: "Marcus Webb", actorType: "investigator", action: "Added TBML pattern analysis and typology classification" },
      { date: "Jan 09", time: "11:20", actor: "Marcus Webb", actorType: "investigator", action: "Added 12 transaction records, 3 wire confirmations" },
      { date: "Jan 03", time: "15:12", actor: "AI Agent", actorType: "agent", action: "Auto-populated with collected data from 8 sources" },
      { date: "Jan 03", time: "08:00", actor: "System", actorType: "system", action: "Evidence board created" },
    ],
  },
  {
    id: "ec3",
    label: "Risk Assessment",
    type: "analysis",
    updateCount: 3,
    lastUpdated: "Jan 12, 2025 16:52",
    entries: [
      { date: "Jan 12", time: "16:52", actor: "Marcus Webb", actorType: "investigator", action: "Confirmed risk score at 82 after L3 analysis" },
      { date: "Jan 06", time: "14:45", actor: "Sarah Chen", actorType: "investigator", action: "Updated risk score from 68 → 78 after L2 review" },
      { date: "Jan 03", time: "16:45", actor: "AI Agent — Risk", actorType: "agent", action: "Initial risk score generated: 68/100" },
    ],
  },
  {
    id: "ec4",
    label: "Transaction Records",
    type: "data",
    updateCount: 3,
    lastUpdated: "Jan 09, 2025 11:20",
    entries: [
      { date: "Jan 09", time: "11:20", actor: "Marcus Webb", actorType: "investigator", action: "Added 3 SWIFT MT103 wire confirmations" },
      { date: "Jan 03", time: "14:00", actor: "System", actorType: "system", action: "5 additional transactions merged from detection AML-2025-2891-B" },
      { date: "Jan 03", time: "15:12", actor: "AI Agent", actorType: "agent", action: "Collected 142 transactions from core banking (90-day window)" },
    ],
  },
  {
    id: "ec5",
    label: "Screening Reports",
    type: "document",
    updateCount: 1,
    lastUpdated: "Jan 08, 2025 09:15",
    entries: [
      { date: "Jan 08", time: "09:15", actor: "AI Agent — Screening", actorType: "agent", action: "PEP/Sanctions/Adverse media screening completed — 1 medium-risk match" },
    ],
  },
  {
    id: "ec6",
    label: "Customer KYC Package",
    type: "document",
    updateCount: 1,
    lastUpdated: "Jan 03, 2025 15:12",
    entries: [
      { date: "Jan 03", time: "15:12", actor: "AI Agent", actorType: "agent", action: "Collected identity documents, beneficial ownership records, corporate filings" },
    ],
  },
];

// ─── Icon Components ─────────────────────────────────────────────────────────

function SearchIcon({ color = "#656C78", size = 20 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M8.5 3C11.54 3 14 5.46 14 8.5C14 9.84 13.52 11.07 12.73 12.02L16.85 16.15C17.05 16.34 17.05 16.66 16.85 16.85C16.66 17.05 16.34 17.05 16.15 16.85L12.02 12.73C11.07 13.52 9.84 14 8.5 14C5.46 14 3 11.54 3 8.5C3 5.46 5.46 3 8.5 3Z" fill={color} />
    </svg>
  );
}

function ChevronIcon({ direction = "down", color = "#656C78" }: { direction?: "down" | "up" | "right"; color?: string }) {
  const rotation = direction === "up" ? "rotate-180" : direction === "right" ? "-rotate-90" : "";
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`shrink-0 transition-transform ${rotation}`}>
      <path d="M4 6L8 10L12 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className="shrink-0">
      <circle cx="6" cy="6" r="5" stroke="#9ca3af" strokeWidth="1" />
      <path d="M6 3V6L8 7" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function DurationIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
      <circle cx="7" cy="7" r="6" stroke="#656C78" strokeWidth="1" />
      <path d="M7 3.5V7L9.5 8.5" stroke="#656C78" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function AttachmentIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
      <path d="M12.25 6.42L7.18 11.49C6.14 12.53 4.48 12.53 3.44 11.49C2.4 10.45 2.4 8.79 3.44 7.75L8.51 2.68C9.16 2.03 10.22 2.03 10.87 2.68C11.52 3.33 11.52 4.39 10.87 5.04L5.8 10.11C5.47 10.44 4.94 10.44 4.62 10.11C4.29 9.78 4.29 9.26 4.62 8.93L9.33 4.22" stroke="#656C78" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function FileDocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
      <path d="M10.5 1.5H4.5C3.675 1.5 3 2.175 3 3V15C3 15.825 3.675 16.5 4.5 16.5H13.5C14.325 16.5 15 15.825 15 15V6L10.5 1.5Z" stroke="#656C78" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.5 1.5V6H15" stroke="#656C78" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9.75H12M6 12.75H12M6 6.75H7.5" stroke="#656C78" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

// ─── Actor Badge ─────────────────────────────────────────────────────────────

function ActorBadge({ actor }: { actor: TimelineEvent["actor"] }) {
  const config = ACTOR_TYPE_CONFIG[actor.type];
  return (
    <div className="flex items-center gap-[6px]">
      {actor.avatar ? (
        <div className="relative rounded-full shrink-0 size-[26px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover rounded-full size-full" src={actor.avatar} />
          <div aria-hidden="true" className="absolute border border-white inset-0 pointer-events-none rounded-full" />
        </div>
      ) : actor.type === "agent" ? (
        <div className="bg-gradient-to-r from-[#0074e8] to-[#a933fb] rounded-full shrink-0 size-[26px] flex items-center justify-center">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M6.5 1.5L8 5L11.5 6.5L8 8L6.5 11.5L5 8L1.5 6.5L5 5L6.5 1.5Z" fill="white" />
          </svg>
        </div>
      ) : (
        <div className="rounded-full shrink-0 size-[26px] flex items-center justify-center" style={{ backgroundColor: config.bg, border: `1px solid ${config.border}` }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="3" fill={config.color} />
          </svg>
        </div>
      )}
      <span
        className="px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] text-[13px] leading-[18px]"
        style={{ backgroundColor: config.bg, color: config.color, border: `1px solid ${config.border}` }}
      >
        {actor.name}
        {actor.role && <span className="text-[#9ca3af] ml-[4px]">· {actor.role}</span>}
      </span>
    </div>
  );
}

// ─── Category Tag ────────────────────────────────────────────────────────────

function CategoryTag({ category }: { category: EventCategory }) {
  const config = CATEGORY_CONFIG[category];
  return (
    <span
      className="px-[6px] py-[1px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[11px] leading-[16px] uppercase tracking-[0.5px]"
      style={{ backgroundColor: config.bg, color: config.color }}
    >
      {config.label}
    </span>
  );
}

// ─── Timeline Event ──────────────────────────────────────────────────────────

function TimelineEvent({ event, isLast }: { event: TimelineEvent; isLast: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const isAgent = event.actor.type === "agent";
  const isSystem = event.actor.type === "system";

  return (
    <div className="flex gap-[16px] items-stretch w-full">
      {/* Left: icon + connector */}
      <div className="flex flex-col items-center shrink-0 w-[36px]">
        {isAgent ? (
          <div className="bg-gradient-to-r from-[#0074e8] to-[#a933fb] rounded-full shrink-0 size-[32px] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L9.5 5.5L13 6.5L10 9L11 13L8 11L5 13L6 9L3 6.5L6.5 5.5L8 2Z" fill="white" />
            </svg>
          </div>
        ) : isSystem ? (
          <div className="bg-[#f0f4f8] border border-[#e7ecf1] rounded-full shrink-0 size-[32px] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1C3.686 1 1 3.686 1 7C1 10.314 3.686 13 7 13C10.314 13 13 10.314 13 7C13 3.686 10.314 1 7 1ZM7 12C4.243 12 2 9.757 2 7C2 4.243 4.243 2 7 2C9.757 2 12 4.243 12 7C12 9.757 9.757 12 7 12ZM7.5 3.5H6V8L10 10.5L10.75 9.33L7.5 7.25V3.5Z" fill="#656C78" />
            </svg>
          </div>
        ) : (
          <div className="bg-white border-2 border-[#0074e8] rounded-full shrink-0 size-[32px] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="5" r="2.5" stroke="#0074e8" strokeWidth="1.2" />
              <path d="M2.5 12.5C2.5 10 4.5 8 7 8C9.5 8 11.5 10 11.5 12.5" stroke="#0074e8" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        )}
        {!isLast && <div className="bg-[#e7ecf1] flex-1 w-[2px] mt-[4px] min-h-[16px]" />}
      </div>

      {/* Right: content card */}
      <div className="flex-1 min-w-0 pb-[8px] mb-[8px]">
        <div
          className="rounded-[8px] border border-[#e7ecf1] p-[14px] cursor-pointer hover:border-[#d0d7de] transition-colors"
          style={isAgent ? { borderLeft: "3px solid #0074e8" } : isSystem ? { borderLeft: "3px solid #e7ecf1" } : { borderLeft: "3px solid #25282e" }}
          onClick={() => setExpanded(!expanded)}
        >
          {/* Header row */}
          <div className="flex items-center justify-between gap-[12px] mb-[6px]">
            <div className="flex items-center gap-[8px] flex-1 min-w-0">
              <CategoryTag category={event.category} />
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] leading-[20px] truncate">{event.title}</p>
            </div>
            <div className="flex items-center gap-[12px] shrink-0">
              {event.duration && (
                <div className="flex items-center gap-[4px]">
                  <DurationIcon />
                  <span className="font-['Inter',sans-serif] text-[12px] text-[#656c78] leading-[16px]">{event.duration}</span>
                </div>
              )}
              {event.attachments && (
                <div className="flex items-center gap-[4px]">
                  <AttachmentIcon />
                  <span className="font-['Inter',sans-serif] text-[12px] text-[#656c78] leading-[16px]">{event.attachments}</span>
                </div>
              )}
              <div className="flex items-center gap-[4px]">
                <ClockIcon />
                <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] whitespace-nowrap">{event.timestamp}</span>
              </div>
              {event.details && (
                <ChevronIcon direction={expanded ? "up" : "down"} color="#9ca3af" />
              )}
            </div>
          </div>

          {/* Actor */}
          <div className="mb-[6px]">
            <ActorBadge actor={event.actor} />
          </div>

          {/* Description */}
          <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] leading-[20px]">{event.description}</p>

          {/* Expanded details */}
          {expanded && event.details && (
            <div className="mt-[12px] pt-[12px] border-t border-[#f0f4f8]">
              <ul className="m-0 pl-[16px] flex flex-col gap-[4px]">
                {event.details.map((d, i) => (
                  <li key={i} className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[20px] list-disc">{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Evidence Chain Item ─────────────────────────────────────────────────────

function EvidenceChainCard({ item }: { item: EvidenceChainItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-[#e7ecf1] rounded-[8px] overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-[12px] px-[16px] py-[14px] w-full cursor-pointer bg-white hover:bg-[#f9fafb] transition-colors border-none text-left"
      >
        <ChevronIcon direction={expanded ? "down" : "right"} color="#656C78" />
        <FileDocIcon />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] leading-[20px]">{item.label}</span>
            <span className="bg-[#f0f4f8] px-[6px] py-[1px] rounded-[4px] font-['Inter',sans-serif] text-[11px] text-[#656c78] leading-[16px]">
              {item.updateCount} {item.updateCount === 1 ? "update" : "updates"}
            </span>
          </div>
          <p className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[18px] mt-[2px]">{item.lastUpdated}</p>
        </div>
      </button>

      {expanded && (
        <div className="px-[16px] pb-[16px] border-t border-[#f0f4f8]">
          <div className="ml-[40px] mt-[12px]">
            {item.entries.map((entry, i) => {
              const actorConfig = ACTOR_TYPE_CONFIG[entry.actorType];
              return (
                <div key={i} className="flex items-start gap-[12px] mb-[10px] last:mb-0">
                  <div className="flex flex-col items-center shrink-0 w-[8px] mt-[7px]">
                    <div
                      className="size-[8px] rounded-full"
                      style={{ backgroundColor: entry.actorType === "agent" ? "#0074e8" : entry.actorType === "system" ? "#9ca3af" : "#25282e" }}
                    />
                    {i < item.entries.length - 1 && <div className="bg-[#e7ecf1] w-[1px] h-[24px] mt-[4px]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-[8px] mb-[2px]">
                      <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] whitespace-nowrap">{entry.date} {entry.time}</span>
                      <span
                        className="px-[5px] py-[0px] rounded-[3px] font-['Inter',sans-serif] text-[11px] leading-[16px]"
                        style={{ backgroundColor: actorConfig.bg, color: actorConfig.color, border: `1px solid ${actorConfig.border}` }}
                      >
                        {entry.actor}
                      </span>
                    </div>
                    <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[20px]">{entry.action}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Filter Bar ──────────────────────────────────────────────────────────────

const ALL_CATEGORIES: EventCategory[] = ["workflow", "data", "analysis", "review", "evidence", "communication", "decision", "screening"];
const ALL_ACTOR_TYPES: ActorType[] = ["investigator", "agent", "system", "supervisor"];

function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategories,
  onCategoryToggle,
  selectedActorTypes,
  onActorTypeToggle,
}: {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategories: Set<EventCategory>;
  onCategoryToggle: (c: EventCategory) => void;
  selectedActorTypes: Set<ActorType>;
  onActorTypeToggle: (t: ActorType) => void;
}) {
  return (
    <div className="flex flex-col gap-[12px] mb-[20px]">
      {/* Search */}
      <div className="flex items-center gap-[12px]">
        <div className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search events, investigators, agents, actions..."
            className="w-full h-[40px] pl-[36px] pr-[16px] bg-[#f0f4f8] border border-[#e7ecf1] rounded-[6px] font-['Inter',sans-serif] text-[14px] text-[#25282e] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#0074e8] focus:ring-1 focus:ring-[#0074e8] focus:bg-white transition-colors"
          />
          <div className="absolute left-[10px] top-1/2 -translate-y-1/2">
            <SearchIcon color="#9ca3af" size={18} />
          </div>
        </div>
      </div>

      {/* Filter chips: categories */}
      <div className="flex items-center gap-[6px] flex-wrap">
        <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] mr-[4px]">Type:</span>
        {ALL_CATEGORIES.map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const active = selectedCategories.has(cat);
          return (
            <button
              key={cat}
              onClick={() => onCategoryToggle(cat)}
              className="px-[8px] py-[3px] rounded-[4px] font-['Inter',sans-serif] text-[12px] leading-[16px] cursor-pointer border transition-all"
              style={active
                ? { backgroundColor: config.bg, color: config.color, borderColor: config.color }
                : { backgroundColor: "#f9fafb", color: "#9ca3af", borderColor: "#e7ecf1" }
              }
            >
              {config.label}
            </button>
          );
        })}
      </div>

      {/* Filter chips: actor types */}
      <div className="flex items-center gap-[6px] flex-wrap">
        <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] mr-[4px]">Actor:</span>
        {ALL_ACTOR_TYPES.map((at) => {
          const config = ACTOR_TYPE_CONFIG[at];
          const active = selectedActorTypes.has(at);
          return (
            <button
              key={at}
              onClick={() => onActorTypeToggle(at)}
              className="px-[8px] py-[3px] rounded-[4px] font-['Inter',sans-serif] text-[12px] leading-[16px] cursor-pointer border transition-all flex items-center gap-[4px]"
              style={active
                ? { backgroundColor: config.bg, color: config.color, borderColor: config.border }
                : { backgroundColor: "#f9fafb", color: "#9ca3af", borderColor: "#e7ecf1" }
              }
            >
              {at === "agent" && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 1L6 3.5L8.5 4.5L6 5.5L5 8L4 5.5L1.5 4.5L4 3.5L5 1Z" fill={active ? config.color : "#9ca3af"} />
                </svg>
              )}
              {config.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Summary Stats ───────────────────────────────────────────────────────────

function SummaryStats({ events }: { events: TimelineEvent[] }) {
  const investigatorEvents = events.filter((e) => e.actor.type === "investigator" || e.actor.type === "supervisor").length;
  const agentEvents = events.filter((e) => e.actor.type === "agent").length;
  const systemEvents = events.filter((e) => e.actor.type === "system").length;

  const stats = [
    { label: "Total Events", value: events.length, color: "#25282e" },
    { label: "Investigator Actions", value: investigatorEvents, color: "#0074e8" },
    { label: "Agent Actions", value: agentEvents, color: "#7c3aed" },
    { label: "System Events", value: systemEvents, color: "#656c78" },
  ];

  return (
    <div className="flex items-center gap-[24px] mb-[16px]">
      {stats.map((s) => (
        <div key={s.label} className="flex items-center gap-[8px]">
          <div className="size-[8px] rounded-full" style={{ backgroundColor: s.color }} />
          <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78] leading-[18px]">{s.label}:</span>
          <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e] leading-[18px]">{s.value}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Subject-level Audit Trail ───────────────────────────────────────────────

// Subject-level event types — customer lifecycle events across all cases
type SubjectEventCategory = "alert" | "case" | "screening" | "risk" | "kyc" | "disclosure" | "account" | "watchlist";

const SUBJECT_CATEGORY_CONFIG: Record<SubjectEventCategory, { label: string; color: string; bg: string }> = {
  alert: { label: "Alert", color: "#dc2626", bg: "#fef2f2" },
  case: { label: "Case", color: "#0074e8", bg: "#e6f7ff" },
  screening: { label: "Screening", color: "#8b5cf6", bg: "#f5f3ff" },
  risk: { label: "Risk", color: "#d97706", bg: "#fefce8" },
  kyc: { label: "KYC", color: "#059669", bg: "#ecfdf5" },
  disclosure: { label: "Disclosure", color: "#0891b2", bg: "#ecfeff" },
  account: { label: "Account", color: "#656c78", bg: "#f0f4f8" },
  watchlist: { label: "Watchlist", color: "#7c3aed", bg: "#f3f0ff" },
};

interface SubjectEvent {
  id: string;
  category: SubjectEventCategory;
  title: string;
  timestamp: string;
  description: string;
  caseRef?: string;
  actor: string;
  actorType: ActorType;
  details?: string[];
}

const SUBJECT_EVENTS: SubjectEvent[] = [
  {
    id: "se1", category: "case", title: "Case ID-3534354 Closed — SAR Filed",
    timestamp: "2025-01-15 14:35:12 UTC",
    description: "Investigation concluded. SAR-2025-00412 filed with FinCEN. Disposition: Suspicious Activity Confirmed.",
    caseRef: "AML-2025-2891", actor: "John Doe", actorType: "supervisor",
    details: ["SAR Reference: SAR-2025-00412", "Final risk score: 82/100", "Investigation duration: 24 days", "Team: 4 investigators, 3 AI agents"],
  },
  {
    id: "se2", category: "risk", title: "Risk Score Updated: 78 → 82",
    timestamp: "2025-01-12 16:52:18 UTC",
    description: "Risk score increased following L3 deep-dive analysis confirming TBML typology.",
    caseRef: "AML-2025-2891", actor: "Marcus Webb", actorType: "investigator",
  },
  {
    id: "se3", category: "screening", title: "Adverse Media Match — Securities Investigation",
    timestamp: "2025-01-08 09:15:00 UTC",
    description: "Automated screening returned 1 medium-risk adverse media match related to a securities investigation (Oct 2025). PEP and sanctions: no matches.",
    caseRef: "AML-2025-2891", actor: "AI Agent — Screening", actorType: "agent",
    details: ["PEP screening: No matches", "Sanctions screening: No matches", "Adverse media: 1 medium-risk match", "Sources: Dow Jones, World-Check, LexisNexis"],
  },
  {
    id: "se4", category: "risk", title: "Risk Score Updated: 68 → 78",
    timestamp: "2025-01-06 14:45:22 UTC",
    description: "Risk score increased after L2 review identified 3 additional structuring patterns below CTR threshold.",
    caseRef: "AML-2025-2891", actor: "Sarah Chen", actorType: "investigator",
  },
  {
    id: "se5", category: "risk", title: "Risk Score Generated: 68/100 (High)",
    timestamp: "2025-01-03 16:45:00 UTC",
    description: "Initial automated risk assessment. Key factors: Cash intensity (32), Geographic risk (18), Behavioral anomaly (18).",
    caseRef: "AML-2025-2891", actor: "AI Agent — Risk Engine", actorType: "agent",
  },
  {
    id: "se6", category: "alert", title: "Alert AML-2025-2891-B Merged into Active Case",
    timestamp: "2025-01-03 14:00:00 UTC",
    description: "New detection merged into existing investigation. 5 additional wire transfers ($87,000) added.",
    caseRef: "AML-2025-2891", actor: "System", actorType: "system",
  },
  {
    id: "se7", category: "case", title: "Case ID-3534354 Opened",
    timestamp: "2025-01-03 08:00:00 UTC",
    description: "Case auto-created from detection alert AML-2025-2891 (Unusual Cash Activity). Assigned to L2 queue.",
    caseRef: "AML-2025-2891", actor: "System", actorType: "system",
    details: ["Alert type: Unusual Cash Activity", "Routing rule: Cash > $100K → L2 Queue", "Assigned to: Sarah Chen (round-robin)"],
  },
  {
    id: "se8", category: "alert", title: "Alert AML-2025-2891 Triggered",
    timestamp: "2025-01-03 07:45:00 UTC",
    description: "Transaction monitoring system flagged unusual cash deposits totaling $224,000 over 90 days, inconsistent with declared income.",
    actor: "System", actorType: "system",
    details: ["Rule: CASH-INTENSITY-90D", "Threshold: $100,000", "Actual: $224,000", "Transactions flagged: 8"],
  },
  {
    id: "se9", category: "watchlist", title: "Added to Internal Watchlist — High Cash Activity",
    timestamp: "2024-11-20 10:30:00 UTC",
    description: "Customer flagged by early warning model for elevated cash deposit frequency. Placed on monitoring list.",
    actor: "AI Agent — Monitoring", actorType: "agent",
  },
  {
    id: "se10", category: "kyc", title: "Periodic KYC Review Completed",
    timestamp: "2024-10-15 09:00:00 UTC",
    description: "Annual KYC refresh completed. No material changes to beneficial ownership. Employment verified. Risk rating maintained at Medium.",
    actor: "System", actorType: "system",
    details: ["Identity documents: Valid (expires 2027)", "Employment: Verified — Regional Sales Director", "Beneficial ownership: No changes", "Previous risk rating: Medium"],
  },
  {
    id: "se11", category: "screening", title: "Periodic Screening — No Matches",
    timestamp: "2024-10-15 08:45:00 UTC",
    description: "Scheduled PEP, sanctions, and adverse media screening completed with no matches.",
    actor: "System", actorType: "system",
  },
  {
    id: "se12", category: "case", title: "Case ID-3201442 Closed — No Suspicious Activity",
    timestamp: "2024-06-20 11:30:00 UTC",
    description: "Prior investigation into wire transfer patterns concluded. No suspicious activity found. Case closed with no action.",
    caseRef: "AML-2024-1205", actor: "Lisa Park", actorType: "investigator",
    details: ["Investigation duration: 12 days", "Disposition: No Suspicious Activity", "Wire transfers explained by legitimate business operations"],
  },
  {
    id: "se13", category: "alert", title: "Alert AML-2024-1205 Triggered",
    timestamp: "2024-06-08 07:00:00 UTC",
    description: "Wire transfer monitoring flagged 4 outbound wires to new counterparties in 30-day window.",
    actor: "System", actorType: "system",
  },
  {
    id: "se14", category: "case", title: "Case ID-3201442 Opened",
    timestamp: "2024-06-08 08:00:00 UTC",
    description: "Case created from wire transfer alert. Assigned to L1 queue.",
    caseRef: "AML-2024-1205", actor: "System", actorType: "system",
  },
  {
    id: "se15", category: "kyc", title: "Enhanced Due Diligence Completed",
    timestamp: "2024-02-12 14:00:00 UTC",
    description: "EDD triggered by account upgrade to business account. Source of funds verified. Risk rating set to Medium.",
    actor: "Compliance Team", actorType: "investigator",
    details: ["Trigger: Account type change (Personal → Business)", "Source of funds: Verified — salary + business revenue", "Risk rating: Low → Medium"],
  },
  {
    id: "se16", category: "account", title: "Account Upgraded to Business Account",
    timestamp: "2024-02-01 09:00:00 UTC",
    description: "Customer requested account upgrade from personal to business. New business entity: Kowalski Trading LLC.",
    actor: "Branch Staff", actorType: "investigator",
  },
  {
    id: "se17", category: "kyc", title: "Customer Onboarded — KYC Complete",
    timestamp: "2022-08-15 10:00:00 UTC",
    description: "New customer onboarded. Identity verified, initial risk assessment completed. Risk rating: Low.",
    actor: "System", actorType: "system",
    details: ["Account type: Personal Checking", "Identity verification: Passed", "Initial risk rating: Low", "PEP/Sanctions screening: Clear"],
  },
];

// Subject category icon
function SubjectCategoryIcon({ category }: { category: SubjectEventCategory }) {
  const config = SUBJECT_CATEGORY_CONFIG[category];
  return (
    <div className="rounded-full shrink-0 size-[32px] flex items-center justify-center" style={{ backgroundColor: config.bg, border: `2px solid ${config.color}` }}>
      {category === "alert" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1L13 12H1L7 1Z" stroke={config.color} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M7 5V8" stroke={config.color} strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="7" cy="10" r="0.7" fill={config.color} />
        </svg>
      )}
      {category === "case" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="2" y="3" width="10" height="9" rx="1.5" stroke={config.color} strokeWidth="1.2" />
          <path d="M5 3V2C5 1.45 5.45 1 6 1H8C8.55 1 9 1.45 9 2V3" stroke={config.color} strokeWidth="1.2" />
          <path d="M2 6H12" stroke={config.color} strokeWidth="1.2" />
        </svg>
      )}
      {category === "screening" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="6" cy="6" r="4" stroke={config.color} strokeWidth="1.2" />
          <path d="M9 9L13 13" stroke={config.color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}
      {category === "risk" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 10L5 5L8 7L12 2" stroke={config.color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 2H12V5" stroke={config.color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {category === "kyc" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M4.5 7L6.5 9L10 5" stroke={config.color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="1.5" y="2" width="11" height="10" rx="1.5" stroke={config.color} strokeWidth="1.2" />
        </svg>
      )}
      {category === "disclosure" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 2H11C11.55 2 12 2.45 12 3V11C12 11.55 11.55 12 11 12H3C2.45 12 2 11.55 2 11V3C2 2.45 2.45 2 3 2Z" stroke={config.color} strokeWidth="1.2" />
          <path d="M5 6H9M5 8.5H8" stroke={config.color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}
      {category === "account" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="5" r="2.5" stroke={config.color} strokeWidth="1.2" />
          <path d="M2.5 12.5C2.5 10 4.5 8 7 8C9.5 8 11.5 10 11.5 12.5" stroke={config.color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}
      {category === "watchlist" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 2C4 2 1.5 4.5 1 7C1.5 9.5 4 12 7 12C10 12 12.5 9.5 13 7C12.5 4.5 10 2 7 2Z" stroke={config.color} strokeWidth="1.2" />
          <circle cx="7" cy="7" r="2" stroke={config.color} strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
}

function SubjectEventRow({ event, isLast }: { event: SubjectEvent; isLast: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const catConfig = SUBJECT_CATEGORY_CONFIG[event.category];
  const actorConfig = ACTOR_TYPE_CONFIG[event.actorType];

  return (
    <div className="flex gap-[16px] items-stretch w-full">
      <div className="flex flex-col items-center shrink-0 w-[36px]">
        <SubjectCategoryIcon category={event.category} />
        {!isLast && <div className="bg-[#e7ecf1] flex-1 w-[2px] mt-[4px] min-h-[16px]" />}
      </div>
      <div className="flex-1 min-w-0 pb-[8px] mb-[8px]">
        <div
          className="rounded-[8px] border border-[#e7ecf1] bg-white p-[14px] cursor-pointer hover:border-[#d0d7de] transition-colors"
          onClick={() => event.details && setExpanded(!expanded)}
        >
          <div className="flex items-start justify-between gap-[12px] mb-[6px]">
            <div className="flex items-center gap-[8px] flex-1 min-w-0">
              <span className="px-[6px] py-[1px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[11px] leading-[16px] uppercase tracking-[0.5px] shrink-0" style={{ backgroundColor: catConfig.bg, color: catConfig.color }}>{catConfig.label}</span>
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] leading-[20px] truncate">{event.title}</p>
            </div>
            <div className="flex items-center gap-[8px] shrink-0">
              {event.caseRef && (
                <span className="bg-[#f0f4f8] px-[6px] py-[1px] rounded-[4px] font-['Inter',sans-serif] text-[11px] text-[#656c78] leading-[16px] whitespace-nowrap">{event.caseRef}</span>
              )}
              <div className="flex items-center gap-[4px]">
                <ClockIcon />
                <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] whitespace-nowrap">{event.timestamp}</span>
              </div>
              {event.details && <ChevronIcon direction={expanded ? "up" : "down"} color="#9ca3af" />}
            </div>
          </div>
          <div className="flex items-center gap-[6px] mb-[6px]">
            {event.actorType === "agent" ? (
              <div className="bg-gradient-to-r from-[#0074e8] to-[#a933fb] rounded-full shrink-0 size-[18px] flex items-center justify-center">
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M4.5 1L5.5 3.5L8 4.5L5.5 5.5L4.5 8L3.5 5.5L1 4.5L3.5 3.5L4.5 1Z" fill="white" /></svg>
              </div>
            ) : (
              <div className="rounded-full shrink-0 size-[18px] flex items-center justify-center" style={{ backgroundColor: actorConfig.bg, border: `1px solid ${actorConfig.border}` }}>
                <div className="size-[6px] rounded-full" style={{ backgroundColor: actorConfig.color }} />
              </div>
            )}
            <span className="px-[6px] py-[0px] rounded-[3px] font-['Inter',sans-serif] text-[12px] leading-[18px]" style={{ backgroundColor: actorConfig.bg, color: actorConfig.color, border: `1px solid ${actorConfig.border}` }}>{event.actor}</span>
          </div>
          <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] leading-[20px]">{event.description}</p>
          {expanded && event.details && (
            <div className="mt-[12px] pt-[12px] border-t border-[#f0f4f8]">
              <ul className="m-0 pl-[16px] flex flex-col gap-[4px]">
                {event.details.map((d, i) => (
                  <li key={i} className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[20px] list-disc">{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const ALL_SUBJECT_CATEGORIES: SubjectEventCategory[] = ["alert", "case", "screening", "risk", "kyc", "disclosure", "account", "watchlist"];

export function SubjectAuditTrailContent({ subject }: { subject: ActiveSubject | null }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Set<SubjectEventCategory>>(new Set());

  const handleCategoryToggle = (c: SubjectEventCategory) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
  };

  const filteredEvents = useMemo(() => {
    return SUBJECT_EVENTS.filter((ev) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matches = ev.title.toLowerCase().includes(q) || ev.actor.toLowerCase().includes(q) || ev.description.toLowerCase().includes(q) || ev.caseRef?.toLowerCase().includes(q) || ev.details?.some((d) => d.toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (selectedCategories.size > 0 && !selectedCategories.has(ev.category)) return false;
      return true;
    });
  }, [searchQuery, selectedCategories]);

  const casesCount = SUBJECT_EVENTS.filter((e) => e.category === "case" && e.title.includes("Opened")).length;
  const alertsCount = SUBJECT_EVENTS.filter((e) => e.category === "alert" && e.title.includes("Triggered")).length;
  const sarsCount = SUBJECT_EVENTS.filter((e) => e.title.includes("SAR Filed")).length;

  return (
    <div className="bg-[#f9fafb] min-h-full">
      <div className="px-[24px] py-[14px] bg-white border-b border-[#e7ecf1] sticky top-0 z-10">
        <div>
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Customer Audit Trail</p>
          <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] leading-[20px] mt-[2px]">{subject?.name || "Subject"} — Complete customer history across all cases, screenings, and risk events</p>
        </div>
        <div className="flex items-center gap-[24px] mt-[12px]">
          <div className="flex items-center gap-[6px]">
            <div className="size-[8px] rounded-full bg-[#dc2626]" />
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">Alerts:</span>
            <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">{alertsCount}</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <div className="size-[8px] rounded-full bg-[#0074e8]" />
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">Cases:</span>
            <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">{casesCount}</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <div className="size-[8px] rounded-full bg-[#d97706]" />
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">SARs Filed:</span>
            <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">{sarsCount}</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <div className="size-[8px] rounded-full bg-[#25282e]" />
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">Total Events:</span>
            <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">{SUBJECT_EVENTS.length}</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">Customer Since:</span>
            <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Aug 2022</span>
          </div>
        </div>
      </div>

      <div className="p-[24px]">
        <div className="flex flex-col gap-[12px] mb-[20px]">
          <div className="relative max-w-[500px]">
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search alerts, cases, screenings, risk changes..." className="w-full h-[40px] pl-[36px] pr-[16px] bg-[#f0f4f8] border border-[#e7ecf1] rounded-[6px] font-['Inter',sans-serif] text-[14px] text-[#25282e] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#0074e8] focus:ring-1 focus:ring-[#0074e8] focus:bg-white transition-colors" />
            <div className="absolute left-[10px] top-1/2 -translate-y-1/2"><SearchIcon color="#9ca3af" size={18} /></div>
          </div>
          <div className="flex items-center gap-[6px] flex-wrap">
            <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] mr-[4px]">Filter:</span>
            {ALL_SUBJECT_CATEGORIES.map((cat) => {
              const config = SUBJECT_CATEGORY_CONFIG[cat];
              const active = selectedCategories.has(cat);
              const count = SUBJECT_EVENTS.filter((e) => e.category === cat).length;
              return (
                <button key={cat} onClick={() => handleCategoryToggle(cat)} className="px-[8px] py-[3px] rounded-[4px] font-['Inter',sans-serif] text-[12px] leading-[16px] cursor-pointer border transition-all flex items-center gap-[4px]" style={active ? { backgroundColor: config.bg, color: config.color, borderColor: config.color } : { backgroundColor: "#f9fafb", color: "#9ca3af", borderColor: "#e7ecf1" }}>
                  {config.label} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
            {selectedCategories.size > 0 && (
              <button onClick={() => setSelectedCategories(new Set())} className="px-[6px] py-[3px] font-['Inter',sans-serif] text-[12px] text-[#0074e8] cursor-pointer bg-transparent border-none hover:underline">Clear</button>
            )}
          </div>
        </div>

        <p className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] leading-[16px] mb-[12px]">Showing {filteredEvents.length} of {SUBJECT_EVENTS.length} events</p>

        <div className="flex flex-col">
          {filteredEvents.map((ev, i) => (
            <SubjectEventRow key={ev.id} event={ev} isLast={i === filteredEvents.length - 1} />
          ))}
          {filteredEvents.length === 0 && (
            <div className="text-center py-[48px]">
              <p className="font-['Inter',sans-serif] text-[14px] text-[#9ca3af]">No events match your search or filters.</p>
              <button onClick={() => { setSearchQuery(""); setSelectedCategories(new Set()); }} className="mt-[8px] font-['Inter',sans-serif] text-[14px] text-[#0074e8] cursor-pointer bg-transparent border-none hover:underline">Clear all filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Investigation-level Event Log ───────────────────────────────────────────

interface AuditLogEntry {
  id: string;
  date: string;
  time: string;
  actor: string;
  actorType: ActorType;
  avatar?: string;
  action: string;
  outcome?: string;
  duration?: string;
  status: "completed" | "auto";
}

const AUDIT_LOG: AuditLogEntry[] = [
  { id: "al1", date: "Jan 15, 2025", time: "14:35", actor: "John Doe", actorType: "supervisor", avatar: imgAvatar3, action: "Closed case — SAR filed (SAR-2025-00412)", outcome: "SAR submitted to FinCEN", status: "completed" },
  { id: "al2", date: "Jan 15, 2025", time: "13:20", actor: "John Doe", actorType: "supervisor", avatar: imgAvatar3, action: "Approved SAR narrative (v3) and evidence board", outcome: "Case approved for closure", duration: "1h 14m", status: "completed" },
  { id: "al3", date: "Jan 15, 2025", time: "12:05", actor: "AI Agent — Narrative", actorType: "agent", action: "Regenerated SAR narrative (v3) with supervisor feedback", outcome: "Updated 3 transaction descriptions, added counterparty details", status: "auto" },
  { id: "al4", date: "Jan 15, 2025", time: "11:42", actor: "John Doe", actorType: "supervisor", avatar: imgAvatar3, action: "Requested narrative revision — more specific transaction descriptions", status: "completed" },
  { id: "al5", date: "Jan 12, 2025", time: "16:52", actor: "Marcus Webb", actorType: "investigator", avatar: imgAvatar5, action: "Completed L3 deep-dive analysis — escalated to supervisor", outcome: "Identified TBML typology, recommended SAR filing", duration: "6d 3h", status: "completed" },
  { id: "al6", date: "Jan 12, 2025", time: "16:50", actor: "Marcus Webb", actorType: "investigator", avatar: imgAvatar5, action: "Updated risk score: 78 → 82", outcome: "Confirmed TBML pattern across 4 counterparties", status: "completed" },
  { id: "al7", date: "Jan 09, 2025", time: "11:20", actor: "Marcus Webb", actorType: "investigator", avatar: imgAvatar5, action: "Added 15 items to evidence board", outcome: "3 SWIFT MT103, 4 bank statements, 5 transaction records, 3 KYC docs", status: "completed" },
  { id: "al8", date: "Jan 08, 2025", time: "09:15", actor: "AI Agent — Screening", actorType: "agent", action: "Completed PEP/Sanctions/Adverse media screening", outcome: "1 medium-risk adverse media match (securities investigation)", status: "auto" },
  { id: "al9", date: "Jan 06, 2025", time: "14:45", actor: "Sarah Chen", actorType: "investigator", avatar: imgAvatar4, action: "Completed L2 review — escalated to L3", outcome: "Found 3 additional structuring patterns, risk score 68 → 78", duration: "3d 2h", status: "completed" },
  { id: "al10", date: "Jan 06, 2025", time: "14:40", actor: "Sarah Chen", actorType: "investigator", avatar: imgAvatar4, action: "Assigned case to Marcus Webb (L3 queue)", status: "completed" },
  { id: "al11", date: "Jan 04, 2025", time: "10:30", actor: "AI Agent — Narrative", actorType: "agent", action: "Generated SAR narrative draft (v1)", outcome: "14 transactions described, 2 pattern visualisations included", status: "auto" },
  { id: "al12", date: "Jan 03, 2025", time: "16:45", actor: "AI Agent — Risk Engine", actorType: "agent", action: "Generated risk score: 68/100 (High)", outcome: "Cash intensity 32, Geographic risk 18, Behavioral anomaly 18", status: "auto" },
  { id: "al13", date: "Jan 03, 2025", time: "15:12", actor: "AI Agent — Data Gathering", actorType: "agent", action: "Completed data collection from 8 sources", outcome: "142 transactions, CRM profile, KYC docs, 3 TM alerts, 12 SWIFT records", status: "auto" },
  { id: "al14", date: "Jan 03, 2025", time: "14:00", actor: "System", actorType: "system", action: "Merged detection AML-2025-2891-B into case", outcome: "5 wire transfers ($87,000) added, agent re-analysis triggered", status: "auto" },
  { id: "al15", date: "Jan 03, 2025", time: "08:05", actor: "System", actorType: "system", action: "Assigned case to Sarah Chen (L2 queue)", outcome: "Round-robin assignment", status: "auto" },
  { id: "al16", date: "Jan 03, 2025", time: "08:00", actor: "System", actorType: "system", action: "Case created from alert AML-2025-2891", outcome: "Alert type: Unusual Cash Activity, Rule: Cash > $100K → L2", status: "auto" },
];

type LogFilterType = "all" | "investigators" | "agents" | "system";

export function InvestigationAuditTrailContent({ subject, investigation }: { subject: ActiveSubject | null; investigation: ActiveInvestigation | null }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<LogFilterType>("all");

  const filteredLog = useMemo(() => {
    return AUDIT_LOG.filter((entry) => {
      if (activeFilter === "investigators" && entry.actorType !== "investigator" && entry.actorType !== "supervisor") return false;
      if (activeFilter === "agents" && entry.actorType !== "agent") return false;
      if (activeFilter === "system" && entry.actorType !== "system") return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return entry.actor.toLowerCase().includes(q) || entry.action.toLowerCase().includes(q) || entry.outcome?.toLowerCase().includes(q) || entry.date.toLowerCase().includes(q);
      }
      return true;
    });
  }, [searchQuery, activeFilter]);

  const investigatorCount = AUDIT_LOG.filter((e) => e.actorType === "investigator" || e.actorType === "supervisor").length;
  const agentCount = AUDIT_LOG.filter((e) => e.actorType === "agent").length;
  const systemCount = AUDIT_LOG.filter((e) => e.actorType === "system").length;

  const filters: { id: LogFilterType; label: string; count: number }[] = [
    { id: "all", label: "All Activity", count: AUDIT_LOG.length },
    { id: "investigators", label: "Investigators", count: investigatorCount },
    { id: "agents", label: "AI Agents", count: agentCount },
    { id: "system", label: "System", count: systemCount },
  ];

  const grouped = useMemo(() => {
    const groups: { date: string; entries: AuditLogEntry[] }[] = [];
    let currentDate = "";
    for (const entry of filteredLog) {
      if (entry.date !== currentDate) {
        currentDate = entry.date;
        groups.push({ date: currentDate, entries: [entry] });
      } else {
        groups[groups.length - 1].entries.push(entry);
      }
    }
    return groups;
  }, [filteredLog]);

  return (
    <div className="bg-[#f9fafb] min-h-full">
      <div className="px-[24px] py-[14px] bg-white border-b border-[#e7ecf1] sticky top-0 z-10">
        <div>
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Event Log</p>
          <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] leading-[20px] mt-[2px]">{investigation?.name || "Investigation"} — {AUDIT_LOG.length} events logged</p>
        </div>
        <div className="flex items-center gap-[16px] mt-[14px]">
          <div className="relative flex-1 max-w-[360px]">
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search actions, investigators, agents..." className="w-full h-[36px] pl-[34px] pr-[12px] bg-[#f0f4f8] border border-[#e7ecf1] rounded-[6px] font-['Inter',sans-serif] text-[13px] text-[#25282e] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#0074e8] focus:ring-1 focus:ring-[#0074e8] focus:bg-white transition-colors" />
            <div className="absolute left-[10px] top-1/2 -translate-y-1/2"><SearchIcon color="#9ca3af" size={16} /></div>
          </div>
          <div className="flex items-center gap-[2px] bg-[#f0f4f8] rounded-[6px] p-[3px]">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-[12px] py-[5px] rounded-[4px] font-['Inter',sans-serif] text-[13px] leading-[18px] cursor-pointer border-none transition-all flex items-center gap-[5px] whitespace-nowrap ${activeFilter === f.id ? "bg-white text-[#25282e] shadow-sm" : "bg-transparent text-[#656c78] hover:text-[#25282e]"}`}
              >
                {f.id === "agents" && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1L6 3.5L8.5 4.5L6 5.5L5 8L4 5.5L1.5 4.5L4 3.5L5 1Z" fill={activeFilter === f.id ? "#005ac2" : "#9ca3af"} /></svg>
                )}
                {f.label}
                <span className={`text-[11px] ${activeFilter === f.id ? "text-[#005ac2]" : "text-[#9ca3af]"}`}>{f.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-[24px] py-[16px]">
        {grouped.length === 0 && (
          <div className="text-center py-[48px]">
            <p className="font-['Inter',sans-serif] text-[14px] text-[#9ca3af]">No events match your search.</p>
            <button onClick={() => { setSearchQuery(""); setActiveFilter("all"); }} className="mt-[8px] font-['Inter',sans-serif] text-[14px] text-[#0074e8] cursor-pointer bg-transparent border-none hover:underline">Clear filters</button>
          </div>
        )}

        {grouped.map((group) => (
          <div key={group.date} className="mb-[8px]">
            <div className="flex items-center gap-[12px] mb-[6px] mt-[4px]">
              <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#656c78] leading-[18px] uppercase tracking-[0.5px] whitespace-nowrap">{group.date}</span>
              <div className="flex-1 h-[1px] bg-[#e7ecf1]" />
            </div>
            <div className="flex flex-col">
              {group.entries.map((entry) => {
                const actorConfig = ACTOR_TYPE_CONFIG[entry.actorType];
                return (
                  <div key={entry.id} className="flex items-start gap-[12px] py-[10px] px-[12px] rounded-[6px] hover:bg-white hover:shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all border-b border-[#f0f4f8] last:border-b-0">
                    <span className="font-['Inter',sans-serif] text-[13px] text-[#9ca3af] leading-[20px] w-[46px] shrink-0 tabular-nums font-mono">{entry.time}</span>
                    <div className="shrink-0 mt-[2px]">
                      {entry.avatar ? (
                        <div className="relative rounded-full size-[24px]">
                          <img alt="" className="absolute inset-0 max-w-none object-cover rounded-full size-full" src={entry.avatar} />
                        </div>
                      ) : entry.actorType === "agent" ? (
                        <div className="bg-gradient-to-r from-[#0074e8] to-[#a933fb] rounded-full size-[24px] flex items-center justify-center">
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1L6.5 3.5L9 4.5L6.5 5.5L5.5 8L4.5 5.5L2 4.5L4.5 3.5L5.5 1Z" fill="white" /></svg>
                        </div>
                      ) : (
                        <div className="rounded-full size-[24px] flex items-center justify-center" style={{ backgroundColor: actorConfig.bg, border: `1px solid ${actorConfig.border}` }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="2.5" fill={actorConfig.color} /></svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-[8px] mb-[2px]">
                        <span className="px-[6px] py-[0px] rounded-[3px] font-['Inter',sans-serif] text-[12px] leading-[20px] shrink-0" style={{ backgroundColor: actorConfig.bg, color: actorConfig.color, border: `1px solid ${actorConfig.border}` }}>{entry.actor}</span>
                        {entry.duration && (
                          <span className="flex items-center gap-[3px] font-['Inter',sans-serif] text-[11px] text-[#9ca3af] leading-[16px]">
                            <DurationIcon />
                            {entry.duration}
                          </span>
                        )}
                      </div>
                      <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[20px]">{entry.action}</p>
                      {entry.outcome && (
                        <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] leading-[18px] mt-[2px]">{entry.outcome}</p>
                      )}
                    </div>
                    <div className="shrink-0 mt-[4px]">
                      {entry.status === "auto" ? (
                        <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] leading-[16px]">auto</span>
                      ) : (
                        <div className="size-[8px] rounded-full bg-[#059669] mt-[4px]" title="Completed" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
