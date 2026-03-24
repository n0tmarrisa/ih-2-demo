import { useState, useEffect } from "react";

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell as RechartsCell } from "recharts";

// SVG paths for sort/filter icons (reused from screening svg)
import svgPaths from "../../imports/svg-0fw22vd42d";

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
          <path d={svgPaths.p2bfcfc00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function SortActiveIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[17.71%_19.8%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
          <path d={svgPaths.p12832200} fill="#0074E8" />
        </svg>
      </div>
    </div>
  );
}

interface ScoreRow {
  checkName: string;
  score: number;
  information: string;
}

interface CategoryData {
  name: string;
  value: number;
  rows: ScoreRow[];
}

// Data customized for John Rolands
const overrideData: CategoryData = {
  name: "OVERRIDE",
  value: 221,
  rows: [
    { checkName: "Overall Score Adjustment", score: 121, information: "Overall Score Adjustment (Manual): 121.0" },
    { checkName: "Sanctioned Risk", score: 100, information: "Customer is on a sanctions list: Sanctioned" },
  ],
};

const geographyData: CategoryData = {
  name: "GEOGRAPHY",
  value: 59,
  rows: [
    { checkName: "Country of Residence Risk", score: 43, information: "Country of residence: United States" },
    { checkName: "Nationality Risk", score: 8, information: "Nationality country: Germany" },
    { checkName: "Geographic Risk", score: 5, information: "Geographic Location: Palo Alto, CA" },
    { checkName: "Country of Origin Risk", score: 3, information: "Country of origin: Iran" },
  ],
};

const customerData: CategoryData = {
  name: "CUSTOMER",
  value: 31,
  rows: [
    { checkName: "On Other Watch List Risk", score: 10, information: "Customer is on other watch list: On Other Watch Lists" },
    { checkName: "PEP Risk", score: 9, information: "Customer is a PEP: PEP Domestic" },
    { checkName: "PEP Type Risk", score: 4, information: "PEP Type: DOMESTIC" },
    { checkName: "Residency Risk", score: 1, information: "Customer is a resident: Resident" },
  ],
};

const channelData: CategoryData = {
  name: "CHANNEL",
  value: 30,
  rows: [
    { checkName: "Face-To-Face Risk", score: 30, information: "Face-to-face registration: Non Face to Face" },
  ],
};

function ScoreTable({ data }: { data: CategoryData }) {
  return (
    <div className="bg-white rounded-[6px] relative w-full">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="p-[16px]">
        {/* Category header */}
        <div className="flex items-center justify-between pb-[12px]">
          <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">{data.name}</p>
        </div>

        {/* Name / category / value row */}
        <div className="flex items-center gap-[16px] pb-[8px]">
          <div className="flex gap-[8px] items-center">
            <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px]">Name</p>
            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[12px]">{data.name}</p>
          </div>
          <div className="flex gap-[8px] items-center">
            <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px]">Value</p>
            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[12px]">{data.value}</p>
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="bg-[#f0f4f8] h-[40px] text-left border border-[#e7ecf1]">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Check Name</p>
                    <FilterIcon />
                  </div>
                </th>
                <th className="bg-[#f0f4f8] h-[40px] text-left border border-[#e7ecf1] w-[80px]">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#0074e8] text-[14px] whitespace-nowrap">Score</p>
                    <SortActiveIcon />
                    <FilterIcon />
                  </div>
                </th>
                <th className="bg-[#f0f4f8] h-[40px] text-left border border-[#e7ecf1]">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Information</p>
                    <FilterIcon />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row, i) => (
                <tr key={i}>
                  <td className="border border-[#e7ecf1] px-[12px] py-[12px] align-top">
                    <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.checkName}</p>
                  </td>
                  <td className="border border-[#e7ecf1] px-[12px] py-[12px] align-top text-right">
                    <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.score}</p>
                  </td>
                  <td className="border border-[#e7ecf1] px-[12px] py-[12px] align-top">
                    <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.information}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ScoreDetails() {
  return (
    <div className="bg-white rounded-[6px] relative w-full">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="p-[16px]">
        {/* Title */}
        <div className="flex items-center pb-[12px] border-b border-[#e7ecf1]">
          <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">Score Details</p>
        </div>

        {/* Details grid */}
        <div className="flex items-start gap-[24px] pt-[12px] flex-wrap">
          {/* Left column */}
          <div className="flex flex-col gap-[10px] flex-[1_0_0] min-w-[200px]">
            <DetailItem label="Score Date" value="07/02/2022 00:29:05" />
            <DetailItem label="CDD Score" value="180" />
          </div>

          {/* Middle column */}
          <div className="flex flex-col gap-[10px] flex-[1_0_0] min-w-[200px]">
            <div className="content-stretch flex gap-[8px] items-center relative w-full">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[80px] shrink-0">CDD Risk</p>
              <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0">
                <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] text-white whitespace-nowrap">HIGH</p>
              </div>
            </div>
            <DetailItem label="Outcome" value="Assessment Complete" />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-[10px] flex-[1_0_0] min-w-[200px]">
            <DetailItem label="Closed On" value="13/02/2022 16:43:21" />
            <DetailItem label="Closed By" value="Ajay Patel" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative w-full">
      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[80px] shrink-0">{label}</p>
      <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">{value}</p>
    </div>
  );
}

