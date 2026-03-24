import { useState } from "react";

// --- Types ---

export interface AgentChange {
  id: string;
  area: "narrative" | "risk" | "transactions" | "evidence" | "screening";
  type: "added" | "updated";
  title: string;
  detail: string;
  /** For narrative changes: the actual added/modified text with highlights */
  diffContent?: { before?: string; after: string };
  /** For transaction changes */
  transactionRows?: { txnId: string; date: string; amount: string; type: string; direction: string; counterparty: string }[];
  /** For risk score changes */
  scoreChange?: { from: number; to: number };
  /** For evidence board changes */
  evidenceItems?: { label: string; description: string }[];
  status: "pending" | "accepted" | "rejected";
}

export function generateMockChanges(): AgentChange[] {
  return [
    {
      id: "ch-1",
      area: "risk",
      type: "updated",
      title: "Overall Risk Score Updated",
      detail: "Risk score increased due to structuring pattern identified in merged detection.",
      scoreChange: { from: 68, to: 82 },
      status: "pending",
    },
    {
      id: "ch-2",
      area: "narrative",
      type: "added",
      title: "New Paragraph Added to Narrative — Structuring Activity",
      detail: "Agent added a new section to the SAR narrative covering the structuring activity identified in the merged detection.",
      diffContent: {
        after: "Between March 14–16, 2026, the subject conducted five cash deposits totaling $47,100 across two branch locations and one ATM. Each individual deposit was structured below the $10,000 Currency Transaction Report (CTR) threshold — $9,800, $9,500, $9,900, $8,700, and $9,200 respectively. The deposits were made within a 3-day window using multiple channels (Branch Teller #4421, Branch Teller #2208, and ATM #1192), consistent with a pattern designed to avoid CTR filing requirements. Immediately following the deposits, $9,200 was transferred internally from the subject's checking account (ACC-7821) to a joint savings account (ACC-7822). The subject has no documented history of cash-intensive business activity that would explain this volume of cash deposits.",
      },
      status: "pending",
    },
    {
      id: "ch-3",
      area: "narrative",
      type: "updated",
      title: "Narrative Summary Updated",
      detail: "The executive summary paragraph was revised to reflect the additional structuring concern alongside the existing AML findings.",
      diffContent: {
        before: "The investigation identified suspicious wire transfer activity involving multiple international counterparties with no documented business purpose. The subject's transaction patterns deviate significantly from their stated occupation and expected account activity.",
        after: "The investigation identified suspicious wire transfer activity involving multiple international counterparties with no documented business purpose, compounded by a subsequent pattern of structured cash deposits totaling $47,100 below CTR reporting thresholds across multiple bank channels over a 3-day period. The subject's transaction patterns deviate significantly from their stated occupation and expected account activity, and the structuring behavior suggests deliberate evasion of regulatory reporting requirements.",
      },
      status: "pending",
    },
    {
      id: "ch-4",
      area: "transactions",
      type: "added",
      title: "5 New Transactions Added to Investigation",
      detail: "Transactions from the merged structuring detection have been added to the investigation's transaction set.",
      transactionRows: [
        { txnId: "TRX-90412", date: "03/14/2026", amount: "USD 9,800.00", type: "Cash Deposit", direction: "Credit", counterparty: "Branch Teller #4421" },
        { txnId: "TRX-90415", date: "03/14/2026", amount: "USD 9,500.00", type: "Cash Deposit", direction: "Credit", counterparty: "Branch Teller #4421" },
        { txnId: "TRX-90418", date: "03/15/2026", amount: "USD 9,900.00", type: "Cash Deposit", direction: "Credit", counterparty: "Branch Teller #2208" },
        { txnId: "TRX-90421", date: "03/15/2026", amount: "USD 8,700.00", type: "Cash Deposit", direction: "Credit", counterparty: "ATM #1192" },
        { txnId: "TRX-90430", date: "03/16/2026", amount: "USD 9,200.00", type: "Internal Transfer", direction: "Debit", counterparty: "ACC-7822 (Savings)" },
      ],
      status: "pending",
    },
    {
      id: "ch-5",
      area: "evidence",
      type: "added",
      title: "New Evidence Items Added to Board",
      detail: "The agent identified 3 new evidence items from the merged detection data.",
      evidenceItems: [
        { label: "Cash Deposit Pattern Analysis", description: "Timeline visualization showing 5 deposits below $10K CTR threshold across 3 channels in 3 days" },
        { label: "Branch/ATM Channel Distribution", description: "Geographic distribution of deposits across Teller #4421, Teller #2208, and ATM #1192" },
        { label: "Internal Transfer Link", description: "Immediate transfer of $9,200 from checking to joint savings post-deposits — potential layering step" },
      ],
      status: "pending",
    },
    {
      id: "ch-6",
      area: "screening",
      type: "updated",
      title: "Screening Results — No New Hits",
      detail: "Agent re-ran sanctions, PEP, and adverse media screening against the new detection context. No additional matches found beyond the 2 adverse media articles previously flagged.",
      status: "pending",
    },
  ];
}

