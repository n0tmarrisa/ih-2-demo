import { useState } from "react";

interface ActiveSubject {
  id: string;
  name: string;
}

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

interface SubjectOverviewContentProps {
  subject: ActiveSubject | null;
  onOpenInvestigation?: (investigation: ActiveInvestigation, startView?: string) => void;
}

// Mock data for the evidence board
const aiSummary = {
  riskLevel: "Medium-High",
  riskColor: "#ea580c",
  confidence: "87%",
  lastUpdated: "2 hours ago",
  narrative: "Subject shows patterns consistent with layered structuring activity. Over the past 90 days, 23 transactions totaling $412,500 were routed through intermediary accounts before final disposition to high-risk jurisdictions. Multiple detection rules have fired, and the velocity of activity has increased 340% since August 2025. Identity verification has lapsed, and KYC review is overdue.",
  keyRisks: [
    "Transaction structuring below reporting thresholds — 31 wires under $5,000",
    "High-risk jurisdiction exposure: 68% of outbound funds to Uganda, Cayman Islands",
    "Identity verification expired — re-verification required",
    "Rapid account activity increase: 340% velocity change over 90 days",
    "Counterparty flagged on money mule watchlist (Samuel Okello — 2 prior cases)",
  ],
  mitigatingFactors: [
    "No adverse media or negative press identified",
    "Sanctions screening clear across OFAC, UN, EU lists",
    "Customer has been cooperative with branch staff",
  ],
};

const detectionHighlights = [
  { id: "DET-001", rule: "Rule 23: Cross-Border Structuring", confidence: 98, severity: "critical" as const, amount: "$56,250", date: "Jan 24, 2026" },
  { id: "DET-002", rule: "Rule 11: Pass-Through Behaviour", confidence: 91, severity: "critical" as const, amount: "$89,500", date: "Jan 18, 2026" },
  { id: "DET-003", rule: "Rule 14: Network Coordination", confidence: 94, severity: "high" as const, amount: "$245,000", date: "Jan 12, 2026" },
  { id: "DET-004", rule: "Rule 18: Repeat Beneficiary", confidence: 89, severity: "high" as const, amount: "$67,500", date: "Dec 28, 2025" },
  { id: "DET-005", rule: "Rule 07: Rapid Fund Movement", confidence: 76, severity: "medium" as const, amount: "$28,500", date: "Nov 27, 2025" },
];

const activityTimeline = [
  { time: "Today, 10:32 AM", event: "AI risk assessment updated", detail: "Risk level elevated from Medium to Medium-High", type: "ai" as const },
  { time: "Yesterday", event: "New detection triggered", detail: "Rule 23: Cross-Border Structuring (98%)", type: "detection" as const },
  { time: "Mar 10, 2026", event: "KYC review deadline passed", detail: "Automated alert generated — review overdue", type: "compliance" as const },
  { time: "Feb 15, 2026", event: "Sanctions screening completed", detail: "All clear — OFAC, UN, EU, UK HMT", type: "screening" as const },
  { time: "Jan 24, 2026", event: "Wire transfer flagged", detail: "$56,250 to Uganda via intermediary", type: "transaction" as const },
  { time: "Jan 18, 2026", event: "Pass-through pattern identified", detail: "Avg deposit-to-wire: 1.7 days", type: "detection" as const },
  { time: "Aug 1, 2025", event: "Risk rating changed", detail: "Low → Medium (detection activity)", type: "risk" as const },
];

const riskSnapshot = {
  overallScore: 78,
  scoreColor: "#dc2626",
  categories: [
    { label: "Transaction Risk", score: 85, color: "#dc2626" },
    { label: "Jurisdiction Risk", score: 72, color: "#ea580c" },
    { label: "Behavioral Risk", score: 68, color: "#ea580c" },
    { label: "Compliance Risk", score: 55, color: "#f59e0b" },
    { label: "Customer Risk", score: 40, color: "#f59e0b" },
  ],
};

