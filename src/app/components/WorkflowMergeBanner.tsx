import { useState, useEffect, useCallback } from "react";
import type { AgentChange } from "./MergeChangesPanel";
import { generateMockChanges } from "./MergeChangesPanel";

export interface MergedDetectionData {
  detectionId: string;
  detectionName: string;
  scenario: string;
  riskScore: number;
  triggeredOn: string;
  accounts: { accountId: string; accountName: string; role: string }[];
  transactions: {
    txnId: string;
    date: string;
    amount: string;
    type: string;
    direction: string;
    counterparty: string;
  }[];
  keyIndicators: string[];
}

export interface WorkflowMergeEvent {
  id: string;
  workflowName: string;
  workflowType: string;
  subjectName: string;
  mergedAt: string;
  slaDeadline: string;
  completedActions: string[];
  totalActions: number;
  newDetection: MergedDetectionData;
}

interface WorkflowMergeBannerProps {
  mergeEvents: WorkflowMergeEvent[];
  onDismiss: (eventId: string) => void;
  onReviewNewData: (eventId: string) => void;
  onIntegrateWithAgent: (eventId: string) => void;
}

// --- Icons ---

function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M8.575 3.483L1.517 15.833C1.361 16.103 1.278 16.41 1.278 16.722C1.278 17.035 1.361 17.342 1.517 17.612C1.673 17.882 1.897 18.106 2.167 18.262C2.437 18.418 2.744 18.501 3.057 18.5H17.173C17.486 18.501 17.793 18.418 18.063 18.262C18.333 18.106 18.557 17.882 18.713 17.612C18.869 17.342 18.952 17.035 18.952 16.722C18.952 16.41 18.869 16.103 18.713 15.833L11.655 3.483C11.499 3.213 11.275 2.99 11.005 2.834C10.735 2.678 10.428 2.596 10.115 2.596C9.802 2.596 9.495 2.678 9.225 2.834C8.955 2.99 8.731 3.213 8.575 3.483Z"
        stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      />
      <path d="M10.115 7.5V11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.115 15.5H10.125" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MergeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1V15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 5L8 1L13 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 8L8 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 8L8 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M12 4L4 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 4L12 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SparklesIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function formatTimeAgo(isoString: string): string {
  const now = new Date();
  const then = new Date(isoString);
  const diffMs = now.getTime() - then.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  return `${diffHr}h ago`;
}

