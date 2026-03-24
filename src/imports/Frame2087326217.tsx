import svgPaths from "./svg-ib4v8vqrd1";

function Frame8() {
  return (
    <div className="bg-[#f0f4f8] overflow-clip relative rounded-[4px] size-[32px]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[20px] top-1/2">
        <div className="-scale-y-100 flex-none">
          <div className="overflow-clip relative size-[20px]" data-name="support_agent">
            <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 15">
                <g id="Vector">
                  <path d={svgPaths.pb162600} fill="var(--fill-0, #0074E8)" />
                  <path d={svgPaths.p3cf71240} fill="var(--fill-0, #0074E8)" />
                  <path d={svgPaths.p1f0a8580} fill="var(--fill-0, #0074E8)" />
                  <path d={svgPaths.p1843b70} fill="var(--fill-0, #0074E8)" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TitlePlaceholder() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="Title Placeholder">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] not-italic relative shrink-0 text-[#25282e] text-[18px] whitespace-nowrap">Investigation Worklist</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="title">
      <TitlePlaceholder />
    </div>
  );
}

function TitleSection() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="title section">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Frame8 />
        </div>
      </div>
      <Title />
    </div>
  );
}

function Core() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="core">
      <TitleSection />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[24px] py-[8px] relative size-full">
          <Core />
        </div>
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#0074e8] text-[14px] whitespace-nowrap">My Investigations</p>
    </div>
  );
}

function MinWith() {
  return <div className="h-[0.001px] shrink-0 w-[12px]" data-name="min_with" />;
}

function Notification() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Notification">
      <div className="bg-[#dc2626] content-stretch flex flex-col h-[20px] items-center justify-center px-[4px] py-[8px] relative rounded-[24px] shrink-0" data-name="notification_badge">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[25px]" />
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">17</p>
        <MinWith />
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[16px] py-[10px] relative shrink-0" data-name="content">
      <Items />
      <Notification />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[21px]">AI Workflow Recommendation</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame11 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame10 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Frame9 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 top-0" data-name="Paragraph">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] tracking-[-0.1504px] w-[1086px]">
        <span className="leading-[21px]">{`Start with `}</span>
        <span className="decoration-solid font-['Inter:Bold',sans-serif] font-bold leading-[21px] underline">Quick Solve</span>
        <span className="leading-[21px]">{` to clear 2 low-risk cases (19% workload reduction), then tackle the `}</span>
        <span className="decoration-solid font-['Inter:Bold',sans-serif] font-bold leading-[21px] underline">coordinated mule network (Williams/Torres</span>
        <span className="leading-[21px]">). Estimated time savings: 22 hours today.</span>
      </p>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[63px] relative shrink-0 w-full" data-name="Container">
      <Paragraph />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
    </div>
  );
}

function ContactContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-h-px min-w-px relative" data-name="ContactContainer4">
      <Frame7 />
      <Container />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[16px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="AI">
          <div className="absolute inset-[5%_-15%_-15%_5%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.334 18.334">
              <path d={svgPaths.p1b270880} fill="url(#paint0_linear_2011_18347)" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2011_18347" x1="6.82994e-08" x2="18.334" y1="9.16699" y2="9.16699">
                  <stop stopColor="#0074E8" />
                  <stop offset="1" stopColor="#A933FB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <ContactContainer />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[24px] items-start relative shrink-0 w-full">
      <Frame12 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col h-[79px] items-start relative rounded-[6px] shrink-0 w-full">
      <Frame6 />
    </div>
  );
}

function SmallNode() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-full" data-name="Small Node" style={{ backgroundImage: "linear-gradient(175.454deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[16px] relative w-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Items1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">{`All `}</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="bg-[#e6f7ff] content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items1 />
    </div>
  );
}

function Items2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">In Review</p>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items2 />
    </div>
  );
}

function Items3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Completed</p>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items3 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="content-stretch flex gap-[12px] h-[64px] items-center py-[8px] relative shrink-0 w-[1328px]" data-name="_table_header">
      <div className="bg-white content-stretch flex flex-[1_0_0] h-[42px] items-end min-h-px min-w-px relative" data-name="tab_menu_horizontal">
        <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="_margin_horizontal_dark">
          <div className="flex-[1_0_0] min-h-px min-w-px w-[24px]" data-name="indicator" />
          <div className="bg-[#d0d7de] h-[2px] shrink-0 w-[24px]" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
          <Content4 />
          <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
          <Content5 />
          <div className="bg-[#d0d7de] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
          <Content6 />
          <div className="bg-[#d0d7de] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="bg-[#d0d7de] flex-[1_0_0] h-[2px] min-h-px min-w-px" data-name="indicator" />
      </div>
    </div>
  );
}

function Cell9() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell5() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell6() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell10() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 10">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Space() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Space">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <Cell9 />
      <Cell5 />
      <Cell1 />
      <Cell6 />
      <Cell10 />
    </div>
  );
}

