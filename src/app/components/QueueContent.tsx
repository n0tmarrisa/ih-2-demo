import { useState } from "react";
import svgPaths from "../../imports/svg-ib4v8vqrd1";
import svgExpPaths from "../../imports/svg-53wd3tjqad";

type FilterTab = "all" | "inReview" | "completed";

interface ExpandedData {
  agentTitle: string;
  agentDescription: string;
  subjectCards?: { name: string; id: string; detail: string }[];
  coordinationEvidence?: string[][];
  showApproveButtons?: boolean;
  findingsTitle: string;
  findingsSubtitle: string;
  findings: string[];
  findingsSeverity: "critical" | "warning" | "info";
  transactionSummary: { label: string; value: string }[];
  detectionAlerts: { rule: string; detail: string }[];
  aiAssessment: {
    recommendation: string;
    recommendationColor: string;
    details: { label: string; value: string }[];
  };
}

interface Investigation {
  id: string;
  status: "OPEN" | "INPUT NEEDED";
  statusColor: "red" | "amber";
  subject: string;
  hasAIBadge?: boolean;
  domain: string;
  type: string;
  riskScore: number;
  riskColor: string;
  aiRecommendation: "FILE SAR" | "NOT SUSPICIOUS";
  aiRecStyle: "red" | "green";
  createdOn: string;
  createdTime: string;
  quickActions: ("agentChat" | "evidenceBoard" | "reviewNarrative")[];
  expanded: ExpandedData;
}

