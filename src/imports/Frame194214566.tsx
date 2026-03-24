import svgPaths from "./svg-o8lfb6cfat";

function TitleDescription() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Title + description">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p className="leading-[18px]">KYC/CDD</p>
      </div>
    </div>
  );
}

function IconTitle() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Icon + title">
      <TitleDescription />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between py-[8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <IconTitle />
    </div>
  );
}

function TitleBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title bar">
      <div className="content-stretch flex flex-col items-start px-[16px] relative w-full">
        <Container />
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Latest Score Card</p>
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
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Historical Scores</p>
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

function Frame10() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] relative w-full">
          <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative" data-name="tab_view_horizontal">
            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
              <Content />
              <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full" data-name="indicator">
                <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
              </div>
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

function Frame33() {
  return (
    <div className="content-stretch flex items-center pb-[10px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Score Details</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[29px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">{`07/02/2022 00:29:05 `}</p>
    </div>
  );
}

function DataItem() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 3">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Score Date</p>
      </div>
      <Frame4 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[29px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">180</p>
    </div>
  );
}

function DataItem1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 4">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">CDD Score</p>
      </div>
      <Frame5 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
      <DataItem />
      <DataItem1 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[29px]">
      <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">HIGH</p>
      </div>
    </div>
  );
}

function DataItem2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 5">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">CDD Risk</p>
      </div>
      <Frame6 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[29px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Assessment Complete</p>
    </div>
  );
}

function DataItem3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 3">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Outcome</p>
      </div>
      <Frame7 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
      <DataItem2 />
      <DataItem3 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[29px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">{`13/02/2022 16:43:21 `}</p>
    </div>
  );
}

function DataItem4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 7">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Closed On</p>
      </div>
      <Frame8 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[29px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Ajay Patel</p>
    </div>
  );
}

function DataItem5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 8">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Closed By</p>
      </div>
      <Frame9 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
      <DataItem4 />
      <DataItem5 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Frame36 />
      <Frame39 />
      <Frame37 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative rounded-[6px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative w-full">
        <Frame33 />
        <Frame38 />
      </div>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex items-start pb-[10px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">OVERRIDE</p>
      </div>
    </div>
  );
}

function DataItem6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="data item - 3">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Name</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">OVERRIDE</p>
      </div>
    </div>
  );
}

function DataItem7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="data item - 4">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Value</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">221</p>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[12px] w-full">
      <DataItem6 />
      <DataItem7 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function TableHeaderItem() {
  return (
    <div className="bg-[#e6f7ff] relative self-stretch shrink-0 w-[120px]" data-name="_table_header_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Score</p>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Sorting_multiple">
            <Frame />
            <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
              <div className="flex-none h-[6px] rotate-90 w-[12px]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
                    <path d={svgPaths.p24e4b500} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
            <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
                <path d={svgPaths.pfd7ae00} fill="var(--fill-0, #005AC2)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumnHeader() {
  return (
    <div className="bg-[#f0f4f8] content-stretch flex items-start relative shrink-0 w-full" data-name="_table_column_header">
      <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Check Name</p>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
      <TableHeaderItem />
      <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Information</p>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
    </div>
  );
}

function Size() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">121</p>
    </div>
  );
}

function Bar8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size />
      </div>
    </div>
  );
}

function TableRowItem() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar8 />
    </div>
  );
}

function Cells() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Overall Score Adjustment</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem />
      </div>
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Overall Score Adjustment (Manual): 121.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size1() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">100</p>
    </div>
  );
}

function Bar() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size1 />
      </div>
    </div>
  );
}

function TableRowItem1() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar />
    </div>
  );
}

function Cells1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Sanctioned Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem1 />
      </div>
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Customer is on a sanctions list: Sanctioned</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells1 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <TableColumnHeader />
      <TableRow />
      <TableRow1 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[6px] self-stretch">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex flex-col gap-[10px] items-start pt-[16px] px-[16px] relative size-full">
        <Frame31 />
        <Frame26 />
        <Frame13 />
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-start pb-[10px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">GEOGRAPHY</p>
      </div>
    </div>
  );
}

