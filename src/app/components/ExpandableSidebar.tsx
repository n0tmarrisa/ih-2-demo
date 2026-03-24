import { useState } from "react";
import svgPaths from "../../imports/svg-nmgdm13jg9";
import svgPathsExpanded from "../../imports/svg-wp30laq687";
import imgAvatar from "figma:asset/f4173fe96f99e9394c6f9af2d032275938bd9008.png";

type ActiveView = "risk" | "subjectDetails" | "relationships" | "cases" | "linksExplorer" | "transactions" | "webSearch" | "content" | "narrative" | "eventLog";

interface ExpandableSidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
}

interface SidebarIcon {
  id: string;
  view?: ActiveView;
  label: string;
  inset: string;
  viewBox: string;
  paths: Array<{ d: string; clipRule?: string; fillRule?: string; stroke?: boolean }>;
}

// Top-level navigation items (Home, Investigation Queue)
const topNavIcons: SidebarIcon[] = [
  {
    id: "home",
    view: "cases", // Maps to the cases queue view
    label: "Home",
    inset: "14.58% 8.33%",
    viewBox: "0 0 20 17",
    paths: [{ d: svgPathsExpanded.p29a86440, stroke: true }],
  },
  {
    id: "person_search",
    view: "cases",
    label: "Investigation Queue",
    inset: "12.5% 8.33%",
    viewBox: "0 0 20 18",
    paths: [{ d: svgPathsExpanded.p18bc8180, stroke: true }],
  },
];

// John Rolands case-specific items
const caseNavIcons: SidebarIcon[] = [
  {
    id: "hub",
    view: "linksExplorer",
    label: "Evidence Board",
    inset: "25% 0%",
    viewBox: "0 0 24 12",
    paths: [{ d: svgPathsExpanded.p174c60f0 }],
  },
  {
    id: "business_center",
    view: "cases",
    label: "Agent Chat",
    inset: "12.5% 8.33%",
    viewBox: "0 0 20 18",
    paths: [{ d: svgPathsExpanded.p3a0d0940 }],
  },
  {
    id: "document_edit",
    view: "narrative",
    label: "SAR Narrative (80%)",
    inset: "8.33% 7.78% 7.78% 8.33%",
    viewBox: "0 0 20.1325 20.1325",
    paths: [
      { d: svgPathsExpanded.p26155cb0, clipRule: "evenodd", fillRule: "evenodd" },
      { d: svgPathsExpanded.pbaf0700 },
    ],
  },
  {
    id: "relationships",
    view: "relationships",
    label: "Audit Trail (70%)",
    inset: "12.5% 2.08% 11.67% 2.08%",
    viewBox: "0 0 23 18.2",
    paths: [
      { d: svgPathsExpanded.p2b706400, clipRule: "evenodd", fillRule: "evenodd" },
      { d: svgPathsExpanded.p17ff3a00 },
      { d: svgPathsExpanded.p164f5580 },
      { d: svgPathsExpanded.pc43b900 },
      { d: svgPathsExpanded.p2f5e34c0 },
      { d: svgPathsExpanded.p1f6cb200 },
      { d: svgPathsExpanded.p163c9800 },
    ],
  },
];