const transactionSummary = {
  total: "$412,500",
  period: "Last 90 days",
  stats: [
    { label: "Inbound", value: "$312,500", detail: "47 transactions" },
    { label: "Outbound", value: "$289,200", detail: "31 wires" },
    { label: "Avg Transaction", value: "$5,288", detail: "78 total" },
    { label: "Peak Month", value: "$145,000", detail: "December 2025" },
  ],
  jurisdictions: [
    { name: "Uganda", percent: 42, color: "#dc2626" },
    { name: "Cayman Islands", percent: 26, color: "#ea580c" },
    { name: "Domestic (US)", percent: 22, color: "#0074e8" },
    { name: "Other", percent: 10, color: "#9ca3af" },
  ],
};

const investigations = {
  active: [
    { id: "#4821", name: "Wire Fraud Ring", items: 2, status: "In Progress" as const },
    { id: "#7732", name: "Structuring Case", items: 1, status: "In Progress" as const },
    { id: "#8812", name: "Crypto Layering", items: 0, status: "Pending" as const },
  ],
  closed: 2,
  sarsFiled: 0,
};

// --- Sub-components ---

function SeverityBadge({ severity }: { severity: "critical" | "high" | "medium" | "low" }) {
  const config = {
    critical: { bg: "bg-[#fff2f0]", text: "text-[#dc2626]", label: "Critical" },
    high: { bg: "bg-[#fff7ed]", text: "text-[#ea580c]", label: "High" },
    medium: { bg: "bg-[#fffce6]", text: "text-[#b45309]", label: "Medium" },
    low: { bg: "bg-[#f0fdf4]", text: "text-[#16a34a]", label: "Low" },
  };
  const c = config[severity];
  return (
    <span className={`${c.bg} ${c.text} font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[2px] rounded-[4px]`}>
      {c.label}
    </span>
  );
}

function TimelineDot({ type }: { type: string }) {
  const colors: Record<string, string> = {
    ai: "#7c3aed",
    detection: "#dc2626",
    compliance: "#f59e0b",
    screening: "#22c55e",
    transaction: "#0074e8",
    risk: "#ea580c",
  };
  return <div className="size-[8px] rounded-full shrink-0 mt-[5px]" style={{ backgroundColor: colors[type] || "#9ca3af" }} />;
}

