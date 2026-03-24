import svgPaths from "../../imports/svg-51f6kz8q8o";

function FilterIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px] inline-block align-middle">
      <div className="absolute inset-[14.58%_15.62%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
          <path d={svgPaths.pfd7ae00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function SortIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px] inline-block align-middle">
      <div className="absolute inset-[29.17%_18.33%_29.17%_18.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5815 12.917">
          <path d={svgPaths.p12832200} fill="#0074E8" />
        </svg>
      </div>
    </div>
  );
}

const eventLogData = [
  {
    date: "14/03/2022\n23:55:00",
    event: "Subject Investigation Closed",
    performedBy: "ajay.patel@cib.com",
    summary: "Investigation ID: bc8fa60d-4d75-4077-bb19-e4cc1a8756fc\nSubject ID: CUST-T2423 |\nSubject Name: John Rolands",
  },
  {
    date: "12/03/2022\n08:55:00",
    event: "Subject Changed",
    performedBy: "System",
    summary: "Investigation ID: bc8fa60d-4d75-4077-bb19-e4cc1a8756fc\nDue Date: 20/06/2023\nSubject ID: CUST-T2423 |\nSubject Name: John Rolands",
  },
  {
    date: "11/03/2022\n10:55:00",
    event: "Subject Investigation Opened",
    performedBy: "System",
    summary: "Investigation ID: bc8fa60d-4d75-4077-bb19-e4cc1a8756fc\nDue Date: 20/06/2023\nSubject ID: CUST-T2423 |\nSubject Name: John Rolands",
  },
  {
    date: "18/02/2022\n11:55:00",
    event: "Suspicious Activity Found",
    performedBy: "System",
    summary: "AML Detection ID: bc8fa60d-4d75-4077-bb19-a3b11a8756fc\nSubject ID: CUST-T2423 |\nSubject Name: John Rolands",
  },
];

const thClass =
  "bg-[#f0f4f8] px-[12px] py-[10px] text-left font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e] whitespace-nowrap";
const tdClass =
  "px-[12px] py-[16px] font-['Inter',sans-serif] font-normal text-[14px] leading-[18px] text-[#25282e] border-b border-[#e7ecf1] align-top";

export function EventLogContent() {
  return (
    <div className="flex flex-col overflow-hidden flex-1">
      {/* Sticky Title Bar */}
      <div className="shrink-0 sticky top-0 bg-white z-10">
        <div className="px-[24px] py-[12px] flex items-center">
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">
            Event Log
          </p>
        </div>
        <div className="bg-[#e7ecf1] h-px w-full" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-[24px]">
          <div className="bg-white rounded-[6px] border border-[#e7ecf1]">
            {/* Section Header */}
            <div className="px-[24px] py-[16px] border-b border-[#e7ecf1]">
              <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e] text-left">
                Event Log
              </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse table-auto">
                <thead>
                  <tr>
                    <th className={thClass} style={{ width: "14%" }}>
                      <span className="inline-flex items-center gap-[4px] text-[#0074e8]">
                        Date <SortIcon /> <FilterIcon />
                      </span>
                    </th>
                    <th className={thClass} style={{ width: "18%" }}>
                      <span className="inline-flex items-center gap-[4px]">
                        Event <FilterIcon />
                      </span>
                    </th>
                    <th className={thClass} style={{ width: "16%" }}>
                      <span className="inline-flex items-center gap-[4px]">
                        Performed By <FilterIcon />
                      </span>
                    </th>
                    <th className={thClass} style={{ width: "52%" }}>
                      <span className="inline-flex items-center gap-[4px]">
                        Summary <FilterIcon />
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {eventLogData.map((row, i) => (
                    <tr key={i}>
                      <td className={tdClass}>
                        {row.date.split("\n").map((line, j) => (
                          <span key={j}>
                            {line}
                            {j < row.date.split("\n").length - 1 && <br />}
                          </span>
                        ))}
                      </td>
                      <td className={tdClass}>{row.event}</td>
                      <td className={tdClass}>{row.performedBy}</td>
                      <td className={tdClass}>
                        {row.summary.split("\n").map((line, j) => (
                          <span key={j}>
                            {line}
                            {j < row.summary.split("\n").length - 1 && <br />}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
