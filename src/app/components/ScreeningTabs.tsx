import svgPaths from "../../imports/svg-qrz1envupj";
import { useState } from "react";
import { CustomerScreeningContent } from "./CustomerScreeningContent";
import { KycCddContent } from "./KycCddContent";
import { PaymentFraudContent } from "./PaymentFraudContent";
import { OtherDetectionsContent } from "./OtherDetectionsContent";

const mainTabs = [
  { label: "Customer Screening  ", badge: 1, active: false },
  { label: "KYC/CDD", badge: 1, active: false },
  { label: "TM", badge: 5, active: true },
  { label: "Payment  Fraud ", badge: 3, active: false },
  { label: "Other ", badge: null, active: false },
];

const subTabs = ["Open Detections", "Closed Detections", "Work Summary"];

const tableRows = [
  { id: "DT_123456", period: "Daily", scenario: "Sensa AI TM Automatic Detection - High AI Risk Score", aiScore: "97%", workflow: "AML Triage", createdOn: "27/03/2023; 9:30:01", eventDate: "12/06/2025" },
  { id: "DT_123456", period: "Daily", scenario: "AML36 High daily amount of incoming wires compared to turnover", aiScore: "97%", workflow: "AML Triage", createdOn: "27/03/2023; 9:30:01", eventDate: "12/06/2025" },
  { id: "DT_123654", period: "Daily", scenario: "AML30 A high amount transaction", aiScore: "97%", workflow: "AML Triage", createdOn: "27/03/2023; 9:30:01", eventDate: "12/06/2025" },
  { id: "DT_321456", period: "Daily", scenario: "AML08 Several cash deposits as different branches", aiScore: "97%", workflow: "AML Triage", createdOn: "27/03/2023; 9:30:01", eventDate: "12/06/2025" },
  { id: "DT_213456", period: "Daily", scenario: "AML08 Several cash deposits as different branches", aiScore: "97%", workflow: "AML Triage", createdOn: "27/03/2024, 09:30:01", eventDate: "12/06/2025" },
  { id: "DT_231456", period: "Daily", scenario: "AML08 Several cash deposits as different branches", aiScore: "97%", workflow: "AML Triage", createdOn: "27/03/2024, 09:30:01", eventDate: "12/06/2025" },
];

function SortIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[17.71%_19.8%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
          <path d={svgPaths.p465a370} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function FilterIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[14.58%_15.62%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
          <path d={svgPaths.pfd7ae00} fill="#656C78" />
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

function ChevronDown() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
          <path d={svgPaths.p8324e00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function InteractiveCheckbox({ checked, onChange, indeterminate }: { checked: boolean; onChange: () => void; indeterminate?: boolean }) {
  return (
    <div
      className={`relative rounded-[6px] shrink-0 size-[24px] cursor-pointer ${checked || indeterminate ? "bg-[#0074e8]" : "bg-white"}`}
      onClick={(e) => { e.stopPropagation(); onChange(); }}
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
        <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
      )}
    </div>
  );
}

export function ScreeningTabs() {
  const [activeMainTab, setActiveMainTab] = useState(2);
  const [activeSubTab, setActiveSubTab] = useState(0);

  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative w-full">
      {/* Top Tabs — Risk Page Tabs */}
      <div className="bg-white content-stretch flex h-[52px] items-end pt-[10px] relative shrink-0 w-full">
        {/* Left margin */}
        <div className="content-stretch flex flex-col h-full items-start relative shrink-0">
          <div className="flex-[1_0_0] min-h-px min-w-px w-[24px]" />
          <div className="bg-[#d0d7de] h-[2px] shrink-0 w-[24px]" />
        </div>

        {mainTabs.map((tab, index) => (
          <div
            key={index}
            className="content-stretch flex flex-col items-center relative shrink-0 cursor-pointer"
            onClick={() => setActiveMainTab(index)}
          >
            <div
              className={`content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0 ${
                activeMainTab === index ? "bg-[#e6f7ff]" : ""
              }`}
            >
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                <p
                  className={`font-['Inter',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[14px] whitespace-pre ${
                    activeMainTab === index ? "text-[#005ac2]" : "text-[#656c78]"
                  }`}
                >
                  {tab.label}
                </p>
                {tab.badge !== null && (
                  <div className="bg-[#dc2626] content-stretch flex flex-col h-[16px] items-center justify-center px-[4px] py-[8px] relative rounded-[24px] shrink-0">
                    <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[25px]" />
                    <p className="font-['Inter',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">
                      {tab.badge}
                    </p>
                    <div className="h-[0.001px] shrink-0 w-[12px]" />
                  </div>
                )}
              </div>
            </div>
            <div className={`h-[2px] shrink-0 w-full ${activeMainTab === index ? "bg-[#0074e8]" : "bg-[#d0d7de]"}`} />
          </div>
        ))}

        {/* Right fill */}
        <div className="bg-[#d0d7de] flex-[1_0_0] h-[2px] min-h-px min-w-px" />
      </div>

      {/* Content Section — varies by active main tab */}
      {activeMainTab === 0 ? (
        /* Customer Screening */
        <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full px-[24px]">
          <CustomerScreeningContent />
        </div>
      ) : activeMainTab === 1 ? (
        /* KYC/CDD */
        <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full px-[24px]">
          <KycCddContent />
        </div>
      ) : activeMainTab === 2 ? (
        /* TM tab */
        <TMDetectionsContent activeSubTab={activeSubTab} setActiveSubTab={setActiveSubTab} />
      ) : activeMainTab === 3 ? (
        /* Payment Fraud */
        <PaymentFraudContent />
      ) : activeMainTab === 4 ? (
        /* Other */
        <OtherDetectionsContent />
      ) : (
        /* Placeholder for other tabs */
        <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0 w-full px-[24px] py-[48px]">
          <p className="font-['Inter',sans-serif] font-normal text-[14px] text-[#656c78]">
            {mainTabs[activeMainTab]?.label.trim()} content coming soon
          </p>
        </div>
      )}
    </div>
  );
}

