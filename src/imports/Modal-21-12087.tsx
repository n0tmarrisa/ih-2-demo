import svgPaths from "./svg-ehdozqjyco";

function Title() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="title">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[18px] whitespace-nowrap">
        <p className="leading-[22px]">Data used in Narrative</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="content">
      <Title />
    </div>
  );
}

function Content() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[24px] relative w-full">
          <Content1 />
          <button className="content-stretch cursor-pointer flex items-center justify-center p-[8px] relative rounded-[20px] shrink-0 size-[40px]" data-name="interactive_icon">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="close">
              <div className="absolute bottom-[27.42%] left-1/4 right-[27.42%] top-1/4" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.4181 11.4181">
                  <path d={svgPaths.p23419100} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="title">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">
        <p className="leading-[20px]">All Accounts</p>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="content">
      <Title1 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[16px] relative shrink-0 w-full" data-name="Content">
      <Content4 />
    </div>
  );
}

function Cell9() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 02">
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 3">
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

function Cell2() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 4">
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

function Cell3() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 5">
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

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <Cell9 />
      <Cell1 />
      <Cell2 />
      <Cell3 />
    </div>
  );
}

function Cell4() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-T2423</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-D2882</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-T2421</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-K9090</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-T0987</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-T0987</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-T0987</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">ACC-T0987</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[118px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Account ID</p>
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
      <Cell4 />
      <Cell10 />
      <Cell8 />
      <Cell11 />
      <Cell12 />
      <Cell5 />
      <Cell6 />
      <Cell7 />
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-1-20010511</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-2-3003040</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-4-8907080</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-8-8009090</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-0-9090909</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-0-9090909</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-0-9090909</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">JOHN R INC-0-9090909</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[208px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Account Name</p>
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
      <Cell13 />
      <Cell14 />
      <Cell15 />
      <Cell16 />
      <Cell17 />
      <Cell18 />
      <Cell19 />
      <Cell20 />
    </div>
  );
}

function Cell21() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Currency</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[117px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Product Type</p>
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
      <Cell21 />
      <Cell22 />
      <Cell />
      <Cell23 />
      <Cell24 />
      <Cell25 />
      <Cell26 />
      <Cell27 />
    </div>
  );
}

function Cell28() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Debit</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Debit</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell35() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[144px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Debit/Credit Balance</p>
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
      <Cell32 />
      <Cell33 />
      <Cell34 />
      <Cell35 />
    </div>
  );
}

function Cell36() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 9,539.00</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 2,238.90</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 1,000.90</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 318.90</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell40() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 100,318.90</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 100,318.90</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 100,318.90</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[59px] items-end justify-center relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 100,318.90</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[24px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Balance Amount</p>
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
      <Cell36 />
      <Cell37 />
      <Cell38 />
      <Cell39 />
      <Cell40 />
      <Cell41 />
      <Cell42 />
      <Cell43 />
    </div>
  );
}

function Cell44() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">23/04/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell45() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">06/06/2006</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">13/04/2006</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/04/2006</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/11/2006</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/11/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell50() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/11/2006</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/11/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[118px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Opened On</p>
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
      <Cell44 />
      <Cell45 />
      <Cell46 />
      <Cell47 />
      <Cell48 />
      <Cell49 />
      <Cell50 />
      <Cell51 />
    </div>
  );
}

function Cell52() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell55() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell56() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell57() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell58() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell59() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Online</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Channel</p>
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
      <Cell52 />
      <Cell53 />
      <Cell54 />
      <Cell55 />
      <Cell56 />
      <Cell57 />
      <Cell58 />
      <Cell59 />
    </div>
  );
}

function Cell60() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Closed</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell61() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Open</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell62() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Closed</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell63() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Closed</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell64() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Closed</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[118px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Status</p>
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
      <Cell60 />
      <Cell61 />
      <Cell62 />
      <Cell63 />
      <Cell64 />
    </div>
  );
}

function Cell65() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">23/04/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell66() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 03">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell67() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">13/04/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell68() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 04">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/04/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell69() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 05">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">12/11/2006</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Closed On</p>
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
      <Cell65 />
      <Cell66 />
      <Cell67 />
      <Cell68 />
      <Cell69 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex h-[276px] items-start overflow-clip relative shrink-0 w-full" data-name="content">
      <Column />
      <Column1 />
      <Column2 />
      <Column3 />
      <Column4 />
      <Column5 />
      <Column6 />
      <Column7 />
      <Column8 />
      <Column9 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_dialog_header">
        <Content3 />
      </div>
      <Content5 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="title">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">
        <p className="leading-[20px]">Transactions</p>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="content">
      <Title2 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[16px] relative shrink-0 w-full" data-name="Content">
      <Content7 />
    </div>
  );
}

