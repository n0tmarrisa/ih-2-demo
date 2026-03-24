import { useState, useCallback } from "react";
import svgPaths from "../../imports/svg-2oaoox6ad4";
import imgContent from "figma:asset/c43e1a9e5e3e576d8737edcf063792ea0fdc30f5.png";

/* ═══════════════════════════════════════════════════════
   Figma-accurate Graph Node components
   ═══════════════════════════════════════════════════════ */

function HandshakeNodeEl({ label }: { label: string }) {
  return (
    <>
      <div className="bg-white content-stretch flex gap-[10px] items-center justify-center relative rounded-[60px] shrink-0 size-[40px] z-[2]">
        <div className="overflow-clip relative shrink-0 size-[20px]">
          <div className="absolute inset-[8.35%_4.16%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3367 16.6583">
              <path d={svgPaths.p3e4520f0} fill="#656C78" />
            </svg>
          </div>
        </div>
        <div className="absolute left-px size-[38px] top-px">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32"><g /></svg>
        </div>
      </div>
      <div className="bg-[#f0f4f8] content-stretch flex items-center justify-center px-[4px] relative rounded-[4px] shrink-0 z-[1]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] max-w-[140px] not-italic relative shrink-0 text-[#25282e] text-[12px] text-center whitespace-nowrap">{label}</p>
      </div>
    </>
  );
}

