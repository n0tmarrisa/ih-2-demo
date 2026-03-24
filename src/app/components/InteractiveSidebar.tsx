import svgPaths from "../../imports/svg-nmgdm13jg9";

type ActiveView = "risk" | "subjectDetails" | "relationships" | "cases" | "linksExplorer" | "transactions" | "webSearch" | "content" | "narrative" | "eventLog";

interface InteractiveSidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
}

interface SidebarIcon {
  id: string;
  view?: ActiveView;
  label: string;
  inset: string;
  viewBox: string;
  paths: Array<{ d: string; clipRule?: string; fillRule?: string }>;
}

const sidebarIcons: SidebarIcon[] = [
  {
    id: "flag",
    view: "risk",
    label: "Risk",
    inset: "14.58% 18.75%",
    viewBox: "0 0 15 17",
    paths: [{ d: svgPaths.pe496200 }],
  },
  {
    id: "business_center",
    view: "cases",
    label: "Cases",
    inset: "12.5% 8.33%",
    viewBox: "0 0 20 18",
    paths: [{ d: svgPaths.p3a0d0940 }],
  },
  {
    id: "subject_details",
    view: "subjectDetails",
    label: "Subject Details",
    inset: "12.5% 6.25% 6.25% 12.5%",
    viewBox: "0 0 19.5 19.5",
    paths: [
      { d: svgPaths.pf7dd400, clipRule: "evenodd", fillRule: "evenodd" },
      { d: svgPaths.p426d100 },
    ],
  },
  {
    id: "relationships",
    view: "relationships",
    label: "Relationships",
    inset: "12.5% 2.08% 11.67% 2.08%",
    viewBox: "0 0 23 18.2",
    paths: [
      { d: svgPaths.p2b706400, clipRule: "evenodd", fillRule: "evenodd" },
      { d: svgPaths.p17ff3a00 },
      { d: svgPaths.p164f5580 },
      { d: svgPaths.pc43b900 },
      { d: svgPaths.p2f5e34c0 },
      { d: svgPaths.p1f6cb200 },
      { d: svgPaths.p163c9800 },
    ],
  },
  {
    id: "hub",
    view: "linksExplorer",
    label: "Links Explorer",
    inset: "2.08% 0",
    viewBox: "0 0 24 23",
    paths: [{ d: svgPaths.p117f3780 }],
  },
  {
    id: "transactions",
    view: "transactions",
    label: "Transactions",
    inset: "0 4.17%",
    viewBox: "0 0 22 24.0002",
    paths: [{ d: svgPaths.p3e5b7f0, clipRule: "evenodd", fillRule: "evenodd" }],
  },
  {
    id: "globe_search",
    view: "webSearch",
    label: "Web Search",
    inset: "8.33% 6.25% 6.25% 8.33%",
    viewBox: "0 0 20.5 20.5",
    paths: [
      { d: svgPaths.p6b9ca40, clipRule: "evenodd", fillRule: "evenodd" },
      { d: svgPaths.p35a3e780 },
    ],
  },
  {
    id: "folder",
    view: "content",
    label: "Content",
    inset: "16.67% 8.33%",
    viewBox: "0 0 20 16",
    paths: [{ d: svgPaths.p27696500 }],
  },
  {
    id: "document_edit",
    view: "narrative",
    label: "Narrative",
    inset: "8.33% 7.78% 7.78% 8.33%",
    viewBox: "0 0 20.1325 20.1325",
    paths: [
      { d: svgPaths.p26155cb0, clipRule: "evenodd", fillRule: "evenodd" },
      { d: svgPaths.pbaf0700 },
    ],
  },
  {
    id: "clipboard_clock",
    view: "eventLog",
    label: "Event Log",
    inset: "8.33% 6.25% 6.25% 8.33%",
    viewBox: "0 0 20.5 20.5",
    paths: [
      { d: svgPaths.p14b2db70 },
      { d: svgPaths.p3fa14f80 },
      { d: svgPaths.p1b5e6b00, clipRule: "evenodd", fillRule: "evenodd" },
      { d: "M14 6H4V8H14V6Z" },
      { d: svgPaths.p310a8600 },
    ],
  },
];

export function InteractiveSidebar({ activeView, onViewChange }: InteractiveSidebarProps) {
  return (
    <div className="bg-white flex flex-col items-center justify-between py-[16px] relative h-full w-[64px]">
      <div className="flex flex-col gap-[4px] items-center px-[12px] w-full">
        {sidebarIcons.map((icon) => {
          const isActive = icon.view != null && activeView === icon.view;
          const isClickable = icon.view != null;
          const fillColor = isActive ? "#0074E8" : "#656C78";

          return (
            <div
              key={icon.id}
              className={`group flex items-center justify-center relative rounded-[6px] shrink-0 size-[40px] transition-colors ${
                isActive ? "bg-[#e6f7ff]" : ""
              } ${isClickable ? "cursor-pointer hover:bg-[#f0f4f8]" : ""} ${
                isActive ? "hover:bg-[#e6f7ff]" : ""
              }`}
              onClick={() => {
                if (icon.view) onViewChange(icon.view);
              }}
            >
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute" style={{ inset: icon.inset }}>
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox={icon.viewBox}
                  >
                    {icon.paths.length === 1 ? (
                      <path
                        d={icon.paths[0].d}
                        fill={fillColor}
                        clipRule={icon.paths[0].clipRule as any}
                        fillRule={icon.paths[0].fillRule as any}
                      />
                    ) : (
                      <g>
                        {icon.paths.map((p, i) => (
                          <path
                            key={i}
                            d={p.d}
                            fill={fillColor}
                            clipRule={p.clipRule as any}
                            fillRule={p.fillRule as any}
                          />
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
              {/* Blue indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[4px] h-[20px] bg-[#0074e8] rounded-tr-[4px] rounded-br-[4px]" />
              )}
              {/* Tooltip */}
              <div className="pointer-events-none absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-50">
                <div className="bg-[#25282e] text-white font-['Inter',sans-serif] font-medium text-[12px] leading-[16px] px-[10px] py-[6px] rounded-[6px] whitespace-nowrap shadow-lg">
                  {icon.label}
                </div>
                {/* Arrow */}
                <div className="absolute top-1/2 -translate-y-1/2 -left-[4px] w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[5px] border-r-[#25282e]" />
              </div>
            </div>
          );
        })}
      </div>
      {/* Right border divider */}
      <div className="absolute top-0 bottom-0 right-0 flex items-start">
        <div className="bg-[#e7ecf1] h-full w-px" />
      </div>
    </div>
  );
}