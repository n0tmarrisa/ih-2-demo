import { useState, useMemo } from "react";
import svgPaths from "../../imports/svg-ihd3gre7f0";

// ─── Types ───────────────────────────────────────────────────────────────────

interface SubjectRelRow {
  subjectId: string;
  subjectName: string;
  subjectType: "Personal" | "Corporate";
  primaryActivity: string;
  relationshipType: string;
  ubo: boolean;
  country: string;
}

interface InvestigationEntity {
  id: string;
  name: string;
  entityType: "Individual" | "Corporate Entity";
  risk: "High" | "Medium" | "Low";
  contextLine: string;
  exposure: string;
  country: string;
  lastActivity: string;
  flags: string[];
}

interface RelationshipsContentProps {
  subject?: { id: string; name: string } | null;
  investigation?: { id: string; name: string; subject: string } | null;
  onOpenSubject?: (subject: { id: string; name: string }) => void;
  onViewChange?: (view: string) => void;
}

// ─── Subject-Level Mock Data ─────────────────────────────────────────────────

const subjectRows: SubjectRelRow[] = [
  { subjectId: "CUST-T2423", subjectName: "Devon Lane", subjectType: "Personal", primaryActivity: "Company Director", relationshipType: "Beneficiary", ubo: true, country: "United States" },
  { subjectId: "CUST-D28282", subjectName: "Cody Fisher", subjectType: "Personal", primaryActivity: "Health", relationshipType: "Trustee", ubo: true, country: "United States" },
  { subjectId: "CUST-T2421", subjectName: "Albert Flores", subjectType: "Corporate", primaryActivity: "HVAC", relationshipType: "Joint Account Holder", ubo: false, country: "United States" },
  { subjectId: "CUST-K9090", subjectName: "Leslie Alexander", subjectType: "Personal", primaryActivity: "Banking", relationshipType: "Joint Account Holder", ubo: true, country: "United States" },
  { subjectId: "CUST-T0987", subjectName: "Darrell Steward", subjectType: "Personal", primaryActivity: "Education", relationshipType: "Beneficiary", ubo: true, country: "United States" },
  { subjectId: "CUST-G6735", subjectName: "Kristin Watson", subjectType: "Personal", primaryActivity: "Health", relationshipType: "Trustee", ubo: true, country: "United Kingdom" },
  { subjectId: "CUST-K1236", subjectName: "Wade Warren", subjectType: "Personal", primaryActivity: "Tourism", relationshipType: "Joint Account Holder", ubo: true, country: "United States" },
  { subjectId: "CUST-M3737", subjectName: "Eleanor Pena", subjectType: "Personal", primaryActivity: "Services", relationshipType: "Joint Account Holder", ubo: false, country: "United States" },
  { subjectId: "CUST-J2828", subjectName: "Marvin McKinney", subjectType: "Personal", primaryActivity: "Insurance", relationshipType: "Trustee", ubo: false, country: "United States" },
  { subjectId: "CUST-L1092", subjectName: "Ralph Edwards", subjectType: "Personal", primaryActivity: "Transport", relationshipType: "Beneficiary", ubo: false, country: "United States" },
  { subjectId: "CUST-J2829", subjectName: "Török Melinda", subjectType: "Personal", primaryActivity: "Trade", relationshipType: "Trustee", ubo: false, country: "Hungary" },
  { subjectId: "CUST-K2929", subjectName: "Kelemen Krisztina", subjectType: "Personal", primaryActivity: "Communication", relationshipType: "Controller", ubo: false, country: "Hungary" },
  { subjectId: "CUST-M2929", subjectName: "Szekeres Dalma", subjectType: "Personal", primaryActivity: "Banking", relationshipType: "Joint Account Holder", ubo: false, country: "Hungary" },
  { subjectId: "CUST-J2822", subjectName: "Illés Éva", subjectType: "Personal", primaryActivity: "Education", relationshipType: "Joint Account Holder", ubo: false, country: "Hungary" },
  { subjectId: "CUST-L0101", subjectName: "Vincze Nikolett", subjectType: "Personal", primaryActivity: "Health", relationshipType: "Trustee", ubo: false, country: "Hungary" },
  { subjectId: "CUST-T2412", subjectName: "Kende Lili", subjectType: "Personal", primaryActivity: "Tourism", relationshipType: "Joint Account Holder", ubo: false, country: "Hungary" },
  { subjectId: "CUST-T2431", subjectName: "Miksa Fruzsina", subjectType: "Personal", primaryActivity: "Services", relationshipType: "Beneficiary", ubo: false, country: "Hungary" },
  { subjectId: "CUST-T2456", subjectName: "Kovács Tímea", subjectType: "Personal", primaryActivity: "Tourism", relationshipType: "Trustee", ubo: false, country: "Hungary" },
  { subjectId: "CUST-T7891", subjectName: "Dudás Nikolett", subjectType: "Personal", primaryActivity: "Services", relationshipType: "Controller", ubo: false, country: "Hungary" },
  { subjectId: "CUST-T098", subjectName: "Varga Boglárka", subjectType: "Personal", primaryActivity: "Services", relationshipType: "Beneficiary", ubo: false, country: "Hungary" },
  { subjectId: "CUST-P3344", subjectName: "Szabó Bence", subjectType: "Personal", primaryActivity: "Agriculture", relationshipType: "Joint Account Holder", ubo: false, country: "Hungary" },
  { subjectId: "CUST-Q5566", subjectName: "Nagy Petra", subjectType: "Personal", primaryActivity: "Legal", relationshipType: "Trustee", ubo: false, country: "Hungary" },
  { subjectId: "CUST-R7788", subjectName: "Horváth Dániel", subjectType: "Personal", primaryActivity: "Consulting", relationshipType: "Beneficiary", ubo: false, country: "Hungary" },
  { subjectId: "CUST-S9900", subjectName: "Tóth Anna", subjectType: "Personal", primaryActivity: "Retail", relationshipType: "Joint Account Holder", ubo: false, country: "Hungary" },
];