function TableHeaderItem() {
  return <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center justify-center p-[8px] shrink-0" data-name="_table_header_item" />;
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-full" data-name="Cell 2">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41 12">
                <path d={svgPaths.p25284240} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell7() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-full" data-name="Cell 7">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41 12">
                <path d={svgPaths.p25284240} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-full" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41 12">
                <path d={svgPaths.p25284240} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell11() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-full" data-name="Cell 8">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41 12">
                <path d={svgPaths.p25284240} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell12() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[48px]" data-name="Cell 9">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41 12">
                <path d={svgPaths.p25284240} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ExpandControl() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[36px]" data-name="Expand Control">
      <TableHeaderItem />
      <Cell />
      <Cell7 />
      <Cell2 />
      <Cell11 />
      <Cell12 />
    </div>
  );
}

function Cell3() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#fff2f0] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#b5161b] text-[12px] whitespace-nowrap">OPEN</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell4() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#fff2f0] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#b5161b] text-[12px] whitespace-nowrap">OPEN</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#fff2f0] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#b5161b] text-[12px] whitespace-nowrap">OPEN</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell14() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#fffce6] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#8c5600] text-[12px] whitespace-nowrap">OPEN</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#fffce6] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="warning">
                <div className="absolute inset-[8.33%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <path d={svgPaths.p1b8dbe00} fill="var(--fill-0, #895400)" id="Vector" />
                  </svg>
                </div>
              </div>
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#8c5600] text-[12px] whitespace-nowrap">INPUT NEEDED</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function DetectionId() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146px]" data-name="Detection ID">
      <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[8px] relative shrink-0 w-[149px]" data-name="_table_header_item">
        <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Status</p>
      </div>
      <Cell3 />
      <Cell4 />
      <Cell13 />
      <Cell14 />
      <Cell15 />
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="AI">
              <div className="absolute inset-[4.17%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.333 18.333">
                  <path d={svgPaths.p1fd0c500} fill="url(#paint0_linear_2011_18276)" id="Vector" />
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2011_18276" x1="0" x2="18.333" y1="0" y2="18.333">
                      <stop stopColor="#0074E8" />
                      <stop offset="1" stopColor="#A933FB" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">{`Williams & Torres`}</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell16() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 2">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell17() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">David Kowalski</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell18() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Patricia Okonkwo</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell19() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Marcus Chen</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142px]" data-name="Event Date">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">{`Subject `}</p>
          </div>
        </div>
      </div>
      <Cell8 />
      <Cell16 />
      <Cell17 />
      <Cell18 />
      <Cell19 />
    </div>
  );
}

function Cell20() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#e7ecf1] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">TM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell21() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#e7ecf1] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">TM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell22() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#e7ecf1] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">TM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell23() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#e7ecf1] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">TM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell24() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#e7ecf1] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">TM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ScenarioName() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Scenario Name">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Domain</p>
          </div>
        </div>
      </div>
      <Cell20 />
      <Cell21 />
      <Cell22 />
      <Cell23 />
      <Cell24 />
    </div>
  );
}

function Cell25() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Structuring</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell26() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 2">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Layering</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell27() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TBML</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell28() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Velocity</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell29() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Unusual</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[106px]" data-name="Event Date">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Type</p>
          </div>
        </div>
      </div>
      <Cell25 />
      <Cell26 />
      <Cell27 />
      <Cell28 />
      <Cell29 />
    </div>
  );
}

function TableHeaderItem1() {
  return (
    <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-[90px]">Risk Score</p>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#dc2626] text-[14px]">90</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#008933] text-[14px]">{` `}</span>
        <span className="leading-[18px] text-[#656c78] text-[12px]">/ 100</span>
      </p>
    </div>
  );
}

function Cell30() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <Frame />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#dc2626] text-[14px]">80</span>
        <span className="leading-[18px] text-[#656c78] text-[12px]">/ 100</span>
      </p>
    </div>
  );
}

function Cell31() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <Frame1 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#dc2626] text-[14px]">78</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#008933] text-[14px]">{` `}</span>
        <span className="leading-[18px] text-[#656c78] text-[12px]">/ 100</span>
      </p>
    </div>
  );
}

function Cell32() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <Frame2 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#a46a00] text-[14px]">25</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#008933] text-[14px]">{` `}</span>
        <span className="leading-[18px] text-[#656c78] text-[12px]">/ 100</span>
      </p>
    </div>
  );
}

function Cell33() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <Frame3 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#a46a00] text-[14px]">25</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#008933] text-[14px]">{` `}</span>
        <span className="leading-[18px] text-[#656c78] text-[12px]">/ 100</span>
      </p>
    </div>
  );
}

