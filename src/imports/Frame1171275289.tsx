import svgPaths from "./svg-xwuevmuxsg";

function Content() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-full justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[18px] w-[793px]">
            <p className="leading-[22px]">Cases</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CasesPage() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[49px] items-center left-0 top-0 w-[993px]" data-name="Cases_page">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Title Header/title_bar_additional">
        <Content />
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Open Cases</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-[#e6f7ff] content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items />
    </div>
  );
}

function TabMenu() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
      <Content1 />
      <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
    </div>
  );
}

function Items1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Closed Cases</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items1 />
    </div>
  );
}

function TabMenuHorizontal() {
  return (
    <div className="bg-white content-stretch flex items-end relative shrink-0 w-full" data-name="tab_menu_horizontal">
      <TabMenu />
      <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu">
        <Content2 />
      </div>
    </div>
  );
}

function LeftSide() {
  return <div className="content-stretch flex items-start shrink-0" data-name="Left Side" />;
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">New</p>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[9px] items-start justify-end min-h-px min-w-px relative" data-name="Right Side">
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[20.83%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
              <path d={svgPaths.p951d880} fill="var(--fill-0, #0074E8)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label />
      </div>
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

function Frame() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
        <LeftSide />
        <RightSide />
      </div>
    </div>
  );
}

function LeftSpacing() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Left Spacing">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseId() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[154px]" data-name="Case ID">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Case ID</p>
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
    </div>
  );
}

function CaseName() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[124px]" data-name="Case Name">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Case Name</p>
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
    </div>
  );
}

function CaseDesc() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[302px]" data-name="Case DESC">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Case Description</p>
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
    </div>
  );
}

function Workflow() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[147px]" data-name="Workflow">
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
    </div>
  );
}

function DueDate() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Due Date">
      <div className="bg-[#e6f7ff] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[4px] relative shrink-0" data-name="CCY_Table_Header">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Due Date</p>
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
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
                  <path d={svgPaths.pfd7ae00} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CreatedOn() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142px]" data-name="Created On">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Created On</p>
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
    </div>
  );
}

function CreatedBy() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[149px]" data-name="Created By">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Created By</p>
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
    </div>
  );
}

function CasesList() {
  return (
    <div className="relative rounded-[6px] shrink-0" data-name="Cases_List">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <LeftSpacing />
        <CaseId />
        <CaseName />
        <CaseDesc />
        <Workflow />
        <DueDate />
        <CreatedOn />
        <CreatedBy />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function NoDataFound() {
  return (
    <div className="relative shrink-0 w-full" data-name="No Data Found">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[406px] py-[20px] relative w-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
            <div className="absolute inset-[12.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                <path d={svgPaths.p688dcc0} fill="var(--fill-0, #4B75E0)" id="Union" />
              </svg>
            </div>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">No Data Found</p>
        </div>
      </div>
    </div>
  );
}

function CasesListHolder() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-px items-start relative shrink-0 w-[945px]" data-name="Cases List Holder">
      <CasesList />
      <NoDataFound />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <CasesPage />
      <div className="absolute bg-white left-[24px] rounded-[6px] top-[73px] w-[945px]" data-name="2025Q2 Open Cases">
        <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
          <TabMenuHorizontal />
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
            <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
          </div>
          <div className="bg-white content-stretch flex flex-col items-center relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-[945px]" data-name="Buttons Over Table">
            <Frame />
          </div>
          <CasesListHolder />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      </div>
    </div>
  );
}