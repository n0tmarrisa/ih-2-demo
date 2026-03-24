import svgPaths from "./svg-53wd3tjqad";

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">{`All `}</p>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-[#e6f7ff] content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items />
    </div>
  );
}

function Items1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">In Review</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items1 />
    </div>
  );
}

function Items2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Completed</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items2 />
    </div>
  );
}

function TabMenu() {
  return (
    <div className="content-stretch flex gap-[12px] h-[64px] items-center py-[8px] relative shrink-0 w-[1328px]" data-name="Tab Menu">
      <div className="bg-white content-stretch flex flex-[1_0_0] h-[42px] items-end min-h-px min-w-px relative" data-name="tab_menu_horizontal">
        <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="_margin_horizontal_dark">
          <div className="flex-[1_0_0] min-h-px min-w-px w-[24px]" data-name="indicator" />
          <div className="bg-[#d0d7de] h-[2px] shrink-0 w-[24px]" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
          <Content />
          <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
          <Content1 />
          <div className="bg-[#d0d7de] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
          <Content2 />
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

function ExpandControl() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[36px]" data-name="Expand Control">
      <TableHeaderItem />
      <Cell />
    </div>
  );
}

function Cell2() {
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

function DetectionId() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146px]" data-name="Detection ID">
      <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[8px] relative shrink-0 w-[149px]" data-name="_table_header_item">
        <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Status</p>
      </div>
      <Cell2 />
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
    </div>
  );
}

function Cell3() {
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
      <Cell3 />
    </div>
  );
}

function Cell1() {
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
      <Cell1 />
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

function Cell4() {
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

function RiskScore() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-name="Risk Score">
      <TableHeaderItem1 />
      <Cell4 />
    </div>
  );
}

function Cell5() {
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
      <Cell5 />
    </div>
  );
}

function Cell6() {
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
      <Cell6 />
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

function Frame28() {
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
      <Frame28 />
    </div>
  );
}

function Cell7() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 3">
      <TableRowItem />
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
      <Cell7 />
    </div>
  );
}

function ColumnNames() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="Column Names">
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