function Cell70() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 02">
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

function Cell71() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 3">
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

function Column10() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <Cell70 />
      <Cell71 />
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

function Frame2() {
  return (
    <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full">
      <div className="absolute bg-[#e6f7ff] content-stretch flex gap-[8px] h-[40px] items-center left-[-0.15px] px-[12px] py-[8px] top-0 w-[186px]" data-name="_table_header_item">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Added to Narrative</p>
        <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="sort_ascending">
          <div className="absolute inset-[17.71%_13.55%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5815 12.917">
              <path d={svgPaths.p12832200} fill="var(--fill-0, #005AC2)" id="Union" />
            </svg>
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
      <div className="absolute left-[145px] overflow-clip size-[20px] top-[10px]" data-name="Sorting_multiple">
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
    </div>
  );
}

function Cell72() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell73() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column11() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[212px]" data-name="column">
      <Frame2 />
      <Cell72 />
      <Cell73 />
    </div>
  );
}

function Cell74() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 44">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H2340</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell131() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 129">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H8783</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[24px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Transaction ID</p>
          </div>
        </div>
      </div>
      <Cell74 />
      <Cell131 />
    </div>
  );
}

function Cell75() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[167px]" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell76() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[167px]" data-name="Cell 10">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Transaction Date</p>
          </div>
        </div>
      </div>
      <Cell75 />
      <Cell76 />
    </div>
  );
}

function Cell77() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[101px]" data-name="cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Debit</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell78() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[101px]" data-name="cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column14() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="column">
      <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[8px] relative shrink-0 w-[101px]" data-name="_table_header_item">
        <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Debit/Credit</p>
      </div>
      <Cell77 />
      <Cell78 />
    </div>
  );
}

function Cell79() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-center justify-end relative shrink-0 w-full" data-name="cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 9,539.00</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell80() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 9,539.00</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column15() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[24px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Base amount</p>
          </div>
        </div>
      </div>
      <Cell79 />
      <Cell80 />
    </div>
  );
}

function Cell81() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start justify-center relative shrink-0 w-full" data-name="cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell82() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start justify-center relative shrink-0 w-full" data-name="cell 2">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column16() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[643px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Transaction Type</p>
          </div>
        </div>
      </div>
      <Cell81 />
      <Cell82 />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-name="content">
      <Column10 />
      <Column11 />
      <Column12 />
      <Column13 />
      <Column14 />
      <Column15 />
      <Column16 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_dialog_header">
        <Content6 />
      </div>
      <Content8 />
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="title">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">
        <p className="leading-[20px]">AI Co-pilot responses</p>
      </div>
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="content">
      <Title3 />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[16px] relative shrink-0 w-full" data-name="Content">
      <Content10 />
    </div>
  );
}

function Cell83() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 02">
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

function Cell84() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 3">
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

function Cell85() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 4">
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

function Cell86() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 5">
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

function Cell87() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 6">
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

function Cell88() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 7">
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

function Cell89() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 8">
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

function Cell90() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 9">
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

function Cell91() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 10">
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

function Cell92() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 11">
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

function Column17() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <Cell83 />
      <Cell84 />
      <Cell85 />
      <Cell86 />
      <Cell87 />
      <Cell88 />
      <Cell89 />
      <Cell90 />
      <Cell91 />
      <Cell92 />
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

function Frame1() {
  return (
    <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[186px]">
      <div className="absolute bg-[#e6f7ff] content-stretch flex gap-[8px] h-[40px] items-center left-[-0.15px] px-[12px] py-[8px] top-0" data-name="_table_header_item">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Added to Narrative</p>
        <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="sort_ascending">
          <div className="absolute inset-[17.71%_13.55%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5815 12.917">
              <path d={svgPaths.p12832200} fill="var(--fill-0, #005AC2)" id="Union" />
            </svg>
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
      <div className="absolute left-[148px] overflow-clip size-[20px] top-[10px]" data-name="Sorting_multiple">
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
    </div>
  );
}

