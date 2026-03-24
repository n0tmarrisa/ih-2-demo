import { useState } from "react";
import svgPaths from "../../imports/svg-xwuevmuxsg";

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

function SortActiveIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[17.71%_13.55%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5816 12.917">
          <path d={svgPaths.p29f8d380} fill="#005AC2" />
        </svg>
      </div>
    </div>
  );
}

function FilterActiveIcon() {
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

function SettingsIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[8.33%_9.47%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4542 20">
          <path d={svgPaths.p306d88f0} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function InfoIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[12.5%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
          <path d={svgPaths.p688dcc0} fill="#4B75E0" />
        </svg>
      </div>
    </div>
  );
}

interface CaseRow {
  id: string;
  caseId: string;
  caseName: string;
  caseDescription: string;
  workflow: string;
  dueDate: string;
  createdOn: string;
  createdBy: string;
}

const openCasesData: CaseRow[] = [];

const closedCasesData: CaseRow[] = [
  {
    id: "1",
    caseId: "CASE-2024-0891",
    caseName: "AML Review",
    caseDescription: "Anti-money laundering review for suspicious transaction pattern",
    workflow: "Investigation",
    dueDate: "12/15/2024",
    createdOn: "10/01/2024",
    createdBy: "Sarah Chen",
  },
  {
    id: "2",
    caseId: "CASE-2024-0756",
    caseName: "KYC Update",
    caseDescription: "Periodic KYC review and documentation update",
    workflow: "Assessment",
    dueDate: "09/30/2024",
    createdOn: "08/15/2024",
    createdBy: "Ajay Patel",
  },
  {
    id: "3",
    caseId: "CASE-2024-0612",
    caseName: "Sanctions Hit",
    caseDescription: "Potential sanctions list match investigation — OFAC screening",
    workflow: "Investigation",
    dueDate: "08/20/2024",
    createdOn: "07/10/2024",
    createdBy: "Maria Lopez",
  },
];

const columns = [
  { key: "caseId", label: "Case ID", width: "w-[154px]" },
  { key: "caseName", label: "Case Name", width: "w-[124px]" },
  { key: "caseDescription", label: "Case Description", width: "flex-[1_0_0] min-w-[200px]" },
  { key: "workflow", label: "Workflow", width: "w-[147px]" },
  { key: "dueDate", label: "Due Date", width: "w-[140px]", active: true },
  { key: "createdOn", label: "Created On", width: "w-[142px]" },
  { key: "createdBy", label: "Created By", width: "w-[149px]" },
];

export function CasesContent() {
  const [activeTab, setActiveTab] = useState<"open" | "closed">("open");

  const data = activeTab === "open" ? openCasesData : closedCasesData;

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      {/* Sticky Title Bar */}
      <div className="px-[24px] py-[12px] bg-white z-10 shrink-0">
        <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">
          Cases
        </p>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

      {/* Scrollable Content */}
      <div className="px-[24px] py-[24px] flex-1 overflow-auto">
        <div className="bg-white rounded-[6px] relative w-full">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
          <div className="flex flex-col overflow-clip rounded-[inherit] w-full">
            {/* Tab Menu */}
            <div className="bg-white flex items-end w-full">
              {/* Open Cases Tab */}
              <div
                className="flex flex-col items-center shrink-0 cursor-pointer"
                onClick={() => setActiveTab("open")}
              >
                <div
                  className={`flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] shrink-0 ${
                    activeTab === "open" ? "bg-[#e6f7ff]" : ""
                  }`}
                >
                  <p
                    className={`font-['Inter',sans-serif] font-semibold leading-[21px] shrink-0 text-[14px] whitespace-nowrap ${
                      activeTab === "open" ? "text-[#005ac2]" : "text-[#656c78]"
                    }`}
                  >
                    Open Cases
                  </p>
                </div>
                {activeTab === "open" ? (
                  <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" />
                ) : (
                  <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-full" />
                )}
              </div>

              {/* Closed Cases Tab */}
              <div
                className="flex flex-col items-center shrink-0 cursor-pointer"
                onClick={() => setActiveTab("closed")}
              >
                <div
                  className={`flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] shrink-0 ${
                    activeTab === "closed" ? "bg-[#e6f7ff]" : ""
                  }`}
                >
                  <p
                    className={`font-['Inter',sans-serif] font-semibold leading-[21px] shrink-0 text-[14px] whitespace-nowrap ${
                      activeTab === "closed" ? "text-[#005ac2]" : "text-[#656c78]"
                    }`}
                  >
                    Closed Cases
                  </p>
                </div>
                {activeTab === "closed" ? (
                  <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" />
                ) : (
                  <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-full" />
                )}
              </div>

              {/* Filler line */}
              <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px self-end" />
            </div>

            {/* Divider */}
            <div className="bg-[#e7ecf1] h-px w-full" />

            {/* Buttons Over Table */}
            <div className="bg-white flex flex-col items-center w-full rounded-bl-[6px] rounded-br-[6px]">
              <div className="flex gap-[10px] items-start px-[16px] py-[10px] w-full">
                <div className="flex items-start shrink-0" />
                <div className="flex flex-[1_0_0] gap-[9px] items-start justify-end min-h-px min-w-px">
                  {/* New Button */}
                  <div className="bg-white flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f4f8]">
                    <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
                    <div className="overflow-clip relative shrink-0 size-[16px]">
                      <div className="absolute inset-[20.83%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
                          <path d={svgPaths.p951d880} fill="#0074E8" />
                        </svg>
                      </div>
                    </div>
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">
                      New
                    </p>
                  </div>
                  {/* Settings Icon */}
                  <div className="flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px] cursor-pointer hover:bg-[#f0f4f8]">
                    <SettingsIcon />
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white flex flex-col gap-px items-start w-full">
              {/* Table with border */}
              <div className="relative rounded-[6px] shrink-0 w-full">
                <div className="flex items-start overflow-x-auto rounded-[inherit] w-full">
                  {/* Left spacing */}
                  <div className="flex flex-col items-start overflow-clip shrink-0">
                    <div className="bg-[#f0f4f8] h-[40px] shrink-0 w-[12px]" />
                    {data.map((row) => (
                      <div key={`ls-${row.id}`} className="h-[48px] w-[12px] border-b border-[#e7ecf1]" />
                    ))}
                  </div>

                  {/* Table columns */}
                  {columns.map((col) => (
                    <div key={col.key} className={`flex flex-col items-start shrink-0 ${col.width}`}>
                      {/* Header */}
                      {col.active ? (
                        <div className="bg-[#e6f7ff] flex gap-[8px] h-[40px] items-center px-[12px] py-[4px] shrink-0 w-full">
                          <p className="font-['Inter',sans-serif] font-semibold leading-[18px] shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">
                            {col.label}
                          </p>
                          <SortActiveIcon />
                          <FilterActiveIcon />
                        </div>
                      ) : (
                        <div className="bg-[#f0f4f8] h-[40px] shrink-0 w-full">
                          <div className="flex items-center size-full">
                            <div className="flex gap-[8px] items-center px-[12px] py-[8px] size-full">
                              <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] min-h-px min-w-px text-[#25282e] text-[14px]">
                                {col.label}
                              </p>
                              <SortIcon />
                              <FilterIcon />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Data rows */}
                      {data.map((row) => (
                        <div
                          key={`${col.key}-${row.id}`}
                          className="flex items-center h-[48px] px-[12px] py-[8px] w-full border-b border-[#e7ecf1]"
                        >
                          <p
                            className={`font-['Inter',sans-serif] font-normal leading-[18px] text-[14px] ${
                              col.key === "caseId"
                                ? "text-[#0074e8] cursor-pointer hover:underline"
                                : "text-[#25282e]"
                            }`}
                          >
                            {(row as Record<string, string>)[col.key]}
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}

                  <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
                </div>
              </div>

              {/* No Data Found / data display */}
              {data.length === 0 && (
                <div className="flex items-center justify-center w-full py-[20px] gap-[10px]">
                  <InfoIcon />
                  <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">
                    No Data Found
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