function TabsMenuColumnNamesFirstRow() {
  return (
    <div className="content-stretch flex flex-col items-start rounded-[6px] shrink-0 sticky top-0 w-full" data-name="Tabs Menu/Column Names/First Row">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      <TabMenu />
      <ColumnNames />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Sensa Investigation Agent Auto-Created Case</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative" data-name="Text">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">Agent detected coordinated activity and automatically grouped these subjects for more efficient investigation:</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Content">
      <Text />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col h-[47px] items-start justify-between relative shrink-0 w-full">
      <Frame19 />
      <Content4 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
        <p className="leading-[18px]">Jennifer Torres</p>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame11 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] min-w-full not-italic relative shrink-0 text-[#656c78] text-[10px] w-[min-content]">CUS-2025-10221 • 15 wires • $56,250</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative z-[2]">
      <Frame20 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white flex-[1_0_0] h-[58px] min-h-px min-w-[168px] relative rounded-[6px]" data-name="Card">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-0 isolate items-center min-w-[inherit] px-[16px] py-[12px] relative size-full">
          <Frame5 />
          <div className="absolute flex h-[89px] items-center justify-center left-[-388px] top-[29px] w-[412px] z-[1]">
            <div className="flex-none rotate-180">
              <div className="h-[89px] overflow-clip w-[412px]" data-name="_area" />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
        <p className="leading-[18px]">Marcus Williams</p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame12 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] min-w-full not-italic relative shrink-0 text-[#656c78] text-[10px] w-[min-content]">CUS-2025-10184 • 16 wires • $59,450</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative z-[1]">
      <Frame21 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-[168px] relative rounded-[6px]" data-name="Card">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-0 isolate items-center min-w-[inherit] px-[16px] py-[12px] relative w-full">
          <Frame6 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Card />
      <Card1 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">COORDINATION EVIDENCE:</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center left-0 top-0">
      <div className="content-stretch flex items-center justify-center relative rounded-[3px] shrink-0 size-[16px]" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[22.06%_13.35%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7267 8.94">
              <path d={svgPaths.p13a00480} fill="var(--fill-0, #008933)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#656c78] text-[10px] whitespace-nowrap">Same-day activation: Nov 29, 2025</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center left-0 top-[20px]">
      <div className="content-stretch flex items-center justify-center relative rounded-[3px] shrink-0 size-[16px]" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[22.06%_13.35%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7267 8.94">
              <path d={svgPaths.p13a00480} fill="var(--fill-0, #008933)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#656c78] text-[10px] whitespace-nowrap">Identical beneficiary (Uganda)</p>
    </div>
  );
}

function Frame38() {
  return (
    <div className="h-[36px] relative shrink-0 w-[238px]">
      <Frame33 />
      <Frame35 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center left-0 top-0">
      <div className="content-stretch flex items-center justify-center relative rounded-[3px] shrink-0 size-[16px]" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[22.06%_13.35%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7267 8.94">
              <path d={svgPaths.p13a00480} fill="var(--fill-0, #008933)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#656c78] text-[10px] whitespace-nowrap">{`Statistical correlation: p < 0.001`}</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center left-0 top-[20px]">
      <div className="content-stretch flex items-center justify-center relative rounded-[3px] shrink-0 size-[16px]" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[22.06%_13.35%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7267 8.94">
              <path d={svgPaths.p13a00480} fill="var(--fill-0, #008933)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#656c78] text-[10px] whitespace-nowrap">{`Parallel structuring (31 wires < $5K)`}</p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="h-[36px] relative shrink-0 w-[238px]">
      <Frame34 />
      <Frame36 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0">
      <Frame38 />
      <Frame37 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame13 />
      <Frame39 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-[480px] z-[2]">
      <Frame22 />
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white h-[114px] min-w-[168px] relative rounded-[6px] shrink-0 w-full" data-name="Card">
      <div className="flex flex-col justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-start justify-center min-w-[inherit] px-[16px] py-[12px] relative size-full">
          <Frame7 />
          <div className="absolute flex h-[89px] items-center justify-center left-[-388px] top-[29px] w-[412px] z-[1]">
            <div className="flex-none rotate-180">
              <div className="h-[89px] overflow-clip w-[412px]" data-name="_area" />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Approve</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Keep Separate</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label3 />
      </div>
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <Label4 />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="relative rounded-[3px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(165.107deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)" }}>
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative w-full">
          <Frame17 />
          <Frame41 />
          <Card2 />
          <Frame40 />
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="h-full relative shrink-0 w-[24px]">
      <div className="absolute left-0 overflow-clip size-[24px] top-0" data-name="warning">
        <div className="absolute inset-[16.67%_14.58%_18.86%_12.5%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 15.4736">
            <path d={svgPaths.p3b8d8f00} fill="var(--fill-0, #B5161B)" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex items-start justify-between leading-[21px] relative shrink-0 text-[#b5161b] w-full whitespace-nowrap">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0">{`CRITICAL FINDINGS `}</p>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0">Unable to determine</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px not-italic relative text-[14px]" data-name="Text">
      <Frame26 />
      <ul className="block font-['Inter:Regular',sans-serif] font-normal leading-[0] list-disc relative shrink-0 text-[#25282e] w-full whitespace-pre-wrap">
        <li className="mb-0 ms-[21px]">
          <span className="leading-[21px]">{`Same-day activation (Nov 29, 2025) — statistical probability p < 0.001`}</span>
        </li>
        <li className="mb-0 ms-[21px]">
          <span className="leading-[21px]">100% structuring rate: 31 wires, all below $5,000 threshold</span>
        </li>
        <li className="mb-0 ms-[21px]">
          <span className="leading-[21px]">Beneficiary Samuel Okello flagged on money mule watchlist (2 prior cases)</span>
        </li>
        <li className="mb-0 ms-[21px]">
          <span className="leading-[21px]">No legitimate source of funds ($116.2K cash, zero payroll deposits)</span>
        </li>
        <li className="mb-0 ms-[21px]">
          <span className="leading-[21px]">Rapid pass-through velocity: 1.7 days average (deposit → wire)</span>
        </li>
        <li className="ms-[21px]">
          <span className="leading-[21px]">Income mismatch: $115.7K transferred vs. $70K combined annual salary</span>
        </li>
      </ul>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px pb-[12px] relative" data-name="Content">
      <Text1 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <div className="flex flex-row items-center self-stretch">
        <Frame27 />
      </div>
      <Content6 />
    </div>
  );
}

function RecommendationRequiresInvestigation() {
  return (
    <div className="bg-[#fff2f0] relative rounded-[6px] shrink-0 w-full" data-name="Recommendation: Requires Investigation">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="bg-[#b5161b] h-full shrink-0 w-[6px]" data-name="status_indicator" />
          </div>
          <Content5 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#b5161b] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">
        <p className="leading-[21px]">Transaction Summary</p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame14 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[#656c78] text-[0px] text-[12px] w-[min-content]">
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">{`$115,700 `}</span>
        <span className="leading-[18px]">
          across 31 wires
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">{`Period: `}</span>
        <span className="leading-[18px]">
          Nov 29, 2025 - Jan 24, 2026
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Destination:</span>
        <span className="leading-[18px]">
          {` Kampala, Uganda (100%)`}
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Beneficiary:</span>
        <span className="leading-[18px]">
          {` Samuel Okello ️`}
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Structuring:</span>
        <span className="leading-[18px]">{` 31/31 wires < $5K`}</span>
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative z-[1]">
      <Frame23 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-[168px] relative rounded-[6px]" data-name="Card">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap isolate items-center min-w-[inherit] px-[16px] py-[12px] relative w-full">
          <Frame8 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Detection Alerts (4)</p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame15 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[#656c78] text-[0px] text-[12px] w-[min-content]">
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Rule 23:</span>
        <span className="leading-[18px]">
          {` Cross-Border Structuring (98%)`}
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Rule 11:</span>
        <span className="leading-[18px]">
          {` Pass-Through Behaviour (91%)`}
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Rule 18:</span>
        <span className="leading-[18px]">
          {` Repeat Beneficiary (89%)`}
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Rule 14:</span>
        <span className="leading-[18px]">{` Network Coordination (94%)`}</span>
      </p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative z-[1]">
      <Frame24 />
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-[168px] relative rounded-[6px] self-stretch" data-name="Card">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-0 isolate items-center min-w-[inherit] px-[16px] py-[12px] relative size-full">
          <Frame9 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="AI">
        <div className="absolute inset-[4.17%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
            <path d={svgPaths.p3ed94500} fill="url(#paint0_linear_2011_22139)" id="Vector" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2011_22139" x1="0" x2="22" y1="0" y2="22">
                <stop stopColor="#0074E8" />
                <stop offset="1" stopColor="#A933FB" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">AI Assessment</p>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame16 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[#656c78] text-[0px] text-[12px] w-[min-content]">
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px] text-[#008933]">File SAR (94% confidence)</span>
        <span className="leading-[18px]">
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Typology:</span>
        <span className="leading-[18px]">
          {` Money mule network`}
          <br aria-hidden="true" />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[18px]">Time saved:</span>
        <span className="leading-[18px]">{` ~18 hours`}</span>
      </p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame25 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative z-[1]">
      <div className="flex flex-row items-center self-stretch">
        <Frame44 />
      </div>
      <Frame10 />
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-[168px] relative rounded-[6px] self-stretch" data-name="Card">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-0 isolate items-center min-w-[inherit] px-[16px] py-[12px] relative size-full">
          <Frame43 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Card3 />
      <Card4 />
      <Card5 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-[1184px]" data-name="Content">
      <Frame18 />
      <RecommendationRequiresInvestigation />
      <Frame42 />
    </div>
  );
}

function ScrollingSection() {
  return (
    <div className="content-stretch flex flex-col h-[371px] items-center overflow-x-clip overflow-y-auto py-[24px] relative shrink-0 w-[1328px]" data-name="Scrolling Section">
      <Content3 />
    </div>
  );
}

function Cell10() {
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

function Space1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Space">
      <Cell10 />
    </div>
  );
}

function Cell11() {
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

function ExpandControl1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[36px]" data-name="Expand Control">
      <Cell11 />
    </div>
  );
}

function Cell12() {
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

function DetectionId1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146px]" data-name="Detection ID">
      <Cell12 />
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function EventDate3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142px]" data-name="Event Date">
      <Cell13 />
    </div>
  );
}