const investigations: Investigation[] = [
  {
    id: "INV-001",
    status: "OPEN",
    statusColor: "red",
    subject: "Williams & Torres",
    hasAIBadge: true,
    domain: "TM",
    type: "Structuring",
    riskScore: 90,
    riskColor: "#dc2626",
    aiRecommendation: "FILE SAR",
    aiRecStyle: "red",
    createdOn: "Nov 18,",
    createdTime: "09:44 AM",
    quickActions: ["agentChat", "evidenceBoard", "reviewNarrative"],
    expanded: {
      agentTitle: "Sensa Investigation Agent Auto-Created Case",
      agentDescription:
        "Agent detected coordinated activity and automatically grouped these subjects for more efficient investigation:",
      subjectCards: [
        { name: "Jennifer Torres", id: "CUS-2025-10221", detail: "15 wires \u2022 $56,250" },
        { name: "Marcus Williams", id: "CUS-2025-10184", detail: "16 wires \u2022 $59,450" },
      ],
      coordinationEvidence: [
        ["Same-day activation: Nov 29, 2025", "Identical beneficiary (Uganda)"],
        ["Statistical correlation: p < 0.001", "Parallel structuring (31 wires < $5K)"],
      ],
      showApproveButtons: true,
      findingsTitle: "CRITICAL FINDINGS",
      findingsSubtitle: "Unable to determine",
      findings: [
        "Same-day activation (Nov 29, 2025) \u2014 statistical probability p < 0.001",
        "100% structuring rate: 31 wires, all below $5,000 threshold",
        "Beneficiary Samuel Okello flagged on money mule watchlist (2 prior cases)",
        "No legitimate source of funds ($116.2K cash, zero payroll deposits)",
        "Rapid pass-through velocity: 1.7 days average (deposit \u2192 wire)",
        "Income mismatch: $115.7K transferred vs. $70K combined annual salary",
      ],
      findingsSeverity: "critical",
      transactionSummary: [
        { label: "$115,700", value: "across 31 wires" },
        { label: "Period:", value: "Nov 29, 2025 - Jan 24, 2026" },
        { label: "Destination:", value: "Kampala, Uganda (100%)" },
        { label: "Beneficiary:", value: "Samuel Okello" },
        { label: "Structuring:", value: "31/31 wires < $5K" },
      ],
      detectionAlerts: [
        { rule: "Rule 23:", detail: "Cross-Border Structuring (98%)" },
        { rule: "Rule 11:", detail: "Pass-Through Behaviour (91%)" },
        { rule: "Rule 18:", detail: "Repeat Beneficiary (89%)" },
        { rule: "Rule 14:", detail: "Network Coordination (94%)" },
      ],
      aiAssessment: {
        recommendation: "File SAR (94% confidence)",
        recommendationColor: "#008933",
        details: [
          { label: "Typology:", value: "Money mule network" },
          { label: "Time saved:", value: "~18 hours" },
        ],
      },
    },
  },
  {
    id: "INV-002",
    status: "OPEN",
    statusColor: "red",
    subject: "John Rolands",
    domain: "TM",
    type: "Layering",
    riskScore: 80,
    riskColor: "#dc2626",
    aiRecommendation: "FILE SAR",
    aiRecStyle: "red",
    createdOn: "Nov 18,",
    createdTime: "09:44 AM",
    quickActions: ["agentChat", "evidenceBoard", "reviewNarrative"],
    expanded: {
      agentTitle: "Layering Activity Detected",
      agentDescription:
        "Multiple rapid transfers between accounts designed to obscure the origin of funds. Pattern consistent with classic layering technique:",
      findingsTitle: "CRITICAL FINDINGS",
      findingsSubtitle: "Recommend escalation",
      findings: [
        "12 inter-account transfers within 48 hours totaling $243,800",
        "Funds routed through 4 intermediary shell company accounts",
        "Final destination: offshore brokerage account in Cayman Islands",
        "Customer occupation (retail clerk) inconsistent with transaction volume",
        "No prior international transaction history before Nov 2025",
      ],
      findingsSeverity: "critical",
      transactionSummary: [
        { label: "$243,800", value: "across 12 transfers" },
        { label: "Period:", value: "Dec 1, 2025 - Dec 3, 2025" },
        { label: "Destination:", value: "Grand Cayman (83%), Panama (17%)" },
        { label: "Intermediaries:", value: "4 shell companies identified" },
        { label: "Avg transfer:", value: "$20,317 per transaction" },
      ],
      detectionAlerts: [
        { rule: "Rule 07:", detail: "Rapid Fund Movement (96%)" },
        { rule: "Rule 15:", detail: "Shell Company Involvement (93%)" },
        { rule: "Rule 22:", detail: "Offshore Destination (91%)" },
        { rule: "Rule 09:", detail: "Income Mismatch (88%)" },
      ],
      aiAssessment: {
        recommendation: "File SAR (91% confidence)",
        recommendationColor: "#008933",
        details: [
          { label: "Typology:", value: "Classic layering scheme" },
          { label: "Time saved:", value: "~14 hours" },
        ],
      },
    },
  },
  {
    id: "INV-003",
    status: "OPEN",
    statusColor: "red",
    subject: "David Kowalski",
    domain: "TM",
    type: "TBML",
    riskScore: 78,
    riskColor: "#dc2626",
    aiRecommendation: "FILE SAR",
    aiRecStyle: "red",
    createdOn: "Nov 18,",
    createdTime: "09:44 AM",
    quickActions: ["agentChat", "evidenceBoard", "reviewNarrative"],
    expanded: {
      agentTitle: "Trade-Based Money Laundering Detected",
      agentDescription:
        "Suspicious trade invoicing patterns identified. Over/under-invoicing of imported goods strongly suggests TBML activity:",
      findingsTitle: "CRITICAL FINDINGS",
      findingsSubtitle: "High confidence TBML",
      findings: [
        "Invoice prices 340% above fair market value for electronic components",
        "Counterparty Shenzhen Bright Electronics on OFAC advisory list",
        "Goods never cleared through customs at declared port of entry",
        "Circular payment pattern: funds return via third-party trade credit",
        "7 invoices in 30 days, all just below $50K reporting threshold",
      ],
      findingsSeverity: "critical",
      transactionSummary: [
        { label: "$328,500", value: "across 7 trade invoices" },
        { label: "Period:", value: "Oct 15, 2025 - Nov 14, 2025" },
        { label: "Counterparty:", value: "Shenzhen Bright Electronics" },
        { label: "Over-invoice:", value: "~$245K above FMV" },
        { label: "Pattern:", value: "All invoices < $50K" },
      ],
      detectionAlerts: [
        { rule: "Rule 31:", detail: "Trade Over-Invoicing (97%)" },
        { rule: "Rule 28:", detail: "OFAC Advisory Match (95%)" },
        { rule: "Rule 19:", detail: "Customs Discrepancy (92%)" },
        { rule: "Rule 12:", detail: "Circular Payment Flow (90%)" },
      ],
      aiAssessment: {
        recommendation: "File SAR (89% confidence)",
        recommendationColor: "#008933",
        details: [
          { label: "Typology:", value: "Trade-based money laundering" },
          { label: "Time saved:", value: "~16 hours" },
        ],
      },
    },
  },
  {
    id: "INV-004",
    status: "OPEN",
    statusColor: "amber",
    subject: "Patricia Okonkwo",
    domain: "TM",
    type: "Velocity",
    riskScore: 25,
    riskColor: "#a46a00",
    aiRecommendation: "NOT SUSPICIOUS",
    aiRecStyle: "green",
    createdOn: "Nov 18,",
    createdTime: "09:44 AM",
    quickActions: ["agentChat", "evidenceBoard"],
    expanded: {
      agentTitle: "Velocity Alert - Likely Legitimate",
      agentDescription:
        "Unusual transaction velocity detected but context suggests legitimate business activity. Customer recently started an e-commerce business:",
      findingsTitle: "LOW RISK FINDINGS",
      findingsSubtitle: "Likely legitimate activity",
      findings: [
        "Transaction volume increased 4x in November vs. prior 6-month average",
        "All deposits match verified Stripe and PayPal merchant payouts",
        "Business registration confirmed: Okonkwo Designs LLC (Aug 2025)",
        "Customer proactively provided business documentation to branch",
        "No adverse media or watchlist matches",
      ],
      findingsSeverity: "info",
      transactionSummary: [
        { label: "$18,400", value: "across 47 deposits" },
        { label: "Period:", value: "Nov 1, 2025 - Nov 30, 2025" },
        { label: "Sources:", value: "Stripe (62%), PayPal (38%)" },
        { label: "Avg deposit:", value: "$391 per transaction" },
        { label: "Pattern:", value: "Consistent with e-commerce" },
      ],
      detectionAlerts: [
        { rule: "Rule 05:", detail: "Transaction Velocity Spike (72%)" },
        { rule: "Rule 03:", detail: "New Account Activity (45%)" },
      ],
      aiAssessment: {
        recommendation: "Not Suspicious (87% confidence)",
        recommendationColor: "#006529",
        details: [
          { label: "Typology:", value: "Legitimate business growth" },
          { label: "Time saved:", value: "~4 hours" },
        ],
      },
    },
  },
  {
    id: "INV-005",
    status: "INPUT NEEDED",
    statusColor: "amber",
    subject: "Marcus Chen",
    domain: "TM",
    type: "Unusual",
    riskScore: 25,
    riskColor: "#a46a00",
    aiRecommendation: "NOT SUSPICIOUS",
    aiRecStyle: "green",
    createdOn: "Nov 18,",
    createdTime: "09:44 AM",
    quickActions: ["agentChat"],
    expanded: {
      agentTitle: "Unusual Activity - Pending Customer Response",
      agentDescription:
        "Pattern of large cash deposits followed by international wires requires additional context. Customer outreach initiated but awaiting response:",
      findingsTitle: "PENDING FINDINGS",
      findingsSubtitle: "Awaiting customer documentation",
      findings: [
        "3 cash deposits of $9,500 each within 5 business days",
        "Subsequent wire to Hong Kong-based import company",
        "Customer claims family support payments - documentation requested",
        "No prior cash deposit history in 2-year account relationship",
        "Branch manager notes: customer cooperative, promised documents by Dec 5",
      ],
      findingsSeverity: "warning",
      transactionSummary: [
        { label: "$28,500", value: "across 3 cash deposits + 1 wire" },
        { label: "Period:", value: "Nov 20, 2025 - Nov 27, 2025" },
        { label: "Destination:", value: "Hong Kong (100%)" },
        { label: "Beneficiary:", value: "Chen Family Trading Co." },
        { label: "Cash ratio:", value: "100% cash-funded" },
      ],
      detectionAlerts: [
        { rule: "Rule 04:", detail: "Cash Deposit Clustering (76%)" },
        { rule: "Rule 23:", detail: "Cross-Border Wire (68%)" },
        { rule: "Rule 06:", detail: "New Pattern Deviation (55%)" },
      ],
      aiAssessment: {
        recommendation: "Not Suspicious (62% confidence)",
        recommendationColor: "#a46a00",
        details: [
          { label: "Typology:", value: "Possible family remittance" },
          { label: "Time saved:", value: "~6 hours" },
        ],
      },
    },
  },
];

