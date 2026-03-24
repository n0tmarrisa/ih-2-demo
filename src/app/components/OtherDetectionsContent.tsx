import { useState } from "react";
import svgPaths from "../../imports/svg-u9ekjdfe1x";

const otherSubTabs = ["Open Detections", "Closed Detections"];

const otherRows = [
  {
    crimeType: "C4I",
    description: "AML08 Several cash deposits as different branches...",
    score: 90,
    eventDate: "25/03/2024",
    outcome: null,
    workflow: "C41 Triage",
    detectionCreated: "25/03/2024,\n03:21:23",
    reviewedOn: "",
    reviewedBy: "Ajay Patel",
  },
  {
    crimeType: "C4I",
    description: "AML08 Several cash deposits as different branches",
    score: 96,
    eventDate: "25/03/2024",
    outcome: null,
    workflow: "C41 Triage",
    detectionCreated: "25/03/2024,\n03:21:23",
    reviewedOn: "",
    reviewedBy: "Ajay Patel",
  },
  {
    crimeType: "Insurance Fraud",
    description: "AML08 Several cash deposits as different branches",
    score: 85,
    eventDate: "25/03/2024",
    outcome: null,
    workflow: "Insurance Fraud Investigation",
    detectionCreated: "25/03/2024,\n03:21:23",
    reviewedOn: "",
    reviewedBy: "Ajay Patel",
  },
  {
    crimeType: "C4I",
    description: "AML30 A high amount transaction",
    score: 88,
    eventDate: "25/03/2024",
    outcome: "FALSE POSITIVE" as const,
    workflow: "C41 Triage",
    detectionCreated: "25/03/2024,\n03:21:23",
    reviewedOn: "27/03/2023;\n9:30:01",
    reviewedBy: "Ajay Patel",
  },
  {
    crimeType: "C4I",
    description: "AML04 Unusually large cash deposits",
    score: 79,
    eventDate: "25/03/2024",
    outcome: "TRUE POSITIVE" as const,
    workflow: "C41 Triage",
    detectionCreated: "25/03/2024,\n03:21:23",
    reviewedOn: "27/03/2023;\n9:30:01",
    reviewedBy: "Ajay Patel",
  },
];

function SortIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[17.71%_19.8%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
          <path d={svgPaths.p1f3fed70} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function FilterIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[14.58%_15.62%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
          <path d={svgPaths.p170ed600} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function DocIcon() {
  return (
    <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0">
      <div className="overflow-clip relative shrink-0 size-[24px]">
        <div className="absolute inset-[12.5%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path d={svgPaths.p29a5000} fill="#0074E8" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function InteractiveCheckbox({
  checked,
  onChange,
  indeterminate,
}: {
  checked: boolean;
  onChange: () => void;
  indeterminate?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[6px] shrink-0 size-[24px] cursor-pointer ${
        checked || indeterminate ? "bg-[#0074e8]" : "bg-white"
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
    >
      {checked ? (
        <svg className="absolute inset-0 size-full" viewBox="0 0 24 24" fill="none">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="white" />
        </svg>
      ) : indeterminate ? (
        <svg className="absolute inset-0 size-full" viewBox="0 0 24 24" fill="none">
          <rect x="6" y="11" width="12" height="2" rx="1" fill="white" />
        </svg>
      ) : (
        <div
          aria-hidden="true"
          className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]"
        />
      )}
    </div>
  );
}

function OutcomeBadge({ value }: { value: string | null }) {
  if (!value) return null;
  if (value === "FALSE POSITIVE") {
    return (
      <div className="flex items-center gap-[6px]">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#16a34a" strokeWidth="1.5" />
          <path d="M5.5 8L7.2 9.7L10.5 6.3" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[16px] text-[#16a34a] whitespace-nowrap">
          FALSE POSITIVE
        </span>
      </div>
    );
  }
  // TRUE POSITIVE
  return (
    <div className="flex items-center gap-[6px]">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="#dc2626" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="2.5" fill="#dc2626" />
      </svg>
      <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[16px] text-[#dc2626] whitespace-nowrap">
        TRUE POSITIVE
      </span>
    </div>
  );
}

export function OtherDetectionsContent() {
  const [activeSubTab, setActiveSubTab] = useState(0);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const hasSelection = selectedRows.size > 0;

  const toggleRow = (index: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === otherRows.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(otherRows.map((_, i) => i)));
    }
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full px-[24px]">
      <div className="relative rounded-[6px] shrink-0 w-full">
        <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
          {/* Sub tabs */}
          <div className="bg-white relative shrink-0 w-full">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex items-center px-[16px] relative w-full">
                <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative">
                  {otherSubTabs.map((tab, index) => (
                    <div
                      key={tab}
                      className="content-stretch flex flex-col items-center relative shrink-0 cursor-pointer"
                      onClick={() => setActiveSubTab(index)}
                    >
                      <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0">
                        <p
                          className={`font-['Inter',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[14px] whitespace-nowrap ${
                            activeSubTab === index ? "text-[#005ac2]" : "text-[#656c78]"
                          }`}
                        >
                          {tab}
                        </p>
                      </div>
                      {activeSubTab === index ? (
                        <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" />
                      ) : (
                        <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full">
                          <div
                            aria-hidden="true"
                            className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative">
                    <div
                      aria-hidden="true"
                      className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Button bar */}
          <div className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
                {/* Left buttons */}
                <div className="content-stretch flex gap-[9px] items-start relative shrink-0">
                  {[
                    {
                      label: "True Positive",
                      iconPaths: [svgPaths.p30f29ea0, svgPaths.p22781380, svgPaths.p249b1400],
                      viewBox: "0 0 12 12",
                      inset: "12.5%",
                    },
                    {
                      label: "False Positive",
                      iconPaths: [svgPaths.p2f12a180],
                      viewBox: "0 0 13.3333 13.3333",
                      inset: "8.33%",
                    },
                    {
                      label: "Reset",
                      iconPaths: [svgPaths.pdf23680],
                      viewBox: "0 0 14 12",
                      inset: "12.5% 6.25%",
                    },
                  ].map((btn) => (
                    <div
                      key={btn.label}
                      className={`bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 ${
                        hasSelection ? "cursor-pointer hover:bg-[#f0f4f8]" : "opacity-30 pointer-events-none"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]"
                      />
                      <div className="overflow-clip relative shrink-0 size-[16px]">
                        <div className="absolute" style={{ inset: btn.inset }}>
                          <svg
                            className="absolute block size-full"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox={btn.viewBox}
                          >
                            {btn.iconPaths.map((p, i) => (
                              <path key={i} d={p} fill="#656C78" />
                            ))}
                          </svg>
                        </div>
                      </div>
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] not-italic shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
                        {btn.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right side — settings */}
                <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px min-w-px relative">
                  <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px] cursor-pointer">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[8.33%_9.47%]">
                        <svg
                          className="absolute block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 19.4542 20"
                        >
                          <path d={svgPaths.p306d88f0} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data table */}
          <div className="bg-white content-stretch flex items-start relative shrink-0 w-full overflow-x-auto">
            <table className="w-full min-w-[1300px]">
              <thead>
                <tr>
                  {/* Checkbox */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]">
                    <InteractiveCheckbox
                      checked={selectedRows.size === otherRows.length}
                      onChange={toggleAll}
                      indeterminate={selectedRows.size > 0 && selectedRows.size < otherRows.length}
                    />
                  </th>
                  {/* Financial Crime Type */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[168px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">
                        Financial Crime Type
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Description */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Description
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Score */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[90px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Score
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Event Date */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[120px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Event Date
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Outcome */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[140px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Outcome
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Workflow */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Workflow
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Detection Created On — blue text */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#0074e8] text-[14px] text-left whitespace-nowrap">
                        Detection Created On
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Reviewed On */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Reviewed On
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Reviewed By */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Reviewed By
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* More Details */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[80px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        More Details
                      </p>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {otherRows.map((row, index) => (
                  <tr key={index} className="hover:bg-[#f9fafb]">
                    {/* Checkbox */}
                    <td className="h-[77px] w-[40px] border-b border-[#e7ecf1]">
                      <div className="flex items-center px-[8px]">
                        <InteractiveCheckbox
                          checked={selectedRows.has(index)}
                          onChange={() => toggleRow(index)}
                        />
                      </div>
                    </td>
                    {/* Financial Crime Type */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">
                        {row.crimeType}
                      </p>
                    </td>
                    {/* Description */}
                    <td className="h-[77px] border-b border-[#e7ecf1]">
                      <div className="flex gap-[8px] items-center px-[12px] py-[11px]">
                        <DocIcon />
                        <div className="flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px">
                          <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] w-full">
                            {row.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    {/* Score */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">
                        {row.score}
                      </p>
                    </td>
                    {/* Event Date */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">
                        {row.eventDate}
                      </p>
                    </td>
                    {/* Outcome */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <OutcomeBadge value={row.outcome} />
                    </td>
                    {/* Workflow */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">
                        {row.workflow}
                      </p>
                    </td>
                    {/* Detection Created On */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">
                        {row.detectionCreated}
                      </p>
                    </td>
                    {/* Reviewed On */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">
                        {row.reviewedOn}
                      </p>
                    </td>
                    {/* Reviewed By */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">
                        {row.reviewedBy}
                      </p>
                    </td>
                    {/* More Details */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <DocIcon />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Scrollbar indicator */}
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex flex-col items-center px-[10px] py-[4px] relative w-full">
              <div className="bg-[rgba(0,0,0,0.15)] h-[4px] rounded-[4px] w-[60px]" />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]"
        />
      </div>
    </div>
  );
}