// --- Sub-components ---

const areaLabels: Record<string, string> = {
  narrative: "Narrative",
  risk: "Risk Assessment",
  transactions: "Transactions",
  evidence: "Evidence Board",
  screening: "Screening",
};

const areaColors: Record<string, { bg: string; text: string; border: string }> = {
  narrative: { bg: "bg-[#eff6ff]", text: "text-[#1d4ed8]", border: "border-[#bfdbfe]" },
  risk: { bg: "bg-[#fef2f2]", text: "text-[#dc2626]", border: "border-[#fecaca]" },
  transactions: { bg: "bg-[#f0fdf4]", text: "text-[#16a34a]", border: "border-[#bbf7d0]" },
  evidence: { bg: "bg-[#faf5ff]", text: "text-[#7c3aed]", border: "border-[#e9d5ff]" },
  screening: { bg: "bg-[#f0f4f8]", text: "text-[#475569]", border: "border-[#cbd5e1]" },
};

function AreaBadge({ area }: { area: string }) {
  const c = areaColors[area] || areaColors.screening;
  return (
    <span className={`inline-flex items-center px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[11px] ${c.bg} ${c.text}`}>
      {areaLabels[area] || area}
    </span>
  );
}

function TypeBadge({ type }: { type: "added" | "updated" }) {
  return type === "added" ? (
    <span className="inline-flex items-center gap-[3px] px-[6px] py-[1px] rounded-[3px] bg-[#d97706] text-white font-['Inter',sans-serif] font-semibold text-[10px] uppercase tracking-wide">
      NEW
    </span>
  ) : (
    <span className="inline-flex items-center gap-[3px] px-[6px] py-[1px] rounded-[3px] bg-[#0074e8] text-white font-['Inter',sans-serif] font-semibold text-[10px] uppercase tracking-wide">
      UPDATED
    </span>
  );
}

function AcceptIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2.5 7.5L5.5 10.5L11.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RejectIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M10.5 3.5L3.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={`transition-transform duration-200 ${expanded ? "rotate-90" : ""}`}
    >
      <path d="M5 3L9 7L5 11" stroke="#656c78" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Highlight added text with a yellow marker effect
function HighlightedText({ text }: { text: string }) {
  return (
    <span className="bg-[#fef9c3] border-l-[3px] border-[#d97706] pl-[8px] inline">
      {text}
    </span>
  );
}

const txnThClass = "bg-[#f0f4f8] px-[10px] py-[8px] text-left font-['Inter',sans-serif] font-semibold text-[11px] leading-[14px] text-[#25282e] whitespace-nowrap";
const txnTdClass = "px-[10px] py-[8px] font-['Inter',sans-serif] font-normal text-[12px] leading-[16px] text-[#25282e] border-b border-[#e7ecf1]";

// --- Single Change Card ---

