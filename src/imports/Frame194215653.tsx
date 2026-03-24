import svgPaths from "./svg-wyq0jro707";

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[0] min-h-px min-w-px not-italic relative" data-name="text">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p className="leading-[18px]">AI Investigation Summary</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#656c78] text-[12px] w-full">
        <p className="leading-[18px]">Last update 27/03/2023</p>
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
          <div className="bg-[rgba(255,255,255,0)] overflow-clip relative shrink-0 size-[24px]" data-name="AI">
            <div className="absolute inset-[4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                <path d={svgPaths.p3ed94500} fill="url(#paint0_linear_8_4905)" id="Vector" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_8_4905" x1="11" x2="11" y1="0" y2="22">
                    <stop stopColor="#0074E8" />
                    <stop offset="1" stopColor="#A933FB" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <Text />
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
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

function AccordionItem() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[945px]" data-name="_accordion_item">
      <AccordionHeader />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <AccordionItem />
    </div>
  );
}