function Cell14() {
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

function ScenarioName2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Scenario Name">
      <Cell14 />
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function EventDate4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[106px]" data-name="Event Date">
      <Cell15 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#dc2626] text-[14px]">80</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#008933] text-[14px]">{` `}</span>
        <span className="leading-[18px] text-[#656c78] text-[12px]">/ 100</span>
      </p>
    </div>
  );
}

function Cell16() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[140px]" data-name="Cell 3">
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

function RiskScore1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Risk Score">
      <Cell16 />
    </div>
  );
}

function Cell17() {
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

function ScenarioName3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[154px]" data-name="Scenario Name">
      <Cell17 />
    </div>
  );
}

function Cell18() {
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

function ReviewdOn1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="Reviewd On">
      <Cell18 />
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review Narrative</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label5 />
          </div>
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[112px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label6 />
          </div>
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[122px]" data-name="button">
            <Label7 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame29 />
    </div>
  );
}

function Cell19() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 3">
      <TableRowItem1 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate5() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Event Date">
      <Cell19 />
    </div>
  );
}

function Columns() {
  return (
    <div className="absolute bg-white content-stretch flex items-start left-0 top-0 w-[1328px]" data-name="Columns">
      <Space1 />
      <ExpandControl1 />
      <DetectionId1 />
      <EventDate3 />
      <ScenarioName2 />
      <EventDate4 />
      <RiskScore1 />
      <ScenarioName3 />
      <ReviewdOn1 />
      <EventDate5 />
    </div>
  );
}

