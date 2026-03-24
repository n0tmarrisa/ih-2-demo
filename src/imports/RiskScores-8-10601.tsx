import svgPaths from "./svg-xb46davgxz";

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="text">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p className="leading-[18px]">Risk Scores</p>
      </div>
    </div>
  );
}

function AccordionHeader() {
  return (
    <div className="bg-[#f8fafc] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-name="_accordion_header">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-tl-[6px] rounded-tr-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative w-full">
          <Text />
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <div className="overflow-clip relative size-[24px]" data-name="chevron-down">
                <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                    <path d={svgPaths.p8324e00} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[188px]" data-name="label">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#656c78] text-[12px]">From</p>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[12px] relative rounded-[3px] shrink-0" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[21px]">01/10/2024 - 01/06/2025</p>
      </div>
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="calendar_month">
        <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.6667">
            <path d={svgPaths.p18ec9f00} fill="var(--fill-0, #656C78)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerForYValuesBoth() {
  return <div className="h-[189px] shrink-0 w-[31px]" data-name="Container for Y Values (Both)" />;
}

function AiRiskScoreYAxisHeaderText() {
  return (
    <div className="content-stretch flex flex-col h-[181px] items-start justify-center relative shrink-0" data-name="AI Risk Score (Y axis) header text">
      <div className="flex h-[86px] items-center justify-center relative shrink-0 w-[20px]" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative text-[#25282e] text-[14px] whitespace-nowrap">{` TM AI Score`}</p>
        </div>
      </div>
    </div>
  );
}

function ContainerForYAxisHeaderText() {
  return (
    <div className="content-stretch flex flex-col h-[148px] items-start justify-center relative shrink-0" data-name="Container for Y Axis Header Text">
      <AiRiskScoreYAxisHeaderText />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex h-[185px] items-end justify-between relative shrink-0 w-[67px]">
      <ContainerForYValuesBoth />
      <ContainerForYAxisHeaderText />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0">
      <Frame2 />
    </div>
  );
}

function HLines() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[26.25%_0_0_0] items-start justify-between" data-name="h lines">
      <div className="h-0 relative shrink-0 w-full" data-name="h line 7">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 782 1">
            <path d="M0 0.5H782" id="h line 7" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="h line 8">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 782 1">
            <path d="M0 0.5H782" id="h line 7" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="h line 10">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 782 1">
            <path d="M0 0.5H782" id="h line 7" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="h line 12">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 782 1">
            <path d="M0 0.5H782" id="h line 7" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="h line 13">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 782 1">
            <path d="M0 0.5H782" id="h line 13" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-name="h line 15">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 782 1">
            <path d="M0 0.5H782" id="h line 7" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function VLines() {
  return (
    <div className="absolute content-stretch flex inset-0 items-center justify-between overflow-clip" data-name="v lines">
      <div className="h-full relative shrink-0 w-0" data-name="v line 01">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 01" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 02">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 03">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 04">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 05">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 08">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 09">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 10">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 11">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 12">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-0" data-name="v line 14">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 320">
            <path d="M0.5 0V320" id="v line 02" stroke="var(--stroke-0, #D1D5DB)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Grid() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="grid">
      <div aria-hidden="true" className="absolute border border-[#d1d5db] border-solid inset-0 pointer-events-none" />
      <HLines />
      <VLines />
      <div className="absolute inset-[45.63%_13.04%_15.31%_7.74%]">
        <div className="absolute inset-[-0.55%_0_-0.43%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 619.711 126.226">
            <path d={svgPaths.p2abf2c00} id="Vector 9" stroke="var(--stroke-0, #0074E8)" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[30.43%_7.7%_10.2%_7.65%]">
        <div className="absolute inset-[-0.78%_0_-0.43%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 662.629 192.281">
            <path d={svgPaths.p18e45700} id="Vector 4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[88.16%_84.16%_9.34%_15%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03029 9.49997">
            <ellipse cx="4.01515" cy="4.74998" fill="var(--fill-0, white)" id="Ellipse 30" rx="3.26515" ry="3.99998" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.03%_76.52%_24.47%_22.65%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[80.59%_68.67%_16.91%_30.49%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[80.59%_68.67%_16.91%_30.49%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[78.29%_61.03%_19.21%_38.14%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.28%_53.38%_68.22%_45.78%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.49999">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 36" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[51.97%_45.73%_45.53%_53.43%]">
        <div className="absolute inset-[-9.38%_-11.49%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03022 9.5">
            <ellipse cx="4.01511" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 37" rx="3.26511" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[82.24%_37.99%_15.26%_61.18%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[71.38%_30.34%_26.12%_68.82%]">
        <div className="absolute inset-[-9.37%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.50003">
            <ellipse cx="4.01513" cy="4.75002" fill="var(--fill-0, white)" id="Ellipse 39" rx="3.26513" ry="4.00002" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[74.01%_22.6%_23.49%_76.57%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.49997">
            <ellipse cx="4.01513" cy="4.74998" fill="var(--fill-0, white)" id="Ellipse 40" rx="3.26513" ry="3.99998" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[47.5%] left-[84.22%] right-[14.95%] top-1/2">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[84.87%_91.91%_12.63%_7.25%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 31" rx="3.26514" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[32.24%_7.2%_65.26%_91.96%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01513" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 32" rx="3.26513" ry="4" stroke="var(--stroke-0, #D9723A)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[75.94%_91.88%_21.56%_7.29%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[74.69%_86.63%_22.81%_12.53%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[69.38%_79.6%_28.13%_19.57%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.13%_69.11%_24.38%_30.05%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[44.38%_53.38%_53.13%_45.78%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.75%_43.67%_23.75%_55.5%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[69.38%_34.33%_28.13%_64.83%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[83.44%_21.16%_14.06%_78.01%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[76.25%_12.59%_21.25%_86.57%]">
        <div className="absolute inset-[-9.38%_-11.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.03027 9.5">
            <ellipse cx="4.01514" cy="4.75" fill="var(--fill-0, white)" id="Ellipse 56" rx="3.26514" ry="4" stroke="var(--stroke-0, #0074E8)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function EntireGraphGraph() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[320px] items-end left-0 top-0 w-[865px]" data-name="Entire Graph Graph">
      <Frame3 />
      <Grid />
    </div>
  );
}

function Frame() {
  return (
    <button className="content-stretch cursor-pointer flex gap-[8px] items-center relative shrink-0">
      <div className="h-0 relative shrink-0 w-[16px]">
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 3">
            <line id="Line 282" stroke="var(--stroke-0, #D9723A)" strokeWidth="3" x2="16" y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[12px] text-black text-left whitespace-nowrap">TM AI Score</p>
    </button>
  );
}

function Frame1() {
  return (
    <button className="content-stretch cursor-pointer flex gap-[8px] items-center relative shrink-0">
      <div className="h-0 relative shrink-0 w-[16px]">
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 3">
            <line id="Line 283" stroke="var(--stroke-0, #0074E8)" strokeWidth="3" x2="16" y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[12px] text-black text-left whitespace-nowrap">CDD Score</p>
    </button>
  );
}

function FilterByLegendXAxis() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center justify-center left-0 top-[364px] w-[865px]" data-name="Filter By Legend - x axis">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Filter By:</p>
      <Frame />
      <Frame1 />
    </div>
  );
}

function XValue6() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 13">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Oct’24</p>
    </div>
  );
}

function XValue7() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 14">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Nov’24</p>
    </div>
  );
}

function XValue8() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 15">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Dec’24</p>
    </div>
  );
}

