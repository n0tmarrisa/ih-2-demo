import { useState, useMemo } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type OutputStatus = "review" | "integrated" | "in-progress";
type SourceType = "agent" | "teammate";

interface OutputCard {
  id: string;
  title: string;
  source: SourceType;
  sourceName: string;
  sourceInitials?: string;
  workflow: string;
  workflowId: string;
  workflowSubject: string;
  timestamp: string;
  status: OutputStatus;
  preview: string;
  dataSource: string;
  fullText?: string;
  evidence?: string[];
  confidence?: string;
  methodology?: string;
  notes?: string;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const mockOutputs: OutputCard[] = [
  {
    id: "out-1",
    title: "Transaction Pattern Analysis",
    source: "agent",
    sourceName: "AI Agent",
    workflow: "Wire Fraud Ring",
    workflowId: "INV-4821",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed 2 hours ago",
    status: "review",
    preview: "31 wire transfers with consistent structuring below $5K threshold. All directed to Samuel Okello, Kampala. Velocity: 1.7 days avg between transfers.",
    dataSource: "31 transactions · 90-day window",
    fullText: "Analysis of 31 outbound wire transfers over 90 days reveals a consistent structuring pattern with amounts ranging from $2,800 to $4,950, all below the $5,000 reporting threshold. All transfers were directed to a single beneficiary — Samuel Okello, account ending 4417, Centenary Bank, Kampala, Uganda.\n\nThe average interval between transfers is 1.7 days, with clustering on Tuesdays and Thursdays. Total exposure: $115,700. The pattern is consistent with deliberate structuring to avoid CTR filing requirements under 31 CFR 1010.311.",
    evidence: ["TXN-990112", "TXN-990095", "TXN-990063", "28 additional transactions"],
    confidence: "High (92%)",
    methodology: "Time-series anomaly detection + threshold proximity analysis + beneficiary concentration scoring",
  },
  {
    id: "out-2",
    title: "Counterparty Risk Assessment: Samuel Okello",
    source: "agent",
    sourceName: "AI Agent",
    workflow: "Wire Fraud Ring",
    workflowId: "INV-4821",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed 3 hours ago",
    status: "review",
    preview: "Subject on money mule watchlist with 2 prior cases. Connected to 4 other subjects through shared beneficiary patterns.",
    dataSource: "Watchlist data · 3 web searches · 2 prior cases",
    fullText: "Samuel Okello (DOB: 1987-03-14) appears on the internal money mule watchlist with two prior cases (CASE-2023-1104, CASE-2024-0287). Both cases involved receipt of structured wire transfers from US-based originators.\n\nNetwork analysis reveals connections to 4 additional subjects who have sent funds to accounts controlled by Okello or entities sharing the same registered address in Kampala. Combined exposure across all connected subjects: $487,200 over 18 months.",
    evidence: ["CASE-2023-1104", "CASE-2024-0287", "Watchlist ID: ML-UG-00442"],
    confidence: "High (89%)",
    methodology: "Watchlist correlation + network graph analysis + cross-case beneficiary matching",
  },
  {
    id: "out-3",
    title: "Adverse Media Scan: Meridian Holdings",
    source: "agent",
    sourceName: "AI Agent",
    workflow: "Wire Fraud Ring",
    workflowId: "INV-4821",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed 5 hours ago",
    status: "review",
    preview: "No direct adverse media. Registered agent shares address with 12 entities flagged in FinCEN advisory 2024-A003.",
    dataSource: "47 web results · Corporate registry",
    fullText: "No direct adverse media found for Meridian Holdings Ltd (Cayman Islands, reg. 2019). However, the registered agent (Cayman Corporate Services Ltd, PO Box 309, George Town) shares the same address with 12 entities referenced in FinCEN Advisory 2024-A003 regarding shell company indicators in the Caribbean.\n\nMeridian Holdings has no publicly verifiable business operations, no website, and no employee records. The company was incorporated 6 months before the first transfer from the subject's account.",
    evidence: ["FinCEN Advisory 2024-A003", "Cayman Corporate Registry", "47 indexed web results"],
    confidence: "Medium (74%)",
    methodology: "OSINT media crawl + corporate registry cross-reference + FinCEN advisory matching",
  },
  {
    id: "out-4",
    title: "Sanctions Screening Summary",
    source: "teammate",
    sourceName: "Sarah Chen · Screening Team",
    sourceInitials: "SC",
    workflow: "KYC Refresh",
    workflowId: "INV-7732",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed 4 hours ago",
    status: "review",
    preview: "OFAC/UN/EU screening completed. No direct match. Near-match on name variant requires manual review — details attached.",
    dataSource: "OFAC SDN · UN Consolidated · EU Sanctions List",
    fullText: "Completed full sanctions screening against OFAC SDN, UN Consolidated Sanctions List, and EU Consolidated Financial Sanctions List.\n\nNo direct match found for the subject or any known aliases. However, a near-match was identified on the OFAC SDN list for a name variant (\"Williams Torres\" vs. \"William Torres-Mendez\", SDN ID: 24891). Match confidence: 67%. The near-match individual is associated with narcotics trafficking in Central America.\n\nRecommendation: Manual review required to confirm or dismiss the near-match. Request additional documentation from the subject to differentiate.",
    notes: "I've flagged this for manual review because the name variant is close enough to warrant investigation. The geographic overlap (Central America connections in the subject's transaction history) adds concern. — SC",
  },
  {
    id: "out-5",
    title: "Source of Wealth Assessment",
    source: "teammate",
    sourceName: "James Morrison · CDD Team",
    sourceInitials: "JM",
    workflow: "KYC Refresh",
    workflowId: "INV-7732",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed yesterday",
    status: "review",
    preview: "Customer declared real estate commissions. Bank statements show EUR 120K annual salary but EUR 412K in transfers over 90 days. Significant discrepancy flagged.",
    dataSource: "Bank statements · KYC documentation · Employment records",
    fullText: "Source of wealth documentation review completed. The customer declared income from real estate commissions (Williams & Torres Real Estate LLC).\n\nVerification findings:\n- Employment records confirm annual salary of EUR 120,000\n- Bank statements show EUR 412,000 in incoming transfers over the past 90 days\n- Discrepancy of EUR 292,000 between declared income and actual fund flows\n- Several incoming transfers originate from corporate entities with no apparent connection to real estate\n\nThe volume and velocity of transactions significantly exceed what would be expected from the declared occupation. Further investigation into the source of these funds is recommended.",
    notes: "The discrepancy is too large to attribute to commission variability. The corporate senders don't appear in any real estate databases I checked. Recommending this gets pulled into the TM investigation. — JM",
  },
  {
    id: "out-6",
    title: "KYC Document Gap Analysis",
    source: "agent",
    sourceName: "AI Agent",
    workflow: "KYC Refresh",
    workflowId: "INV-7732",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed yesterday",
    status: "integrated",
    preview: "ID verification expired Mar 2024. Source of wealth docs never provided. Proof of address older than 6 months.",
    dataSource: "KYC documentation repository",
  },
  {
    id: "out-7",
    title: "Initial Triage Notes",
    source: "teammate",
    sourceName: "Mike Torres · TM Team",
    sourceInitials: "MT",
    workflow: "Wire Fraud Ring",
    workflowId: "INV-4821",
    workflowSubject: "Williams & Torres",
    timestamp: "Completed 2 days ago",
    status: "integrated",
    preview: "L1 triage completed. Structuring pattern confirmed. Recommending L2 escalation based on jurisdiction risk and mule watchlist match.",
    dataSource: "TM alert · Triage checklist",
    notes: "Standard L1 triage. Pattern is textbook structuring. The Uganda corridor + watchlist hit makes this a clear escalation. — MT",
  },
  {
    id: "out-8",
    title: "Network Analysis: Connected Entities",
    source: "agent",
    sourceName: "AI Agent",
    workflow: "Wire Fraud Ring",
    workflowId: "INV-4821",
    workflowSubject: "Williams & Torres",
    timestamp: "Started 30 min ago",
    status: "in-progress",
    preview: "Mapping connections between subject, counterparties, and shared beneficiaries across 4 linked accounts...",
    dataSource: "Transaction graph · Entity resolution engine",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const statusConfig: Record<OutputStatus, { label: string; color: string; bg: string; bar: string }> = {
  "review": { label: "Ready for Review", color: "#0074e8", bg: "#e6f7ff", bar: "#0074e8" },
  "integrated": { label: "Integrated", color: "#16a34a", bg: "#deffe7", bar: "#16a34a" },
  "in-progress": { label: "In Progress", color: "#ea580c", bg: "#fff7ed", bar: "#f59e0b" },
};

// ─── Icons ───────────────────────────────────────────────────────────────────

function SparkleIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d="M8 1l1.796 4.204L14 7l-4.204 1.796L8 13l-1.796-4.204L2 7l4.204-1.796L8 1Z" fill="url(#osg)" />
      <path d="M12.5 0l.75 1.75L15 2.5l-1.75.75L12.5 5l-.75-1.75L10 2.5l1.75-.75L12.5 0Z" fill="url(#osg)" opacity="0.5" />
      <defs><linearGradient id="osg" x1="0" y1="0" x2="16" y2="16"><stop stopColor="#0074E8" /><stop offset="1" stopColor="#A933FB" /></linearGradient></defs>
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <circle cx="3" cy="8" r="1.25" fill="currentColor" />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <circle cx="13" cy="8" r="1.25" fill="currentColor" />
    </svg>
  );
}

function LoadingDots() {
  return (
    <span className="inline-flex items-center gap-[3px] ml-[6px]">
      <span className="size-[4px] rounded-full bg-[#f59e0b] animate-[pulse_1.2s_ease-in-out_infinite]" />
      <span className="size-[4px] rounded-full bg-[#f59e0b] animate-[pulse_1.2s_ease-in-out_0.2s_infinite]" />
      <span className="size-[4px] rounded-full bg-[#f59e0b] animate-[pulse_1.2s_ease-in-out_0.4s_infinite]" />
    </span>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

interface OutputsContentProps {
  subject?: { id: string; name: string } | null;
  onOpenInvestigation?: (investigation: { id: string; name: string; subject: string }, startView?: string) => void;
}

export function OutputsContent({ subject, onOpenInvestigation }: OutputsContentProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | OutputStatus>("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | SourceType>("all");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [moreMenuOpen, setMoreMenuOpen] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let items = mockOutputs;
    if (statusFilter !== "all") items = items.filter(o => o.status === statusFilter);
    if (sourceFilter !== "all") items = items.filter(o => o.source === sourceFilter);
    return items;
  }, [statusFilter, sourceFilter]);

  const reviewCount = mockOutputs.filter(o => o.status === "review").length;
  const integratedCount = mockOutputs.filter(o => o.status === "integrated").length;
  const progressCount = mockOutputs.filter(o => o.status === "in-progress").length;

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      {/* Title bar */}
      <div className="px-[16px] md:px-[24px] py-[12px] bg-white z-10 shrink-0">
        <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Outputs</p>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

      <div className="flex-1 overflow-auto">
        <div className="max-w-[960px] mx-auto px-[16px] md:px-[24px] pt-[16px] md:pt-[20px] pb-[40px]">

          {/* Summary */}
          <p className="font-['Inter',sans-serif] text-[14px] text-[#656c78] mb-[16px]">
            <span className="font-semibold text-[#25282e]">{mockOutputs.length} outputs</span>
            {" · "}<span className="text-[#0074e8] font-medium">{reviewCount} ready for review</span>
            {" · "}<span className="text-[#16a34a] font-medium">{integratedCount} integrated</span>
            {" · "}<span className="text-[#ea580c] font-medium">{progressCount} in progress</span>
          </p>

          {/* Filters */}
          <div className="flex flex-col gap-[8px] mb-[20px]">
            <div className="flex items-center gap-[6px] flex-wrap">
              {([["all", "All"], ["review", "Ready for Review"], ["integrated", "Integrated"], ["in-progress", "In Progress"]] as const).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setStatusFilter(key)}
                  className={`px-[12px] py-[5px] rounded-[16px] font-['Inter',sans-serif] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === key ? "bg-[#0074e8] text-white" : "bg-[#f5f7fa] text-[#656c78] hover:bg-[#edf0f4]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-[6px] flex-wrap">
              {([["all", "All Sources"], ["agent", "Agent"], ["teammate", "Teammates"]] as const).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSourceFilter(key)}
                  className={`px-[12px] py-[5px] rounded-[16px] font-['Inter',sans-serif] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sourceFilter === key ? "bg-[#25282e] text-white" : "bg-[#f5f7fa] text-[#656c78] hover:bg-[#edf0f4]"
                  }`}
                >
                  {key === "agent" && <span className="mr-[4px]">✦</span>}
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-[12px]">
            {filtered.map(output => {
              const cfg = statusConfig[output.status];
              const isExpanded = expandedCard === output.id;
              const isInProgress = output.status === "in-progress";

              return (
                <div
                  key={output.id}
                  className={`relative bg-white border border-[#e7ecf1] rounded-[8px] overflow-hidden transition-all ${isInProgress ? "opacity-75" : ""}`}
                >
                  {/* Status bar left edge */}
                  <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: cfg.bar }} />

                  <div className="pl-[20px] pr-[20px] py-[18px]">
                    {/* Header row */}
                    <div className="flex items-start gap-[10px] md:gap-[12px]">
                      {/* Source icon */}
                      <div className="shrink-0 mt-[1px] hidden sm:block">
                        {output.source === "agent" ? (
                          <div className="size-[32px] rounded-full bg-[#f5f0ff] flex items-center justify-center">
                            <SparkleIcon />
                          </div>
                        ) : (
                          <div className="size-[32px] rounded-full bg-[#0074e8] flex items-center justify-center">
                            <span className="font-['Inter',sans-serif] text-[11px] font-semibold text-white">{output.sourceInitials}</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-[8px] mb-[2px]">
                          <span className="font-['Inter',sans-serif] text-[15px] font-semibold text-[#25282e]">{output.title}</span>
                          {isInProgress && <LoadingDots />}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-[8px] gap-y-[4px] mb-[8px]">
                          {output.source === "agent" ? (
                            <span
                              className="font-['Inter',sans-serif] text-[12px] font-medium"
                              style={{ background: "linear-gradient(90deg, #0074E8, #A933FB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                            >
                              AI Agent
                            </span>
                          ) : (
                            <span className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{output.sourceName}</span>
                          )}
                          <span className="text-[#d1d5db]">·</span>
                          <button
                            onClick={() => onOpenInvestigation?.({ id: output.workflowId, name: output.workflow, subject: output.workflowSubject })}
                            className="inline-flex items-center px-[8px] py-[2px] rounded-[4px] border border-[#0074e8]/20 font-['Inter',sans-serif] text-[11px] font-medium text-[#0074e8] hover:bg-[#e6f7ff] transition-colors cursor-pointer"
                          >
                            {output.workflow} {output.workflowId}
                          </button>
                          <span className="text-[#d1d5db]">·</span>
                          <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{output.timestamp}</span>
                        </div>

                        {/* Preview */}
                        <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] leading-[19px] mb-[10px]">{output.preview}</p>

                        {/* Expanded content */}
                        {isExpanded && (
                          <div className="mb-[14px] p-[16px] bg-[#f9fafb] rounded-[6px] border border-[#f0f2f5]">
                            {output.fullText && (
                              <div className="mb-[12px]">
                                <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[20px] whitespace-pre-line">{output.fullText}</p>
                              </div>
                            )}
                            {output.evidence && (
                              <div className="mb-[10px]">
                                <p className="font-['Inter',sans-serif] text-[11px] font-semibold text-[#9ca3af] uppercase tracking-[0.5px] mb-[4px]">Supporting Evidence</p>
                                <div className="flex items-center gap-[6px] flex-wrap">
                                  {output.evidence.map(e => (
                                    <span key={e} className="inline-flex items-center px-[8px] py-[3px] rounded-[4px] bg-white border border-[#e7ecf1] font-['Inter',sans-serif] text-[12px] text-[#25282e]">{e}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                            {output.source === "agent" && output.confidence && (
                              <div className="flex items-center gap-[20px] mb-[10px]">
                                <div>
                                  <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] uppercase tracking-[0.5px]">Confidence</p>
                                  <p className="font-['Inter',sans-serif] text-[13px] font-medium text-[#25282e]">{output.confidence}</p>
                                </div>
                                {output.methodology && (
                                  <div>
                                    <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] uppercase tracking-[0.5px]">Methodology</p>
                                    <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{output.methodology}</p>
                                  </div>
                                )}
                              </div>
                            )}
                            {output.source === "teammate" && output.notes && (
                              <div className="p-[12px] bg-white rounded-[6px] border border-[#e7ecf1]">
                                <p className="font-['Inter',sans-serif] text-[11px] font-semibold text-[#9ca3af] uppercase tracking-[0.5px] mb-[4px]">Investigator Notes</p>
                                <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[19px] italic">{output.notes}</p>
                              </div>
                            )}

                            {/* Expanded actions */}
                            <div className="flex items-center gap-[8px] mt-[14px] pt-[12px] border-t border-[#f0f2f5]">
                              <button className="px-[14px] py-[6px] rounded-[6px] bg-[#0074e8] text-white font-['Inter',sans-serif] text-[12px] font-semibold hover:bg-[#005ac2] transition-colors cursor-pointer">
                                Integrate into Investigation
                              </button>
                              <button className="px-[14px] py-[6px] rounded-[6px] border border-[#e7ecf1] bg-white text-[#656c78] font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#f5f7fa] transition-colors cursor-pointer">
                                Request Revision
                              </button>
                              <button
                                onClick={() => setExpandedCard(null)}
                                className="px-[14px] py-[6px] rounded-[6px] border border-[#e7ecf1] bg-white text-[#656c78] font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#f5f7fa] transition-colors cursor-pointer"
                              >
                                Dismiss
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Footer */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[8px]">
                          <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">Source: {output.dataSource}</span>

                          <div className="flex items-center gap-[6px]">
                            {output.status === "review" && !isExpanded && (
                              <>
                                <button
                                  onClick={() => setExpandedCard(output.id)}
                                  className="px-[12px] py-[5px] rounded-[6px] bg-[#0074e8] text-white font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#005ac2] transition-colors cursor-pointer"
                                >
                                  Review
                                </button>
                                <button className="px-[12px] py-[5px] rounded-[6px] border border-[#e7ecf1] bg-white text-[#656c78] font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#f5f7fa] transition-colors cursor-pointer">
                                  Integrate
                                </button>
                              </>
                            )}
                            {output.status === "integrated" && (
                              <span className="font-['Inter',sans-serif] text-[11px] text-[#16a34a] font-medium">Integrated</span>
                            )}
                            <div className="relative">
                              <button
                                onClick={() => setMoreMenuOpen(moreMenuOpen === output.id ? null : output.id)}
                                className="flex items-center justify-center size-[28px] rounded-[6px] text-[#9ca3af] hover:bg-[#f5f7fa] hover:text-[#656c78] transition-colors cursor-pointer"
                              >
                                <MoreIcon />
                              </button>
                              {moreMenuOpen === output.id && (
                                <>
                                  <div className="fixed inset-0 z-40" onClick={() => setMoreMenuOpen(null)} />
                                  <div className="absolute right-0 top-[32px] z-50 bg-white border border-[#e7ecf1] rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] py-[4px] min-w-[180px]">
                                    {["Share with colleague", "Pin to Narrative", "Dismiss", "Ask Agent to revise"].map(action => (
                                      <button
                                        key={action}
                                        onClick={() => setMoreMenuOpen(null)}
                                        className="w-full text-left px-[14px] py-[8px] font-['Inter',sans-serif] text-[13px] text-[#25282e] hover:bg-[#f5f7fa] cursor-pointer transition-colors"
                                      >
                                        {action}
                                      </button>
                                    ))}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Status badge */}
                      <span
                        className="inline-flex items-center px-[10px] py-[3px] rounded-[4px] font-['Inter',sans-serif] text-[11px] font-semibold whitespace-nowrap shrink-0"
                        style={{ backgroundColor: cfg.bg, color: cfg.color }}
                      >
                        {cfg.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
