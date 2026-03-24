import svgPaths from "./svg-w9qisx7pmk";

export type CopilotTab = "ai" | "history" | "saved" | "workflows";

interface CoPilotProps {
  onToggle?: () => void;
  activeTab?: CopilotTab;
  onTabChange?: (tab: CopilotTab) => void;
}

function CopilotNav({ onToggle, activeTab = "workflows", onTabChange }: CoPilotProps) {
  const handleClick = (tab: CopilotTab) => {
    if (onTabChange) {
      onTabChange(tab);
    }
    // If clicking the already active tab, toggle panel
    if (tab === activeTab && onToggle) {
      onToggle();
    }
  };

  const iconBg = (tab: CopilotTab) =>
    activeTab === tab ? "bg-[#0074e8]" : "";

  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px relative w-[40px]" data-name="Copilot-nav">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-l border-solid inset-0 pointer-events-none" />

      <div className="content-stretch flex flex-col gap-[4px] items-center px-[12px] relative w-full">
        {/* Sparkle / AI icon */}
        <div
          className={`${iconBg("ai")} content-stretch flex gap-[8px] items-center justify-center relative shrink-0 size-[40px] cursor-pointer`}
          onClick={() => handleClick("ai")}
        >
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[4.17%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                <path d={svgPaths.p3ed94500} fill={activeTab === "ai" ? "white" : "url(#copilot_sparkle_grad)"} />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="copilot_sparkle_grad" x1="0" x2="22" y1="11" y2="11">
                    <stop stopColor="#0074E8" />
                    <stop offset="1" stopColor="#A933FB" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* History icon */}
        <div
          className={`${iconBg("history")} content-stretch flex gap-[8px] items-center justify-center relative shrink-0 size-[40px] cursor-pointer`}
          onClick={() => handleClick("history")}
        >
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[15.13%_14.57%_15.12%_14.58%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.002 16.7422">
                <path d={svgPaths.p28054580} fill={activeTab === "history" ? "white" : "url(#copilot_history_grad)"} />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="copilot_history_grad" x1="0" x2="17.002" y1="8.371" y2="8.371">
                    <stop stopColor="#0074E8" />
                    <stop offset="1" stopColor="#A933FB" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]">
          <div className="bg-[#e7ecf1] h-px shrink-0 w-full" />
        </div>

        {/* Bookmark / Saved icon */}
        <div
          className={`${iconBg("saved")} content-stretch flex gap-[8px] items-center justify-center relative shrink-0 size-[40px] cursor-pointer`}
          onClick={() => handleClick("saved")}
        >
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[13.54%_22.92%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 17.5">
                <path d={svgPaths.p1b6ce200} fill={activeTab === "saved" ? "white" : "#656C78"} />
              </svg>
            </div>
          </div>
        </div>

        {/* List / Workflows icon */}
        <div
          className={`${iconBg("workflows")} content-stretch flex gap-[8px] items-center justify-center relative shrink-0 size-[40px] cursor-pointer`}
          onClick={() => handleClick("workflows")}
        >
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[27.08%_17.71%_27.1%_16.67%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.75 10.995">
                <path d={svgPaths.p3bdbaa00} fill={activeTab === "workflows" ? "white" : "#656C78"} />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CoPilot({ onToggle, activeTab, onTabChange }: CoPilotProps) {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative size-full" data-name="Co-Pilot">
      <CopilotNav onToggle={onToggle} activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