function Cell93() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell94() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell95() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell96() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell97() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell98() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell99() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell100() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell101() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell102() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 11">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column18() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[208px]" data-name="column">
      <Frame1 />
      <Cell93 />
      <Cell94 />
      <Cell95 />
      <Cell96 />
      <Cell97 />
      <Cell98 />
      <Cell99 />
      <Cell100 />
      <Cell101 />
      <Cell102 />
    </div>
  );
}

function Cell103() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell104() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell105() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell106() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell107() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell108() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell109() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell110() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell111() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell112() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 11">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column19() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[163px]" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Generated On</p>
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
      <Cell103 />
      <Cell104 />
      <Cell105 />
      <Cell106 />
      <Cell107 />
      <Cell108 />
      <Cell109 />
      <Cell110 />
      <Cell111 />
      <Cell112 />
    </div>
  );
}

function Cell113() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell114() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell115() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell116() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell117() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 11">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell118() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 12">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell119() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 13">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell120() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 14">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell121() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 15">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell122() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 16">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell123() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 17">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell124() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 18">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="column">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Reponse</p>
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
      <Cell113 />
      <Cell114 />
      <Cell115 />
      <Cell116 />
      <Cell117 />
      <Cell118 />
      <Cell119 />
      <Cell120 />
      <Cell121 />
      <Cell122 />
      <Cell123 />
      <Cell124 />
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex h-[158px] items-start overflow-clip relative shrink-0 w-full" data-name="content">
      <Column17 />
      <Column18 />
      <Column19 />
      <Column20 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_dialog_header">
        <Content9 />
      </div>
      <Content11 />
    </div>
  );
}

function Title4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="title">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">
        <p className="leading-[20px]">{`Web Search results `}</p>
      </div>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="content">
      <Title4 />
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[16px] relative shrink-0 w-full" data-name="Content">
      <Content13 />
    </div>
  );
}

function Cell125() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 02">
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

function Cell126() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[12px]" data-name="Cell 3">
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

function Column21() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Column - 10">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <Cell125 />
      <Cell126 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[186px]">
      <div className="absolute bg-[#e6f7ff] content-stretch flex gap-[8px] h-[40px] items-center left-[-0.15px] px-[12px] py-[8px] top-0 w-[186px]" data-name="_table_header_item">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Saved On</p>
        <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="sort_ascending">
          <div className="absolute inset-[17.71%_13.55%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5815 12.917">
              <path d={svgPaths.p12832200} fill="var(--fill-0, #005AC2)" id="Union" />
            </svg>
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
      <div className="absolute left-[88px] overflow-clip size-[20px] top-[10px]" data-name="Sorting_multiple">
        <Frame5 />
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
    </div>
  );
}

function Cell127() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell128() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">19/03/2022 14:55:00</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column22() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[163px]" data-name="Column - 12">
      <Frame4 />
      <Cell127 />
      <Cell128 />
    </div>
  );
}

function Cell129() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="[text-decoration-skip-ink:none] decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0074e8] text-[14px] underline whitespace-nowrap">John Roland - Wikipedia</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell130() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="[text-decoration-skip-ink:none] decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0074e8] text-[14px] underline whitespace-nowrap">John Roland - Wikipedia</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Column23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="Column - 13">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Title</p>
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
      <Cell129 />
      <Cell130 />
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex h-[158px] items-start overflow-clip relative shrink-0 w-full" data-name="content">
      <Column21 />
      <Column22 />
      <Column23 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_dialog_header">
        <Content12 />
      </div>
      <Content14 />
    </div>
  );
}

function Content2() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="content">
      <div className="flex flex-col items-center overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center p-[24px] relative w-full">
          <Frame6 />
          <Frame7 />
          <Frame9 />
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

export default function Modal() {
  return (
    <div className="bg-white relative rounded-[12px] size-full" data-name="Modal">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="bg-white content-stretch flex flex-col items-center relative rounded-tl-[12px] rounded-tr-[12px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.08)] shrink-0 w-full" data-name="_dialog_header">
          <Content />
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
            <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
          </div>
        </div>
        <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] h-[182px] items-center justify-end pb-[100px] pr-[2px] pt-[40px] right-[6.15px] top-[calc(50%-0.5px)] w-[12px]" data-name="scroll_indicator">
          <div className="absolute bg-[#d0d7de] inset-0 opacity-0" data-name="trail" />
          <div className="bg-[#656c78] h-full rounded-[4px] shrink-0 w-[8px]" data-name="handle" />
        </div>
        <Content2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.15)]" />
    </div>
  );
}