function DataItem8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="data item - 3">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Name</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">GEOGRAPHY</p>
      </div>
    </div>
  );
}

function DataItem9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="data item - 4">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Value</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">59</p>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[12px] w-full">
      <DataItem8 />
      <DataItem9 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function TableHeaderItem1() {
  return (
    <div className="bg-[#e6f7ff] relative self-stretch shrink-0 w-[120px]" data-name="_table_header_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Score</p>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Sorting_multiple">
            <Frame1 />
            <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
              <div className="flex-none h-[6px] rotate-90 w-[12px]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
                    <path d={svgPaths.p24e4b500} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
            <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
                <path d={svgPaths.pfd7ae00} fill="var(--fill-0, #005AC2)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumnHeader1() {
  return (
    <div className="bg-[#f0f4f8] content-stretch flex items-start relative shrink-0 w-full" data-name="_table_column_header">
      <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Check Name</p>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
      <TableHeaderItem1 />
      <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Information</p>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
    </div>
  );
}

function Size2() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">43</p>
    </div>
  );
}

function Bar1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size2 />
      </div>
    </div>
  );
}

function TableRowItem2() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar1 />
    </div>
  );
}

function Cells2() {
  return (
    <div className="content-stretch flex h-[21px] items-center relative shrink-0 w-[416.5px]" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Country of Residence Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem2 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Country of residence: Afghanistan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells2 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-[416.5px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size3() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">8</p>
    </div>
  );
}

function Bar2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size3 />
      </div>
    </div>
  );
}

function TableRowItem3() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar2 />
    </div>
  );
}

function Cells3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Nationality Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem3 />
      </div>
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nationality country: United Arab Emirates</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells3 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size4() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">5</p>
    </div>
  );
}

function Bar3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size4 />
      </div>
    </div>
  );
}

function TableRowItem4() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar3 />
    </div>
  );
}

function Cells4() {
  return (
    <div className="content-stretch flex h-[21px] items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Geographic Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem4 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Geographic Location: 555000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells4 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size5() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">3</p>
    </div>
  );
}

function Bar4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size5 />
      </div>
    </div>
  );
}

function TableRowItem5() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar4 />
    </div>
  );
}

function Cells5() {
  return (
    <div className="content-stretch flex h-[21px] items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Country of Origin Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem5 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Country of origin: United Arab Emirates</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells5 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <TableColumnHeader1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[6px]">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start justify-center pt-[16px] px-[16px] relative w-full">
          <Frame32 />
          <Frame27 />
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame14 />
      <Frame16 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex items-start pb-[10px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">CUSTOMER</p>
      </div>
    </div>
  );
}

function DataItem10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="data item - 3">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Name</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">CUSTOMER</p>
      </div>
    </div>
  );
}

function DataItem11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="data item - 4">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Value</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">31</p>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[12px] w-full">
      <DataItem10 />
      <DataItem11 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function TableHeaderItem2() {
  return (
    <div className="bg-[#e6f7ff] relative self-stretch shrink-0 w-[120px]" data-name="_table_header_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Score</p>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Sorting_multiple">
            <Frame2 />
            <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
              <div className="flex-none h-[6px] rotate-90 w-[12px]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
                    <path d={svgPaths.p24e4b500} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
            <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
                <path d={svgPaths.pfd7ae00} fill="var(--fill-0, #005AC2)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumnHeader2() {
  return (
    <div className="bg-[#f0f4f8] content-stretch flex items-start relative shrink-0 w-full" data-name="_table_column_header">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[8px] relative shrink-0 w-[189px]" data-name="_table_header_item">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Check Name</p>
        <div className="relative shrink-0 size-[20px]" data-name="_filters">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
      <TableHeaderItem2 />
      <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Information</p>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
    </div>
  );
}

function Size6() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">10</p>
    </div>
  );
}

function Bar5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size6 />
      </div>
    </div>
  );
}

function TableRowItem6() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar5 />
    </div>
  );
}

