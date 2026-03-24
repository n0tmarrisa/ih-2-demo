import svgPaths from "./svg-u9ekjdfe1x";

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Open Detections</p>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items />
    </div>
  );
}

function Items1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Closed Detections</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items1 />
    </div>
  );
}

function TabsOpenDetectionsHistoricalDetectionsEtc() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tabs: Open Detections, Historical Detections etc.">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] relative w-full">
          <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative" data-name="tab_view_horizontal">
            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
              <Content />
              <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
            </div>
            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
              <Content1 />
              <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full" data-name="indicator">
                <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
              </div>
            </div>
            <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative" data-name="indicator">
              <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">True Positive</p>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">False Positive</p>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Reset</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[9px] items-start relative shrink-0" data-name="Left Side">
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="error">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <g id="Vector">
                <path d={svgPaths.p30f29ea0} fill="var(--fill-0, #656C78)" />
                <path d={svgPaths.p22781380} fill="var(--fill-0, #656C78)" />
                <path d={svgPaths.p249b1400} fill="var(--fill-0, #656C78)" />
              </g>
            </svg>
          </div>
        </div>
        <Label />
      </div>
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="success">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p2f12a180} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label1 />
      </div>
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[12.5%_6.25%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 12">
              <path d={svgPaths.pdf23680} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label2 />
      </div>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px min-w-px relative" data-name="Right Side">
      <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px]" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="settings">
          <div className="absolute inset-[8.33%_9.47%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4542 20">
              <path d={svgPaths.p306d88f0} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
        <LeftSide />
        <RightSide />
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Checkboxes() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Checkboxes">
      <div className="bg-[#f0f4f8] content-stretch flex h-[40px] items-center justify-center p-[8px] relative shrink-0" data-name="_table_item_selector/Checkbox">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
      <Cell1 />
      <Cell2 />
      <Cell3 />
      <Cell4 />
      <Cell5 />
    </div>
  );
}

function Cell6() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">C4I</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">C4I</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell9() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Insurance Fraud</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">C4I</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">C4I</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function FinancialCrimeType() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[168px]" data-name="Financial Crime Type">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="CCY_Table_Header">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Financial Crime Type</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 rounded-[3px] size-[20px] top-1/2" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
                  <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                      <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Cell6 />
      <Cell7 />
      <Cell9 />
      <Cell10 />
      <Cell11 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">AML08 Several cash deposits as different branches...</p>
    </div>
  );
}

function Cell12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="Cell 3">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">AML08 Several cash deposits as different branches</p>
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="Cell 3">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame1 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">AML08 Several cash deposits as different branches</p>
    </div>
  );
}

function Cell14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="Cell 3">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame2 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full whitespace-pre-wrap">
        {`AML30 A high amount `}
        <br aria-hidden="true" />
        transaction
      </p>
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="Cell 3">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame3 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[199px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">AML04 Unusually large cash deposits</p>
    </div>
  );
}

function Cell16() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[199px]" data-name="Cell 3">
      <div className="h-[77px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame4 />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-0 top-[76px] w-[199px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Description() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Description">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Description</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Cell12 />
      <Cell13 />
      <Cell14 />
      <Cell15 />
      <Cell16 />
    </div>
  );
}

function Cell17() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end pl-[12px] pr-[48px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] text-right whitespace-nowrap">90</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end pl-[12px] pr-[48px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] text-right whitespace-nowrap">96</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end pl-[12px] pr-[48px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] text-right whitespace-nowrap">85</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell20() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end pl-[12px] pr-[48px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] text-right whitespace-nowrap">88</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end pl-[12px] pr-[48px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] text-right whitespace-nowrap">79</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Score() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[125px]" data-name="Score">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">{` Score`}</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Cell17 />
      <Cell18 />
      <Cell19 />
      <Cell20 />
      <Cell21 />
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">25/03/2024</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">25/03/2024</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">25/03/2024</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">25/03/2024</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">25/03/2024</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[121px]" data-name="Event Date">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Event Date</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Cell8 />
      <Cell />
      <Cell22 />
      <Cell23 />
      <Cell24 />
    </div>
  );
}

function TableRowItem() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
      <div className="content-stretch flex flex-col items-start justify-between px-[12px] size-full" />
    </div>
  );
}

function Cell25() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-[148px]" data-name="cell 5">
      <TableRowItem />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function TableRowItem1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
      <div className="content-stretch flex flex-col items-start justify-between px-[12px] size-full" />
    </div>
  );
}

function Cell26() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-full" data-name="cell 10">
      <TableRowItem1 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function TableRowItem2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
      <div className="content-stretch flex flex-col items-start justify-between px-[12px] size-full" />
    </div>
  );
}