// Historical Scores data — customized for John Rolands
const historicalScores = [
  { date: "07/10/2023,\n09:30:01", cddScore: 120, source: "Batch", cddRisk: "HIGH", outcome: "", closedOn: "", closedBy: "" },
  { date: "11/09/2023,\n10:23:15", cddScore: 100, source: "Batch", cddRisk: "HIGH", outcome: "Assessment Complete", closedOn: "14/09/2023,\n14:34:56", closedBy: "Ajay Patel" },
  { date: "30/06/2023,\n23:59:01", cddScore: 60, source: "Batch", cddRisk: "MEDIUM", outcome: "Assessment Complete", closedOn: "", closedBy: "" },
  { date: "31/05/2023,\n10:28:52", cddScore: 60, source: "Batch", cddRisk: "MEDIUM", outcome: "Assessment Complete", closedOn: "", closedBy: "" },
  { date: "25/04/2023,\n11:35:09", cddScore: 60, source: "Real Time", cddRisk: "MEDIUM", outcome: "Assessment Complete", closedOn: "", closedBy: "" },
];

// Chart data points for the scatter plot (month index 0=Dec'22 ... 11=Nov'23)
const chartData = [
  { x: 3, y: 25, risk: "low" },      // Mar '23
  { x: 4, y: 50, risk: "medium" },    // Apr '23
  { x: 5, y: 85, risk: "high" },      // May '23
  { x: 6, y: 115, risk: "veryHigh" }, // Jun '23
  { x: 6.1, y: 120, risk: "veryHigh" }, // Jun '23 (overlapping)
  { x: 9, y: 95, risk: "high" },      // Sep '23
  { x: 10, y: 93, risk: "high" },     // Oct '23
];

const riskColors: Record<string, string> = {
  low: "#20A54C",
  medium: "#FFC929",
  high: "#EB625D",
  veryHigh: "#B5161B",
};

const monthLabels = ["Dec '22", "Jan '23", "Feb '23", "Mar '23", "Apr '23", "May '23", "Jun '23", "Jul '23", "Aug '23", "Sep '23", "Oct '23", "Nov '23"];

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

function Checkbox({ checked, onChange }: { checked?: boolean; onChange?: () => void }) {
  return (
    <div
      className={`relative rounded-[6px] shrink-0 size-[24px] cursor-pointer ${checked ? "bg-[#0074e8]" : "bg-white"}`}
      onClick={onChange}
    >
      {checked ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
      )}
    </div>
  );
}

function CalendarIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[13.54%_19.45%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.77441 11.667">
          <path d="M6.7793 0C6.90466 0 7.0246 0.05 7.11328 0.139C7.20191 0.227 7.25187 0.347 7.25195 0.473V1.262H8.04102C8.50079 1.262 8.94148 1.444 9.2666 1.77C9.59171 2.095 9.77431 2.535 9.77441 2.995V9.933C9.77437 10.393 9.59179 10.834 9.2666 11.159C8.94151 11.484 8.50063 11.667 8.04102 11.667H1.73438C1.2745 11.667 0.833 11.484 0.508 11.159C0.183 10.834 0 10.393 0 9.933V2.995C0 2.535 0.183 2.095 0.508 1.77C0.833 1.444 1.274 1.262 1.734 1.262H2.522V0.473C2.523 0.347 2.573 0.227 2.661 0.139C2.75 0.05 2.87 0 2.995 0C3.121 0 3.241 0.05 3.33 0.139C3.419 0.227 3.469 0.347 3.469 0.473V1.262H6.307V0.473C6.307 0.347 6.357 0.227 6.445 0.139C6.534 0.05 6.654 0 6.779 0ZM0.946 5.676V9.933C0.946 10.142 1.029 10.342 1.177 10.49C1.325 10.638 1.525 10.721 1.734 10.721H8.041C8.25 10.721 8.45 10.638 8.598 10.49C8.745 10.342 8.829 10.142 8.829 9.933V5.676H0.946ZM1.734 2.207C1.525 2.207 1.325 2.291 1.177 2.438C1.029 2.586 0.946 2.786 0.946 2.995V4.729H8.829V2.995C8.829 2.786 8.745 2.586 8.598 2.438C8.45 2.291 8.25 2.207 8.041 2.207H7.252V2.995C7.252 3.121 7.202 3.241 7.113 3.33C7.025 3.419 6.905 3.469 6.779 3.469C6.654 3.469 6.534 3.419 6.445 3.33C6.357 3.241 6.307 3.121 6.307 2.995V2.207H3.469V2.995C3.469 3.121 3.419 3.241 3.33 3.33C3.241 3.419 3.121 3.469 2.995 3.469C2.87 3.469 2.75 3.419 2.661 3.33C2.572 3.241 2.522 3.121 2.522 2.995V2.207H1.734Z" fill="#656C78" />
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

function CustomDot(props: { cx?: number; cy?: number; payload?: { risk: string }; index?: number }) {
  const { cx = 0, cy = 0, payload, index = 0 } = props;
  const risk = payload?.risk || "low";
  const color = riskColors[risk];

  return (
    <circle cx={cx} cy={cy} r={7} fill={color} fillOpacity={0.3} stroke={color} strokeWidth={1} />
  );
}

function ComparePanel({ rowA, rowB, onClose }: { rowA: typeof historicalScores[0]; rowB: typeof historicalScores[0]; onClose: () => void }) {
  const fields = [
    { label: "Score Date", a: rowA.date.replace("\\n", " ").replace(",\n", ", "), b: rowB.date.replace("\\n", " ").replace(",\n", ", ") },
    { label: "CDD Score", a: rowA.cddScore.toString(), b: rowB.cddScore.toString() },
    { label: "Source", a: rowA.source, b: rowB.source },
    { label: "CDD Risk", a: rowA.cddRisk, b: rowB.cddRisk, isBadge: true },
    { label: "Outcome", a: rowA.outcome || "—", b: rowB.outcome || "—" },
    { label: "Closed On", a: rowA.closedOn ? rowA.closedOn.replace("\\n", " ").replace(",\n", ", ") : "—", b: rowB.closedOn ? rowB.closedOn.replace("\\n", " ").replace(",\n", ", ") : "—" },
    { label: "Closed By", a: rowA.closedBy || "—", b: rowB.closedBy || "—" },
  ];

  function RiskBadge({ risk }: { risk: string }) {
    const bg = risk === "HIGH" ? "bg-[#dc2626]" : risk === "MEDIUM" ? "bg-[#ffb600]" : "bg-[#16a34a]";
    const text = risk === "MEDIUM" ? "text-[#25282e]" : "text-white";
    return (
      <div className={`${bg} flex gap-[4px] h-[24px] items-center px-[8px] rounded-[6px] shrink-0 w-fit`}>
        <p className={`font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] ${text} whitespace-nowrap`}>{risk}</p>
      </div>
    );
  }

  return (
    <div className="mx-[16px] mb-[8px]">
      <div className="bg-white rounded-[6px] relative w-full">
        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
        <div className="p-[16px]">
          {/* Header */}
          <div className="flex items-center justify-between pb-[12px] border-b border-[#e7ecf1]">
            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">Score Comparison — John Rolands</p>
            <div className="cursor-pointer p-[4px] rounded-[3px] hover:bg-[#f0f4f8]" onClick={onClose}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12" stroke="#656C78" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 4L12 12" stroke="#656C78" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Comparison table */}
          <div className="w-full overflow-x-auto pt-[8px]">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="bg-[#f0f4f8] h-[36px] text-left px-[12px] py-[6px] border border-[#e7ecf1] w-[140px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[12px]">Field</p>
                  </th>
                  <th className="bg-[#e6f7ff] h-[36px] text-left px-[12px] py-[6px] border border-[#e7ecf1]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#005ac2] text-[12px]">Score A</p>
                  </th>
                  <th className="bg-[#e6f7ff] h-[36px] text-left px-[12px] py-[6px] border border-[#e7ecf1]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#005ac2] text-[12px]">Score B</p>
                  </th>
                  <th className="bg-[#f0f4f8] h-[36px] text-left px-[12px] py-[6px] border border-[#e7ecf1] w-[80px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[12px]">Diff</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field) => {
                  const isDiff = field.a !== field.b;
                  return (
                    <tr key={field.label} className={isDiff ? "bg-[#fffbeb]" : ""}>
                      <td className="border border-[#e7ecf1] px-[12px] py-[10px]">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#656c78] text-[12px]">{field.label}</p>
                      </td>
                      <td className="border border-[#e7ecf1] px-[12px] py-[10px]">
                        {field.isBadge ? <RiskBadge risk={field.a} /> : (
                          <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{field.a}</p>
                        )}
                      </td>
                      <td className="border border-[#e7ecf1] px-[12px] py-[10px]">
                        {field.isBadge ? <RiskBadge risk={field.b} /> : (
                          <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{field.b}</p>
                        )}
                      </td>
                      <td className="border border-[#e7ecf1] px-[12px] py-[10px] text-center">
                        {isDiff ? (
                          <div className="flex items-center justify-center">
                            <div className="bg-[#ffb600] rounded-full size-[8px]" />
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M1 5L5 9L13 1" stroke="#20A54C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        )}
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
  );
}

function HistoricalScoresView() {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [showCompare, setShowCompare] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const canCompare = selectedRows.size === 2;

  const toggleRow = (index: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
    setShowCompare(false);
  };

  const allSelected = selectedRows.size === historicalScores.length;
  const toggleAll = () => {
    if (allSelected) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(historicalScores.map((_, i) => i)));
    }
    setShowCompare(false);
  };

  const handleCompare = () => {
    if (canCompare) {
      setShowCompare(true);
    }
  };

  const comparedIndices = Array.from(selectedRows).sort((a, b) => a - b);

  return (
    <div className="bg-white rounded-[6px] relative w-full">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col">
        {/* Chart Section */}
        <div className="p-[16px] pb-0">
          {/* Chart title + date range */}
          <div className="flex items-center justify-between pb-[16px]">
            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">CDD Risk Score Over Time</p>
            <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center px-[8px] relative rounded-[3px] shrink-0">
              <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] whitespace-nowrap">12/01/2023 - 12/01/2024</p>
              <CalendarIcon />
            </div>
          </div>

          {/* Scatter chart */}
          <div className="w-full h-[220px] min-w-0 overflow-hidden" style={{ minHeight: 1 }}>
            {mounted && (
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid key="grid" strokeDasharray="" stroke="#e7ecf1" />
                <XAxis
                  key="xaxis"
                  dataKey="x"
                  type="number"
                  domain={[0, 11]}
                  ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]}
                  tickFormatter={(val: number) => monthLabels[val] || ""}
                  tick={{ fontSize: 12, fill: "#656c78", fontFamily: "Inter, sans-serif" }}
                  axisLine={{ stroke: "#e7ecf1" }}
                  tickLine={false}
                />
                <YAxis
                  key="yaxis"
                  dataKey="y"
                  type="number"
                  domain={[0, 120]}
                  ticks={[0, 20, 40, 60, 80, 100, 120]}
                  tick={{ fontSize: 12, fill: "#656c78", fontFamily: "Inter, sans-serif" }}
                  axisLine={{ stroke: "#e7ecf1" }}
                  tickLine={false}
                  label={{ value: "Risk Score", angle: -90, position: "insideLeft", style: { fontSize: 12, fill: "#656c78", fontFamily: "Inter, sans-serif", fontWeight: 600 }, offset: 10 }}
                />
                <Scatter key="scatter" data={chartData} shape={<CustomDot />}>
                  {chartData.map((entry, index) => (
                    <RechartsCell key={index} fill={riskColors[entry.risk]} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
            )}
          </div>

          {/* Legend */}
          <div className="flex gap-[12px] items-center pt-[8px] pb-[16px]">
            {([
              { color: "#20A54C", label: "Low" },
              { color: "#FFC929", label: "Medium" },
              { color: "#EB625D", label: "High" },
              { color: "#B5161B", label: "Very High" },
            ] as const).map((item) => (
              <div key={item.label} className="flex gap-[8px] items-center">
                <div className="rounded-[8px] shrink-0 size-[12px]" style={{ backgroundColor: item.color }} />
                <p className="font-['Inter',sans-serif] font-normal leading-[15px] text-[#656c78] text-[12px]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Separator */}
        <div className="bg-[#e7ecf1] h-px w-full" />

        {/* Compare button + settings icon */}
        <div className="flex gap-[10px] items-start px-[16px] py-[10px]">
          <div className="flex items-center gap-[8px] relative shrink-0">
            <div
              className={`bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 transition-opacity ${canCompare ? "opacity-100 cursor-pointer hover:bg-[#f0f4f8]" : "opacity-30 cursor-not-allowed"}`}
              onClick={handleCompare}
            >
              <div aria-hidden="true" className={`absolute border border-solid inset-0 pointer-events-none rounded-[3px] ${canCompare ? "border-[#0074e8]" : "border-[#656c78]"}`} />
              <p className={`font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] whitespace-nowrap ${canCompare ? "text-[#0074e8]" : "text-[#656c78]"}`}>Compare</p>
            </div>
            {selectedRows.size > 0 && (
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px]">
                {selectedRows.size} selected{selectedRows.size !== 2 && " (select exactly 2 to compare)"}
              </p>
            )}
          </div>
          <div className="flex flex-[1_0_0] items-start justify-end min-h-px min-w-px">
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px]">
              <SettingsIcon />
            </div>
          </div>
        </div>

        {/* Comparison Panel */}
        {showCompare && canCompare && (
          <ComparePanel
            rowA={historicalScores[comparedIndices[0]]}
            rowB={historicalScores[comparedIndices[1]]}
            onClose={() => setShowCompare(false)}
          />
        )}

        {/* Table */}
        <div className="w-full overflow-x-auto px-[16px] pb-[16px]">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr>
                {/* Expand */}
                <th className="bg-[#f0f4f8] h-[40px] w-[48px]" />
                {/* Checkbox */}
                <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]">
                  <Checkbox checked={allSelected} onChange={toggleAll} />
                </th>
                {/* Score Date — active sort, blue bg */}
                <th className="bg-[#e6f7ff] h-[40px] text-left">
                  <div className="flex gap-[8px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#005ac2] text-[14px] whitespace-nowrap">Score Date</p>
                    <SortActiveIcon />
                    <div className="overflow-clip relative shrink-0 size-[20px]">
                      <div className="absolute inset-[14.58%_15.62%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
                          <path d={svgPaths.p2bfcfc00} fill="#005AC2" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </th>
                {/* CDD Score */}
                <th className="bg-[#f0f4f8] h-[40px] text-left w-[90px]">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">CDD Score</p>
                    <SortIcon />
                    <FilterIcon />
                  </div>
                </th>
                {/* Source */}
                <th className="bg-[#f0f4f8] h-[40px] text-left w-[100px]">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Source</p>
                    <SortIcon />
                    <FilterIcon />
                  </div>
                </th>
                {/* CDD Risk */}
                <th className="bg-[#f0f4f8] h-[40px] text-left w-[110px]">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">CDD Risk</p>
                    <SortIcon />
                    <FilterIcon />
                  </div>
                </th>
                {/* Outcome */}
                <th className="bg-[#f0f4f8] h-[40px] text-left">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Outcome</p>
                    <SortIcon />
                    <FilterIcon />
                  </div>
                </th>
                {/* Closed On */}
                <th className="bg-[#f0f4f8] h-[40px] text-left">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Closed On</p>
                    <SortIcon />
                    <FilterIcon />
                  </div>
                </th>
                {/* Closed By */}
                <th className="bg-[#f0f4f8] h-[40px] text-left">
                  <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Closed By</p>
                    <SortIcon />
                    <FilterIcon />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {historicalScores.map((row, i) => {
                const riskColor = row.cddRisk === "HIGH" ? "bg-[#dc2626]" : row.cddRisk === "MEDIUM" ? "bg-[#ffb600]" : "bg-[#16a34a]";
                const riskTextColor = row.cddRisk === "MEDIUM" ? "text-[#25282e]" : "text-white";
                const isSelected = selectedRows.has(i);
                return (
                  <tr key={i} className={isSelected ? "bg-[#e6f7ff]" : ""}>
                    {/* Expand chevron */}
                    <td className="h-[77px] w-[48px] border-b border-[#e7ecf1]">
                      <div className="flex items-center justify-center h-full"><ChevronDown /></div>
                    </td>
                    {/* Checkbox */}
                    <td className="h-[77px] w-[40px] border-b border-[#e7ecf1]">
                      <div className="flex items-center justify-center"><Checkbox checked={isSelected} onChange={() => toggleRow(i)} /></div>
                    </td>
                    {/* Score Date */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">{row.date}</p>
                    </td>
                    {/* CDD Score */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.cddScore}</p>
                    </td>
                    {/* Source */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.source}</p>
                    </td>
                    {/* CDD Risk */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <div className={`${riskColor} content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0 w-fit`}>
                        <p className={`font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] ${riskTextColor} whitespace-nowrap`}>{row.cddRisk}</p>
                      </div>
                    </td>
                    {/* Outcome */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.outcome}</p>
                    </td>
                    {/* Closed On */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">{row.closedOn}</p>
                    </td>
                    {/* Closed By */}
                    <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.closedBy}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function KycCddContent() {
  const [activeTab, setActiveTab] = useState<"latest" | "historical">("latest");

  return (
    <div className="w-full">
      {/* Title bar */}
      <div className="relative shrink-0 w-full">
        <div className="content-stretch flex flex-col items-start px-[16px] relative w-full">
          <div className="content-stretch flex items-center pb-[8px] pt-[8px] relative shrink-0 w-full">
            <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">KYC/CDD</p>
          </div>
        </div>
      </div>

      {/* Sub tabs: Latest Score Card / Historical Scores */}
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[16px] relative w-full">
            <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative">
              {(["latest", "historical"] as const).map((tab) => (
                <div
                  key={tab}
                  className="content-stretch flex flex-col items-center relative shrink-0 cursor-pointer"
                  onClick={() => setActiveTab(tab)}
                >
                  <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0">
                    <p
                      className={`font-['Inter',sans-serif] font-semibold leading-[21px] relative shrink-0 text-[14px] whitespace-nowrap ${
                        activeTab === tab ? "text-[#005ac2]" : "text-[#656c78]"
                      }`}
                    >
                      {tab === "latest" ? "Latest Score Card" : "Historical Scores"}
                    </p>
                  </div>
                  {activeTab === tab ? (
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

      {/* Content */}
      <div className="p-[16px] flex flex-col gap-[16px]">
        {activeTab === "latest" ? (
          <>
            {/* Score Details */}
            <ScoreDetails />

            {/* Score category panels - 2x2 grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
              <ScoreTable data={overrideData} />
              <ScoreTable data={geographyData} />
              <ScoreTable data={customerData} />
              <ScoreTable data={channelData} />
            </div>
          </>
        ) : (
          <HistoricalScoresView />
        )}
      </div>
    </div>
  );
}