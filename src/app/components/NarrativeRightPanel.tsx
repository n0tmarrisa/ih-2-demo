import { useState } from "react";
import svgPaths from "../../imports/svg-ic926pavty";

// --- SVG Icons ---

function ChevronDownIcon({ rotated }: { rotated?: boolean }) {
  return (
    <div className={`transition-transform duration-200 ${rotated ? "rotate-180" : ""}`}>
      <svg width="12" height="8" viewBox="0 0 12 7.41" fill="none">
        <path d={svgPaths.p180a8a80} fill="#656C78" />
      </svg>
    </div>
  );
}

function MoreIcon() {
  return (
    <div className="shrink-0 size-[20px] relative">
      <div className="absolute inset-[12.5%_39.58%_12.5%_41.67%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.75 15">
          <path clipRule="evenodd" d={svgPaths.p3235f480} fill="#5F6368" fillRule="evenodd" />
        </svg>
      </div>
    </div>
  );
}

function CompletedCheckIcon() {
  return (
    <div className="shrink-0 size-[24px] relative">
      <div className="absolute inset-[8.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d={svgPaths.p4baaff0} fill="#008933" />
        </svg>
      </div>
    </div>
  );
}

function EmptyCircleIcon() {
  return (
    <div className="shrink-0 size-[24px] relative">
      <div className="absolute inset-[8.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d={svgPaths.p1d209b80} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function ComplianceCheckIcon() {
  return (
    <div className="shrink-0 size-[20px] relative">
      <div className="absolute inset-[8.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
          <path d={svgPaths.p5c79b00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function ComplianceCompletedIcon() {
  return (
    <div className="shrink-0 size-[16px] relative">
      <div className="absolute inset-[8.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
          <path d={svgPaths.p2f12a180} fill="#006529" />
        </svg>
      </div>
    </div>
  );
}

// --- Types ---

interface SectionStatus {
  id: string;
  title: string;
  completed: boolean;
}

interface Detection {
  id: string;
  amount: string;
  relevance: string;
  description: string;
  date: string;
}

interface ComplianceItem {
  label: string;
  subtitle: string;
  completed: boolean;
}

interface ValidationItem {
  label: string;
  status: "PENDING" | "INCOMPLETE" | "COMPLETE";
}

interface NarrativeRightPanelProps {
  selectedSectionIndex: number;
  sectionStatuses: SectionStatus[];
}

// --- Data per section ---

const detectionsBySection: Record<number, Detection[]> = {
  0: [
    { id: "AML-2025-2891", amount: "$743,000", relevance: "100% Relevance", description: "Offshore wire transfers - layering pattern", date: "Date: Nov 15, 2025" },
    { id: "AML-2025-2847", amount: "$425,000", relevance: "98% Relevance", description: "Offshore wire transfers - layering pattern", date: "Date: Nov 14, 2025" },
    { id: "AML-2025-2891", amount: "$180,000", relevance: "97% Relevance", description: "Unusual wire pattern - inconclusive", date: "Date: Nov 13, 2025" },
  ],
  1: [
    { id: "AML-2025-2891", amount: "$743,000", relevance: "100% Relevance", description: "Offshore wire transfers - layering pattern", date: "Date: Nov 15, 2025" },
    { id: "AML-2025-2847", amount: "$425,000", relevance: "98% Relevance", description: "Offshore wire transfers - layering pattern", date: "Date: Nov 14, 2025" },
  ],
  2: [
    { id: "AML-2025-2891", amount: "$743,000", relevance: "100% Relevance", description: "Velocity anomaly - 6200% increase", date: "Date: Nov 15, 2025" },
    { id: "AML-2025-2847", amount: "$425,000", relevance: "98% Relevance", description: "Shell company indicators - Meridian Holdings", date: "Date: Nov 14, 2025" },
    { id: "AML-2025-2891", amount: "$180,000", relevance: "97% Relevance", description: "Geographic risk - new corridors", date: "Date: Nov 13, 2025" },
  ],
  3: [
    { id: "CS-2024-0892", amount: "$328,500", relevance: "94% Relevance", description: "SEC investigation - adverse media match", date: "Date: Mar 22, 2024" },
  ],
  4: [
    { id: "AML-2024-1822", amount: "$156,000", relevance: "87% Relevance", description: "Prior escalated detection - inconclusive", date: "Date: Sep 8, 2024" },
    { id: "AML-2025-2847", amount: "$425,000", relevance: "95% Relevance", description: "Funnel account activity - concurrent", date: "Date: Nov 14, 2025" },
  ],
  5: [
    { id: "AML-2025-2891", amount: "$743,000", relevance: "100% Relevance", description: "Offshore wire transfers - layering pattern", date: "Date: Nov 15, 2025" },
    { id: "AML-2025-2847", amount: "$425,000", relevance: "98% Relevance", description: "Offshore wire transfers - layering pattern", date: "Date: Nov 14, 2025" },
    { id: "AML-2025-2891", amount: "$180,000", relevance: "97% Relevance", description: "Unusual wire pattern - inconclusive", date: "Date: Nov 13, 2025" },
  ],
};

const summaryBySection: Record<number, { totalValue: string; entities: number; countries: number }> = {
  0: { totalValue: "$1.2M", entities: 3, countries: 3 },
  1: { totalValue: "$1.17M", entities: 2, countries: 3 },
  2: { totalValue: "$1.35M", entities: 4, countries: 3 },
  3: { totalValue: "$328K", entities: 2, countries: 1 },
  4: { totalValue: "$581K", entities: 3, countries: 2 },
  5: { totalValue: "$1.35M", entities: 4, countries: 3 },
};

const validationBySection: Record<number, ValidationItem[]> = {
  0: [
    { label: "Content Quality", status: "COMPLETE" },
    { label: "Regulatory Tone", status: "COMPLETE" },
    { label: "Evidence Coverage", status: "COMPLETE" },
  ],
  1: [
    { label: "Content Quality", status: "PENDING" },
    { label: "Regulatory Tone", status: "PENDING" },
    { label: "Evidence Coverage", status: "INCOMPLETE" },
  ],
  2: [
    { label: "Content Quality", status: "PENDING" },
    { label: "Regulatory Tone", status: "PENDING" },
    { label: "Evidence Coverage", status: "PENDING" },
  ],
  3: [
    { label: "Content Quality", status: "PENDING" },
    { label: "Regulatory Tone", status: "INCOMPLETE" },
    { label: "Evidence Coverage", status: "INCOMPLETE" },
  ],
  4: [
    { label: "Content Quality", status: "PENDING" },
    { label: "Regulatory Tone", status: "PENDING" },
    { label: "Evidence Coverage", status: "INCOMPLETE" },
  ],
  5: [
    { label: "Content Quality", status: "PENDING" },
    { label: "Regulatory Tone", status: "PENDING" },
    { label: "Evidence Coverage", status: "INCOMPLETE" },
  ],
};

const complianceLabels = [
  "Subject Identification",
  "Activity Description",
  "Indicators Documented",
  "Adverse Media Checked",
  "Actions Logged",
  "Conclusions Finalised",
];

const complianceSubtitles: Record<string, Record<string, string>> = {
  completed: {
    "Subject Identification": "Customer ID and Profile documented",
    "Activity Description": "Review complete",
    "Indicators Documented": "All indicators documented",
    "Adverse Media Checked": "Media screening complete",
    "Actions Logged": "All actions logged",
    "Conclusions Finalised": "Conclusions finalised",
  },
  pending: {
    "Subject Identification": "Customer ID and Profile documented",
    "Activity Description": "Awaiting Review",
    "Indicators Documented": "Not Started",
    "Adverse Media Checked": "Not Started",
    "Actions Logged": "Not Started",
    "Conclusions Finalised": "Not Started",
  },
};

// --- Collapsible Section ---

function CollapsibleSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white relative rounded-[8px] w-full">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="px-[16px] py-[12px]">
        {/* Header */}
        <div className="flex items-center gap-[12px] mb-[8px] cursor-pointer" onClick={() => setOpen(!open)}>
          <ChevronDownIcon rotated={!open} />
          <div className="flex-1 flex items-center justify-between">
            <span className="font-['Inter',sans-serif] font-bold text-[14px] leading-[18px] text-[#25282e]">{title}</span>
            <MoreIcon />
          </div>
        </div>

        {/* Content */}
        {open && <div className="mt-[8px]">{children}</div>}
      </div>
    </div>
  );
}

// --- Status Tag ---

function StatusTag({ status }: { status: "PENDING" | "INCOMPLETE" | "COMPLETE" }) {
  const config = {
    PENDING: { bg: "bg-[#faede6]", text: "text-[#ba4707]" },
    INCOMPLETE: { bg: "bg-[#fff2f0]", text: "text-[#b5161b]" },
    COMPLETE: { bg: "bg-[#deffe7]", text: "text-[#006529]" },
  };
  const c = config[status];
  return (
    <div className={`${c.bg} flex items-center px-[6px] h-[20px] rounded-[6px]`}>
      <span className={`font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] ${c.text} whitespace-nowrap`}>{status}</span>
    </div>
  );
}

// --- Main Component ---

export function NarrativeRightPanel({ selectedSectionIndex, sectionStatuses }: NarrativeRightPanelProps) {
  const detections = detectionsBySection[selectedSectionIndex] || detectionsBySection[0];
  const summary = summaryBySection[selectedSectionIndex] || summaryBySection[0];
  const validation = validationBySection[selectedSectionIndex] || validationBySection[1];

  const completedCount = sectionStatuses.filter((s) => s.completed).length;
  const totalSteps = sectionStatuses.length;
  const completenessPercent = Math.round((completedCount / totalSteps) * 100);

  // Compliance checks map to sections
  const complianceItems: ComplianceItem[] = complianceLabels.map((label, idx) => {
    const isCompleted = sectionStatuses[idx]?.completed || false;
    return {
      label,
      subtitle: isCompleted ? complianceSubtitles.completed[label] : complianceSubtitles.pending[label],
      completed: isCompleted,
    };
  });

  return (
    <div className="w-[330px] shrink-0 flex flex-col gap-[24px]">
      {/* Case Evidence Summary */}
      <CollapsibleSection title="Case Evidence Summary">
        {/* Tags */}
        <div className="flex gap-[4px] mb-[8px]">
          <div className="bg-[#e6f7ff] flex items-center px-[6px] h-[20px] rounded-[6px]">
            <span className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-[#005ac2] whitespace-nowrap">MONEY LAUNDERING - LAYERING</span>
          </div>
          <div className="bg-[#deffe7] flex items-center px-[6px] h-[20px] rounded-[6px]">
            <span className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-[#006529] whitespace-nowrap">ACTIVE</span>
          </div>
        </div>

        {/* Divider */}
        <div className="bg-[#e7ecf1] h-px w-full mb-[8px]" />

        {/* Linked Detections label */}
        <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78] mb-[8px]">Linked Detections</p>

        {/* Detection cards */}
        <div className="flex flex-col gap-[8px] mb-[8px]">
          {detections.map((det, i) => (
            <div key={`${det.id}-${i}`} className="bg-[#f8fafc] rounded-[6px] px-[16px] py-[12px]">
              <div className="flex items-center justify-between mb-[4px]">
                <span className="font-['Inter',sans-serif] font-bold text-[14px] leading-[21px] text-[#25282e]">{det.id}</span>
                <div className="flex flex-col items-end">
                  <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#656c78]">{det.amount}</span>
                  <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">{det.relevance}</span>
                </div>
              </div>
              <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#656c78] mb-[4px]">{det.description}</p>
              <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">{det.date}</p>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="flex gap-[8px]">
          <div className="bg-[#f8fafc] rounded-[3px] p-[16px] flex flex-col items-center justify-center">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#25282e]">{summary.totalValue}</span>
            <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">Total Value</span>
          </div>
          <div className="bg-[#f8fafc] rounded-[3px] p-[16px] flex-1 flex flex-col items-center justify-center">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#25282e]">{summary.entities}</span>
            <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">Entities</span>
          </div>
          <div className="bg-[#f8fafc] rounded-[3px] p-[16px] flex-1 flex flex-col items-center justify-center">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#25282e]">{summary.countries}</span>
            <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">Countries</span>
          </div>
        </div>
      </CollapsibleSection>

      {/* SAR Completeness */}
      <CollapsibleSection title="SAR Completeness">
        {/* Completeness Score */}
        <div className="flex items-center justify-between mb-[8px]">
          <span className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#656c78]">Completeness Score</span>
          <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0074e8]">{completedCount}/{totalSteps} Steps</span>
        </div>

        {/* Progress bar */}
        <div className="flex w-full rounded-[6px] overflow-hidden mb-[12px]">
          <div
            className="bg-[#43b766] h-[20px] flex items-center justify-center transition-all duration-300"
            style={{ width: `${Math.max(completenessPercent, 10)}%` }}
          >
            <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-white">{completenessPercent}%</span>
          </div>
          <div className="bg-[#d0d7de] h-[20px] flex-1" />
        </div>

        {/* Section checklist */}
        <div className="flex flex-col gap-[7px]">
          {sectionStatuses.map((section) => (
            <div key={section.id} className="flex items-center gap-[8px]">
              {section.completed ? <CompletedCheckIcon /> : <EmptyCircleIcon />}
              <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e]">{section.title}</span>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Validation Progress */}
      <CollapsibleSection title="Validation Progress">
        <div className="flex flex-col gap-[8px]">
          {validation.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e]">{item.label}</span>
              <StatusTag status={item.status} />
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Compliance Checks */}
      <CollapsibleSection title="Compliance Checks">
        <div className="flex flex-col gap-[8px]">
          {complianceItems.map((item) => (
            <div
              key={item.label}
              className={`rounded-[6px] px-[12px] py-[8px] flex items-start gap-[8px] ${
                item.completed ? "bg-[rgba(222,255,231,0.3)]" : "bg-[#f0f4f8]"
              }`}
            >
              {item.completed ? <ComplianceCompletedIcon /> : <ComplianceCheckIcon />}
              <div className="flex flex-col">
                <span className={`font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] ${item.completed ? "text-[#006529]" : "text-[#25282e]"}`}>
                  {item.label}
                </span>
                <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e]">{item.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </CollapsibleSection>
    </div>
  );
}