function TMDetectionsContent({ activeSubTab, setActiveSubTab }: { activeSubTab: number; setActiveSubTab: (i: number) => void }) {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const hasSelection = selectedRows.size > 0;

  const toggleRow = (index: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index); else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === tableRows.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(tableRows.map((_, i) => i)));
    }
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full px-[24px]">
      <div className="relative rounded-[6px] shrink-0 w-full">
        <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
          {/* Title bar */}
          <div className="bg-white relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start pt-[16px] px-[16px] relative w-full">
              <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full">
                <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
                <p className="font-['Inter',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
                  TM Detections
                </p>
              </div>
            </div>
          </div>

          {/* Sub tabs */}
          <div className="bg-white relative shrink-0 w-full">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex items-center px-[16px] relative w-full">
                <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative">
                  {subTabs.map((tab, index) => (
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
                          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative">
                    <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Button bar */}
          <div className="bg-white content-stretch flex flex-col items-center relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-full">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
                {/* Left buttons */}
                <div className="content-stretch flex gap-[9px] items-start relative shrink-0">
                  {[
                    { label: "Unusual", iconPath: [svgPaths.p30f29ea0, svgPaths.p22781380, svgPaths.p249b1400], viewBox: "0 0 12 12", inset: "12.5%" },
                    { label: "Not Unusual", iconPath: [svgPaths.p2f12a180], viewBox: "0 0 13.3333 13.3333", inset: "8.33%" },
                    { label: "Reset", iconPath: [svgPaths.pdf23680], viewBox: "0 0 14 12", inset: "12.5% 6.25%" },
                  ].map((btn) => (
                    <div
                      key={btn.label}
                      className={`bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 ${
                        hasSelection ? "cursor-pointer hover:bg-[#f0f4f8]" : "opacity-30 pointer-events-none"
                      }`}
                    >
                      <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="overflow-clip relative shrink-0 size-[16px]">
                        <div className="absolute" style={{ inset: btn.inset }}>
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={btn.viewBox}>
                            {btn.iconPath.map((p, i) => (
                              <path key={i} d={p} fill="#656C78" />
                            ))}
                          </svg>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center justify-center relative shrink-0">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
                          {btn.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right buttons — settings */}
                <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px min-w-px relative">
                  <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px]">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[8.33%_9.47%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4542 20">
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
            <table className="w-full min-w-[1100px]">
              <thead>
                <tr>
                  {/* Spacer */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[12px]" />
                  {/* Expand */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[48px] px-[8px]">
                    <div className="flex items-center justify-center">
                      <ChevronDown />
                    </div>
                  </th>
                  {/* Checkbox */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]">
                    <InteractiveCheckbox
                      checked={selectedRows.size === tableRows.length}
                      onChange={toggleAll}
                      indeterminate={selectedRows.size > 0 && selectedRows.size < tableRows.length}
                    />
                  </th>
                  {/* Detection ID */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[149px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Detection ID</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Time Period */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[128px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Time Period</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Scenario Name */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[238px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">Scenario Name</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* AI Score */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[160px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">AI Score</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Workflow */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[148px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Workflow</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Detection Created On */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[158px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Detection Created On</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Outcome */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[158px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Outcome</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Event Date */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[158px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Event Date</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                  {/* Reviewed By (2 cols) */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[158px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left">Reviewed By</p>
                      <SortIcon /><FilterIcon />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, index) => (
                  <tr key={index}>
                    {/* Spacer */}
                    <td className="h-[77px] w-[12px] border-b border-[#e7ecf1]" />
                    {/* Expand chevron */}
                    <td className="h-[77px] w-[48px] border-b border-[#e7ecf1]">
                      <div className="flex items-center justify-center h-full">
                        <ChevronDown />
                      </div>
                    </td>
                    {/* Checkbox */}
                    <td className="h-[77px] w-[40px] border-b border-[#e7ecf1]">
                      <div className="flex items-center px-[12px]">
                        <InteractiveCheckbox
                          checked={selectedRows.has(index)}
                          onChange={() => toggleRow(index)}
                        />
                      </div>
                    </td>
                    {/* Detection ID */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">{row.id}</p>
                    </td>
                    {/* Time Period */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.period}</p>
                    </td>
                    {/* Scenario Name */}
                    <td className="h-[77px] border-b border-[#e7ecf1]">
                      <div className="flex gap-[8px] items-center px-[12px] py-[11px]">
                        <DocIcon />
                        <div className="flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px">
                          <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] w-full">{row.scenario}</p>
                        </div>
                      </div>
                    </td>
                    {/* AI Score */}
                    <td className="h-[77px] border-b border-[#e7ecf1]">
                      <div className="flex gap-[8px] items-center px-[12px] py-[11px]">
                        <DocIcon />
                        <div className="flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px">
                          <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.aiScore}</p>
                        </div>
                      </div>
                    </td>
                    {/* Workflow */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.workflow}</p>
                    </td>
                    {/* Detection Created On */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.createdOn}</p>
                    </td>
                    {/* Outcome (empty) */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]" />
                    {/* Event Date */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.eventDate}</p>
                    </td>
                    {/* Reviewed By (empty) */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px]" />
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
        <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      </div>
    </div>
  );
}