function Cells6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">On Other Watch List Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem6 />
      </div>
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Customer is on other watch list: On Other Watch Lists</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells6 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size7() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">9</p>
    </div>
  );
}

function Bar6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size7 />
      </div>
    </div>
  );
}

function TableRowItem7() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar6 />
    </div>
  );
}

function Cells7() {
  return (
    <div className="content-stretch flex h-[21px] items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">PEP Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem7 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Customer is a PEP: PEP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells7 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size8() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">4</p>
    </div>
  );
}

function Bar7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size8 />
      </div>
    </div>
  );
}

function TableRowItem8() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar7 />
    </div>
  );
}

function Cells8() {
  return (
    <div className="content-stretch flex h-[21px] items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">PEP Type Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem8 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">PEP Type: FOREIGN</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells8 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Size9() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">1</p>
    </div>
  );
}

function Bar9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size9 />
      </div>
    </div>
  );
}

function TableRowItem9() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar9 />
    </div>
  );
}

function Cells9() {
  return (
    <div className="content-stretch flex h-[21px] items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Residency Risk</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem9 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="_table_row_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Customer is a resident: Non resident</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow9() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells9 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <TableColumnHeader2 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
      <TableRow9 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[6px]">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start justify-center pt-[16px] px-[16px] relative w-full">
          <Frame34 />
          <Frame28 />
          <Frame18 />
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex items-start pb-[10px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">CHANNEL</p>
      </div>
    </div>
  );
}

function DataItem12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="data item - 3">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Name</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">CHANNEL</p>
      </div>
    </div>
  );
}

function DataItem13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="data item - 4">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Value</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">30</p>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[12px] w-full">
      <DataItem12 />
      <DataItem13 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function TableHeaderItem3() {
  return (
    <div className="bg-[#e6f7ff] relative self-stretch shrink-0 w-[120px]" data-name="_table_header_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Score</p>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Sorting_multiple">
            <Frame3 />
            <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
              <div className="flex-none h-[6px] rotate-90 w-[12px]">
                <div className="relative size-full" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 6">
                    <path d={svgPaths.p24e4b500} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
            <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
                <path d={svgPaths.pfd7ae00} fill="var(--fill-0, #005AC2)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumnHeader3() {
  return (
    <div className="bg-[#f0f4f8] content-stretch flex items-start relative shrink-0 w-full" data-name="_table_column_header">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[8px] relative shrink-0 w-[180px]" data-name="_table_header_item">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Check Name</p>
        <div className="relative shrink-0 size-[20px]" data-name="_filters">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
      <TableHeaderItem3 />
      <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Information</p>
            <div className="relative shrink-0 size-[20px]" data-name="_filters">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 p-[4px] rounded-[3px] top-1/2" data-name="interactive_icon">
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
    </div>
  );
}

function Size10() {
  return (
    <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[24px]" data-name="size">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">30</p>
    </div>
  );
}

function Bar10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[21px] items-center justify-end min-h-px min-w-px relative" data-name="bar 01">
      <div className="flex flex-row items-center self-stretch">
        <Size10 />
      </div>
    </div>
  );
}

function TableRowItem10() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center justify-end px-[12px] relative shrink-0 w-[120px]" data-name="_table_row_item">
      <Bar10 />
    </div>
  );
}

function Cells10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Face-To-Face Risk</p>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TableRowItem10 />
      </div>
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Face-to-face registration: Non Face to Face</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_table_row">
      <Cells10 />
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <TableColumnHeader3 />
      <TableRow10 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] h-full items-start min-h-px min-w-px relative">
      <Frame35 />
      <Frame29 />
      <Frame23 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[6px] self-stretch">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-start pt-[16px] px-[16px] relative size-full">
        <Frame19 />
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame17 />
      <Frame21 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full">
      <Frame20 />
      <Frame22 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame11 />
      <Frame12 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame24 />
      </div>
    </div>
  );
}

export default function Frame30() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[5px] items-start relative rounded-[8px] size-full">
      <TitleBar />
      <Frame10 />
      <Frame25 />
    </div>
  );
}