const actionLabels: Record<string, string> = {
  agentChat: "Agent Chat",
  evidenceBoard: "Evidence Board",
  reviewNarrative: "Review Narrative",
};

// --- SVG Icon Helpers ---

function AISparkleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg className="shrink-0" width={size} height={size} viewBox="0 0 20 20" fill="none">
      <defs>
        <linearGradient id="aiGradQueue" x1="0" x2="18.334" y1="9.167" y2="9.167" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0074E8" />
          <stop offset="1" stopColor="#A933FB" />
        </linearGradient>
      </defs>
      <path d={svgPaths.p1b270880} fill="url(#aiGradQueue)" transform="translate(1,1)" />
    </svg>
  );
}

function AISparkleIconLarge() {
  return (
    <svg className="shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="aiGradQueueLg" x1="0" x2="22" y1="0" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0074E8" />
          <stop offset="1" stopColor="#A933FB" />
        </linearGradient>
      </defs>
      <path d={svgExpPaths.p3ed94500} fill="url(#aiGradQueueLg)" transform="translate(1,1) scale(0.91)" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <div className="bg-[#f0f4f8] rounded-[4px] size-[32px] flex items-center justify-center shrink-0">
      <svg width="17" height="15" viewBox="0 0 17 15" fill="none">
        <path d={svgPaths.pb162600} fill="#0074E8" />
        <path d={svgPaths.p3cf71240} fill="#0074E8" />
        <path d={svgPaths.p1f0a8580} fill="#0074E8" />
        <path d={svgPaths.p1843b70} fill="#0074E8" />
      </svg>
    </div>
  );
}

function WarningIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13.3333 13.3333" fill="none" className="shrink-0">
      <path d={svgPaths.p1b8dbe00} fill="#895400" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="9" viewBox="0 0 11.7267 8.94" fill="none" className="shrink-0">
      <path d={svgExpPaths.p13a00480} fill="#008933" />
    </svg>
  );
}

function WarningTriangleIcon() {
  return (
    <svg width="18" height="16" viewBox="0 0 17.5 15.4736" fill="none" className="shrink-0">
      <path d={svgExpPaths.p3b8d8f00} fill="#B5161B" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
      <circle cx="9" cy="9" r="8" stroke="#a46a00" strokeWidth="1.5" />
      <rect x="8.25" y="7.5" width="1.5" height="5" rx="0.75" fill="#a46a00" />
      <circle cx="9" cy="5.5" r="0.9" fill="#a46a00" />
    </svg>
  );
}

function ChevronRight({ rotated }: { rotated?: boolean }) {
  return (
    <div className={`transition-transform duration-200 ${rotated ? "rotate-90" : ""}`}>
      <svg width="8" height="12" viewBox="0 0 7.41 12" fill="none">
        <path d={svgPaths.p25284240} fill="#656C78" />
      </svg>
    </div>
  );
}

// --- Generic Expanded Row ---

