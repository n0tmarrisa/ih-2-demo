import svgPaths from "./svg-p2y0291w39";

function Frame9() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex items-start px-[16px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">
          <p className="leading-[18px]">All</p>
        </div>
      </div>
    </div>
  );
}

function TitleDescription() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Title + description">
      <Frame9 />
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
    <div className="content-stretch flex gap-[24px] h-[42px] items-center py-[8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <IconTitle />
    </div>
  );
}

function TitleBar() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Title bar">
      <Container />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <TitleBar />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Browse Files</p>
    </div>
  );
}

function UploadAFile() {
  return (
    <div className="bg-[#f8fafc] h-[104px] relative rounded-[3px] shrink-0 w-full" data-name="Upload a file">
      <div aria-hidden="true" className="absolute border border-[#0074e8] border-dashed inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center justify-center pl-[12px] pr-[8px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-w-full not-italic relative shrink-0 text-[#25282e] text-[14px] text-center w-[min-content]">Drag files here</p>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-w-full not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center w-[min-content]">or</p>
          <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
            <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
            <Label />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full">
      <UploadAFile />
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pt-[16px] px-[16px] relative w-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Frame7 />
      <Frame6 />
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

function TableHeaderItem() {
  return (
    <div className="bg-[#e6f7ff] relative self-stretch shrink-0 w-[200px]" data-name="_table_header_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Added On</p>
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

function TableColumnHeader() {
  return (
    <div className="bg-[#f0f4f8] relative shrink-0 w-full" data-name="_table_column_header">
      <div className="content-stretch flex items-start px-[12px] relative w-full">
        <div className="relative self-stretch shrink-0 w-[61px]" data-name="_table_header_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Open</p>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0 w-[126px]" data-name="_table_header_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Type</p>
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
        <div className="relative self-stretch shrink-0 w-[660px]" data-name="_table_header_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Summary</p>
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
        <div className="relative self-stretch shrink-0 w-[180px]" data-name="_table_header_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Added By</p>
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
        <TableHeaderItem />
      </div>
    </div>
  );
}

function Cells() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="name=disclosure">
                  <div className="absolute inset-[2px_3px]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
                      <g id="Union">
                        <path d={svgPaths.p3cc98880} fill="var(--fill-0, #0074E8)" />
                        <path d={svgPaths.p16fc8d00} fill="var(--fill-0, #0074E8)" />
                        <path d={svgPaths.p2e3fb000} fill="var(--fill-0, #0074E8)" />
                        <path clipRule="evenodd" d={svgPaths.p30fd6480} fill="var(--fill-0, #0074E8)" fillRule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Disclosure</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ID: 1035 • Disclosure Type: GoAML (STR)</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">hanni.bai@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">29/08/2023 09:12:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Cells1() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                  <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
                      <path d={svgPaths.p3f9a2700} fill="var(--fill-0, #0074E8)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">File</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">J. Rolands Inc.-copy of Articles of Incorporation.docx</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ajay.patel@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">19/03/2022 14:55:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells1 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Cells2() {
  return (
    <div className="h-[58px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                  <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
                      <path d={svgPaths.p8cee800} fill="var(--fill-0, #0074E8)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Note</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ajay.patel@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">18/03/2022 14:55:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells2 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Cells3() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="bg-white content-stretch flex items-center justify-center opacity-30 p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="name=disclosure">
                  <div className="absolute inset-[2px_3px]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
                      <g id="Union">
                        <path d={svgPaths.p3cc98880} fill="var(--fill-0, #0074E8)" />
                        <path d={svgPaths.p16fc8d00} fill="var(--fill-0, #0074E8)" />
                        <path d={svgPaths.p2e3fb000} fill="var(--fill-0, #0074E8)" />
                        <path clipRule="evenodd" d={svgPaths.p30fd6480} fill="var(--fill-0, #0074E8)" fillRule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Disclosure</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ID: 1025 • Disclosure Type: GoAML (SAR)</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">sledge.ham@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">24/05/2022 09:12:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells3 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Cells4() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="bg-white content-stretch flex items-center justify-center opacity-30 p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="name=disclosure">
                  <div className="absolute inset-[2px_3px]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
                      <g id="Union">
                        <path d={svgPaths.p3cc98880} fill="var(--fill-0, #0074E8)" />
                        <path d={svgPaths.p16fc8d00} fill="var(--fill-0, #0074E8)" />
                        <path d={svgPaths.p2e3fb000} fill="var(--fill-0, #0074E8)" />
                        <path clipRule="evenodd" d={svgPaths.p30fd6480} fill="var(--fill-0, #0074E8)" fillRule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Disclosure</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ID: 1021 • Disclosure Type: GoAML (STR)</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">bonnie.bar@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">24/05/2022 09:12:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells4 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Cells5() {
  return (
    <div className="h-[58px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                  <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
                      <path d={svgPaths.p8cee800} fill="var(--fill-0, #0074E8)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Note</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ajay.patel@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">18/03/2022 14:55:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells5 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Cells6() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="cells">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center justify-center px-[12px] relative shrink-0 w-[61px]" data-name="_table_row_item">
              <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                  <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
                      <path d={svgPaths.p3f9a2700} fill="var(--fill-0, #0074E8)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[126px]" data-name="_table_row_item">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">File</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[660px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">John Rolands-copy of passport</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[180px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">ajay.patel@cib.com</p>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex gap-[8px] h-full items-center px-[12px] relative shrink-0 w-[200px]" data-name="_table_row_item">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">19/03/2022 14:55:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableRow6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="_table_row">
      <Cells6 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px relative shrink-0 w-full" data-name="surface">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start px-[16px] relative w-full">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1256px]" data-name="Content Table">
          <TableColumnHeader />
          <TableRow />
          <TableRow1 />
          <TableRow2 />
          <TableRow3 />
          <TableRow4 />
          <TableRow5 />
          <TableRow6 />
        </div>
      </div>
    </div>
  );
}

function OpenMatches() {
  return (
    <div className="bg-white relative rounded-[6px] shrink-0 w-[1288px]" data-name="Open Matches">
      <div className="content-stretch flex flex-col gap-[16px] items-center overflow-clip pb-[16px] relative rounded-[inherit] w-full">
        <Frame8 />
        <Frame4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex items-start px-[16px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">
          <p className="leading-[18px]">Disclosures</p>
        </div>
      </div>
    </div>
  );
}

function TitleDescription1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Title + description">
      <Frame12 />
    </div>
  );
}

function IconTitle1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Icon + title">
      <TitleDescription1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[24px] h-[42px] items-center py-[8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <IconTitle1 />
    </div>
  );
}

function TitleBar1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Title bar">
      <Container1 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <TitleBar1 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Frame11 />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Correct/Amend</p>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Continuing Activity</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex gap-[9px] items-start relative shrink-0" data-name="Left Side">
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 13.3333">
              <g id="Vector">
                <path d={svgPaths.p18dabf00} fill="var(--fill-0, #656C78)" />
                <path d={svgPaths.p2b35300} fill="var(--fill-0, #656C78)" />
                <path d={svgPaths.p39731c80} fill="var(--fill-0, #656C78)" />
              </g>
            </svg>
          </div>
        </div>
        <Label1 />
      </div>
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[8.33%_10.42%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6667 13.3333">
              <g id="Vector">
                <path d={svgPaths.p186b9c80} fill="var(--fill-0, #656C78)" />
                <path d={svgPaths.p38f4a800} fill="var(--fill-0, #656C78)" />
              </g>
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

function Cell1() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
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
    <div className="content-stretch flex flex-col h-[45px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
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
    <div className="content-stretch flex flex-col h-[45px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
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
    <div className="content-stretch flex flex-col h-[45px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 4">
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
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Checkboxes">
      <div className="bg-[#f0f4f8] content-stretch flex h-[40px] items-center justify-center p-[8px] relative shrink-0" data-name="_table_item_selector/Checkbox">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
      <Cell1 />
      <Cell2 />
      <Cell3 />
      <Cell4 />
    </div>
  );
}

function Cell5() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="h-[44px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <p className="decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] underline whitespace-nowrap">1235</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="h-[44px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <p className="decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] underline whitespace-nowrap">1025</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="h-[43px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <p className="decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] underline whitespace-nowrap">1021</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="h-[44px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <p className="decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] underline whitespace-nowrap">1369</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function DisclosureId() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[177px]" data-name="Disclosure ID">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Disclosure ID</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell5 />
      <Cell6 />
      <Cell7 />
      <Cell9 />
    </div>
  );
}

function Cell10() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pl-[12px] pr-[48px] relative size-full">
            <div className="bg-[#e6f7ff] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">IN PROGRESS</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-center relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pl-[12px] pr-[48px] relative size-full">
            <div className="bg-[#e6f7ff] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">IN PROGRESS</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-center relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pl-[12px] pr-[48px] relative size-full">
            <div className="bg-[#fbf0ff] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#8320d4] text-[12px] whitespace-nowrap">SAR APPROVED</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-center relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pl-[12px] pr-[48px] relative size-full">
            <div className="bg-[#deffe7] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#006529] text-[12px] whitespace-nowrap">SAR SUBMITTED</p>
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

function Status() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[194px]" data-name="Status">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Status</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell10 />
      <Cell11 />
      <Cell12 />
      <Cell13 />
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">GoAML STR</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">GoAML STR</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">GoAML STR</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">GoAML STR</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function DisclosureType() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[226px]" data-name="Disclosure Type">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Disclosure Type</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell8 />
      <Cell />
      <Cell14 />
      <Cell15 />
    </div>
  );
}