function XValue() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 01">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Jan’24</p>
    </div>
  );
}

function XValue1() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 02">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Feb’24</p>
    </div>
  );
}

function XValue2() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 03">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Mar’25</p>
    </div>
  );
}

function XValue3() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 04">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Apri’25</p>
    </div>
  );
}

function XValue4() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 05">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">May’25</p>
    </div>
  );
}

function XValue5() {
  return (
    <div className="content-stretch flex h-[12px] items-center justify-center relative shrink-0" data-name="x value 06">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#4b5563] text-[12px] whitespace-nowrap">Jun’25</p>
    </div>
  );
}

function UpdatedDateAxis() {
  return (
    <div className="absolute content-stretch flex gap-[41px] items-center left-[83px] pl-[54px] pr-[52px] top-[336px] w-[782px]" data-name="Updated Date Axis">
      <XValue6 />
      <XValue7 />
      <XValue8 />
      <XValue />
      <XValue1 />
      <XValue2 />
      <XValue3 />
      <XValue4 />
      <XValue5 />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="bg-clip-text font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-[transparent] whitespace-nowrap" style={{ backgroundImage: "linear-gradient(150.642deg, rgb(0, 116, 232) 0%, rgb(169, 51, 251) 100%)" }}>
        Generated by AI Disclaimer
      </p>
    </div>
  );
}

function GeneratedAiDisclaimer() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-full" data-name="Generated AI Disclaimer">
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-end px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="plus">
          <div className="absolute inset-[17.71%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.333 10.333">
              <path d={svgPaths.p3b392d00} fill="var(--fill-0, white)" id="Union" />
            </svg>
          </div>
        </div>
        <Label1 />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="info">
          <div className="absolute inset-[12.5%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p1ae5b080} fill="url(#paint0_linear_8_5414)" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_8_5414" x1="8.53078e-10" x2="12" y1="8.01492e-10" y2="12">
                  <stop stopColor="#0074E8" />
                  <stop offset="1" stopColor="#A933FB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiRiskScoreCard() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-center justify-center p-[16px] relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-[945px]" data-name="AI Risk Score Card">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[6px] rounded-br-[6px]" />
      <div className="content-stretch flex items-start justify-end relative shrink-0 w-[865px]" data-name="AI Section - Q3 Date Picker">
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="input_text">
          <Label />
          <Field />
        </div>
      </div>
      <div className="h-[384px] relative shrink-0 w-[865px]" data-name="Q3 Risk Score Grap">
        <EntireGraphGraph />
        <FilterByLegendXAxis />
        <UpdatedDateAxis />
      </div>
      <GeneratedAiDisclaimer />
    </div>
  );
}

function RiskScorePanelWithAiSummary() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[945px]" data-name="Risk Score Panel - with AI Summary">
      <AccordionHeader />
      <AiRiskScoreCard />
    </div>
  );
}

export default function RiskScores() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Risk Scores">
      <RiskScorePanelWithAiSummary />
    </div>
  );
}