function ExpandedRow({ data }: { data: ExpandedData }) {
  const severityConfig = {
    critical: {
      bg: "bg-[#fff2f0]",
      border: "border-[#b5161b]",
      bar: "bg-[#b5161b]",
      textColor: "text-[#b5161b]",
      icon: <WarningTriangleIcon />,
    },
    warning: {
      bg: "bg-[#fffce6]",
      border: "border-[#a46a00]",
      bar: "bg-[#a46a00]",
      textColor: "text-[#a46a00]",
      icon: <InfoIcon />,
    },
    info: {
      bg: "bg-[#e6f7ff]",
      border: "border-[#0074e8]",
      bar: "bg-[#0074e8]",
      textColor: "text-[#0074e8]",
      icon: <InfoIcon />,
    },
  };

  const sev = severityConfig[data.findingsSeverity];

  return (
    <tr>
      <td colSpan={10} className="p-0">
        <div className="py-[24px] px-[48px] flex flex-col gap-[16px]">
          {/* Agent Card */}
          <div
            className="rounded-[3px] p-[16px] flex flex-col gap-[16px] relative"
            style={{
              backgroundImage:
                "linear-gradient(165deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)",
            }}
          >
            <div className="flex flex-col gap-[8px]">
              <p className="font-['Inter',sans-serif] font-bold text-[14px] leading-[21px] text-[#25282e]">
                {data.agentTitle}
              </p>
              <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e]">
                {data.agentDescription}
              </p>
            </div>

            {/* Subject Cards (only for grouped cases) */}
            {data.subjectCards && (
              <div className="flex gap-[16px]">
                {data.subjectCards.map((card) => (
                  <div
                    key={card.id}
                    className="flex-1 bg-white rounded-[6px] border border-[#d0d7de] px-[16px] py-[12px]"
                  >
                    <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#656c78]">
                      {card.name}
                    </p>
                    <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78] mt-[4px]">
                      {card.id} &bull; {card.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Coordination Evidence */}
            {data.coordinationEvidence && (
              <div className="bg-white rounded-[6px] border border-[#d0d7de] px-[16px] py-[16px]">
                <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#656c78] mb-[4px]">
                  COORDINATION EVIDENCE:
                </p>
                <div className="flex gap-[4px] flex-wrap">
                  {data.coordinationEvidence.map((col, ci) => (
                    <div key={ci} className="w-[238px] flex flex-col gap-[4px]">
                      {col.map((item, ii) => (
                        <div key={ii} className="flex items-center gap-[4px]">
                          <CheckIcon />
                          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Approve / Keep Separate Buttons */}
            {data.showApproveButtons && (
              <div className="flex gap-[16px]">
                <button className="bg-[#0074e8] h-[32px] px-[16px] py-[7px] rounded-[3px] font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-white cursor-pointer border-none hover:bg-[#005bb5] transition-colors">
                  Approve
                </button>
                <button className="bg-white h-[32px] px-[16px] py-[7px] rounded-[3px] font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#0074e8] cursor-pointer border border-[#0074e8] hover:bg-[#e6f7ff] transition-colors">
                  Keep Separate
                </button>
              </div>
            )}
          </div>

          {/* Findings Card */}
          <div className={`${sev.bg} rounded-[6px] ${sev.border} border overflow-hidden`}>
            <div className="flex">
              <div className={`${sev.bar} w-[6px] shrink-0`} />
              <div className="flex gap-[16px] p-[12px] pr-[16px] flex-1 items-start">
                <div className="pt-[2px]">{sev.icon}</div>
                <div className="flex-1 flex flex-col gap-[8px]">
                  <div className="flex justify-between items-center">
                    <p className={`font-['Inter',sans-serif] font-bold text-[14px] leading-[21px] ${sev.textColor}`}>
                      {data.findingsTitle}
                    </p>
                    <p className={`font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] ${sev.textColor}`}>
                      {data.findingsSubtitle}
                    </p>
                  </div>
                  <ul className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#25282e] list-disc pl-[21px] m-0 flex flex-col">
                    {data.findings.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Detail Cards Row */}
          <div className="flex gap-[16px]">
            {/* Transaction Summary */}
            <div className="flex-1 bg-white rounded-[6px] border border-[#d0d7de] px-[16px] py-[12px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#656c78] mb-[4px]">
                Transaction Summary
              </p>
              <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
                {data.transactionSummary.map((item, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    <span className="font-bold">{item.label} </span>
                    {item.value}
                  </span>
                ))}
              </p>
            </div>

            {/* Detection Alerts */}
            <div className="flex-1 bg-white rounded-[6px] border border-[#d0d7de] px-[16px] py-[12px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#656c78] mb-[4px]">
                Detection Alerts ({data.detectionAlerts.length})
              </p>
              <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
                {data.detectionAlerts.map((alert, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    <span className="font-bold">{alert.rule}</span>
                    {" " + alert.detail}
                  </span>
                ))}
              </p>
            </div>

            {/* AI Assessment */}
            <div className="flex-1 bg-white rounded-[6px] border border-[#d0d7de] px-[16px] py-[12px]">
              <div className="flex items-start gap-[12px]">
                <div className="pt-[2px]">
                  <AISparkleIconLarge />
                </div>
                <div className="flex-1">
                  <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#656c78] mb-[4px]">
                    AI Assessment
                  </p>
                  <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
                    <span
                      className="font-bold"
                      style={{ color: data.aiAssessment.recommendationColor }}
                    >
                      {data.aiAssessment.recommendation}
                    </span>
                    {data.aiAssessment.details.map((d, i) => (
                      <span key={i}>
                        <br />
                        <span className="font-bold">{d.label}</span>
                        {" " + d.value}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </td>
    </tr>
  );
}

// --- Main Component ---

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

type InvestigationView = "risk" | "subjectDetails" | "relationships" | "cases" | "linksExplorer" | "transactions" | "webSearch" | "content" | "narrative" | "eventLog";

interface QueueContentProps {
  onOpenInvestigation?: (investigation: ActiveInvestigation, startView?: InvestigationView) => void;
  onOpenSubject?: (subject: { id: string; name: string }) => void;
}

export function QueueContent({ onOpenInvestigation, onOpenSubject }: QueueContentProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: "All" },
    { key: "inReview", label: "In Review" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="bg-white h-full flex flex-col">
      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-[#f0f4f8] p-[24px]">
        {/* AI Workflow Recommendation */}
        <div
          className="rounded-[12px] p-[16px] mb-[16px] relative"
          style={{
            backgroundImage:
              "linear-gradient(175.454deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)",
          }}
        >
          <div className="absolute border border-[#e7ecf1] inset-0 pointer-events-none rounded-[12px]" />
          <div className="flex gap-[4px] items-start">
            <div className="p-[4px] shrink-0">
              <AISparkleIcon />
            </div>
            <div className="flex flex-col gap-[6px] flex-1">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#25282e]">
                AI Workflow Recommendation
              </p>
              <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a] tracking-[-0.15px]">
                Start with{" "}
                <span className="font-bold underline">Quick Solve</span> to
                clear 2 low-risk cases (19% workload reduction), then tackle
                the{" "}
                <span className="font-bold underline">
                  coordinated mule network (Williams/Torres
                </span>
                ). Estimated time savings: 22 hours today.
              </p>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-[6px] relative overflow-hidden">
          <div className="absolute border border-[#e7ecf1] inset-[-1px] pointer-events-none rounded-[7px] z-10" />

          {/* Filter Tabs */}
          <div className="flex items-end h-[64px] py-[8px] px-[12px]">
            <div className="flex items-end h-[42px] w-full">
              <div className="w-[24px] h-full flex flex-col">
                <div className="flex-1" />
                <div className="bg-[#d0d7de] h-[2px]" />
              </div>
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="flex flex-col items-center shrink-0 cursor-pointer bg-transparent border-none p-0"
                >
                  <div
                    className={`flex items-center justify-center h-[40px] px-[16px] py-[11px] ${
                      activeTab === tab.key ? "bg-[#e6f7ff]" : ""
                    }`}
                  >
                    <p
                      className={`font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] whitespace-nowrap ${
                        activeTab === tab.key
                          ? "text-[#005ac2]"
                          : "text-[#656c78]"
                      }`}
                    >
                      {tab.label}
                    </p>
                  </div>
                  <div
                    className={`h-[2px] w-full ${
                      activeTab === tab.key ? "bg-[#0074e8]" : "bg-[#d0d7de]"
                    }`}
                  />
                </button>
              ))}
              <div className="flex-1 flex flex-col">
                <div className="flex-1" />
                <div className="bg-[#d0d7de] h-[2px]" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[1100px]">
              <thead>
                <tr className="bg-[#f0f4f8]">
                  <th className="w-[12px] h-[40px]" />
                  <th className="w-[36px] h-[40px] p-[8px]" />
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[130px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
                      Status
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[142px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
                      Subject
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[97px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
                      Domain
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[106px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
                      Type
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[120px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e] whitespace-nowrap">
                      Risk Score
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[154px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e] whitespace-nowrap">
                      AI Recommendation
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left w-[110px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
                      Created On
                    </p>
                  </th>
                  <th className="h-[40px] px-[12px] py-[8px] text-left">
                    <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
                      Quick Actions
                    </p>
                  </th>
                </tr>
              </thead>

              <tbody>
                {investigations.map((inv) => {
                  const isExpanded = expandedRows.has(inv.id);
                  return [
                      <tr
                        key={inv.id}
                        className="border-b border-[#e7ecf1] h-[77px] hover:bg-[#f9fafb] transition-colors"
                      >
                        <td className="w-[12px]" />

                        {/* Expand chevron */}
                        <td className="w-[36px]">
                          <button
                            onClick={() => toggleRow(inv.id)}
                            className="flex items-center justify-center p-[4px] rounded-[3px] cursor-pointer bg-transparent border-none hover:bg-[#f0f4f8] transition-colors"
                          >
                            <ChevronRight rotated={isExpanded} />
                          </button>
                        </td>

                        {/* Status */}
                        <td className="px-[12px]">
                          {inv.status === "INPUT NEEDED" ? (
                            <div className="bg-[#fffce6] inline-flex gap-[4px] h-[24px] items-center px-[8px] rounded-[27px]">
                              <WarningIcon />
                              <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[15px] text-[#8c5600] whitespace-nowrap">
                                INPUT NEEDED
                              </p>
                            </div>
                          ) : (
                            <div
                              className={`inline-flex gap-[4px] h-[24px] items-center px-[8px] rounded-[27px] ${
                                inv.statusColor === "red"
                                  ? "bg-[#fff2f0]"
                                  : "bg-[#fffce6]"
                              }`}
                            >
                              <p
                                className={`font-['Inter',sans-serif] font-semibold text-[12px] leading-[15px] whitespace-nowrap ${
                                  inv.statusColor === "red"
                                    ? "text-[#b5161b]"
                                    : "text-[#8c5600]"
                                }`}
                              >
                                {inv.status}
                              </p>
                            </div>
                          )}
                        </td>

                        {/* Subject */}
                        <td className="px-[12px]">
                          <div className="flex items-center gap-[8px]">
                            {inv.hasAIBadge && <AISparkleIcon />}
                            <button
                              className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#0074e8] hover:underline cursor-pointer bg-transparent border-none p-0 text-left"
                              onClick={() => onOpenSubject?.({ id: inv.id, name: inv.subject })}
                            >
                              {inv.subject}
                            </button>
                          </div>
                        </td>

                        {/* Domain */}
                        <td className="px-[12px]">
                          <div className="bg-[#e7ecf1] inline-flex h-[24px] items-center px-[8px] rounded-[27px]">
                            <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[15px] text-[#25282e]">
                              {inv.domain}
                            </p>
                          </div>
                        </td>

                        {/* Type */}
                        <td className="px-[12px]">
                          <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#25282e]">
                            {inv.type}
                          </p>
                        </td>

                        {/* Risk Score */}
                        <td className="px-[12px]">
                          <p className="font-['Inter',sans-serif] text-[14px] leading-[18px]">
                            <span
                              className="font-semibold"
                              style={{ color: inv.riskColor }}
                            >
                              {inv.riskScore}
                            </span>
                            <span className="text-[#656c78] text-[12px]">
                              {" "}/ 100
                            </span>
                          </p>
                        </td>

                        {/* AI Recommendation */}
                        <td className="px-[12px]">
                          <div
                            className={`inline-flex h-[24px] items-center px-[8px] rounded-[27px] ${
                              inv.aiRecStyle === "red"
                                ? "bg-[#dc2626]"
                                : "bg-[#deffe7]"
                            }`}
                          >
                            <p
                              className={`font-['Inter',sans-serif] font-semibold text-[12px] leading-[15px] whitespace-nowrap ${
                                inv.aiRecStyle === "red"
                                  ? "text-white"
                                  : "text-[#006529]"
                              }`}
                            >
                              {inv.aiRecommendation}
                            </p>
                          </div>
                        </td>

                        {/* Created On */}
                        <td className="px-[12px]">
                          <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#25282e]">
                            {inv.createdOn}
                            <br />
                            {inv.createdTime}
                          </p>
                        </td>

                        {/* Quick Actions */}
                        <td className="px-[12px] pr-[16px]">
                          <div className="flex items-center gap-[8px] justify-end">
                            {inv.quickActions.map((action, i) => {
                              const isLast =
                                i === inv.quickActions.length - 1;
                              const viewMap: Record<string, InvestigationView> = {
                                agentChat: "risk",
                                evidenceBoard: "linksExplorer",
                                reviewNarrative: "narrative",
                              };
                              return (
                                <button
                                  key={action}
                                  onClick={() => onOpenInvestigation?.({ id: inv.id, name: inv.id + " – " + inv.type, subject: inv.subject }, viewMap[action] || "risk")}
                                  className={`h-[32px] px-[16px] py-[8px] rounded-[3px] cursor-pointer whitespace-nowrap font-['Inter',sans-serif] font-semibold text-[12px] leading-[15px] transition-colors ${
                                    isLast
                                      ? "bg-[#0074e8] text-white border-none hover:bg-[#005bb5]"
                                      : "bg-transparent text-[#0074e8] border border-[#0074e8] hover:bg-[#e6f7ff]"
                                  }`}
                                >
                                  {actionLabels[action]}
                                </button>
                              );
                            })}
                          </div>
                        </td>
                      </tr>,

                      // Expanded Content
                      isExpanded && (
                        <ExpandedRow key={`${inv.id}-expanded`} data={inv.expanded} />
                      ),
                  ];
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}