import { useState } from "react";
import svgPaths from "../../imports/svg-p2y0291w39";

// --- SVG Icon components ---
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

function FilterIcon({ color = "#656C78" }: { color?: string }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[14.58%_15.62%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
          <path d={svgPaths.pfd7ae00} fill={color} />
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

function DownloadIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[14.58%_20.83%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 14.1667">
          <path d={svgPaths.p35e2b500} fill="#0074E8" />
        </svg>
      </div>
    </div>
  );
}

function DisclosureIcon({ opacity = 1 }: { opacity?: number }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" style={{ opacity }}>
      <div className="absolute inset-[2px_3px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
          <g>
            <path d={svgPaths.p3cc98880} fill="#0074E8" />
            <path d={svgPaths.p16fc8d00} fill="#0074E8" />
            <path d={svgPaths.p2e3fb000} fill="#0074E8" />
            <path clipRule="evenodd" d={svgPaths.p30fd6480} fill="#0074E8" fillRule="evenodd" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function FileIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[8.33%_16.67%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
          <path d={svgPaths.p3f9a2700} fill="#0074E8" />
        </svg>
      </div>
    </div>
  );
}

function NoteIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[16.67%_8.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
          <path d={svgPaths.p8cee800} fill="#0074E8" />
        </svg>
      </div>
    </div>
  );
}

function CorrectAmendIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[8.33%_12.5%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 13.3333">
          <g>
            <path d={svgPaths.p18dabf00} fill="#656C78" />
            <path d={svgPaths.p2b35300} fill="#656C78" />
            <path d={svgPaths.p39731c80} fill="#656C78" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ContinuingActivityIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[8.33%_10.42%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6667 13.3333">
          <g>
            <path d={svgPaths.p186b9c80} fill="#656C78" />
            <path d={svgPaths.p38f4a800} fill="#656C78" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Checkbox({ checked, indeterminate, onChange }: { checked?: boolean; indeterminate?: boolean; onChange?: () => void }) {
  return (
    <div
      className={`relative rounded-[6px] shrink-0 size-[24px] cursor-pointer ${checked || indeterminate ? "bg-[#0074e8]" : "bg-white"}`}
      onClick={onChange}
    >
      {checked ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : indeterminate ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[10px] h-[2px] bg-white rounded-full" />
        </div>
      ) : (
        <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
      )}
    </div>
  );
}

// --- Data ---
interface ContentItem {
  id: number;
  type: "Disclosure" | "File" | "Note";
  summary: string;
  addedBy: string;
  addedOn: string;
  openable: boolean;
}

const contentItems: ContentItem[] = [
  { id: 1, type: "Disclosure", summary: "ID: 1035 \u2022 Disclosure Type: GoAML (STR)", addedBy: "hanni.bai@cib.com", addedOn: "29/08/2023 09:12:00", openable: true },
  { id: 2, type: "File", summary: "J. Rolands Inc.-copy of Articles of Incorporation.docx", addedBy: "ajay.patel@cib.com", addedOn: "19/03/2022 14:55:00", openable: true },
  { id: 3, type: "Note", summary: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra", addedBy: "ajay.patel@cib.com", addedOn: "18/03/2022 14:55:00", openable: true },
  { id: 4, type: "Disclosure", summary: "ID: 1025 \u2022 Disclosure Type: GoAML (SAR)", addedBy: "sledge.ham@cib.com", addedOn: "24/05/2022 09:12:00", openable: false },
  { id: 5, type: "Disclosure", summary: "ID: 1021 \u2022 Disclosure Type: GoAML (STR)", addedBy: "bonnie.bar@cib.com", addedOn: "24/05/2022 09:12:00", openable: false },
  { id: 6, type: "Note", summary: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia", addedBy: "ajay.patel@cib.com", addedOn: "18/03/2022 14:55:00", openable: true },
  { id: 7, type: "File", summary: "John Rolands-copy of passport", addedBy: "ajay.patel@cib.com", addedOn: "19/03/2022 14:55:00", openable: true },
];

interface DisclosureItem {
  id: string;
  status: string;
  statusColor: string;
  statusBg: string;
  disclosureType: string;
  subType: string;
  linkToFile: string | null;
  regulatorId: string;
  dateFiled: string;
}

const disclosureItems: DisclosureItem[] = [
  { id: "1235", status: "IN PROGRESS", statusColor: "#005ac2", statusBg: "#e6f7ff", disclosureType: "GoAML STR", subType: "Correct/Amend", linkToFile: null, regulatorId: "Regulator ID", dateFiled: "29/06/2025" },
  { id: "1025", status: "IN PROGRESS", statusColor: "#005ac2", statusBg: "#e6f7ff", disclosureType: "GoAML STR", subType: "Correct/Amend", linkToFile: null, regulatorId: "Regulator ID", dateFiled: "29/06/2025" },
  { id: "1021", status: "SAR APPROVED", statusColor: "#8320d4", statusBg: "#fbf0ff", disclosureType: "GoAML STR", subType: "Continuing Activity", linkToFile: "Download", regulatorId: "Regulator ID", dateFiled: "16/05/2024" },
  { id: "1369", status: "SAR SUBMITTED", statusColor: "#006529", statusBg: "#deffe7", disclosureType: "GoAML STR", subType: "Continuing Activity", linkToFile: null, regulatorId: "Regulator ID", dateFiled: "26/02/2023" },
];

// --- "All" Section ---
function TypeIcon({ type, openable }: { type: string; openable: boolean }) {
  if (type === "Disclosure") return <DisclosureIcon opacity={openable ? 1 : 0.3} />;
  if (type === "File") return <FileIcon />;
  return <NoteIcon />;
}

function AllSection() {
  return (
    <div className="bg-white relative rounded-[6px] shrink-0 w-full">
      <div className="flex flex-col items-center overflow-hidden relative rounded-[6px] w-full">
        {/* Title bar */}
        <div className="flex flex-col items-center shrink-0 w-full">
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="flex gap-[24px] h-[42px] items-center py-[8px] relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
              <div className="flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
                <div className="flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
                  <div className="shrink-0 w-full">
                    <div className="flex items-start px-[16px] relative w-full">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">All</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upload area */}
        <div className="shrink-0 w-full">
          <div className="flex flex-col items-center size-full">
            <div className="flex flex-col items-center pt-[16px] px-[16px] relative w-full">
              <div className="flex flex-col items-start py-[8px] shrink-0 w-full">
                <div className="bg-[#f8fafc] h-[104px] relative rounded-[3px] shrink-0 w-full cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                  <div aria-hidden="true" className="absolute border border-[#0074e8] border-dashed inset-0 pointer-events-none rounded-[3px]" />
                  <div className="flex flex-col items-center justify-center size-full">
                    <div className="flex flex-col gap-[4px] items-center justify-center px-[12px] py-[8px] relative size-full">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-center">Drag files here</p>
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#6b7280] text-[12px] text-center">or</p>
                      <div className="bg-white flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0">
                        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
                        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#0074e8] text-[12px] whitespace-nowrap">Browse Files</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Table */}
        <div className="shrink-0 w-full pt-[16px]">
          <div className="flex flex-col items-start px-[16px] relative w-full">
            <div className="flex flex-col items-start shrink-0 w-full">
              {/* Table Header */}
              <div className="bg-[#f0f4f8] relative shrink-0 w-full">
                <div className="flex items-start px-[12px] relative w-full">
                  <div className="relative self-stretch shrink-0 w-[61px]">
                    <div className="flex flex-row items-center size-full">
                      <div className="flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">Open</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative self-stretch shrink-0 w-[126px]">
                    <div className="flex flex-row items-center size-full">
                      <div className="flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">Type</p>
                        <FilterIcon />
                      </div>
                    </div>
                  </div>
                  <div className="relative self-stretch flex-1 min-w-0">
                    <div className="flex flex-row items-center size-full">
                      <div className="flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">Summary</p>
                        <FilterIcon />
                      </div>
                    </div>
                  </div>
                  <div className="relative self-stretch shrink-0 w-[180px]">
                    <div className="flex flex-row items-center size-full">
                      <div className="flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">Added By</p>
                        <FilterIcon />
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#e6f7ff] relative self-stretch shrink-0 w-[200px]">
                    <div className="flex flex-row items-center size-full">
                      <div className="flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#005ac2] text-[14px] whitespace-nowrap">Added On</p>
                        <div className="overflow-clip relative shrink-0 size-[20px]">
                          <div className="absolute bg-[#0074e8] flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[12px] text-[10px] text-center text-white whitespace-nowrap">1</p>
                          </div>
                          <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
                            <div className="flex-none h-[6px] rotate-90 w-[12px]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
                                <path d={svgPaths.p24e4b500} fill="#0074E8" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        <FilterIcon color="#005AC2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Table Rows */}
              {contentItems.map((item) => (
                <div key={item.id} className="flex flex-col items-start shrink-0 w-full">
                  <div className={`${item.type === "Note" ? "min-h-[58px]" : "h-[44px]"} relative shrink-0 w-full`}>
                    <div className="flex flex-row items-center size-full">
                      <div className="flex items-center px-[12px] py-[8px] relative size-full">
                        {/* Open icon */}
                        <div className="flex flex-row items-center self-stretch">
                          <div className="flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]">
                            <div className="flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0">
                              <TypeIcon type={item.type} openable={item.openable} />
                            </div>
                          </div>
                        </div>
                        {/* Type */}
                        <div className="flex flex-row items-center self-stretch">
                          <div className="flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]">
                            <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">{item.type}</p>
                          </div>
                        </div>
                        {/* Summary */}
                        <div className="flex flex-row items-center self-stretch flex-1 min-w-0">
                          <div className="flex gap-[8px] h-full items-center px-[12px] relative w-full">
                            <p className="flex-[1_0_0] font-['Inter',sans-serif] font-normal leading-[21px] min-h-px min-w-px text-[#25282e] text-[14px]">{item.summary}</p>
                          </div>
                        </div>
                        {/* Added By */}
                        <div className="flex flex-row items-center self-stretch">
                          <div className="flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]">
                            <p className="flex-[1_0_0] font-['Inter',sans-serif] font-normal leading-[21px] min-h-px min-w-px text-[#25282e] text-[14px]">{item.addedBy}</p>
                          </div>
                        </div>
                        {/* Added On */}
                        <div className="flex flex-row items-center self-stretch">
                          <div className="flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]">
                            <p className="flex-[1_0_0] font-['Inter',sans-serif] font-normal leading-[21px] min-h-px min-w-px text-[#25282e] text-[14px]">{item.addedOn}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Divider */}
                  <div className="flex flex-col items-start shrink-0 w-full">
                    <div className="bg-[#e7ecf1] h-px shrink-0 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

// --- Disclosures Section ---
function DisclosuresSection() {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const allSelected = selectedRows.size === disclosureItems.length && disclosureItems.length > 0;
  const someSelected = selectedRows.size > 0 && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(disclosureItems.map((_, i) => i)));
    }
  };

  const toggleRow = (index: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="bg-white relative rounded-[6px] shrink-0 w-full">
      <div className="flex flex-col items-center overflow-hidden relative rounded-[6px] w-full">
        {/* Title bar */}
        <div className="flex flex-col items-center shrink-0 w-full">
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="flex gap-[24px] h-[42px] items-center py-[8px] relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
              <div className="flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
                <div className="flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
                  <div className="shrink-0 w-full">
                    <div className="flex items-start px-[16px] relative w-full">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">Disclosures</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="bg-white flex flex-col items-center shrink-0 w-full rounded-bl-[6px] rounded-br-[6px]">
          <div className="shrink-0 w-full">
            <div className="flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
              <div className="flex gap-[9px] items-start shrink-0">
                <button className="bg-white flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-not-allowed">
                  <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
                  <CorrectAmendIcon />
                  <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#656c78] text-[12px] whitespace-nowrap">Correct/Amend</p>
                </button>
                <button className="bg-white flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-not-allowed">
                  <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
                  <ContinuingActivityIcon />
                  <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#656c78] text-[12px] whitespace-nowrap">Continuing Activity</p>
                </button>
              </div>
              <div className="flex flex-[1_0_0] items-start justify-end min-h-px min-w-px">
                <div className="flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                  <SettingsIcon />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclosures Table */}
        <div className="shrink-0 w-full">
          <div className="flex items-start px-[16px] relative w-full">
            <div className="flex flex-col items-start shrink-0 w-full">
              <div className="py-[6px] w-full">
                <div className="bg-white w-full overflow-x-auto">
                  <table className="w-full min-w-[1100px]">
                    <thead>
                      <tr>
                        {/* Checkbox header */}
                        <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]">
                          <Checkbox checked={allSelected} indeterminate={someSelected} onChange={toggleAll} />
                        </th>
                        {/* Disclosure ID */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left w-[140px]">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Disclosure ID</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                        {/* Status */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left w-[160px]">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">Status</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                        {/* Disclosure Type */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left w-[180px]">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px]">Disclosure Type</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                        {/* Disclosure Sub-Type */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left w-[190px]">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px]">Disclosure Sub-Type</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                        {/* Link to File */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left w-[150px]">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px]">Link to File</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                        {/* Regulator ID */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left w-[150px]">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px]">Regulator ID</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                        {/* Date Filed */}
                        <th className="bg-[#f0f4f8] h-[40px] text-left">
                          <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px]">Date Filed</p>
                            <SortIcon />
                            <FilterIcon />
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {disclosureItems.map((item, i) => {
                        const isSelected = selectedRows.has(i);
                        return (
                          <tr key={item.id} className={isSelected ? "bg-[#e6f7ff]" : ""}>
                            {/* Checkbox */}
                            <td className="h-[44px] w-[40px] border-b border-[#e7ecf1] px-[8px]">
                              <div className="flex items-center justify-center">
                                <Checkbox checked={isSelected} onChange={() => toggleRow(i)} />
                              </div>
                            </td>
                            {/* Disclosure ID */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#0074e8] text-[14px] underline whitespace-nowrap cursor-pointer hover:text-[#005ac2]">{item.id}</p>
                            </td>
                            {/* Status */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              <div className="flex gap-[4px] h-[24px] items-center px-[8px] rounded-[6px] shrink-0 w-fit" style={{ backgroundColor: item.statusBg }}>
                                <p className="font-['Inter',sans-serif] font-semibold leading-[15px] text-[12px] whitespace-nowrap" style={{ color: item.statusColor }}>{item.status}</p>
                              </div>
                            </td>
                            {/* Disclosure Type */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px]">{item.disclosureType}</p>
                            </td>
                            {/* Disclosure Sub-Type */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px]">{item.subType}</p>
                            </td>
                            {/* Link to File */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              {item.linkToFile ? (
                                <div className="flex gap-[8px] items-center cursor-pointer">
                                  <DownloadIcon />
                                  <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#0074e8] text-[14px]">{item.linkToFile}</p>
                                </div>
                              ) : null}
                            </td>
                            {/* Regulator ID */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px]">{item.regulatorId}</p>
                            </td>
                            {/* Date Filed */}
                            <td className="h-[44px] border-b border-[#e7ecf1] px-[12px] align-middle">
                              <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px]">{item.dateFiled}</p>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

// --- Main Export ---
export function ContentContent() {
  return (
    <div className="flex flex-col overflow-hidden flex-1">
      {/* Sticky Title Bar */}
      <div className="shrink-0 sticky top-0 bg-white z-10">
        <div className="px-[24px] py-[12px]">
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Content</p>
        </div>
        <div className="bg-[#e7ecf1] h-px w-full" />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-auto">
        <div className="flex flex-col gap-[24px] items-start p-[24px]">
          <AllSection />
          <DisclosuresSection />
        </div>
      </div>
    </div>
  );
}