function SingleMergeBanner({
  event,
  onDismiss,
  onReviewNewData,
  onIntegrateWithAgent,
  isNew,
}: {
  event: WorkflowMergeEvent;
  onDismiss: (id: string) => void;
  onReviewNewData: (id: string) => void;
  onIntegrateWithAgent: (id: string) => void;
  isNew: boolean;
}) {
  const det = event.newDetection;
  const completedCount = event.completedActions.length;

  return (
    <div
      className={`bg-[#b45309] border border-[#d97706] rounded-[8px] px-[16px] py-[14px] w-full transition-all duration-500 ${
        isNew ? "animate-[bannerPulse_0.6s_ease-in-out]" : ""
      }`}
    >
      <div className="flex items-start gap-[12px]">
        <div className="shrink-0 mt-[1px]">
          <AlertIcon />
        </div>

        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-start justify-between gap-[12px]">
            <div className="flex-1 min-w-0">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[20px] text-white">
                New Detection Merged Into Active Workflow
              </p>
              <p className="font-['Inter',sans-serif] text-[13px] leading-[18px] text-white/90 mt-[4px]">
                <span className="font-semibold text-white">"{det.detectionName}"</span> (Risk Score: {det.riskScore}) has been
                appended to your active <span className="font-semibold text-white">{event.workflowType}</span> workflow
                for <span className="font-semibold text-white">{event.subjectName}</span>. SLA deadline is unchanged.
              </p>
            </div>

            <button
              onClick={() => onDismiss(event.id)}
              className="shrink-0 p-[4px] rounded-[4px] hover:bg-white/15 transition-colors cursor-pointer mt-[-2px]"
              title="Dismiss"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Detail chips */}
          <div className="flex flex-wrap items-center gap-[8px] mt-[10px]">
            <div className="flex items-center gap-[4px] bg-white/15 rounded-[4px] px-[8px] py-[3px]">
              <MergeIcon />
              <span className="font-['Inter',sans-serif] text-[11px] text-white/90">
                Merged into: {event.workflowName}
              </span>
            </div>
            <div className="bg-white/15 rounded-[4px] px-[8px] py-[3px]">
              <span className="font-['Inter',sans-serif] text-[11px] text-white/90">
                Scenario: {det.scenario}
              </span>
            </div>
            <div className="bg-white/15 rounded-[4px] px-[8px] py-[3px]">
              <span className="font-['Inter',sans-serif] text-[11px] text-white/90">
                {det.transactions.length} new transaction{det.transactions.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="bg-white/15 rounded-[4px] px-[8px] py-[3px]">
              <span className="font-['Inter',sans-serif] text-[11px] text-white/90">
                SLA: {new Date(event.slaDeadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
            </div>
            <div className="bg-white/15 rounded-[4px] px-[8px] py-[3px]">
              <span className="font-['Inter',sans-serif] text-[11px] text-white/90">
                {formatTimeAgo(event.mergedAt)}
              </span>
            </div>
          </div>

          {/* Context + Actions */}
          <div className="flex items-center justify-between gap-[12px] mt-[12px] pt-[10px] border-t border-white/20">
            <div className="flex items-center gap-[6px] min-w-0">
              <div className="shrink-0 size-[6px] bg-[#fbbf24] rounded-full" />
              <p className="font-['Inter',sans-serif] text-[12px] leading-[16px] text-[#fef3c7]">
                {completedCount}/{event.totalActions} actions completed — new data can be integrated into your existing work
              </p>
            </div>

            <div className="flex items-center gap-[8px] shrink-0">
              <button
                onClick={() => onIntegrateWithAgent(event.id)}
                className="flex items-center gap-[6px] bg-white text-[#92400e] h-[30px] px-[14px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[12px] cursor-pointer hover:bg-[#fef3c7] transition-colors whitespace-nowrap"
              >
                <SparklesIcon />
                Integrate with Agent
              </button>
              <button
                onClick={() => onReviewNewData(event.id)}
                className="flex items-center gap-[6px] bg-white/15 text-white h-[30px] px-[14px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[12px] cursor-pointer hover:bg-white/25 transition-colors border border-white/30 whitespace-nowrap"
              >
                <EyeIcon />
                Review New Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkflowMergeBanner({
  mergeEvents,
  onDismiss,
  onReviewNewData,
  onIntegrateWithAgent,
}: WorkflowMergeBannerProps) {
  const [newEventIds, setNewEventIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const ids = new Set(mergeEvents.map((e) => e.id));
    setNewEventIds(ids);
    const timer = setTimeout(() => setNewEventIds(new Set()), 700);
    return () => clearTimeout(timer);
  }, [mergeEvents.length]);

  if (mergeEvents.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-[8px]">
        {mergeEvents.map((event) => (
          <SingleMergeBanner
            key={event.id}
            event={event}
            onDismiss={onDismiss}
            onReviewNewData={onReviewNewData}
            onIntegrateWithAgent={onIntegrateWithAgent}
            isNew={newEventIds.has(event.id)}
          />
        ))}
      </div>

      <style>{`
        @keyframes bannerPulse {
          0% { opacity: 0; transform: translateY(-8px); }
          50% { opacity: 1; transform: translateY(2px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// --- Review New Data Modal ---

function ModalCloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M15 5L5 15" stroke="#656c78" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 5L15 15" stroke="#656c78" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="#16a34a" strokeWidth="1.5" />
      <path d="M5 8.5L7 10.5L11 6.5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RiskBadge({ score }: { score: number }) {
  const color = score >= 80 ? "#dc2626" : score >= 50 ? "#d97706" : "#16a34a";
  const label = score >= 80 ? "High" : score >= 50 ? "Medium" : "Low";
  return (
    <span
      className="inline-flex items-center gap-[4px] px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[12px]"
      style={{ backgroundColor: `${color}15`, color }}
    >
      <span className="size-[6px] rounded-full" style={{ backgroundColor: color }} />
      {label} ({score})
    </span>
  );
}

const thClass = "bg-[#f0f4f8] px-[12px] py-[10px] text-left font-['Inter',sans-serif] font-semibold text-[12px] leading-[16px] text-[#25282e] whitespace-nowrap";
const tdClass = "px-[12px] py-[10px] font-['Inter',sans-serif] font-normal text-[13px] leading-[18px] text-[#25282e] border-b border-[#e7ecf1]";

interface ReviewNewDataModalProps {
  event: WorkflowMergeEvent | null;
  onClose: () => void;
  onIntegrate: (eventId: string) => void;
}

export function ReviewNewDataModal({ event, onClose, onIntegrate }: ReviewNewDataModalProps) {
  if (!event) return null;

  const det = event.newDetection;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative bg-white rounded-[12px] shadow-2xl w-[900px] max-w-[90vw] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-[24px] pb-[16px] shrink-0">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-[10px] mb-[4px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[18px] leading-[22px] text-[#25282e]">
                New Merged Detection Data
              </p>
              <RiskBadge score={det.riskScore} />
            </div>
            <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] mt-[4px]">
              Review the new data appended to <span className="font-semibold text-[#25282e]">{event.workflowName}</span> for <span className="font-semibold text-[#25282e]">{event.subjectName}</span>.
              The AI Agent can integrate this into your completed work.
            </p>
          </div>
          <button
            className="flex items-center justify-center p-[8px] rounded-[6px] cursor-pointer hover:bg-[#f0f4f8] transition-colors shrink-0 ml-[16px]"
            onClick={onClose}
          >
            <ModalCloseIcon />
          </button>
        </div>

        <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-[24px]">

          {/* Detection Summary */}
          <div className="bg-[#fffbeb] border border-[#fde68a] rounded-[8px] p-[16px] mb-[24px]">
            <div className="flex items-center gap-[8px] mb-[10px]">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M8.575 3.483L1.517 15.833C1.361 16.103 1.278 16.41 1.278 16.722C1.278 17.035 1.361 17.342 1.517 17.612C1.673 17.882 1.897 18.106 2.167 18.262C2.437 18.418 2.744 18.501 3.057 18.5H17.173C17.486 18.501 17.793 18.418 18.063 18.262C18.333 18.106 18.557 17.882 18.713 17.612C18.869 17.342 18.952 17.035 18.952 16.722C18.952 16.41 18.869 16.103 18.713 15.833L11.655 3.483C11.499 3.213 11.275 2.99 11.005 2.834C10.735 2.678 10.428 2.596 10.115 2.596C9.802 2.596 9.495 2.678 9.225 2.834C8.955 2.99 8.731 3.213 8.575 3.483Z" fill="#d97706" />
                <path d="M10.115 7.5V11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="10.115" cy="15" r="0.8" fill="white" />
              </svg>
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#92400e]">
                {det.detectionName}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-[24px] gap-y-[8px]">
              <div className="flex items-center gap-[8px]">
                <span className="font-['Inter',sans-serif] text-[12px] text-[#78716c]">Detection ID:</span>
                <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{det.detectionId}</span>
              </div>
              <div className="flex items-center gap-[8px]">
                <span className="font-['Inter',sans-serif] text-[12px] text-[#78716c]">Scenario:</span>
                <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{det.scenario}</span>
              </div>
              <div className="flex items-center gap-[8px]">
                <span className="font-['Inter',sans-serif] text-[12px] text-[#78716c]">Triggered:</span>
                <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{det.triggeredOn}</span>
              </div>
              <div className="flex items-center gap-[8px]">
                <span className="font-['Inter',sans-serif] text-[12px] text-[#78716c]">Risk Score:</span>
                <RiskBadge score={det.riskScore} />
              </div>
            </div>
          </div>

          {/* Key Indicators */}
          <div className="mb-[24px]">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[10px]">Key Indicators</p>
            <div className="flex flex-col gap-[6px]">
              {det.keyIndicators.map((indicator, i) => (
                <div key={i} className="flex items-start gap-[8px]">
                  <div className="shrink-0 mt-[4px] size-[6px] rounded-full bg-[#d97706]" />
                  <p className="font-['Inter',sans-serif] text-[13px] leading-[18px] text-[#374151]">{indicator}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Involved Accounts */}
          <div className="mb-[24px]">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[10px]">Involved Accounts</p>
            <div className="border border-[#e7ecf1] rounded-[6px] overflow-hidden">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className={thClass}>Account ID</th>
                    <th className={thClass}>Account Name</th>
                    <th className={thClass}>Role in Detection</th>
                  </tr>
                </thead>
                <tbody>
                  {det.accounts.map((acct, i) => (
                    <tr key={i}>
                      <td className={`${tdClass} text-[#0074e8] font-semibold`}>{acct.accountId}</td>
                      <td className={tdClass}>{acct.accountName}</td>
                      <td className={tdClass}>
                        <span className={`inline-flex px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] text-[11px] font-semibold ${
                          acct.role === "Originator" ? "bg-[#dbeafe] text-[#1d4ed8]" : "bg-[#f3e8ff] text-[#7c3aed]"
                        }`}>
                          {acct.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* New Transactions */}
          <div className="mb-[24px]">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[10px]">
              New Transactions ({det.transactions.length})
            </p>
            <div className="border border-[#e7ecf1] rounded-[6px] overflow-hidden">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className={thClass}>Txn ID</th>
                    <th className={thClass}>Date</th>
                    <th className={thClass}>Amount</th>
                    <th className={thClass}>Type</th>
                    <th className={thClass}>Direction</th>
                    <th className={thClass}>Counterparty</th>
                  </tr>
                </thead>
                <tbody>
                  {det.transactions.map((txn, i) => (
                    <tr key={i} className="bg-[#fffbeb]/40">
                      <td className={`${tdClass} text-[#0074e8] font-semibold`}>{txn.txnId}</td>
                      <td className={tdClass}>{txn.date}</td>
                      <td className={`${tdClass} font-semibold`}>{txn.amount}</td>
                      <td className={tdClass}>{txn.type}</td>
                      <td className={tdClass}>
                        <span className={`inline-flex px-[6px] py-[1px] rounded-[3px] font-['Inter',sans-serif] text-[11px] font-semibold ${
                          txn.direction === "Debit" ? "bg-[#fee2e2] text-[#dc2626]" : "bg-[#dcfce7] text-[#16a34a]"
                        }`}>
                          {txn.direction}
                        </span>
                      </td>
                      <td className={tdClass}>{txn.counterparty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Work Already Completed */}
          <div className="mb-[16px]">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[10px]">
              Work Already Completed ({event.completedActions.length}/{event.totalActions} actions)
            </p>
            <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-[8px] p-[14px]">
              <div className="flex flex-col gap-[8px]">
                {event.completedActions.map((action, i) => (
                  <div key={i} className="flex items-center gap-[8px]">
                    <CheckCircleIcon />
                    <p className="font-['Inter',sans-serif] text-[13px] text-[#166534]">{action}</p>
                  </div>
                ))}
              </div>
              <div className="mt-[12px] pt-[10px] border-t border-[#bbf7d0]">
                <p className="font-['Inter',sans-serif] text-[12px] text-[#15803d]">
                  The AI Agent will analyze the new detection data against these completed actions and produce an updated assessment — no need to redo any work.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f9fafb] border-t border-[#e7ecf1] px-[24px] py-[16px] flex items-center justify-between shrink-0 rounded-b-[12px]">
          <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">
            The agent will integrate this data into your narrative, risk assessment, and evidence board.
          </p>
          <div className="flex items-center gap-[10px]">
            <button
              onClick={onClose}
              className="h-[36px] px-[20px] rounded-[6px] font-['Inter',sans-serif] font-semibold text-[13px] text-[#656c78] cursor-pointer hover:bg-[#e7ecf1] transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => { onIntegrate(event.id); onClose(); }}
              className="flex items-center gap-[6px] h-[36px] px-[20px] bg-[#0074e8] hover:bg-[#005bb5] text-white rounded-[6px] font-['Inter',sans-serif] font-semibold text-[13px] cursor-pointer transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Integrate with Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Agent Integration Status Banner ---

export type IntegrationStatus = "idle" | "integrating" | "complete";

interface IntegrationStatusBannerProps {
  status: IntegrationStatus;
  onDismiss: () => void;
  eventSummary?: string;
}

export function IntegrationStatusBanner({ status, onDismiss, eventSummary }: IntegrationStatusBannerProps) {
  if (status === "idle") return null;

  return (
    <div
      className={`rounded-[8px] px-[16px] py-[12px] w-full flex items-center gap-[12px] transition-all duration-300 ${
        status === "integrating"
          ? "bg-[#eff6ff] border border-[#bfdbfe]"
          : "bg-[#f0fdf4] border border-[#bbf7d0]"
      }`}
    >
      {status === "integrating" ? (
        <div className="shrink-0">
          <svg width="20" height="20" viewBox="0 0 20 20" className="animate-spin">
            <circle cx="10" cy="10" r="8" stroke="#93c5fd" strokeWidth="2" fill="none" />
            <path d="M10 2a8 8 0 0 1 8 8" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      ) : (
        <div className="shrink-0">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="9" fill="#16a34a" />
            <path d="M6 10.5L8.5 13L14 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      <div className="flex-1 min-w-0">
        {status === "integrating" ? (
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#1d4ed8]">
              Agent is integrating new detection data...
            </p>
            <p className="font-['Inter',sans-serif] text-[12px] text-[#3b82f6] mt-[2px]">
              Analyzing new transactions, updating narrative, and revising risk assessment
            </p>
          </div>
        ) : (
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#166534]">
              Integration complete — your work has been updated
            </p>
            <p className="font-['Inter',sans-serif] text-[12px] text-[#15803d] mt-[2px]">
              {eventSummary || "Narrative, risk scores, and evidence board have been updated with the merged detection data. All previously completed actions remain valid."}
            </p>
          </div>
        )}
      </div>

      {status === "complete" && (
        <button
          onClick={onDismiss}
          className="shrink-0 px-[12px] h-[28px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[12px] text-[#166534] cursor-pointer hover:bg-[#dcfce7] transition-colors"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}

// --- Hook ---

export function useWorkflowMergeEvents(activeInvestigationId: string | null) {
  const [mergeEvents, setMergeEvents] = useState<WorkflowMergeEvent[]>([]);
  const [hasTriggered, setHasTriggered] = useState<Record<string, boolean>>({});
  const [reviewingEventId, setReviewingEventId] = useState<string | null>(null);
  const [integrationStatus, setIntegrationStatus] = useState<IntegrationStatus>("idle");
  const [agentChanges, setAgentChanges] = useState<AgentChange[]>([]);

  // Simulate a merge event after entering an investigation
  useEffect(() => {
    if (!activeInvestigationId) return;
    if (hasTriggered[activeInvestigationId]) return;

    const timer = setTimeout(() => {
      const now = new Date();
      const sla = new Date(now);
      sla.setDate(sla.getDate() + 5);

      const mockEvent: WorkflowMergeEvent = {
        id: `merge-${activeInvestigationId}-${Date.now()}`,
        workflowName: "AML Investigation Workflow",
        workflowType: "AML/KYC",
        subjectName: "David Kowalski",
        mergedAt: now.toISOString(),
        slaDeadline: sla.toISOString(),
        completedActions: [
          "Customer profile and KYC documentation reviewed",
          "Transaction analysis — 47 transactions across 3 accounts reviewed",
          "Sanctions and PEP screening completed — no matches",
          "Adverse media search completed — 2 articles flagged for review",
        ],
        totalActions: 8,
        newDetection: {
          detectionId: `DET-${Math.floor(1000 + Math.random() * 9000)}`,
          detectionName: "Structuring Alert — Multiple Cash Deposits Below $10K",
          scenario: "Cash Structuring",
          riskScore: 82,
          triggeredOn: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
          accounts: [
            { accountId: "ACC-7821", accountName: "Kowalski Checking - Primary", role: "Originator" },
            { accountId: "ACC-7822", accountName: "Kowalski Savings - Joint", role: "Beneficiary" },
          ],
          transactions: [
            { txnId: "TRX-90412", date: "03/14/2026", amount: "USD 9,800.00", type: "Cash Deposit", direction: "Credit", counterparty: "Branch Teller #4421" },
            { txnId: "TRX-90415", date: "03/14/2026", amount: "USD 9,500.00", type: "Cash Deposit", direction: "Credit", counterparty: "Branch Teller #4421" },
            { txnId: "TRX-90418", date: "03/15/2026", amount: "USD 9,900.00", type: "Cash Deposit", direction: "Credit", counterparty: "Branch Teller #2208" },
            { txnId: "TRX-90421", date: "03/15/2026", amount: "USD 8,700.00", type: "Cash Deposit", direction: "Credit", counterparty: "ATM #1192" },
            { txnId: "TRX-90430", date: "03/16/2026", amount: "USD 9,200.00", type: "Internal Transfer", direction: "Debit", counterparty: "ACC-7822 (Savings)" },
          ],
          keyIndicators: [
            "5 cash deposits totaling $47,100 over 3 days — all individually below $10,000 CTR threshold",
            "Deposits made across 2 branches and 1 ATM to avoid single-teller detection",
            "Immediate internal transfer of $9,200 to savings account following deposits",
            "Pattern consistent with structuring to evade Currency Transaction Reporting (CTR) requirements",
            "Subject has no prior history of cash-intensive business activity",
          ],
        },
      };

      setMergeEvents((prev) => [mockEvent, ...prev]);
      setHasTriggered((prev) => ({ ...prev, [activeInvestigationId]: true }));
    }, 6000);

    return () => clearTimeout(timer);
  }, [activeInvestigationId, hasTriggered]);

  const dismissEvent = useCallback((eventId: string) => {
    setMergeEvents((prev) => prev.filter((e) => e.id !== eventId));
  }, []);

  const reviewNewData = useCallback((eventId: string) => {
    setReviewingEventId(eventId);
  }, []);

  const closeReview = useCallback(() => {
    setReviewingEventId(null);
  }, []);

  const integrateWithAgent = useCallback((eventId: string) => {
    setIntegrationStatus("integrating");
    setMergeEvents((prev) => prev.filter((e) => e.id !== eventId));
    setReviewingEventId(null);

    // Simulate agent processing, then show changes
    setTimeout(() => {
      setAgentChanges(generateMockChanges());
      setIntegrationStatus("complete");
    }, 4000);
  }, []);

  const acceptChange = useCallback((changeId: string) => {
    setAgentChanges((prev) =>
      prev.map((c) => (c.id === changeId ? { ...c, status: "accepted" as const } : c))
    );
  }, []);

  const rejectChange = useCallback((changeId: string) => {
    setAgentChanges((prev) =>
      prev.map((c) => (c.id === changeId ? { ...c, status: "rejected" as const } : c))
    );
  }, []);

  const acceptAllChanges = useCallback(() => {
    setAgentChanges((prev) =>
      prev.map((c) => (c.status === "pending" ? { ...c, status: "accepted" as const } : c))
    );
  }, []);

  const dismissIntegration = useCallback(() => {
    setIntegrationStatus("idle");
    setAgentChanges([]);
  }, []);

  // Clear events when leaving investigation
  useEffect(() => {
    if (!activeInvestigationId) {
      setMergeEvents([]);
      setIntegrationStatus("idle");
      setReviewingEventId(null);
      setAgentChanges([]);
    }
  }, [activeInvestigationId]);

  const reviewingEvent = mergeEvents.find((e) => e.id === reviewingEventId) ?? null;

  return {
    mergeEvents,
    dismissEvent,
    reviewNewData,
    closeReview,
    integrateWithAgent,
    reviewingEvent,
    integrationStatus,
    dismissIntegration,
    agentChanges,
    acceptChange,
    rejectChange,
    acceptAllChanges,
  };
}