function Cell20() {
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

function Space2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Space">
      <Cell20 />
    </div>
  );
}

function Cell21() {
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

function ExpandControl2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[36px]" data-name="Expand Control">
      <Cell21 />
    </div>
  );
}

function Cell22() {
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

function DetectionId2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146px]" data-name="Detection ID">
      <Cell22 />
    </div>
  );
}

function Cell23() {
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

function EventDate6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142px]" data-name="Event Date">
      <Cell23 />
    </div>
  );
}

function Cell24() {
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

function ScenarioName4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Scenario Name">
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

function EventDate7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[106px]" data-name="Event Date">
      <Cell25 />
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

function Cell26() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[140px]" data-name="Cell 3">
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

function RiskScore2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Risk Score">
      <Cell26 />
    </div>
  );
}

function Cell27() {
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

function ScenarioName5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[154px]" data-name="Scenario Name">
      <Cell27 />
    </div>
  );
}

function Cell28() {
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

function ReviewdOn2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="Reviewd On">
      <Cell28 />
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review Narrative</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label8 />
          </div>
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[112px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label9 />
          </div>
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[122px]" data-name="button">
            <Label10 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame30 />
    </div>
  );
}

function Cell29() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 3">
      <TableRowItem2 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate8() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Event Date">
      <Cell29 />
    </div>
  );
}

function Columns1() {
  return (
    <div className="absolute bg-white content-stretch flex items-start left-0 top-[87px] w-[1328px]" data-name="Columns">
      <Space2 />
      <ExpandControl2 />
      <DetectionId2 />
      <EventDate6 />
      <ScenarioName4 />
      <EventDate7 />
      <RiskScore2 />
      <ScenarioName5 />
      <ReviewdOn2 />
      <EventDate8 />
    </div>
  );
}

function Cell30() {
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

function Space3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Space">
      <Cell30 />
    </div>
  );
}

function Cell31() {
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

function ExpandControl3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[36px]" data-name="Expand Control">
      <Cell31 />
    </div>
  );
}

function Cell32() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 4">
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

function DetectionId3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146px]" data-name="Detection ID">
      <Cell32 />
    </div>
  );
}

function Cell33() {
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

function EventDate9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142px]" data-name="Event Date">
      <Cell33 />
    </div>
  );
}