function Cell16() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Correct/Amend</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Correct/Amend</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Continuing Activity</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Continuing Activity</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function DisclosureSubType() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[226px]" data-name="Disclosure Sub-Type">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Disclosure Sub-Type</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell16 />
      <Cell17 />
      <Cell18 />
      <Cell19 />
    </div>
  );
}

function Cell20() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function Cell21() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function Cell22() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="get_app">
              <div className="absolute inset-[14.58%_20.83%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 14.1667">
                  <path d={svgPaths.p35e2b500} fill="var(--fill-0, #0074E8)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Download</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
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

function LinkToFile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[183px]" data-name="Link to File">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Link to File</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell20 />
      <Cell21 />
      <Cell22 />
      <Cell23 />
    </div>
  );
}

function Cell24() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Regulator ID</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell25() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Regulator ID</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Regulator ID</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Regulator ID</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function RegulatorId() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[175px]" data-name="Regulator ID">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Regulator ID</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell24 />
      <Cell25 />
      <Cell26 />
      <Cell27 />
    </div>
  );
}

function Cell28() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">{`29/06/2025 `}</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">{`29/06/2025 `}</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell30() {
  return (
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">16/05/2024</p>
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
    <div className="content-stretch flex flex-col h-[45px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">26/02/2023</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function DateFiled() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]" data-name="Date Filed">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Date Filed</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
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
      <Cell28 />
      <Cell29 />
      <Cell30 />
      <Cell31 />
    </div>
  );
}

function DetectionsTable() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="Detections Table">
      <Checkboxes />
      <DisclosureId />
      <Status />
      <DisclosureType />
      <DisclosureSubType />
      <LinkToFile />
      <RegulatorId />
      <DateFiled />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start py-[6px] relative shrink-0">
      <DetectionsTable />
    </div>
  );
}

function DisclosureTable() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[1288px] z-[1]" data-name="Disclosure Table">
      <Frame14 />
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

function Frame3() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative shrink-0 w-[1146px]">
      <DisclosureTable />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex items-start px-[16px] relative w-full">
        <Frame3 />
      </div>
    </div>
  );
}

export default function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full">
      <OpenMatches />
      <div className="bg-white relative rounded-[6px] shrink-0 w-[1288px]" data-name="Disclosures Table">
        <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] w-full">
          <Frame10 />
          <div className="bg-white content-stretch flex flex-col items-center relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-full" data-name="Buttons Over Table">
            <Frame />
          </div>
          <Frame2 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      </div>
    </div>
  );
}