function Cell34() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <Frame4 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function RiskScore() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-name="Risk Score">
      <TableHeaderItem1 />
      <Cell30 />
      <Cell31 />
      <Cell32 />
      <Cell33 />
      <Cell34 />
    </div>
  );
}

function Cell35() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">FILE SAR</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell36() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">FILE SAR</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell37() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">FILE SAR</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell38() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#deffe7] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#006529] text-[12px] whitespace-nowrap">NOT SUSPICIOUS</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell39() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] py-[11px] relative size-full">
            <div className="bg-[#fffce6] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#8c5600] text-[12px] whitespace-nowrap">NOT SUSPICIOUS</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ScenarioName1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[154px]" data-name="Scenario Name">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">AI Recommendation</p>
          </div>
        </div>
      </div>
      <Cell35 />
      <Cell36 />
      <Cell37 />
      <Cell38 />
      <Cell39 />
    </div>
  );
}

function Cell40() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative w-[122px]" data-name="_table_row_item">
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">
          {`Nov 18, `}
          <br aria-hidden="true" />
          09:44 AM
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell41() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative w-[122px]" data-name="_table_row_item">
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">
          {`Nov 18, `}
          <br aria-hidden="true" />
          10:00 AM
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell42() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative w-[122px]" data-name="_table_row_item">
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">
          {`Nov 18, `}
          <br aria-hidden="true" />
          10:15 AM
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell43() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative w-[122px]" data-name="_table_row_item">
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">
          {`Nov 18, `}
          <br aria-hidden="true" />
          10:30 AM
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell44() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 8">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative w-[122px]" data-name="_table_row_item">
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">
          {`Nov 18, `}
          <br aria-hidden="true" />
          10:30 AM
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ReviewdOn() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="Reviewd On">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Created On</p>
          </div>
        </div>
      </div>
      <Cell40 />
      <Cell41 />
      <Cell42 />
      <Cell43 />
      <Cell44 />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review Narrative</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label />
          </div>
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[112px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label1 />
          </div>
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[122px]" data-name="button">
            <Label2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame13 />
    </div>
  );
}

function Cell45() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 3">
      <TableRowItem />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review Narrative</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label3 />
          </div>
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[112px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label4 />
          </div>
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[122px]" data-name="button">
            <Label5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame14 />
    </div>
  );
}

function Cell46() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 6">
      <TableRowItem1 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review Narrative</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label6 />
          </div>
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[112px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label7 />
          </div>
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[122px]" data-name="button">
            <Label8 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame15 />
    </div>
  );
}

function Cell47() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 7">
      <TableRowItem2 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function TableRowItem3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <Label9 />
      </div>
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0" data-name="button">
        <Label10 />
      </div>
    </div>
  );
}

function Cell48() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-full" data-name="Cell 4">
      <TableRowItem3 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function TableRowItem4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0" data-name="button">
        <Label11 />
      </div>
    </div>
  );
}

function Cell49() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-full" data-name="Cell 8">
      <TableRowItem4 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate2() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Event Date">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Quick Actions</p>
          </div>
        </div>
      </div>
      <Cell45 />
      <Cell46 />
      <Cell47 />
      <Cell48 />
      <Cell49 />
    </div>
  );
}

function Columns() {
  return (
    <div className="bg-white content-stretch flex h-[348px] items-start relative shrink-0 w-full" data-name="Columns">
      <Space />
      <ExpandControl />
      <DetectionId />
      <EventDate />
      <ScenarioName />
      <EventDate1 />
      <RiskScore />
      <ScenarioName1 />
      <ReviewdOn />
      <EventDate2 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[6px] shrink-0 w-full" data-name="Content">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      <TableHeader />
      <Columns />
    </div>
  );
}

function RiskScoreDetectionTable() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[523px] items-start overflow-clip relative shrink-0 w-[1328px]" data-name="Risk Score - Detection Table">
      <Content3 />
    </div>
  );
}

function Content2() {
  return (
    <div className="absolute bg-[#f0f4f8] content-stretch flex flex-col gap-[16px] h-[799px] items-start left-0 overflow-clip p-[24px] top-[98px] w-[1376px]" data-name="Content">
      <SmallNode />
      <RiskScoreDetectionTable />
    </div>
  );
}

export default function Frame16() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-white content-stretch flex flex-col items-start justify-center left-0 top-0 w-[1376px]" data-name="title bar">
        <Content />
      </div>
      <div className="absolute bg-white content-stretch flex h-[42px] items-end left-0 top-[56px] w-[1376px]" data-name="tab_view">
        <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="_margin_horizontal">
          <div className="flex-[1_0_0] min-h-px min-w-px w-[24px]" data-name="indicator" />
          <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-[24px]" data-name="indicator">
            <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content1 />
          <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative" data-name="indicator">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
      <Content2 />
    </div>
  );
}