function Cell34() {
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

function ScenarioName6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Scenario Name">
      <Cell34 />
    </div>
  );
}

function Cell35() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function EventDate10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[106px]" data-name="Event Date">
      <Cell35 />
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

function Cell36() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 3">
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

function RiskScore3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-name="Risk Score">
      <Cell36 />
    </div>
  );
}

function Cell37() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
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

function ScenarioName7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[154px]" data-name="Scenario Name">
      <Cell37 />
    </div>
  );
}

function Cell38() {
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

function ReviewdOn3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="Reviewd On">
      <Cell38 />
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Label12() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Evidence Board</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end pr-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label11 />
          </div>
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[112px]" data-name="button">
            <Label12 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame31 />
    </div>
  );
}

function Cell39() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 3">
      <TableRowItem3 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate11() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Event Date">
      <Cell39 />
    </div>
  );
}

function Columns2() {
  return (
    <div className="absolute bg-white content-stretch flex items-start left-0 top-[174px] w-[1328px]" data-name="Columns">
      <Space3 />
      <ExpandControl3 />
      <DetectionId3 />
      <EventDate9 />
      <ScenarioName6 />
      <EventDate10 />
      <RiskScore3 />
      <ScenarioName7 />
      <ReviewdOn3 />
      <EventDate11 />
    </div>
  );
}

function Cell40() {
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

function Space4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Space">
      <Cell40 />
    </div>
  );
}

function Cell41() {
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

function ExpandControl4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[36px]" data-name="Expand Control">
      <Cell41 />
    </div>
  );
}

function Cell42() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[149px]" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#fffce6] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[27px] shrink-0" data-name="tag">
              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="warning">
                <div className="absolute inset-[8.33%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                    <path d={svgPaths.p1b8dbe00} fill="var(--fill-0, #A46A00)" id="Vector" />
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

function DetectionId4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146px]" data-name="Detection ID">
      <Cell42 />
    </div>
  );
}

function Cell43() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Marcus Williams</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142px]" data-name="Event Date">
      <Cell43 />
    </div>
  );
}

function Cell44() {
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

function ScenarioName8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Scenario Name">
      <Cell44 />
    </div>
  );
}

function Cell45() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function EventDate13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[106px]" data-name="Event Date">
      <Cell45 />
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

function Cell46() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 3">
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

function RiskScore4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-name="Risk Score">
      <Cell46 />
    </div>
  );
}

function Cell47() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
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

function ScenarioName9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[154px]" data-name="Scenario Name">
      <Cell47 />
    </div>
  );
}

function Cell48() {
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

function ReviewdOn4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="Reviewd On">
      <Cell48 />
    </div>
  );
}

function Label13() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Agent Chat</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pr-[8px] relative w-full">
          <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[8px] relative rounded-[3px] shrink-0 w-[89px]" data-name="button">
            <Label13 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRowItem4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px px-[4px] relative w-[372px]" data-name="_table_row_item">
      <Frame32 />
    </div>
  );
}

function Cell49() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Cell 3">
      <TableRowItem4 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function EventDate14() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[372px]" data-name="Event Date">
      <Cell49 />
    </div>
  );
}

function Columns3() {
  return (
    <div className="absolute bg-white content-stretch flex items-start left-0 top-[261px] w-[1328px]" data-name="Columns">
      <Space4 />
      <ExpandControl4 />
      <DetectionId4 />
      <EventDate12 />
      <ScenarioName8 />
      <EventDate13 />
      <RiskScore4 />
      <ScenarioName9 />
      <ReviewdOn4 />
      <EventDate14 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="h-[338px] shrink-0 sticky top-0 w-[1328px]">
      <Columns />
      <Columns1 />
      <Columns2 />
      <Columns3 />
    </div>
  );
}

function RiskScoreDetectionTable() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[10px] items-start left-0 overflow-auto top-0" data-name="Risk Score - Detection Table">
      <TabsMenuColumnNamesFirstRow />
      <ScrollingSection />
      <Frame45 />
    </div>
  );
}

export default function TableScroll() {
  return (
    <div className="relative size-full" data-name="Table Scroll">
      <RiskScoreDetectionTable />
    </div>
  );
}