function ChangeCard({
  change,
  onAccept,
  onReject,
}: {
  change: AgentChange;
  onAccept: () => void;
  onReject: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isResolved = change.status !== "pending";

  return (
    <div
      className={`border rounded-[8px] transition-all duration-200 ${
        isResolved
          ? change.status === "accepted"
            ? "border-[#bbf7d0] bg-[#f0fdf4]/50"
            : "border-[#e7ecf1] bg-[#f9fafb] opacity-60"
          : "border-[#e7ecf1] bg-white hover:border-[#d1d5db]"
      }`}
    >
      {/* Header */}
      <div
        className="flex items-center gap-[10px] px-[16px] py-[12px] cursor-pointer select-none"
        onClick={() => setExpanded(!expanded)}
      >
        <ChevronIcon expanded={expanded} />

        <div className="flex items-center gap-[8px] flex-1 min-w-0">
          <TypeBadge type={change.type} />
          <AreaBadge area={change.area} />
          <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e] truncate flex-1 min-w-0">
            {change.title}
          </p>
        </div>

        {/* Status / Action buttons */}
        {isResolved ? (
          <div className="shrink-0">
            {change.status === "accepted" ? (
              <span className="inline-flex items-center gap-[4px] px-[10px] py-[3px] rounded-[4px] bg-[#dcfce7] text-[#16a34a] font-['Inter',sans-serif] font-semibold text-[11px]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6.5L4.5 9L10 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Accepted
              </span>
            ) : (
              <span className="inline-flex items-center gap-[4px] px-[10px] py-[3px] rounded-[4px] bg-[#f3f4f6] text-[#6b7280] font-['Inter',sans-serif] font-semibold text-[11px]">
                Rejected
              </span>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-[6px] shrink-0" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={onAccept}
              className="flex items-center gap-[4px] h-[28px] px-[12px] rounded-[4px] bg-[#16a34a] hover:bg-[#15803d] text-white font-['Inter',sans-serif] font-semibold text-[11px] cursor-pointer transition-colors"
            >
              <AcceptIcon />
              Accept
            </button>
            <button
              onClick={onReject}
              className="flex items-center gap-[4px] h-[28px] px-[12px] rounded-[4px] bg-white hover:bg-[#fef2f2] text-[#dc2626] border border-[#fecaca] font-['Inter',sans-serif] font-semibold text-[11px] cursor-pointer transition-colors"
            >
              <RejectIcon />
              Reject
            </button>
          </div>
        )}
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="px-[16px] pb-[16px] pt-[4px] border-t border-[#e7ecf1] mx-[16px]">
          <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] mb-[12px] leading-[18px]">
            {change.detail}
          </p>

          {/* Risk score change */}
          {change.scoreChange && (
            <div className="flex items-center gap-[16px] bg-[#fef2f2] border border-[#fecaca] rounded-[6px] p-[14px]">
              <div className="flex flex-col items-center">
                <span className="font-['Inter',sans-serif] text-[11px] text-[#78716c] mb-[2px]">Previous</span>
                <span className="font-['Inter',sans-serif] font-semibold text-[28px] text-[#656c78]">{change.scoreChange.from}</span>
              </div>
              <div className="flex flex-col items-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-['Inter',sans-serif] text-[11px] text-[#78716c] mb-[2px]">Updated</span>
                <span className="font-['Inter',sans-serif] font-semibold text-[28px] text-[#dc2626]">{change.scoreChange.to}</span>
              </div>
              <div className="flex-1 ml-[12px]">
                <span className="inline-flex items-center gap-[4px] px-[8px] py-[2px] rounded-[4px] bg-[#dc2626] text-white font-['Inter',sans-serif] font-semibold text-[11px]">
                  +{change.scoreChange.to - change.scoreChange.from} points
                </span>
                <p className="font-['Inter',sans-serif] text-[11px] text-[#78716c] mt-[4px]">
                  Moved from Medium to High risk category
                </p>
              </div>
            </div>
          )}

          {/* Narrative diff */}
          {change.diffContent && (
            <div className="flex flex-col gap-[10px]">
              {change.diffContent.before && (
                <div>
                  <div className="flex items-center gap-[6px] mb-[6px]">
                    <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#78716c] uppercase tracking-wider">Before</span>
                    <div className="flex-1 h-px bg-[#e7ecf1]" />
                  </div>
                  <div className="bg-[#f9fafb] border border-[#e7ecf1] rounded-[6px] p-[12px]">
                    <p className="font-['Inter',sans-serif] text-[12px] leading-[20px] text-[#6b7280]">{change.diffContent.before}</p>
                  </div>
                </div>
              )}
              <div>
                <div className="flex items-center gap-[6px] mb-[6px]">
                  <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#16a34a] uppercase tracking-wider">
                    {change.diffContent.before ? "After" : "New Content"}
                  </span>
                  <TypeBadge type={change.type} />
                  <div className="flex-1 h-px bg-[#e7ecf1]" />
                </div>
                <div className="bg-[#fefce8] border border-[#fde68a] rounded-[6px] p-[12px]">
                  <p className="font-['Inter',sans-serif] text-[12px] leading-[20px] text-[#25282e]">
                    <HighlightedText text={change.diffContent.after} />
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Transaction rows */}
          {change.transactionRows && change.transactionRows.length > 0 && (
            <div className="border border-[#fde68a] rounded-[6px] overflow-hidden">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className={txnThClass}>Txn ID</th>
                    <th className={txnThClass}>Date</th>
                    <th className={txnThClass}>Amount</th>
                    <th className={txnThClass}>Type</th>
                    <th className={txnThClass}>Direction</th>
                    <th className={txnThClass}>Counterparty</th>
                  </tr>
                </thead>
                <tbody>
                  {change.transactionRows.map((txn) => (
                    <tr key={txn.txnId} className="bg-[#fffbeb]">
                      <td className={`${txnTdClass} text-[#0074e8] font-semibold`}>
                        <span className="flex items-center gap-[6px]">
                          <span className="inline-flex px-[4px] py-[0px] rounded-[2px] bg-[#d97706] text-white font-['Inter',sans-serif] font-semibold text-[9px] uppercase">New</span>
                          {txn.txnId}
                        </span>
                      </td>
                      <td className={txnTdClass}>{txn.date}</td>
                      <td className={`${txnTdClass} font-semibold`}>{txn.amount}</td>
                      <td className={txnTdClass}>{txn.type}</td>
                      <td className={txnTdClass}>
                        <span className={`inline-flex px-[6px] py-[1px] rounded-[3px] font-['Inter',sans-serif] text-[11px] font-semibold ${
                          txn.direction === "Debit" ? "bg-[#fee2e2] text-[#dc2626]" : "bg-[#dcfce7] text-[#16a34a]"
                        }`}>
                          {txn.direction}
                        </span>
                      </td>
                      <td className={txnTdClass}>{txn.counterparty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Evidence items */}
          {change.evidenceItems && change.evidenceItems.length > 0 && (
            <div className="flex flex-col gap-[8px]">
              {change.evidenceItems.map((item, i) => (
                <div key={i} className="flex items-start gap-[10px] bg-[#faf5ff] border border-[#e9d5ff] rounded-[6px] p-[12px]">
                  <div className="shrink-0 mt-[2px]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="1" y="1" width="14" height="14" rx="3" stroke="#7c3aed" strokeWidth="1.5" />
                      <path d="M5 8L7 10L11 6" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-[6px] mb-[2px]">
                      <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#581c87]">{item.label}</p>
                      <span className="inline-flex px-[4px] py-[0px] rounded-[2px] bg-[#d97706] text-white font-['Inter',sans-serif] font-semibold text-[9px] uppercase">New</span>
                    </div>
                    <p className="font-['Inter',sans-serif] text-[11px] text-[#6b21a8] leading-[16px]">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- Main Panel ---

interface MergeChangesPanelProps {
  changes: AgentChange[];
  onAcceptChange: (changeId: string) => void;
  onRejectChange: (changeId: string) => void;
  onAcceptAll: () => void;
  onDismiss: () => void;
}

export function MergeChangesPanel({
  changes,
  onAcceptChange,
  onRejectChange,
  onAcceptAll,
  onDismiss,
}: MergeChangesPanelProps) {
  if (changes.length === 0) return null;

  const pendingCount = changes.filter((c) => c.status === "pending").length;
  const acceptedCount = changes.filter((c) => c.status === "accepted").length;
  const rejectedCount = changes.filter((c) => c.status === "rejected").length;
  const allResolved = pendingCount === 0;

  return (
    <div className="w-full border border-[#bfdbfe] rounded-[10px] bg-white overflow-hidden">
      {/* Panel header */}
      <div className="bg-gradient-to-r from-[#eff6ff] to-[#f0fdf4] px-[20px] py-[14px] flex items-center justify-between border-b border-[#bfdbfe]">
        <div className="flex items-center gap-[12px]">
          <div className="flex items-center justify-center size-[32px] bg-white rounded-[8px] border border-[#bfdbfe] shadow-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#0074e8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#25282e]">
              Agent Integration — What Changed
            </p>
            <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] mt-[1px]">
              Review each change below. Accept to keep, reject to revert.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[10px]">
          {/* Counters */}
          <div className="flex items-center gap-[6px]">
            {pendingCount > 0 && (
              <span className="inline-flex items-center gap-[3px] px-[8px] py-[3px] rounded-[4px] bg-[#fef3c7] text-[#92400e] font-['Inter',sans-serif] font-semibold text-[11px]">
                {pendingCount} pending
              </span>
            )}
            {acceptedCount > 0 && (
              <span className="inline-flex items-center gap-[3px] px-[8px] py-[3px] rounded-[4px] bg-[#dcfce7] text-[#16a34a] font-['Inter',sans-serif] font-semibold text-[11px]">
                {acceptedCount} accepted
              </span>
            )}
            {rejectedCount > 0 && (
              <span className="inline-flex items-center gap-[3px] px-[8px] py-[3px] rounded-[4px] bg-[#f3f4f6] text-[#6b7280] font-['Inter',sans-serif] font-semibold text-[11px]">
                {rejectedCount} rejected
              </span>
            )}
          </div>

          {!allResolved && (
            <button
              onClick={onAcceptAll}
              className="flex items-center gap-[4px] h-[32px] px-[14px] rounded-[6px] bg-[#16a34a] hover:bg-[#15803d] text-white font-['Inter',sans-serif] font-semibold text-[12px] cursor-pointer transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7.5L5.5 10.5L11.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Accept All
            </button>
          )}

          {allResolved && (
            <button
              onClick={onDismiss}
              className="flex items-center gap-[4px] h-[32px] px-[14px] rounded-[6px] bg-[#0074e8] hover:bg-[#005bb5] text-white font-['Inter',sans-serif] font-semibold text-[12px] cursor-pointer transition-colors"
            >
              Done
            </button>
          )}
        </div>
      </div>

      {/* Change list */}
      <div className="flex flex-col gap-[8px] p-[16px]">
        {changes.map((change) => (
          <ChangeCard
            key={change.id}
            change={change}
            onAccept={() => onAcceptChange(change.id)}
            onReject={() => onRejectChange(change.id)}
          />
        ))}
      </div>

      {/* Footer summary when all resolved */}
      {allResolved && (
        <div className="bg-[#f0fdf4] border-t border-[#bbf7d0] px-[20px] py-[12px] flex items-center gap-[10px]">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" fill="#16a34a" />
            <path d="M5.5 9.5L7.5 11.5L12.5 6.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-['Inter',sans-serif] text-[13px] text-[#166534]">
            All changes reviewed. {acceptedCount} accepted, {rejectedCount} rejected. Your investigation has been updated.
          </p>
        </div>
      )}
    </div>
  );
}