export function SubjectOverviewContent({ subject, onOpenInvestigation }: SubjectOverviewContentProps) {
  const [investigationsExpanded, setInvestigationsExpanded] = useState(true);
  const name = subject?.name || "Subject";

  return (
    <div className="bg-[#f0f4f8] flex flex-col h-full">
      <div className="flex-1 overflow-auto p-[24px] pb-[16px]">
        {/* AI Intelligence Summary */}
        <div
          className="rounded-[8px] p-[20px] mb-[16px] relative"
          style={{
            backgroundImage: "linear-gradient(165deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)",
          }}
        >
          <div className="absolute border border-[#e7ecf1] inset-0 pointer-events-none rounded-[8px]" />
          <div className="flex items-start gap-[12px] mb-[12px]">
            <svg className="shrink-0 mt-[2px]" width="22" height="22" viewBox="0 0 22 22" fill="none">
              <defs>
                <linearGradient id="aiGradOverview" x1="0" x2="22" y1="0" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0074E8" />
                  <stop offset="1" stopColor="#A933FB" />
                </linearGradient>
              </defs>
              <path d="M10.18 11.82L16 14L10.18 16.18L8 22L5.82 16.18L0 14L5.82 11.82L8 6L10.18 11.82ZM18.36 3.64L22 5L18.36 6.36L17 10L15.64 6.36L12 5L15.64 3.64L17 0L18.36 3.64Z" fill="url(#aiGradOverview)" transform="translate(0,0) scale(0.9)" />
            </svg>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-[8px]">
                <p className="font-['Inter',sans-serif] font-bold text-[16px] text-[#25282e]">
                  AI Intelligence Summary
                </p>
                <div className="flex items-center gap-[12px]">
                  <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">
                    Confidence: {aiSummary.confidence} · Updated {aiSummary.lastUpdated}
                  </span>
                  <div className="flex items-center gap-[4px]">
                    <span className="size-[8px] rounded-full" style={{ backgroundColor: aiSummary.riskColor }} />
                    <span className="font-['Inter',sans-serif] font-semibold text-[13px]" style={{ color: aiSummary.riskColor }}>
                      {aiSummary.riskLevel}
                    </span>
                  </div>
                </div>
              </div>
              <p className="font-['Inter',sans-serif] text-[13px] leading-[20px] text-[#25282e] mb-[12px]">
                {aiSummary.narrative}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[12px]">
            {/* Key Risks */}
            <div className="bg-white/70 rounded-[6px] p-[12px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#dc2626] mb-[6px]">KEY RISKS</p>
              <ul className="list-none p-0 m-0 flex flex-col gap-[4px]">
                {aiSummary.keyRisks.map((risk, i) => (
                  <li key={i} className="flex items-start gap-[6px]">
                    <span className="size-[5px] rounded-full bg-[#dc2626] shrink-0 mt-[6px]" />
                    <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e] leading-[17px]">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Mitigating Factors */}
            <div className="bg-white/70 rounded-[6px] p-[12px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#22c55e] mb-[6px]">MITIGATING FACTORS</p>
              <ul className="list-none p-0 m-0 flex flex-col gap-[4px]">
                {aiSummary.mitigatingFactors.map((factor, i) => (
                  <li key={i} className="flex items-start gap-[6px]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 mt-[3px]">
                      <path d="M2 6l3 3 5-5" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e] leading-[17px]">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Three-column dashboard */}
        <div className="grid grid-cols-3 gap-[16px] mb-[16px]">
          {/* Risk Snapshot */}
          <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px]">
            <div className="flex items-center justify-between mb-[16px]">
              <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">Risk Snapshot</span>
              <div className="flex items-center gap-[6px]">
                <span className="font-['Inter',sans-serif] font-bold text-[24px]" style={{ color: riskSnapshot.scoreColor }}>
                  {riskSnapshot.overallScore}
                </span>
                <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">/ 100</span>
              </div>
            </div>
            <div className="flex flex-col gap-[10px]">
              {riskSnapshot.categories.map((cat) => (
                <div key={cat.label}>
                  <div className="flex items-center justify-between mb-[3px]">
                    <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">{cat.label}</span>
                    <span className="font-['Inter',sans-serif] font-semibold text-[11px]" style={{ color: cat.color }}>{cat.score}</span>
                  </div>
                  <div className="h-[4px] bg-[#f0f4f8] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${cat.score}%`, backgroundColor: cat.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction Summary */}
          <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px]">
            <div className="flex items-center justify-between mb-[12px]">
              <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">Transaction Summary</span>
              <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">{transactionSummary.period}</span>
            </div>
            <p className="font-['Inter',sans-serif] font-bold text-[22px] text-[#25282e] mb-[12px]">{transactionSummary.total}</p>
            <div className="grid grid-cols-2 gap-[8px] mb-[16px]">
              {transactionSummary.stats.map((stat) => (
                <div key={stat.label} className="bg-[#f9fafb] rounded-[4px] p-[8px]">
                  <p className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{stat.label}</p>
                  <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">{stat.value}</p>
                  <p className="font-['Inter',sans-serif] text-[10px] text-[#656c78]">{stat.detail}</p>
                </div>
              ))}
            </div>
            <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[6px]">Jurisdiction Exposure</p>
            <div className="flex flex-col gap-[4px]">
              {transactionSummary.jurisdictions.map((j) => (
                <div key={j.name} className="flex items-center gap-[8px]">
                  <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78] w-[80px] shrink-0">{j.name}</span>
                  <div className="flex-1 h-[6px] bg-[#f0f4f8] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${j.percent}%`, backgroundColor: j.color }} />
                  </div>
                  <span className="font-['Inter',sans-serif] text-[11px] font-semibold text-[#25282e] w-[28px] text-right">{j.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px]">
            <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] block mb-[12px]">Recent Activity</span>
            <div className="flex flex-col gap-[12px]">
              {activityTimeline.map((item, i) => (
                <div key={i} className="flex items-start gap-[8px]">
                  <TimelineDot type={item.type} />
                  <div className="flex-1 min-w-0">
                    <p className="font-['Inter',sans-serif] text-[12px] text-[#25282e] font-semibold leading-[16px]">{item.event}</p>
                    <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78] leading-[15px]">{item.detail}</p>
                    <p className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detection Highlights */}
        <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px] mb-[16px]">
          <div className="flex items-center justify-between mb-[12px]">
            <div className="flex items-center gap-[8px]">
              <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">Detection Highlights</span>
              <span className="bg-[#dc2626] text-white font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[1px] rounded-full">
                {detectionHighlights.length}
              </span>
            </div>
            <span className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] cursor-pointer hover:underline">View All in Detection Inbox</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#f9fafb]">
                  <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Detection</span></th>
                  <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Rule</span></th>
                  <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Confidence</span></th>
                  <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Severity</span></th>
                  <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Amount</span></th>
                  <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Date</span></th>
                </tr>
              </thead>
              <tbody>
                {detectionHighlights.map((det) => (
                  <tr key={det.id} className="border-t border-[#e7ecf1] hover:bg-[#f9fafb] transition-colors">
                    <td className="px-[12px] py-[8px]">
                      <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#0074e8]">{det.id}</span>
                    </td>
                    <td className="px-[12px] py-[8px]">
                      <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e]">{det.rule}</span>
                    </td>
                    <td className="px-[12px] py-[8px]">
                      <div className="flex items-center gap-[6px]">
                        <div className="w-[40px] h-[4px] bg-[#f0f4f8] rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-[#0074e8]" style={{ width: `${det.confidence}%` }} />
                        </div>
                        <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">{det.confidence}%</span>
                      </div>
                    </td>
                    <td className="px-[12px] py-[8px]">
                      <SeverityBadge severity={det.severity} />
                    </td>
                    <td className="px-[12px] py-[8px]">
                      <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{det.amount}</span>
                    </td>
                    <td className="px-[12px] py-[8px]">
                      <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">{det.date}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Investigations Console */}
      <div className="border-t border-[#e7ecf1] bg-white shrink-0">
        <button
          onClick={() => setInvestigationsExpanded(!investigationsExpanded)}
          className="w-full flex items-center gap-[8px] px-[24px] py-[10px] cursor-pointer bg-transparent border-none"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d={investigationsExpanded ? "M4 9l3-3 3 3" : "M4 5l3 3 3-3"} stroke="#25282e" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="1" width="14" height="14" rx="2" stroke="#25282e" strokeWidth="1.2" />
            <path d="M1 6h14" stroke="#25282e" strokeWidth="1.2" />
          </svg>
          <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Active Investigations</span>
          <span className="bg-[#0074e8] text-white font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[1px] rounded-full">
            {investigations.active.length}
          </span>
          <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] ml-[4px]">
            · {investigations.closed} closed · {investigations.sarsFiled} SARs filed
          </span>
        </button>

        {investigationsExpanded && (
          <div className="px-[24px] pb-[16px]">
            <div className="flex gap-[12px]">
              {investigations.active.map((inv) => (
                <button
                  key={inv.id}
                  onClick={() => onOpenInvestigation?.({ id: inv.id, name: inv.name, subject: subject?.name || "" }, "risk")}
                  className="bg-white border border-[#e7ecf1] rounded-[6px] p-[12px] min-w-[160px] flex-1 cursor-pointer hover:border-[#0074e8] hover:shadow-sm transition-all text-left"
                >
                  <div className="flex items-center justify-between mb-[4px]">
                    <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{inv.name}</span>
                    <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{inv.id}</span>
                  </div>
                  <div className="flex items-center gap-[8px]">
                    <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">{inv.items} detection{inv.items !== 1 ? "s" : ""}</span>
                    <span className={`font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[1px] rounded-[4px] ${
                      inv.status === "In Progress" ? "bg-[#e6f7ff] text-[#0074e8]" : "bg-[#f0f4f8] text-[#656c78]"
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                </button>
              ))}
              {/* New Investigation */}
              <div className="bg-[#f9fafb] border border-dashed border-[#d0d7de] rounded-[6px] p-[12px] min-w-[120px] flex flex-col items-center justify-center gap-[4px] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4v12M4 10h12" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">New</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
