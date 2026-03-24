import svgPaths from "./svg-xp9468ow46";

function Title() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Narrative</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title />
    </div>
  );
}

function Actions() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="actions" />;
}

function Content() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text />
          <Actions />
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative" data-name="text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p>
          <span className="leading-[18px]">Use the Generate AI Narrative button to create a narrative based on a</span>
          <span className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic">ll Accounts, bookmarked Transactions, bookmarked Web search results, Bookmarked AI Copilot responses.</span>
        </p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Review data</p>
    </div>
  );
}

function AccordionHeader() {
  return (
    <div className="bg-[#e6f7ff] relative rounded-[3px] shrink-0 w-full" data-name="_accordion_header">
      <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-[-1px] pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Text1 />
          </div>
          <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[20px] py-[9.5px] relative rounded-[3px] shrink-0" data-name="button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
              <div className="absolute inset-[12.5%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                  <path d={svgPaths.p271b5380} fill="var(--fill-0, #0074E8)" id="Vector" />
                </svg>
              </div>
            </div>
            <Label />
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Language</p>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[40px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">
            <p className="leading-[21px]">German</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.40748 5.32772">
                <path d={svgPaths.p37cd6d70} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#0074e8] text-[14px] whitespace-nowrap">Generate AI Narrative</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[16px] items-end relative shrink-0">
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[188px]" data-name="dropdown">
        <Label1 />
        <Field />
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[20px] py-[9.5px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="AI">
          <div className="absolute inset-[4.17%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.334 18.334">
              <path d={svgPaths.p1b270880} fill="url(#paint0_linear_17_36024)" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_17_36024" x1="6.82994e-08" x2="18.334" y1="9.16699" y2="9.16699">
                  <stop stopColor="#0074E8" />
                  <stop offset="1" stopColor="#A933FB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <Label2 />
      </div>
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[3px] w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="content-stretch flex gap-[8px] items-start px-[16px] py-[12px] relative size-full">
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[24px] min-h-px min-w-px not-italic relative text-[#656c78] text-[16px]">Enter Narrative.</p>
        <div className="absolute bottom-0 overflow-clip right-0 size-[12px]" data-name="_drag_handle">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%-0.46px)] size-[8.485px] top-[calc(50%-0.46px)]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="-rotate-45 flex-none">
              <div className="h-px relative w-[11px]" data-name="Vector 143 (Stroke)">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 1">
                  <path clipRule="evenodd" d={svgPaths.p3837de00} fill="var(--fill-0, #656C78)" fillRule="evenodd" id="Vector 143 (Stroke)" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[5.29px] size-[4.243px] top-[5.29px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
            <div className="-rotate-45 flex-none">
              <div className="h-px relative w-[5px]" data-name="Vector 142 (Stroke)">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                  <path clipRule="evenodd" d={svgPaths.p11401900} fill="var(--fill-0, #656C78)" fillRule="evenodd" id="Vector 142 (Stroke)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Save</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <div className="bg-[#0074e8] content-stretch flex gap-[8px] h-[40px] items-center justify-center opacity-50 px-[20px] py-[9.5px] relative rounded-[3px] shrink-0" data-name="button">
        <Label3 />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full">
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[734px] relative shrink-0 w-full">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <AccordionHeader />
          <Frame2 />
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative w-full" data-name="input_text_area">
            <Field1 />
          </div>
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

export default function Transactions() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end justify-center relative rounded-[6px] size-full" data-name="Transactions">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content />
      </div>
      <Frame1 />
    </div>
  );
}