// ─── Investigation-Level Mock Data ───────────────────────────────────────────

const investigationEntities: InvestigationEntity[] = [
  {
    id: "ENT-001", name: "Samuel Okello", entityType: "Individual", risk: "High",
    contextLine: "Beneficiary of 31 wire transfers · $115,700 total · Flagged on money mule watchlist (2 prior cases)",
    exposure: "$115,700", country: "Uganda", lastActivity: "Jan 24, 2026",
    flags: ["Watchlist Match", "Active Investigation"],
  },
  {
    id: "ENT-002", name: "Meridian Holdings Ltd", entityType: "Corporate Entity", risk: "High",
    contextLine: "Received 3 wire transfers · $425,000 · Shell company indicators · No verified business operations",
    exposure: "$425,000", country: "Cayman Islands", lastActivity: "Feb 2, 2026",
    flags: ["Shell Company"],
  },
  {
    id: "ENT-003", name: "Jennifer Torres", entityType: "Individual", risk: "Medium",
    contextLine: "Co-subject · Same-day account activation · Parallel structuring pattern detected",
    exposure: "$87,400", country: "United States", lastActivity: "Mar 15, 2026",
    flags: [],
  },
  {
    id: "ENT-004", name: "Marcus Williams", entityType: "Individual", risk: "Medium",
    contextLine: "Co-subject · Same-day activation · Linked to same beneficiary (Okello)",
    exposure: "$92,100", country: "United States", lastActivity: "Mar 14, 2026",
    flags: [],
  },
  {
    id: "ENT-005", name: "Kessler Immobilien GmbH", entityType: "Corporate Entity", risk: "Low",
    contextLine: "Source of initial EUR 52,000 credit · Legitimate real estate firm · Verified",
    exposure: "€52,000", country: "Germany", lastActivity: "Dec 8, 2025",
    flags: [],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const relTypeColors: Record<string, { bg: string; text: string }> = {
  Beneficiary: { bg: "#e6f7ff", text: "#0074e8" },
  Trustee: { bg: "#f3e8ff", text: "#7c3aed" },
  "Joint Account Holder": { bg: "#fef3c7", text: "#b45309" },
  Controller: { bg: "#f0fdf4", text: "#16a34a" },
};

const riskCardColors: Record<string, { bg: string; text: string; dot: string }> = {
  High: { bg: "#fff2f0", text: "#dc2626", dot: "#dc2626" },
  Medium: { bg: "#fef3c7", text: "#ea580c", dot: "#f59e0b" },
  Low: { bg: "#f0fdf4", text: "#16a34a", dot: "#16a34a" },
};

const ROWS_PER_PAGE = 20;

type SortKey = "name" | "type" | "country";
type SortDir = "asc" | "desc";

// ─── Unique values for column filters ────────────────────────────────────────

function getUniqueValues(rows: SubjectRelRow[], key: keyof SubjectRelRow): string[] {
  return [...new Set(rows.map(r => String(r[key])))].sort();
}

// ─── Component ───────────────────────────────────────────────────────────────

export function RelationshipsContent({ subject, investigation, onOpenSubject, onViewChange }: RelationshipsContentProps) {
  if (investigation) {
    return <InvestigationRelationships investigation={investigation} onOpenSubject={onOpenSubject} onViewChange={onViewChange} />;
  }
  return <SubjectRelationships subject={subject} onOpenSubject={onOpenSubject} />;
}

// ═════════════════════════════════════════════════════════════════════════════
// CONTEXT 1: Subject-Level Relationships (KYC reference table)
// ═════════════════════════════════════════════════════════════════════════════

function SubjectRelationships({ subject, onOpenSubject }: { subject?: { id: string; name: string } | null; onOpenSubject?: (s: { id: string; name: string }) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [columnFilters, setColumnFilters] = useState<Record<string, Set<string>>>({});
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  const sq = searchQuery.toLowerCase().trim();

  const filteredRows = useMemo(() => {
    let rows = subjectRows;

    if (sq) {
      rows = rows.filter(r =>
        r.subjectName.toLowerCase().includes(sq) ||
        r.subjectId.toLowerCase().includes(sq) ||
        r.primaryActivity.toLowerCase().includes(sq) ||
        r.relationshipType.toLowerCase().includes(sq) ||
        r.country.toLowerCase().includes(sq)
      );
    }

    // Apply column filters
    for (const [col, selected] of Object.entries(columnFilters)) {
      if (selected.size > 0) {
        rows = rows.filter(r => selected.has(String(r[col as keyof SubjectRelRow])));
      }
    }

    // Sort
    rows = [...rows].sort((a, b) => {
      let valA = "", valB = "";
      if (sortKey === "name") { valA = a.subjectName; valB = b.subjectName; }
      else if (sortKey === "type") { valA = a.relationshipType; valB = b.relationshipType; }
      else if (sortKey === "country") { valA = a.country; valB = b.country; }
      const cmp = valA.localeCompare(valB);
      return sortDir === "asc" ? cmp : -cmp;
    });

    return rows;
  }, [sq, sortKey, sortDir, columnFilters]);

  const totalPages = Math.ceil(filteredRows.length / ROWS_PER_PAGE);
  const startIdx = (currentPage - 1) * ROWS_PER_PAGE;
  const pageRows = filteredRows.slice(startIdx, startIdx + ROWS_PER_PAGE);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
    setCurrentPage(1);
  };

  const toggleColumnFilter = (column: string, value: string) => {
    setColumnFilters(prev => {
      const current = new Set(prev[column] || []);
      if (current.has(value)) current.delete(value);
      else current.add(value);
      return { ...prev, [column]: current };
    });
    setCurrentPage(1);
  };

  const clearColumnFilter = (column: string) => {
    setColumnFilters(prev => {
      const next = { ...prev };
      delete next[column];
      return next;
    });
    setCurrentPage(1);
  };

  const SortArrow = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <span className="text-[#d1d5db] ml-[2px]">↕</span>;
    return <span className="text-[#0074e8] ml-[2px]">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  const FilterDropdown = ({ column, label, filterKey }: { column: string; label: string; filterKey: keyof SubjectRelRow }) => {
    const uniqueVals = getUniqueValues(subjectRows, filterKey);
    const active = columnFilters[column];
    const isOpen = openFilter === column;
    const hasFilter = active && active.size > 0;

    return (
      <th className="bg-[#f8f9fb] h-[42px] text-left relative">
        <div className="flex items-center gap-[4px] px-[12px]">
          <button
            onClick={() => handleSort(column as SortKey)}
            className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e] cursor-pointer hover:text-[#0074e8] transition-colors flex items-center"
          >
            {label}
            {(column === "name" || column === "type" || column === "country") && <SortArrow col={column as SortKey} />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setOpenFilter(isOpen ? null : column); }}
            className={`flex items-center justify-center size-[20px] rounded-[4px] cursor-pointer transition-colors ${hasFilter ? "bg-[#0074e8] text-white" : "text-[#9ca3af] hover:bg-[#edf0f4]"}`}
          >
            <svg className="size-[12px]" fill="none" viewBox="0 0 12 12">
              <path d="M1.5 2h9L7 6.5V10l-2-1V6.5L1.5 2Z" fill="currentColor" />
            </svg>
          </button>
        </div>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpenFilter(null)} />
            <div className="absolute top-[42px] left-[8px] z-50 bg-white border border-[#e7ecf1] rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] py-[6px] min-w-[180px] max-h-[240px] overflow-y-auto">
              {hasFilter && (
                <button
                  onClick={() => { clearColumnFilter(column); setOpenFilter(null); }}
                  className="w-full text-left px-[12px] py-[6px] font-['Inter',sans-serif] text-[12px] text-[#0074e8] hover:bg-[#f5f7fa] cursor-pointer"
                >
                  Clear filter
                </button>
              )}
              {uniqueVals.map(val => (
                <label key={val} className="flex items-center gap-[8px] px-[12px] py-[6px] hover:bg-[#f5f7fa] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={active?.has(val) || false}
                    onChange={() => toggleColumnFilter(column, val)}
                    className="size-[14px] rounded-[3px] accent-[#0074e8]"
                  />
                  <span className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{val}</span>
                </label>
              ))}
            </div>
          </>
        )}
      </th>
    );
  };

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      {/* Title bar */}
      <div className="px-[16px] md:px-[24px] py-[12px] bg-white z-10 shrink-0 flex items-center gap-[10px]">
        <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Relationships</p>
        <span className="font-['Inter',sans-serif] text-[13px] font-medium text-[#9ca3af] bg-[#f0f4f8] rounded-[10px] px-[8px] py-[2px]">{subjectRows.length}</span>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

      <div className="flex-1 overflow-auto">
        {/* Search */}
        <div className="px-[16px] md:px-[24px] pt-[16px] md:pt-[20px] pb-[16px]">
          <div className="relative max-w-[400px]">
            <svg className="absolute left-[12px] top-1/2 -translate-y-1/2 size-[15px] text-[#9ca3af]" fill="none" viewBox="0 0 18 18">
              <path d="M7.5 1.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 1a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm4.65 9.15 4.35 4.35-.7.7-4.35-4.35.7-.7Z" fill="currentColor" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              placeholder="Search by name, ID, type..."
              className="w-full h-[36px] pl-[34px] pr-[14px] border border-[#e7ecf1] rounded-[6px] font-['Inter',sans-serif] text-[13px] text-[#25282e] placeholder:text-[#b0b7c3] focus:outline-none focus:border-[#0074e8] focus:ring-1 focus:ring-[#0074e8] bg-white"
            />
          </div>
        </div>

        {/* Table */}
        <div className="px-[16px] md:px-[24px] pb-[24px]">
          <div className="w-full overflow-x-auto rounded-[8px] border border-[#e7ecf1]">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr>
                  <FilterDropdown column="name" label="Name" filterKey="subjectName" />
                  <th className="bg-[#f8f9fb] h-[42px] text-left">
                    <span className="px-[12px] font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Subject ID</span>
                  </th>
                  <FilterDropdown column="subjectType" label="Subject Type" filterKey="subjectType" />
                  <FilterDropdown column="type" label="Relationship" filterKey="relationshipType" />
                  <th className="bg-[#f8f9fb] h-[42px] text-center">
                    <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">UBO</span>
                  </th>
                  <th className="bg-[#f8f9fb] h-[42px] text-left">
                    <span className="px-[12px] font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Occupation</span>
                  </th>
                  <FilterDropdown column="country" label="Country" filterKey="country" />
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row, i) => (
                  <tr key={`${row.subjectId}-${i}`} className={`transition-colors hover:bg-[#f8f9fb] ${i % 2 === 1 ? "bg-[#fcfcfd]" : ""}`}>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[12px] align-middle">
                      <button
                        onClick={() => onOpenSubject?.({ id: row.subjectId, name: row.subjectName })}
                        className="font-['Inter',sans-serif] font-medium text-[14px] text-[#0074e8] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {row.subjectName}
                      </button>
                    </td>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[12px] align-middle">
                      <span className="font-['Inter',sans-serif] text-[13px] text-[#9ca3af] whitespace-nowrap">{row.subjectId}</span>
                    </td>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[12px] align-middle">
                      <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78] whitespace-nowrap">{row.subjectType}</span>
                    </td>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[12px] align-middle">
                      <span
                        className="inline-flex items-center px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] text-[11px] font-semibold whitespace-nowrap"
                        style={{
                          backgroundColor: (relTypeColors[row.relationshipType] || { bg: "#f0f4f8" }).bg,
                          color: (relTypeColors[row.relationshipType] || { text: "#656c78" }).text,
                        }}
                      >
                        {row.relationshipType}
                      </span>
                    </td>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[8px] align-middle text-center">
                      <span className={`inline-flex items-center justify-center px-[8px] py-[2px] rounded-[4px] font-['Inter',sans-serif] text-[11px] font-semibold ${row.ubo ? "bg-[#deffe7] text-[#006529]" : "bg-[#f5f7fa] text-[#c4c9d1]"}`}>
                        {row.ubo ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[12px] align-middle">
                      <span className="font-['Inter',sans-serif] text-[13px] text-[#25282e] whitespace-nowrap">{row.primaryActivity}</span>
                    </td>
                    <td className="h-[48px] border-b border-[#f0f2f5] px-[12px] align-middle">
                      <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78] whitespace-nowrap">{row.country}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages >= 1 && (
            <div className="flex items-center justify-between pt-[14px]">
              <p className="font-['Inter',sans-serif] text-[13px] text-[#9ca3af]">
                Showing {startIdx + 1}–{Math.min(startIdx + ROWS_PER_PAGE, filteredRows.length)} of {filteredRows.length}
              </p>
              {totalPages > 1 && (
                <div className="flex items-center gap-[4px]">
                  <button
                    className="flex items-center justify-center size-[30px] rounded-[6px] border border-[#e7ecf1] bg-white disabled:opacity-30 hover:bg-[#f0f4f8] transition-colors cursor-pointer"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  >
                    <svg width="7" height="12" viewBox="0 0 7 12" fill="none"><path d={svgPaths.p1084f480} fill="#656C78" /></svg>
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`flex items-center justify-center size-[30px] rounded-[6px] border transition-colors font-['Inter',sans-serif] font-semibold text-[13px] cursor-pointer ${
                        currentPage === page
                          ? "bg-[#0074e8] border-[#0074e8] text-white"
                          : "bg-white border-[#e7ecf1] text-[#25282e] hover:bg-[#f0f4f8]"
                      }`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    className="flex items-center justify-center size-[30px] rounded-[6px] border border-[#e7ecf1] bg-white disabled:opacity-30 hover:bg-[#f0f4f8] transition-colors cursor-pointer"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  >
                    <svg width="7" height="12" viewBox="0 0 7 12" fill="none"><path d={svgPaths.p19f4be00} fill="#656C78" /></svg>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// CONTEXT 2: Investigation-Level Relationships (focused entity cards)
// ═════════════════════════════════════════════════════════════════════════════

function InvestigationRelationships({ investigation, onOpenSubject, onViewChange }: {
  investigation: { id: string; name: string; subject: string };
  onOpenSubject?: (s: { id: string; name: string }) => void;
  onViewChange?: (view: string) => void;
}) {
  const highRisk = investigationEntities.filter(e => e.risk === "High").length;
  const watchlist = investigationEntities.filter(e => e.flags.includes("Watchlist Match")).length;

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      {/* Title bar */}
      <div className="px-[16px] md:px-[24px] py-[12px] bg-white z-10 shrink-0 flex items-center gap-[10px]">
        <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Investigation Relationships</p>
        <span className="font-['Inter',sans-serif] text-[13px] font-medium text-[#9ca3af] bg-[#f0f4f8] rounded-[10px] px-[8px] py-[2px]">{investigationEntities.length}</span>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

      <div className="flex-1 overflow-auto">
        <div className="max-w-[960px] mx-auto px-[16px] md:px-[24px] pt-[16px] md:pt-[20px] pb-[40px]">
          {/* Summary line */}
          <p className="font-['Inter',sans-serif] text-[14px] text-[#656c78] mb-[20px]">
            {investigationEntities.length} entities connected to this investigation · <span className="text-[#dc2626] font-medium">{highRisk} high risk</span> · <span className="text-[#ea580c] font-medium">{watchlist} on watchlist</span>
          </p>

          {/* Entity cards */}
          <div className="flex flex-col gap-[12px]">
            {investigationEntities.map(entity => (
              <EntityCard key={entity.id} entity={entity} onOpenSubject={onOpenSubject} />
            ))}
          </div>

          {/* Link to full relationships */}
          <div className="mt-[24px]">
            <button
              onClick={() => onViewChange?.("subjectRelationships")}
              className="font-['Inter',sans-serif] text-[13px] text-[#0074e8] hover:underline cursor-pointer"
            >
              View all {subjectRows.length} subject relationships →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EntityCard({ entity, onOpenSubject }: { entity: InvestigationEntity; onOpenSubject?: (s: { id: string; name: string }) => void }) {
  const risk = riskCardColors[entity.risk];
  return (
    <div className="group bg-white border border-[#e7ecf1] rounded-[10px] p-[20px] hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:border-[#d1d5db] transition-all relative">
      {/* Risk badge top right */}
      <div className="absolute top-[16px] right-[16px] flex flex-col items-end gap-[6px]">
        <span
          className="inline-flex items-center gap-[4px] px-[8px] py-[3px] rounded-[4px] font-['Inter',sans-serif] text-[11px] font-semibold"
          style={{ backgroundColor: risk.bg, color: risk.text }}
        >
          <span className="size-[5px] rounded-full" style={{ backgroundColor: risk.dot }} />
          {entity.risk}
        </span>
        {entity.flags.map(flag => (
          <span
            key={flag}
            className={`inline-flex items-center px-[6px] py-[2px] rounded-[3px] font-['Inter',sans-serif] text-[10px] font-semibold ${
              flag === "Watchlist Match" || flag === "Active Investigation"
                ? "bg-[#dc2626] text-white"
                : "bg-[#fef3c7] text-[#b45309]"
            }`}
          >
            {flag}
          </span>
        ))}
      </div>

      {/* Name + entity type */}
      <div className="mb-[6px]">
        <button
          onClick={() => onOpenSubject?.({ id: entity.id, name: entity.name })}
          className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#0074e8] hover:underline cursor-pointer"
        >
          {entity.name}
        </button>
        <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af] ml-[10px]">{entity.entityType}</span>
      </div>

      {/* Context line */}
      <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[19px] mb-[12px] max-w-[700px]">
        {entity.contextLine}
      </p>

      {/* Key metrics */}
      <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[6px]">
        <MetricPair label="Exposure" value={entity.exposure} />
        <MetricPair label="Country" value={entity.country} />
        <MetricPair label="Last activity" value={entity.lastActivity} />
      </div>

      {/* Hover actions */}
      <div className="flex items-center gap-[8px] mt-[14px] md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-150 flex-wrap">
        <button
          onClick={() => onOpenSubject?.({ id: entity.id, name: entity.name })}
          className="px-[12px] py-[5px] rounded-[6px] bg-[#0074e8] text-white font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#005ac2] transition-colors cursor-pointer"
        >
          Open Profile
        </button>
        <button className="px-[12px] py-[5px] rounded-[6px] border border-[#e7ecf1] bg-white text-[#656c78] font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#f5f7fa] transition-colors cursor-pointer">
          Compare with Subject
        </button>
        <button className="px-[12px] py-[5px] rounded-[6px] border border-[#e7ecf1] bg-white text-[#656c78] font-['Inter',sans-serif] text-[12px] font-medium hover:bg-[#f5f7fa] transition-colors cursor-pointer">
          Add to Case
        </button>
      </div>
    </div>
  );
}

function MetricPair({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-[6px]">
      <span className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{label}:</span>
      <span className="font-['Inter',sans-serif] text-[12px] font-medium text-[#25282e]">{value}</span>
    </div>
  );
}