function Cell27() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-full" data-name="cell 11">
      <TableRowItem2 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function TableRowItem3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
      <div className="content-stretch flex flex-col items-start justify-between px-[12px] relative size-full">
        <div className="bg-[#deffe7] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="Not Unusual tag">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="placeholder">
            <div className="absolute inset-[8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                <path d={svgPaths.p2f12a180} fill="var(--fill-0, #008933)" id="Vector" />
              </svg>
            </div>
          </div>
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#008933] text-[12px] whitespace-nowrap">FALSE POSITIVE</p>
        </div>
      </div>
    </div>
  );
}

function Cell28() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-full" data-name="cell 12">
      <TableRowItem3 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function TableRowItem4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
      <div className="content-stretch flex flex-col items-start justify-between px-[12px] relative size-full">
        <div className="bg-[#fff2f0] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="Unusual tag">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="report_gmailerrorred">
            <div className="absolute inset-[12.5%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <g id="Vector">
                  <path d={svgPaths.p30f29ea0} fill="var(--fill-0, #B5161B)" />
                  <path d={svgPaths.p22781380} fill="var(--fill-0, #B5161B)" />
                  <path d={svgPaths.p249b1400} fill="var(--fill-0, #B5161B)" />
                </g>
              </svg>
            </div>
          </div>
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#b5161b] text-[12px] uppercase whitespace-nowrap">TRUE pOSITIVE</p>
        </div>
      </div>
    </div>
  );
}

function Cell29() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-end relative shrink-0 w-full" data-name="cell 13">
      <TableRowItem4 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Outcome() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[148px]" data-name="Outcome">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Outcome</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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

function Cell30() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">C41 Triage</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell31() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">C41 Triage</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell32() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Insurance Fraud Investigation</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell33() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">C41 Triage</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell34() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">C41 Triage</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Workflow() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[148px]" data-name="Workflow">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Workflow</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-pre">
              {`25/03/2024, `}
              <br aria-hidden="true" />
              03:21:23
            </p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-pre">
              {`25/03/2024, `}
              <br aria-hidden="true" />
              03:21:23
            </p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-pre">
              {`25/03/2024, `}
              <br aria-hidden="true" />
              03:21:23
            </p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-pre">
              {`25/03/2024, `}
              <br aria-hidden="true" />
              03:21:23
            </p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-pre">
              {`25/03/2024, `}
              <br aria-hidden="true" />
              03:21:23
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function DueDate() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[158px]" data-name="Due Date">
      <div className="bg-[#e6f7ff] h-[40px] relative shrink-0 w-full" data-name="CCY_Table_Header">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#005ac2] text-[14px]">Detection Created On</p>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="_sorting_asc_desc">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort_ascending">
                <div className="absolute inset-[17.71%_13.55%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5816 12.917">
                    <path d={svgPaths.p29f8d380} fill="var(--fill-0, #005AC2)" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 rounded-[3px] size-[20px] top-1/2" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
                  <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                      <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell41() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell42() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell43() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023; 9:30:01</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell44() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023; 9:30:01</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ReviewedOn() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[148px]" data-name="Reviewed On">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Reviewed On</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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

function Cell45() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Ajay Patel</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell46() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Ajay Patel</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell47() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Ajay Patel</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell48() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Ajay Patel</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell49() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Ajay Patel</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ReviewedOn1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[163px]" data-name="Reviewed On">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Reviewed By</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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

function Cell50() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Cell51() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Cell52() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Cell53() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Cell54() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Description1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[74px]" data-name="Description">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">More Details</p>
          </div>
        </div>
      </div>
      <Cell50 />
      <Cell51 />
      <Cell52 />
      <Cell53 />
      <Cell54 />
    </div>
  );
}

function DetectionsTable() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="Detections Table">
      <Checkboxes />
      <FinancialCrimeType />
      <Description />
      <Score />
      <EventDate />
      <Outcome />
      <Workflow />
      <DueDate />
      <ReviewedOn />
      <ReviewedOn1 />
      <Description1 />
    </div>
  );
}

function DetectionsTableHolder() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] relative shrink-0 w-[945px]" data-name="Detections Table Holder">
      <DetectionsTable />
      <div className="flex h-[8px] items-center justify-center relative shrink-0 w-[182px]" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="content-stretch flex gap-[8px] h-[182px] items-center justify-center pb-[100px] pt-[40px] relative w-[8px]" data-name="scroll_indicator">
            <div className="absolute bg-[#d0d7de] inset-0 opacity-0" data-name="trail" />
            <div className="bg-[#656c78] h-full rounded-[4px] shrink-0 w-[6px]" data-name="handle" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OpenOtherDetectionsW() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[6px] size-full" data-name="Open Other Detections (W 3.0)">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <TabsOpenDetectionsHistoricalDetectionsEtc />
      <div className="bg-white content-stretch flex flex-col items-center relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-[945px]" data-name="Buttons Over Table">
        <Frame5 />
      </div>
      <DetectionsTableHolder />
    </div>
  );
}