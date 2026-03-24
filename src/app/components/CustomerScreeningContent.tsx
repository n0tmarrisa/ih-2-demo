import { useState } from "react";
import svgPaths from "../../imports/svg-0fw22vd42d";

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

function SparkleIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[4.17%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.333 18.333">
          <path d={svgPaths.p1fd0c500} fill="#656C78" />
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

function OutcomeBadge({ type }: { type: "MATCH" | "NO MATCH" | "OTHER" | "UNKNOWN" | null }) {
  if (!type) return null;
  const config = {
    MATCH: { bg: "bg-[#dc2626]", text: "text-white", icon: "error" },
    "NO MATCH": { bg: "bg-[#16a34a]", text: "text-white", icon: "success" },
    OTHER: { bg: "bg-[#8c939f]", text: "text-white", icon: null },
    UNKNOWN: { bg: "bg-[#dc2626]", text: "text-white", icon: "error" },
  };
  const c = config[type];
  return (
    <div className={`${c.bg} content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0`}>
      {c.icon === "success" && (
        <div className="overflow-clip relative shrink-0 size-[16px]">
          <div className="absolute inset-[8.33%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p2f12a180} fill="white" />
            </svg>
          </div>
        </div>
      )}
      {c.icon === "error" && (
        <div className="overflow-clip relative shrink-0 size-[16px]">
          <div className="absolute inset-[12.5%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <g>
                <path d={svgPaths.p30f29ea0} fill="white" />
                <path d={svgPaths.p22781380} fill="white" />
                <path d={svgPaths.p249b1400} fill="white" />
              </g>
            </svg>
          </div>
        </div>
      )}
      <p className={`font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[12px] ${c.text} whitespace-nowrap`}>{type}</p>
    </div>
  );
}

function WatchlistBadge({ name }: { name: string }) {
  const colorMap: Record<string, string> = {
    "Factiva PFA": "bg-[#16a34a]",
    "HM Treasury List": "bg-[#0074e8]",
    "UN List": "bg-[#0074e8]",
    "EU List": "bg-[#0074e8]",
    "OFAC List": "bg-[#0074e8]",
  };
  const bg = colorMap[name] || "bg-[#8c939f]";
  return (
    <div className={`${bg} content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0`}>
      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[12px] text-white whitespace-nowrap">{name}</p>
    </div>
  );
}

function SanctionsBadge() {
  return (
    <div className="bg-[#ffb600] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0">
      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">SANCTIONS</p>
    </div>
  );
}

function AlertIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[4.17%]">
        <svg className="absolute block size-full" fill="none" viewBox="0 0 16 16">
          <path d="M8 1C4.14 1 1 4.14 1 8s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7zm.5 10.5h-1v-1h1v1zm0-2h-1v-5h1v5z" fill="#ffb600" />
        </svg>
      </div>
    </div>
  );
}

// Data
const openMatchRows = [
  { id: 1, description: "In OFAC list:\nsubject_name Juliana Roig\nhas matched JULIANA", score: "85%", aiScore: "0%", watchlistEntry: "10938", checkName: "Subject name\nagainst OFAC list", outcome: null as "MATCH" | "NO MATCH" | "OTHER" | "UNKNOWN" | null },
  { id: 2, description: "In OFAC list:\nsubject_name Juliana Roig\nhas matched JULIANA", score: "85%", aiScore: "0%", watchlistEntry: "10938", checkName: "Subject name\nagainst OFAC list", outcome: null },
  { id: 3, description: "In OFAC list:\nsubject_name Juliana Roig\nhas matched JULIANA", score: "85%", aiScore: "0%", watchlistEntry: "10938", checkName: "Subject name\nagainst OFAC list", outcome: null },
  { id: 4, description: "In OFAC list:\nsubject_name Juliana Roig\nhas matched JULIANA", score: "85%", aiScore: "0%", watchlistEntry: "10938", checkName: "Subject name\nagainst OFAC list", outcome: "NO MATCH" as const },
  { id: 5, description: "In OFAC list:\nsubject_name Juliana Roig\nhas matched JULIANA", score: "85%", aiScore: "0%", watchlistEntry: "10938", checkName: "Subject name\nagainst OFAC list", outcome: "UNKNOWN" as const },
];