function PersonNode({ borderColor, bgColor = "white", badge, label }: {
  borderColor: string; bgColor?: string; badge?: string; label: string;
}) {
  return (
    <>
      <div className={`${bgColor === "#e7ecf1" ? "bg-[#e7ecf1]" : "bg-white"} content-stretch flex gap-[10px] items-center p-[10px] relative rounded-[30px] shrink-0 z-[2]`}>
        <div aria-hidden="true" className="absolute border-4 border-solid inset-0 pointer-events-none rounded-[30px]" style={{ borderColor }} />
        <div className="overflow-clip relative shrink-0 size-[20px]">
          <div className="absolute inset-[16.67%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p29455000} fill="#656C78" />
            </svg>
          </div>
        </div>
        {badge && (
          <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[30px] min-w-[14px] px-[2px] rounded-[30px] size-[14px] top-[27px]">
            <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[31px]" />
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#0074e8] text-[10px] text-center w-full">{badge}</p>
          </div>
        )}
      </div>
      <div className="bg-[#f0f4f8] content-stretch flex items-center justify-center px-[4px] relative rounded-[4px] shrink-0 z-[1]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] max-w-[140px] not-italic relative shrink-0 text-[#25282e] text-[12px] text-center whitespace-nowrap">{label}</p>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   Center company node (John Rolands Inc.)
   ═══════════════════════════════════════════════════════ */
function CenterCompanyNode() {
  return (
    <>
      <div className="bg-[#dc2626] content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[48px] shrink-0 size-[56px] z-[2]">
        <div aria-hidden="true" className="absolute border border-[#ffb600] border-solid inset-0 pointer-events-none rounded-[48px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]">
          <div className="absolute inset-[12.5%_8.33%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 15">
              <path d={svgPaths.p723d80} fill="white" />
            </svg>
          </div>
        </div>
        <div className="absolute left-0 rounded-[40px] size-[56px] top-0">
          <div aria-hidden="true" className="absolute border-4 border-[#dc2626] border-solid inset-0 pointer-events-none rounded-[40px]" />
        </div>
        <div className="absolute left-[4px] rounded-[40px] size-[48px] top-[4px]">
          <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[40px]" />
        </div>
      </div>
      <div className="bg-[#f0f4f8] content-stretch flex items-center justify-center px-[4px] relative rounded-[4px] shrink-0 z-[1]">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] max-w-[140px] not-italic relative shrink-0 text-[#25282e] text-[14px] text-center whitespace-nowrap">John Rolands Inc.</p>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   Selected John Rolands node (blue focus ring + blue label)
   ═══════════════════════════════════════════════════════ */
function SelectedJohnRolandsNode() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] isolate items-center relative shrink-0 z-[1]">
      <div className="bg-[#e7ecf1] content-stretch flex gap-[10px] items-center p-[10px] relative rounded-[30px] shrink-0 z-[2]">
        <div aria-hidden="true" className="absolute border-4 border-[#ffb600] border-solid inset-0 pointer-events-none rounded-[30px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]">
          <div className="absolute inset-[16.67%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p29455000} fill="#656C78" />
            </svg>
          </div>
        </div>
        <div className="absolute left-[-2px] rounded-[30px] size-[44px] top-[-2px]">
          <div aria-hidden="true" className="absolute border-2 border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[30px]" />
        </div>
        <div className="absolute bg-white left-[30px] rounded-[12px] size-[14px] top-[27px]">
          <div className="overflow-clip relative rounded-[inherit] size-full">
            <div className="absolute left-[2px] overflow-clip size-[10px] top-[2px]">
              <div className="absolute inset-[8.33%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
                  <path d={svgPaths.p3f5a51c0} fill="#0074E8" />
                </svg>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-[-1px] pointer-events-none rounded-[13px]" />
        </div>
      </div>
      <div className="bg-[#0074e8] content-stretch flex items-center justify-center px-[4px] relative rounded-[4px] shrink-0 z-[1]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] max-w-[140px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">John Rolands</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Compare data
   ═══════════════════════════════════════════════════════ */
interface CompareRow {
  subjectId: string; subjectName: string; subjectType: string;
  contactInfo: string; taxNumber: string; primaryActivity: string;
  relationshipType: string; ubo: boolean;
}
const compareData: CompareRow[] = [
  { subjectId: "CUST-T2423", subjectName: "Krishna Barbe", subjectType: "Corporate", contactInfo: "228 Webster, Palo Alto, CA 94301, United States", taxNumber: "849248333", primaryActivity: "Company Director", relationshipType: "Joint Account Holder", ubo: true },
  { subjectId: "CUST-D28282", subjectName: "Rochel Foose", subjectType: "Personal", contactInfo: "228 Webster, Palo Alto, CA 94301, United States", taxNumber: "901898298", primaryActivity: "Health", relationshipType: "Trustee", ubo: false },
  { subjectId: "CUST-T2421", subjectName: "Marci Senter", subjectType: "Corporate", contactInfo: "2345 Yale St. Palo Alto, CA 94306, United States", taxNumber: "183203211", primaryActivity: "HVAC", relationshipType: "Joint Account Holder", ubo: true },
  { subjectId: "CUST-K9090", subjectName: "Hannah Burress", subjectType: "Personal", contactInfo: "3517 W. Gray St. Utica, Pennsylvania 57867", taxNumber: "901898298", primaryActivity: "Banking", relationshipType: "Joint Account Holder", ubo: true },
];

/* ═══════════════════════════════════════════════════════
   Main Links Explorer Content
   ═══════════════════════════════════════════════════════ */
export function LinksExplorerContent() {
  const [mode, setMode] = useState<"graph" | "compare">("graph");
  const [showMenu, setShowMenu] = useState(true);

  const handleCompare = useCallback(() => { setMode("compare"); setShowMenu(false); }, []);
  const handleExitCompare = useCallback(() => { setMode("graph"); setShowMenu(true); }, []);

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      {/* ── Title Bar ── */}
      <div className="bg-white h-[48px] shrink-0 z-10">
        <div className="flex items-center justify-between px-[24px] py-[12px] size-full">
          <div className="flex items-center gap-[8px]">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px] whitespace-nowrap">Links Explorer</p>
            {mode === "compare" && (
              <>
                <svg width="8" height="12" viewBox="0 0 8 12" fill="none"><path d="M1.5 1L6.5 6L1.5 11" stroke="#656C78" strokeWidth="1.5" /></svg>
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px] whitespace-nowrap">Compare Subjects</p>
              </>
            )}
          </div>
          <div className="content-stretch flex gap-[16px] items-center">
            {mode === "graph" && (
              <div className="content-stretch flex flex-col gap-[4px] items-start shrink-0 w-[169px]">
                <div className="bg-white h-[32px] relative rounded-[3px] w-full">
                  <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
                  <div className="flex items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[8px] size-full">
                      <p className="flex-1 font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic text-[#25282e] text-[12px]">Network graph</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/* Reset */}
            <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-pointer">
              <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
              <div className="overflow-clip relative shrink-0 size-[16px]">
                <div className="absolute inset-[11.6%_16.67%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 12.2867">
                    <path d={svgPaths.p307e0600} fill="#0074E8" />
                  </svg>
                </div>
              </div>
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic text-[#0074e8] text-[12px] whitespace-nowrap">Reset</p>
            </div>
            {/* Save as */}
            <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-pointer">
              <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
              <div className="overflow-clip relative shrink-0 size-[16px]">
                <div className="absolute inset-[14.58%_20.83%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.3333">
                    <path d={svgPaths.p32fd5d00} fill="#0074E8" />
                  </svg>
                </div>
              </div>
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic text-[#0074e8] text-[12px] whitespace-nowrap">Save as</p>
              <div className="overflow-clip relative shrink-0 size-[16px]">
                <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
                    <path d={svgPaths.p3b7ede00} fill="#0074E8" />
                  </svg>
                </div>
              </div>
            </div>
            {mode === "compare" && (
              <div className="flex items-center gap-[6px] cursor-pointer hover:opacity-80" onClick={handleExitCompare}>
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-[#0074e8] leading-[21px] whitespace-nowrap">Exit Compare</p>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="#0074E8" strokeWidth="1.5" /></svg>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

      {/* ── Content ── */}
      <div className="flex-1 overflow-auto flex flex-col bg-[#f0f4f8]" onClick={() => setShowMenu(false)}>
        {mode === "compare" && (
          <div className="mx-[24px] mt-[16px] bg-[#e6f7ff] rounded-[6px] px-[16px] py-[10px] flex items-center gap-[10px] shrink-0 border border-[#b3e0ff]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8.5" stroke="#0074E8" strokeWidth="1.5" />
              <path d="M10 9V14" stroke="#0074E8" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="10" cy="6.5" r="1" fill="#0074E8" />
            </svg>
            <p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">Please click on Nodes to compare Subjects.</p>
          </div>
        )}

        {/* ── Graph area ── */}
        <div className="relative flex-1 min-h-[760px]">
          {/* Graph canvas – pixel-accurate Figma layout at 1058.5×724 */}
          <div className="absolute inset-0 overflow-auto">
            <div className="relative w-[1058.5px] h-[724px] mx-auto mt-[10px] mb-[20px]">
              {/* ── Edge lines (SVG paths from Figma) ── */}
              {/* Group1: top-right crossed lines */}
              <div className="absolute inset-[14.57%_18.46%_53.8%_62.73%]">
                <div className="absolute inset-[-0.14%_-0.19%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 199.895 229.652">
                    <path d={svgPaths.p213f580} stroke="#8C939F" />
                    <path d={svgPaths.p2d169d80} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[27.21%_8.46%_52.76%_63.68%]">
                <div className="absolute inset-[-0.31%_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 295.441 145.897">
                    <path d={svgPaths.p1fa5c780} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[51.31%_20.93%_9.39%_62.45%]">
                <div className="absolute inset-[0_-0.24%_0_-0.25%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 176.865 285.002">
                    <path d={svgPaths.p20277100} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[51.45%_38.17%_8.56%_61.41%]">
                <div className="absolute inset-[0_-11.11%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 289.5">
                    <path d={svgPaths.p3467e080} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute flex inset-[42.89%_38.73%_11.74%_40.26%] items-center justify-center">
                <div className="flex-none h-[132.675px] rotate-[-71.32deg] w-[301.91px]">
                  <div className="relative size-full">
                    <div className="absolute inset-[-0.34%_0_-0.38%_0]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302.143 133.629">
                        <path d={svgPaths.p14c84500} stroke="#8C939F" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-[50.9%_10.96%_30.32%_63.3%]">
                <div className="absolute inset-[-0.33%_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 272.947 136.895">
                    <path d={svgPaths.p31d3ff00} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[18.62%_41.14%_52.35%_29.05%]">
                <div className="absolute inset-[-0.2%_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 316.054 210.999">
                    <path d={svgPaths.p3ac2d280} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[50.28%_41.14%_47.51%_27.16%]">
                <div className="absolute inset-[-3.12%_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 335.546 16.9989">
                    <path d={svgPaths.p39526080} stroke="#656C78" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[5.66%_36.66%_54.83%_61.6%]">
                <div className="absolute inset-[0_-2.7%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4979 286.065">
                    <path d={svgPaths.p191e7380} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[6.08%_40.2%_54.07%_48.7%]">
                <div className="absolute inset-[0_-0.39%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 118.426 288.878">
                    <path d={svgPaths.p361ca800} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[45.51%_5.86%_51.17%_63.86%]">
                <div className="absolute inset-[-2.08%_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 320.575 24.9972">
                    <path d={svgPaths.p2b9fd900} stroke="#8C939F" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[54.66%_73.55%_13.14%_25.58%]">
                <div className="absolute inset-[0_-5.41%_0_-5.4%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2495 233.106">
                    <path d={svgPaths.p3c403280} stroke="#656C78" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[33.89%_75.96%_47.86%_4.49%]">
                <div className="absolute inset-[-0.32%_-0.13%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 207.538 133.009">
                    <path d={svgPaths.p1fdc0b18} stroke="#656C78" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[53.45%_76.55%_27.37%_4.82%]">
                <div className="absolute inset-[-0.29%_-0.15%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 197.742 139.651">
                    <path d={svgPaths.paa49ce0} stroke="#656C78" />
                  </svg>
                </div>
              </div>
              <div className="absolute h-[192.748px] left-[265px] top-[165.75px] w-[30.172px]">
                <div className="absolute inset-[0_-1.64%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.1597 192.903">
                    <path d={svgPaths.pfa91e40} stroke="#656C78" />
                  </svg>
                </div>
              </div>

              {/* ── Nodes ── */}
              {/* ID: 21789057 */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[818.5px] top-[48px] w-[88px]">
                <HandshakeNodeEl label="ID: 21789057" />
              </div>
              {/* ID: 01906912 */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[938.5px] top-[163px] w-[88px]">
                <HandshakeNodeEl label="ID: 01906912" />
              </div>
              {/* John Rolands Inc. (center) */}
              <div className="absolute content-stretch flex flex-col gap-[4px] isolate items-center left-[584.5px] top-[326px]">
                <CenterCompanyNode />
              </div>
              {/* Chieko Chute */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[970.5px] top-[306px] w-[88px]">
                <PersonNode borderColor="#dc2626" badge="234" label="Chieko Chute" />
              </div>
              {/* Chieko info badge */}
              <div className="absolute bg-white left-[1024px] rounded-[12px] size-[14px] top-[305.83px]">
                <div className="overflow-clip relative rounded-[inherit] size-full">
                  <div className="absolute left-[2px] overflow-clip size-[10px] top-[2px]">
                    <div className="absolute inset-[12.5%_6.25%_6.25%_12.5%]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.125 8.125">
                        <path clipRule="evenodd" d={svgPaths.p5da1d80} fill="#0074E8" fillRule="evenodd" />
                        <path d={svgPaths.p2a1c9080} fill="#0074E8" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[13px]" />
              </div>
              {/* Marielle Wigington */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[907.5px] top-[498px] w-[88px]">
                <PersonNode borderColor="#dc2626" badge="65" label="Marielle Wigington" />
              </div>
              {/* Krishna Barbe (right) */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[802.5px] top-[647px] w-[88px]">
                <PersonNode borderColor="#dc2626" badge="12" label="Krishna Barbe" />
              </div>
              {/* Marx Hershey */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[473.5px] top-[6px] w-[88px]">
                <PersonNode borderColor="#dc2626" badge="2" label="Marx Hershey" />
              </div>
              {/* Darcel Ballentine */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[626.5px] top-0 w-[88px]">
                <PersonNode borderColor="#dc2626" bgColor="#e7ecf1" badge="3" label="Darcel Ballentine" />
              </div>
              {/* Darcel blue badge */}
              <div className="absolute bg-[#0074e8] left-[680px] rounded-[12px] size-[14px] top-[-0.17px]">
                <div className="overflow-clip relative rounded-[inherit] size-full">
                  <div className="absolute left-[2px] overflow-clip size-[10px] top-[2px]">
                    <div className="absolute inset-[12.5%_6.25%_6.25%_12.5%]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.125 8.125">
                        <path clipRule="evenodd" d={svgPaths.p5da1d80} fill="white" fillRule="evenodd" />
                        <path d={svgPaths.p2a1c9080} fill="white" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-[-1px] pointer-events-none rounded-[13px]" />
              </div>
              {/* Hannah Burress */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[610.5px] top-[662px] w-[88px]">
                <PersonNode borderColor="#ffb600" badge="120" label="Hannah Burress" />
              </div>
              {/* Rochel Foose */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[377.5px] top-[585px] w-[88px]">
                <PersonNode borderColor="#ffb600" badge="3" label="Rochel Foose" />
              </div>
              {/* Marci Senter */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[486.5px] top-[630px] w-[88px]">
                <PersonNode borderColor="#008933" badge="4" label="Marci Senter" />
              </div>
              {/* Robert Fox */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-0 top-[213.83px] w-[88px]">
                <PersonNode borderColor="#ffb600" badge="90" label="Robert Fox" />
              </div>
              {/* John Rolands (selected with blue focus + blue label) */}
              <div className="absolute content-stretch flex flex-col h-[62px] isolate items-center left-[218px] top-[360.83px] w-[98px]">
                <SelectedJohnRolandsNode />
              </div>
              {/* Phyllis Godley */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[257px] top-[103.83px] w-[88px]">
                <PersonNode borderColor="#dc2626" badge="1,920" label="Phyllis Godley" />
              </div>
              {/* Krishna Barbe (bottom-left) */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[235px] top-[618.83px] w-[88px]">
                <PersonNode borderColor="#ffb600" badge="12" label="Krishna Barbe" />
              </div>
              {/* Wade Warren */}
              <div className="absolute content-stretch flex flex-col gap-[4px] h-[62px] isolate items-center left-[2px] top-[511.83px] w-[88px]">
                <PersonNode borderColor="#ffb600" badge="32" label="Wade Warren" />
              </div>

              {/* ── Context menu (4 items near John Rolands) ── */}
              {showMenu && mode === "graph" && (
                <div className="absolute bg-white content-stretch flex flex-col items-start py-[4px] left-[340px] top-[297.83px] w-[160px] z-20" onClick={(e) => e.stopPropagation()}>
                  <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.08)]" />
                  {/* Show details */}
                  <div className="content-stretch flex flex-col items-start shrink-0 w-full">
                    <div className="shrink-0 w-full">
                      <div className="flex items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] w-full cursor-pointer hover:bg-[#f0f4f8]">
                          <div className="overflow-clip relative shrink-0 size-[20px]">
                            <div className="absolute inset-[12.5%_6.25%_6.25%_12.5%]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.25 16.25">
                                <path clipRule="evenodd" d={svgPaths.p207f3ea0} fill="#656C78" fillRule="evenodd" />
                                <path d={svgPaths.p8f23380} fill="#656C78" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col h-[20px] items-start justify-center">
                            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#25282e] text-[14px] w-full">Show details</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Expand */}
                  <div className="content-stretch flex flex-col items-start shrink-0 w-full">
                    <div className="shrink-0 w-full">
                      <div className="flex items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] w-full cursor-pointer hover:bg-[#f0f4f8]">
                          <div className="overflow-clip relative shrink-0 size-[20px]">
                            <div className="absolute inset-[12.5%]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                                <path d={svgPaths.p1a21900} fill="#656C78" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col h-[20px] items-start justify-center">
                            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#25282e] text-[14px] w-full">Expand</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Compare */}
                  <div className="content-stretch flex flex-col items-start shrink-0 w-full">
                    <div className="shrink-0 w-full">
                      <div className="flex items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] w-full cursor-pointer hover:bg-[#f0f4f8]" onClick={handleCompare}>
                          <div className="overflow-clip relative shrink-0 size-[20px]">
                            <div className="absolute inset-[20.83%_8.33%]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 11.6667">
                                <path d={svgPaths.p3d4abef2} fill="#656C78" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col h-[20px] items-start justify-center">
                            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#25282e] text-[14px] w-full">Compare</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Accounts */}
                  <div className="content-stretch flex flex-col items-start shrink-0 w-full">
                    <div className="shrink-0 w-full">
                      <div className="flex items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] w-full cursor-pointer hover:bg-[#f0f4f8]">
                          <div className="overflow-clip relative shrink-0 size-[20px]">
                            <div className="absolute inset-[12.5%_10.42%]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.8333 15">
                                <path d={svgPaths.p23c30d30} fill="#656C78" />
                                <path d={svgPaths.p20686540} fill="#656C78" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col h-[20px] items-start justify-center">
                            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#25282e] text-[14px] w-full">Accounts</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Left toolbar (View Control) ── */}
          <div className="absolute flex flex-col gap-[12px] items-start justify-center left-[13px] top-[170px] z-10">
            <div className="bg-white content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.08)] shrink-0 cursor-pointer">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[12.5%_20.83%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 18">
                    <path d={svgPaths.pb90f080} fill="#656C78" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-start rounded-[3px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.08)] shrink-0 w-[28px]">
              <div className="shrink-0 w-full rounded-[3px]">
                <div className="flex items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center p-[2px] w-full cursor-pointer">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[20.83%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <path d={svgPaths.p38adf480} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#e7ecf1] h-px shrink-0 w-full" />
              <div className="shrink-0 w-full rounded-[3px]">
                <div className="flex items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center p-[2px] w-full cursor-pointer">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[45.83%_20.83%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 2">
                          <path d="M14 2H0V0H14V2Z" fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#e7ecf1] h-px shrink-0 w-full" />
              <div className="shrink-0 w-full rounded-[3px]">
                <div className="flex items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center p-[2px] w-full cursor-pointer">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[20.83%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <path d={svgPaths.p31b7a80} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Mini-map ── */}
          <div className="absolute h-[104px] left-[12px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.08)] bottom-[16px] w-[168px] z-10">
            <div className="absolute bg-white inset-0 rounded-[8px]" />
            <div className="absolute inset-[0_1.19%_2.27%_1.79%] rounded-[8px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
                <img alt="" className="absolute left-[14.24%] max-w-none size-[76.74%] top-[12.6%]" src={imgContent} />
              </div>
            </div>
            <div className="absolute border border-[#656c78] border-solid inset-[11.54%_14.88%_13.46%_17.26%]" />
          </div>
        </div>

        {/* ── Compare table ── */}
        {mode === "compare" && (
          <div className="shrink-0 border-t border-[#e7ecf1] bg-white">
            <div className="px-[24px] py-[12px] flex items-center gap-[12px] flex-wrap">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-[#25282e] leading-[21px]">Selected Subjects:</p>
              {compareData.map((row, idx) => {
                const colors = ["#dc2626", "#16a34a", "#16a34a", "#16a34a"];
                return (
                  <div key={row.subjectId} className="flex items-center gap-[6px] px-[8px] py-[2px] rounded-[16px] border border-[#d0d7de] bg-white">
                    <div className="rounded-full size-[8px]" style={{ backgroundColor: colors[idx] }} />
                    <p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#0074e8] leading-[21px]">{row.subjectName}</p>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="cursor-pointer"><path d="M4 4L10 10M10 4L4 10" stroke="#0074E8" strokeWidth="1.5" /></svg>
                  </div>
                );
              })}
            </div>
            <div className="overflow-x-auto border-t border-[#e7ecf1]">
              <table className="w-full min-w-[1100px]">
                <thead>
                  <tr className="bg-[#f0f4f8]">
                    <th className="w-[40px] px-[12px] py-[10px]" />
                    {["Subject ID", "Subject Name", "Subject Type", "Contact Information", "Tax Number", "Primary Activity/ Occupation", "Relationship Type", "UBO"].map((col) => (
                      <th key={col} className="px-[12px] py-[10px] text-left">
                        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-[#25282e] leading-[18px] whitespace-nowrap">{col}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareData.map((row) => (
                    <tr key={row.subjectId} className="border-b border-[#e7ecf1] hover:bg-[#f8f9fb]">
                      <td className="px-[12px] py-[12px]"><div className="w-[18px] h-[18px] rounded-[4px] border-2 border-[#d0d7de]" /></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">{row.subjectId}</p></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#0074e8] leading-[21px] cursor-pointer hover:underline">{row.subjectName}</p></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">{row.subjectType}</p></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">{row.contactInfo}</p></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">{row.taxNumber}</p></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">{row.primaryActivity}</p></td>
                      <td className="px-[12px] py-[12px]"><p className="font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px]">{row.relationshipType}</p></td>
                      <td className="px-[12px] py-[12px]">
                        {row.ubo ? (
                          <div className="bg-[#16a34a] rounded-[4px] px-[8px] py-[2px] w-fit"><p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-white leading-[18px]">YES</p></div>
                        ) : (
                          <div className="bg-[#f0f4f8] rounded-[4px] px-[8px] py-[2px] w-fit"><p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#656c78] leading-[18px]">NO</p></div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}