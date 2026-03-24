import svgPaths from "../../imports/svg-01ov9iaiyc";
import { useState } from "react";

export function AIInvestigationSummary() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="content-stretch flex flex-col items-start relative w-full" data-name="_accordion_item">
      {/* Accordion Header */}
      <div
        className={`bg-[#f8fafc] relative shrink-0 w-full cursor-pointer ${
          expanded ? "rounded-tl-[6px] rounded-tr-[6px]" : "rounded-[6px]"
        }`}
        data-name="_accordion_header"
        onClick={() => setExpanded(!expanded)}
      >
        <div
          aria-hidden="true"
          className={`absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none ${
            expanded ? "rounded-tl-[6px] rounded-tr-[6px]" : "rounded-[6px]"
          }`}
        />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center p-[16px] relative w-full">
            {/* AI gradient sparkle icon */}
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

            {/* Title text */}
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[0] min-h-px min-w-px not-italic relative" data-name="text">
              <div className="flex flex-col font-['Inter',sans-serif] font-semibold justify-center relative shrink-0 text-[#25282e] text-[14px] w-full">
                <p className="leading-[18px]">AI Investigation Summary</p>
              </div>
              <div className="flex flex-col font-['Inter',sans-serif] font-normal justify-center relative shrink-0 text-[#656c78] text-[12px] w-full">
                <p className="leading-[18px]">Last update 27/03/2023</p>
              </div>
            </div>

            {/* Chevron up/down */}
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name={expanded ? "chevron-up" : "chevron-down"}>
              {expanded ? (
                <div className="absolute inset-[36.59%_26.05%_36.45%_26.55%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.3774 6.4705">
                    <path d={svgPaths.p3b7c7f80} fill="#656C78" id="Union" />
                  </svg>
                </div>
              ) : (
                <div className="absolute inset-[36.59%_26.05%_36.45%_26.55%]" data-name="Union">
                  <svg className="absolute block size-full rotate-180" fill="none" preserveAspectRatio="none" viewBox="0 0 11.3774 6.4705">
                    <path d={svgPaths.p3b7c7f80} fill="#656C78" id="Union" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="bg-white relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-full" data-name="content">
          <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[6px] rounded-br-[6px]" />
          <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
            {/* Summary text */}
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Inter',sans-serif] font-normal justify-center leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full whitespace-pre-wrap">
                <p className="mb-0">{`The retrieved data is related to a customer named John Rolands, who is an administrator and 45 years old.  John has a high risk level. He is a politically exposed person (PEP). John's residence address is 2532 Unfamiliarly Street, Toronto, with postal code 50155. John lives in Canada, with  Canadian nationality, and originated from Iran.  John has a checking account, which was opened on December 21, 2001 and is currently blocked. John has had a relationship with the institution for the last 10 years.  `}</p>
                <p>{`There are 80 detections related to John, including several with cash deposits at multiple branches. 56 of the detections are open, there are 24 closed from last year. Of the five closed detections, 3 were determined to be unusual and resulted in a SAR filing.  The current active detection event date is July 5, 2023.`}</p>
              </div>
            </div>

            {/* Generated by AI Disclaimer */}
            <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-full">
              <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-end px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="plus">
                  <div className="absolute inset-[17.71%]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.333 10.333">
                      <path d={svgPaths.p3b392d00} fill="white" id="Union" />
                    </svg>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
                  <p
                    className="bg-clip-text font-['Inter',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-[transparent] whitespace-nowrap"
                    style={{ backgroundImage: "linear-gradient(150.642deg, rgb(0, 116, 232) 0%, rgb(169, 51, 251) 100%)" }}
                  >
                    Generated by AI Disclaimer
                  </p>
                </div>
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="info">
                  <div className="absolute inset-[12.5%]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                      <path d={svgPaths.p1ae5b080} fill="url(#paint0_linear_8_5414)" id="Union" />
                      <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_8_5414" x1="8.53078e-10" x2="12" y1="8.01492e-10" y2="12">
                          <stop stopColor="#0074E8" />
                          <stop offset="1" stopColor="#A933FB" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