function SaiLogoHorizontalWhite() {
  return (
    <div className="absolute h-[18.36px] left-0 overflow-clip top-[5px] w-[139.678px]">
      <div className="absolute inset-[-0.01%_0_0_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 139.68 18.3616">
          <g>
            <path d={svgPathsExpanded.p3923b480} fill="white" />
            <path d={svgPathsExpanded.pa87b200} fill="white" />
            <path d={svgPathsExpanded.p3c33dd00} fill="white" />
            <path d={svgPathsExpanded.p25210800} fill="white" />
            <path d={svgPathsExpanded.p25438400} fill="white" />
            <path d={svgPathsExpanded.p300a5e80} fill="white" />
            <path d={svgPathsExpanded.p18fd4900} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function ExpandableSidebar({ activeView, onViewChange }: ExpandableSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="bg-[#001d4f] flex flex-col justify-between h-full transition-all duration-300 ease-in-out"
      style={{ width: isExpanded ? "240px" : "64px" }}
    >
      {/* Header */}
      <div className="flex flex-col shrink-0">
        {/* Logo Area */}
        {isExpanded ? (
          <div className="h-[56px] flex items-center px-[16px] gap-[8px]">
            <div className="flex-1 h-[28px] overflow-clip relative">
              <SaiLogoHorizontalWhite />
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="flex items-center justify-center p-[4px] rounded-[3px] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[28.12%_13.54%_28.13%_13.54%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5006 10.5">
                    <path d={svgPathsExpanded.p1cf59800} fill="white" />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        ) : (
          <div className="h-[56px] flex items-center justify-center">
            <div className="overflow-clip relative shrink-0 size-[40px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <g>
                  <g />
                  <path d={svgPathsExpanded.p3017ef80} fill="white" />
                  <path d={svgPathsExpanded.p1514ca00} fill="white" />
                  <path d={svgPathsExpanded.p3491c300} fill="white" />
                  <path d={svgPathsExpanded.p19cca400} fill="white" />
                  <path d={svgPathsExpanded.p1779f0} fill="white" />
                  <path d={svgPathsExpanded.p337e5180} fill="white" />
                </g>
              </svg>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="bg-[#00439c] h-px w-full" />

        {/* Product Name */}
        {isExpanded ? (
          <div className="bg-[#002f75] h-[40px] flex items-center px-[16px] gap-[8px]">
            <button
              onClick={() => setIsExpanded(true)}
              className="overflow-clip relative shrink-0 size-[24px]"
            >
              <div className="absolute inset-[16.67%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d={svgPathsExpanded.p1fb4a00} fill="white" />
                </svg>
              </div>
            </button>
            <div className="flex-1 font-['Inter',sans-serif] font-normal text-[14px] leading-[21px] text-white">
              <span>Investigation </span>
              <span>Hub</span>
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]">
              <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
                  <path d={svgPathsExpanded.p3b7ede00} fill="white" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsExpanded(true)}
            className="bg-[rgba(0,47,117,0.6)] flex flex-col items-center justify-center py-[8px] hover:bg-[rgba(0,47,117,0.8)] transition-colors"
          >
            <div className="overflow-clip relative shrink-0 size-[24px]">
              <div className="absolute inset-[16.67%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d={svgPathsExpanded.p1fb4a00} fill="white" />
                </svg>
              </div>
            </div>
            <p className="font-['Inter',sans-serif] font-normal text-[14px] leading-[21px] text-white text-center mt-[4px]">SIH</p>
          </button>
        )}

        {/* Navigation Items */}
        <div className="flex flex-col gap-[4px] items-center px-[12px] pt-[24px]">
          {topNavIcons.map((icon) => {
            const isActive = icon.view != null && activeView === icon.view;
            const fillColor = "white";

            if (isExpanded) {
              return (
                <button
                  key={icon.id}
                  onClick={() => {
                    if (icon.view) onViewChange(icon.view);
                  }}
                  className={`h-[40px] w-full rounded-[6px] flex items-center gap-[8px] pl-[12px] pr-[8px] transition-colors ${
                    isActive ? "bg-[#00439c]" : "hover:bg-[rgba(255,255,255,0.1)]"
                  }`}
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
                            stroke={icon.paths[0].stroke ? "white" : undefined}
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
                                stroke={p.stroke ? "white" : undefined}
                              />
                            ))}
                          </g>
                        )}
                      </svg>
                    </div>
                  </div>
                  <p className="flex-1 font-['Inter',sans-serif] font-normal text-[14px] leading-[21px] text-white text-left">
                    {icon.label}
                  </p>
                </button>
              );
            } else {
              return (
                <button
                  key={icon.id}
                  onClick={() => {
                    if (icon.view) onViewChange(icon.view);
                  }}
                  className={`size-[40px] rounded-[6px] flex items-center justify-center transition-colors ${
                    isActive ? "bg-[#00439c]" : "hover:bg-[rgba(255,255,255,0.1)]"
                  }`}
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
                            stroke={icon.paths[0].stroke ? "white" : undefined}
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
                                stroke={p.stroke ? "white" : undefined}
                              />
                            ))}
                          </g>
                        )}
                      </svg>
                    </div>
                  </div>
                </button>
              );
            }
          })}
        </div>

        {/* Divider */}
        <div className="bg-[#00439c] h-px w-full mt-[24px]" />

        {/* John Rolands Section */}
        {isExpanded && (
          <div className="px-[16px] py-[8px]">
            <div className="h-[35px] flex items-end pl-[12px] pr-[8px] pb-[4px]">
              <p className="font-['Inter',sans-serif] font-normal text-[12px] leading-[18px] text-[#8c939f]">
                John Rolands
              </p>
            </div>
            <div className="flex flex-col gap-[8px]">
              {caseNavIcons.map((icon) => {
                const isActive = icon.view != null && activeView === icon.view;
                const isEvidenceBoard = icon.id === "hub";

                return (
                  <button
                    key={icon.id}
                    onClick={() => {
                      if (icon.view) onViewChange(icon.view);
                    }}
                    className={`h-[${isEvidenceBoard ? "32" : "40"}px] w-full rounded-[6px] flex items-center gap-[8px] pl-[12px] pr-[8px] transition-colors relative ${
                      isActive ? "bg-[#00439c]" : "hover:bg-[rgba(255,255,255,0.1)]"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[4px] h-[20px] bg-[#52b4ff] rounded-tr-[4px] rounded-br-[4px]" />
                    )}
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
                              fill="white"
                              clipRule={icon.paths[0].clipRule as any}
                              fillRule={icon.paths[0].fillRule as any}
                            />
                          ) : (
                            <g>
                              {icon.paths.map((p, i) => (
                                <path
                                  key={i}
                                  d={p.d}
                                  fill="white"
                                  clipRule={p.clipRule as any}
                                  fillRule={p.fillRule as any}
                                />
                              ))}
                            </g>
                          )}
                        </svg>
                      </div>
                    </div>
                    <p className={`flex-1 font-['Inter',sans-serif] ${isEvidenceBoard ? "font-semibold" : "font-normal"} text-[14px] leading-[21px] text-white text-left`}>
                      {icon.id === "hub" ? "Evidence Board" : icon.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-col shrink-0">
        {/* Divider */}
        <div className="bg-[#00439c] h-px w-full" />

        {/* Notifications */}
        {isExpanded ? (
          <div className="px-[16px] py-[8px]">
            <button className="h-[40px] w-full rounded-[6px] flex items-center gap-[8px] pl-[12px] pr-[8px] hover:bg-[rgba(255,255,255,0.1)] transition-colors">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[9.38%_16.67%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19.5">
                    <path d={svgPathsExpanded.p24b67a00} fill="white" />
                  </svg>
                </div>
              </div>
              <p className="flex-1 font-['Inter',sans-serif] font-normal text-[14px] leading-[21px] text-white text-left">
                Notifications
              </p>
              <div className="bg-[#dc2626] h-[20px] flex items-center justify-center px-[4px] rounded-[24px] border border-[#001d4f]">
                <p className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-white whitespace-nowrap">2</p>
              </div>
            </button>
          </div>
        ) : (
          <div className="px-[12px] py-[8px] flex justify-center">
            <button className="size-[40px] rounded-[6px] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors relative">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[9.38%_16.67%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19.5">
                    <path d={svgPathsExpanded.p24b67a00} fill="white" />
                  </svg>
                </div>
              </div>
              <div className="absolute bg-[#dc2626] right-[6px] top-[6px] size-[12px] rounded-[12px] border border-white" />
            </button>
          </div>
        )}

        {/* Divider */}
        <div className="bg-[#00439c] h-px w-full" />

        {/* User Profile */}
        {isExpanded ? (
          <div className="h-[56px] flex items-center px-[16px] gap-[8px]">
            <div className="relative rounded-[30px] shrink-0 size-[32px]">
              <img alt="" className="rounded-[30px] size-full object-cover" src={imgAvatar} />
              <div className="absolute bg-[#dc2626] right-[-2px] top-[-2px] size-[12px] rounded-[12px] border border-white" />
            </div>
            <div className="flex-1 flex flex-col gap-[2px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-white">John Doe</p>
              <p className="font-['Inter',sans-serif] font-normal text-[10px] leading-[12px] text-white">johndoe@gmail.com</p>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]">
              <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.40748 5.32772">
                  <path d={svgPathsExpanded.p37cd6d70} fill="white" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-[12px] flex justify-center">
            <div className="relative rounded-[30px] shrink-0 size-[32px]">
              <img alt="" className="rounded-[30px] size-full object-cover" src={imgAvatar} />
              <div className="absolute bg-[#dc2626] right-[-2px] top-[-2px] size-[12px] rounded-[12px] border border-white" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}