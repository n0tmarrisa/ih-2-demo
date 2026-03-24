import svgPaths from "./svg-ys7c3r3cvd";

function Content() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-full justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[18px] w-[793px]">
            <p className="leading-[22px]">Web Search</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p className="leading-[18px]">Search parameters</p>
      </div>
    </div>
  );
}

function TitleBar() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pt-[16px] px-[16px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-[946px]" data-name="Title bar">
      <Title />
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[40px] relative rounded-bl-[3px] rounded-tl-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-bl-[3px] rounded-tl-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">
            <p className="leading-[21px]">Enter search terms...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">{`Search `}</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[914px]">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="input_text">
        <Field />
      </div>
      <div className="bg-[#0074e8] content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[20px] py-[9.5px] relative rounded-br-[3px] rounded-tr-[3px] shrink-0" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[13.56%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.575 14.575">
              <path d={svgPaths.p3863c300} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start p-[16px] relative shrink-0">
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[24px] rounded-[6px] top-[73px]">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      <TitleBar />
      <Frame1 />
    </div>
  );
}

export default function Frame3() {
  return (
    <div className="relative size-full">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[995px]" data-name="Title Header/title_bar_additional">
        <Content />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
          <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
        </div>
      </div>
      <Frame2 />
    </div>
  );
}