const closedMatchRows = [
  {
    id: 1,
    description: "In Factiva PFA:\nsubject_name = Nyi Nyi Tun ConCat Name\nMatch >=95% Nyi Nyi Tun\nsubject_country = US Exact Match US\nsubject_dob = 19/08/0035 Same Year Match",
    score: "100%", aiScore: "100%", watchlist: "Factiva PFA", watchlistEntry: "11837003",
    checkName: "Delta Personal\nSubject Name\nagainst DJ PEP\nFull", outcome: "OTHER" as const,
    matchType: true, createdOn: "25/03/2024,\n03:21:23", closedOn: "27/03/2023,\n9:30:01", closedBy: "Ajay Patel"
  },
  {
    id: 2,
    description: "In HM Treasury list:\nsubject_name = Nyi Nyi Tun Fuzzy Abrev\nMatch >= 85% Nyi Nyi Tun",
    score: "85%", aiScore: "3%", watchlist: "HM Treasury List", watchlistEntry: "0000011280",
    checkName: "Subject name\nagainst HM\nTreasury", outcome: "MATCH" as const,
    matchType: true, createdOn: "25/03/2024,\n03:21:23", closedOn: "27/03/2023,\n9:30:01", closedBy: "Ajay Patel"
  },
  {
    id: 3,
    description: "In UN list:\nsubject_name = Nyi Nyi Tun Fuzzy Abrev\nMatch >= 85% Nyi Nyi Tun",
    score: "85%", aiScore: "15%", watchlist: "UN List", watchlistEntry: "111035",
    checkName: "Subject name\nagainst UN list", outcome: "NO MATCH" as const,
    matchType: true, createdOn: "25/03/2024,\n03:21:23", closedOn: "27/03/2023,\n9:30:01", closedBy: "Ajay Patel"
  },
  {
    id: 4,
    description: "In EU list:\nsubject_name = Nyi Nyi Tun Fuzzy Abrev\nMatch >= 85% Nyi Nyi Tun",
    score: "85%", aiScore: "35%", watchlist: "EU List", watchlistEntry: "3607",
    checkName: "Subject name\nagainst EU list", outcome: "NO MATCH" as const,
    matchType: true, createdOn: "25/03/2024,\n03:21:23", closedOn: "27/03/2023,\n9:30:01", closedBy: "Ajay Patel"
  },
  {
    id: 5,
    description: "In OFAC list:\nsubject_name = Nyi Nyi Tun Fuzzy Abrev\nMatch >= 85% Nyi Nyi Tun",
    score: "85%", aiScore: "21%", watchlist: "OFAC List", watchlistEntry: "12114",
    checkName: "Subject name\nagainst OFAC list", outcome: "MATCH" as const,
    matchType: true, createdOn: "25/03/2024,\n03:21:23", closedOn: "27/03/2023,\n9:30:01", closedBy: "Ajay Patel"
  },
];

function HighlightedDescription({ text }: { text: string }) {
  const parts = text.split(/(Juliana Roig|Nyi Nyi Tun)/g);
  return (
    <div className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] whitespace-pre-line">
      {parts.map((part, i) =>
        part === "Juliana Roig" || part === "Nyi Nyi Tun" ? (
          <span key={i} className="bg-[#fef08a] px-[2px]">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </div>
  );
}

function ActionButtons({ hasSelection }: { hasSelection: boolean }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
      <div className="content-stretch flex gap-[9px] items-start relative shrink-0">
        {[
          { label: "Match", iconPaths: [svgPaths.p30f29ea0, svgPaths.p22781380, svgPaths.p249b1400], viewBox: "0 0 12 12", inset: "12.5%" },
          { label: "No Match", iconPaths: [svgPaths.p2f12a180], viewBox: "0 0 13.3333 13.3333", inset: "8.33%" },
          { label: "Reset", iconPaths: [svgPaths.pdf23680], viewBox: "0 0 14 12", inset: "12.5% 6.25%" },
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
                  {btn.iconPaths.map((p, i) => (
                    <path key={i} d={p} fill="#656C78" />
                  ))}
                </svg>
              </div>
            </div>
            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
              {btn.label}
            </p>
          </div>
        ))}
      </div>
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
  );
}

function HeaderCell({ children, width, extra }: { children: string; width?: string; extra?: React.ReactNode }) {
  return (
    <th className={`bg-[#f0f4f8] h-[40px] ${width || ""} text-left`}>
      <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">{children}</p>
        {extra}
        <SortIcon />
        <FilterIcon />
      </div>
    </th>
  );
}

export function CustomerScreeningContent() {
  const [activeTab, setActiveTab] = useState<"open" | "closed">("open");
  const [openSelected, setOpenSelected] = useState<Set<number>>(new Set());
  const [closedSelected, setClosedSelected] = useState<Set<number>>(new Set());

  const currentSelected = activeTab === "open" ? openSelected : closedSelected;
  const setCurrentSelected = activeTab === "open" ? setOpenSelected : setClosedSelected;
  const currentRows = activeTab === "open" ? openMatchRows : closedMatchRows;
  const hasSelection = currentSelected.size > 0;

  const toggleRow = (id: number) => {
    setCurrentSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (currentSelected.size === currentRows.length) {
      setCurrentSelected(new Set());
    } else {
      setCurrentSelected(new Set(currentRows.map((r) => r.id)));
    }
  };

  return (
    <div className="bg-white relative rounded-[6px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        {/* Sub tabs: Open Matches / Closed Matches */}
        <div className="relative shrink-0 w-full">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center px-[16px] relative w-full">
              <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative">
                {(["open", "closed"] as const).map((tab) => (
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
                        {tab === "open" ? "Open Matches" : "Closed Matches"}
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

        {/* Action buttons */}
        <ActionButtons hasSelection={hasSelection} />

        {/* Table */}
        <div className="w-full overflow-x-auto px-[16px] pb-[16px]">
          {activeTab === "open" ? (
            <OpenMatchesTable selected={openSelected} onToggleRow={toggleRow} onToggleAll={toggleAll} />
          ) : (
            <ClosedMatchesTable selected={closedSelected} onToggleRow={toggleRow} onToggleAll={toggleAll} />
          )}
        </div>

        {/* Scrollbar */}
        <div className="relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-center px-[10px] py-[4px] relative w-full">
            <div className="bg-[rgba(0,0,0,0.15)] h-[4px] rounded-[4px] w-[60px]" />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function OpenMatchesTable({ selected, onToggleRow, onToggleAll }: { selected: Set<number>; onToggleRow: (id: number) => void; onToggleAll: () => void }) {
  return (
    <table className="w-full min-w-[900px]">
      <thead>
        <tr>
          <th className="bg-[#f0f4f8] h-[40px] w-[48px] px-[8px]">
            <div className="flex items-center justify-center"><ChevronDown /></div>
          </th>
          <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]"><InteractiveCheckbox checked={selected.size === openMatchRows.length} onChange={onToggleAll} indeterminate={selected.size > 0 && selected.size < openMatchRows.length} /></th>
          <HeaderCell width="min-w-[200px]">Match Description</HeaderCell>
          <HeaderCell width="w-[80px]">Score</HeaderCell>
          <HeaderCell width="w-[100px]" extra={<SparkleIcon />}>AI Score</HeaderCell>
          <HeaderCell width="w-[120px]">Watchlist Entry</HeaderCell>
          <HeaderCell width="min-w-[140px]">Check Name</HeaderCell>
          <HeaderCell width="w-[120px]">Outcome</HeaderCell>
        </tr>
      </thead>
      <tbody>
        {openMatchRows.map((row) => (
          <tr key={row.id}>
            <td className="h-[77px] w-[48px] border-b border-[#e7ecf1]">
              <div className="flex items-center justify-center h-full"><ChevronDown /></div>
            </td>
            <td className="h-[77px] w-[40px] border-b border-[#e7ecf1]">
              <div className="flex items-center justify-center"><InteractiveCheckbox checked={selected.has(row.id)} onChange={() => onToggleRow(row.id)} /></div>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <HighlightedDescription text={row.description} />
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.score}</p>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] align-middle">
              <div className="flex gap-[8px] items-center px-[12px]">
                <DocIcon />
                <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.aiScore}</p>
              </div>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] align-middle">
              <div className="flex gap-[8px] items-center px-[12px]">
                <DocIcon />
                <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.watchlistEntry}</p>
              </div>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] whitespace-pre-line">{row.checkName}</p>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              {row.outcome && <OutcomeBadge type={row.outcome} />}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ClosedMatchesTable({ selected, onToggleRow, onToggleAll }: { selected: Set<number>; onToggleRow: (id: number) => void; onToggleAll: () => void }) {
  return (
    <table className="w-full min-w-[1400px]">
      <thead>
        <tr>
          <th className="bg-[#f0f4f8] h-[40px] w-[48px] px-[8px]">
            <div className="flex items-center justify-center"><ChevronDown /></div>
          </th>
          <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]"><InteractiveCheckbox checked={selected.size === closedMatchRows.length} onChange={onToggleAll} indeterminate={selected.size > 0 && selected.size < closedMatchRows.length} /></th>
          <HeaderCell width="min-w-[200px]">Match Description</HeaderCell>
          <HeaderCell width="w-[70px]">Score</HeaderCell>
          <HeaderCell width="w-[80px]" extra={<SparkleIcon />}>AI Score</HeaderCell>
          <HeaderCell width="w-[130px]">Watchlist</HeaderCell>
          <HeaderCell width="w-[110px]">Watchlist Entry</HeaderCell>
          <HeaderCell width="min-w-[120px]">Check Name</HeaderCell>
          <HeaderCell width="w-[110px]">Outcome</HeaderCell>
          <HeaderCell width="w-[120px]">Match Type</HeaderCell>
          <HeaderCell width="w-[120px]">Match Created On</HeaderCell>
          <th className="bg-[#f0f4f8] h-[40px] w-[120px] text-left">
            <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
              <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">Closed On</p>
              <AlertIcon />
              <SortIcon />
              <FilterIcon />
            </div>
          </th>
          <HeaderCell width="w-[100px]">Closed By</HeaderCell>
        </tr>
      </thead>
      <tbody>
        {closedMatchRows.map((row) => (
          <tr key={row.id}>
            <td className="h-[77px] w-[48px] border-b border-[#e7ecf1]">
              <div className="flex items-center justify-center h-full"><ChevronDown /></div>
            </td>
            <td className="h-[77px] w-[40px] border-b border-[#e7ecf1]">
              <div className="flex items-center justify-center"><InteractiveCheckbox checked={selected.has(row.id)} onChange={() => onToggleRow(row.id)} /></div>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <HighlightedDescription text={row.description} />
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.score}</p>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] align-middle">
              <div className="flex gap-[8px] items-center px-[12px]">
                <DocIcon />
                <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.aiScore}</p>
              </div>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <WatchlistBadge name={row.watchlist} />
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] align-middle">
              <div className="flex gap-[8px] items-center px-[12px]">
                <DocIcon />
                <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.watchlistEntry}</p>
              </div>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] whitespace-pre-line">{row.checkName}</p>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <OutcomeBadge type={row.outcome} />
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              {row.matchType && <SanctionsBadge />}
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] whitespace-pre-line">{row.createdOn}</p>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] whitespace-pre-line">{row.closedOn}</p>
            </td>
            <td className="h-[77px] border-b border-[#e7ecf1] px-[12px] align-middle">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.closedBy}</p>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}