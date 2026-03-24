import svgPaths from "./svg-31bmxd4dv5";

function Frame8() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-[145px]">SAR Narrative [Draft]</p>
      <div className="content-stretch flex isolate items-start pr-px relative shrink-0" data-name="select_button">
        <div className="bg-[#e6f7ff] content-stretch flex gap-[4px] h-[32px] items-center justify-center mr-[-1px] px-[16px] py-[8px] relative rounded-bl-[3px] rounded-tl-[3px] shrink-0 z-[2]" data-name="_select_button_small-item">
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-bl-[3px] rounded-tl-[3px]" />
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="edit_note">
            <div className="absolute inset-[18.75%_12.22%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0883 10">
                <path d={svgPaths.p3b1a2a00} fill="var(--fill-0, #005AC2)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">
            <p className="leading-[18px]">Review Mode</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center mr-[-1px] px-[16px] py-[8px] relative rounded-br-[3px] rounded-tr-[3px] shrink-0 z-[1]" data-name="_select_button_small-item">
          <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-br-[3px] rounded-tr-[3px]" />
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="remove_red_eye">
            <div className="absolute inset-[18.75%_4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 10">
                <path d={svgPaths.p2de2e900} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
            <p className="leading-[18px]">Source Mode</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[32px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[12px]">FinCEN (US)</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
                <path d={svgPaths.p3b7ede00} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-white h-[32px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[12px]">Structuring</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
                <path d={svgPaths.p3b7ede00} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-end relative shrink-0">
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[160px]" data-name="dropdown">
        <Field />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[160px]" data-name="dropdown">
        <Field1 />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-between min-h-px min-w-px relative">
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[64px] relative shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center p-[16px] relative size-full">
          <Frame1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="h-full relative shrink-0 w-[6px]">
      <div className="absolute bg-[#ffb600] h-[296px] left-0 top-0 w-[6px]" data-name="status_indicator" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-end justify-end pb-[4px] relative shrink-0 w-full">
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="_drag_handle">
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
  );
}

function TextInputEditState() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Text Input - Edit State">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-start justify-center pl-[12px] pt-[12px] relative w-full">
          <div className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[#895400] text-[0px] text-[16px] w-full">
            <p className="font-['Inter:Bold',sans-serif] font-bold mb-0">I. SUBJECT INFORMATION</p>
            <p>The subject of this Suspicious Activity Report is David Kowalski (Customer ID: CUS-2022-08841), a US citizen and Tampa, FL-based small business owner operating under a declared auto detailing business profile. The subject has maintained banking relationships with our institution since January 2023, holding a Business Checking account with an associated entity, Kowalski Partners LLC.</p>
          </div>
          <Frame13 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Keep It</p>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[#005ac2] text-[10px] whitespace-nowrap">Review Later</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-0 top-0">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[22.06%_13.35%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7267 8.94">
              <path d={svgPaths.p13a00480} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[18.6%_8.33%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 10.0467">
              <path d={svgPaths.p12b24100} fill="var(--fill-0, #005AC2)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label1 />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="h-[32px] relative shrink-0 w-[184px]">
      <Frame5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-center relative self-stretch shrink-0">
      <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[20px]" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="AI">
          <div className="absolute inset-[4.17%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
              <path d={svgPaths.p3ed94500} fill="url(#paint0_linear_2033_10816)" id="Vector" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2033_10816" x1="0" x2="22" y1="0" y2="22">
                  <stop stopColor="#0074E8" />
                  <stop offset="1" stopColor="#A933FB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field2() {
  return (
    <div className="bg-white h-[32px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#656c78] text-[12px]">For example “Expand sources to highlight core behaviours”</p>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-0 top-0 w-[457px]">
      <Frame7 />
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="input_text">
        <Field2 />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px]" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
          <div className="absolute inset-[16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p14168ea0} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="h-[32px] relative shrink-0 w-[457px]">
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[32px] items-center justify-between min-h-px min-w-px relative">
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Frame4 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <TextInputEditState />
      <Frame6 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="h-full relative shrink-0 w-[6px]">
      <div className="absolute bg-[#0074e8] h-[296px] left-0 top-0 w-[6px]" data-name="status_indicator" />
    </div>
  );
}

function TextInputEditState1() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Text Input - Edit State">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[12px] py-[12px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[#895400] text-[0px] text-[16px] w-full whitespace-pre-wrap">
            <span className="font-['Inter:Bold',sans-serif] font-bold leading-[24px]">
              {`II. SUSPICIOUS ACTIVITY DESCRIPTION `}
              <br aria-hidden="true" />
            </span>
            <span className="leading-[24px]">Between November 1–15, 2025, David Kowalski conducted a series of eight wire transfers totaling approximately $743,000 that exhibit multiple red flags consistent with money laundering and layering activities. Total account volume during the detection period reached $847,000, representing a significant deviation from established customer baseline.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <TextInputEditState1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="h-full relative shrink-0 w-[6px]">
      <div className="absolute bg-[#0074e8] h-[720px] left-0 top-0 w-[6px]" data-name="status_indicator" />
    </div>
  );
}

function TextInputEditState2() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Text Input - Edit State">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[12px] py-[12px] relative w-full">
          <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
            <p className="font-['Inter:Bold',sans-serif] font-bold leading-[24px] mb-0 text-[16px] whitespace-pre-wrap">III. KEY SUSPICIOUS INDICATORS</p>
            <p className="leading-[24px] mb-0 text-[16px] whitespace-pre-wrap">
              {`A. Transaction Velocity Anomaly `}
              <br aria-hidden="true" />
              {`The customer's international wire volume during the 14-day period represents a 6,200% increase compared to their 12-month baseline activity of approximately $12,000 monthly. This dramatic spike in offshore wire activity occurred without corresponding business documentation or advance notice to the institution.`}
              <br aria-hidden="true" />
              <br aria-hidden="true" />
            </p>
            <p className="leading-[24px] mb-0 text-[16px] whitespace-pre-wrap">
              {`B. Geographic Risk Factors `}
              <br aria-hidden="true" />
              All international transactions involved counterparties located in high-risk jurisdictions including the Cayman Islands, British Virgin Islands, and Singapore. These represent entirely new corridors for this customer, whose prior international activity was limited to occasional UK-bound client payments.
              <br aria-hidden="true" />
              <br aria-hidden="true" />
            </p>
            <p className="leading-[24px] mb-0 text-[16px] whitespace-pre-wrap">
              C. Structural Patterns
              <br aria-hidden="true" />
              {` Funds moved rapidly through the subject's owned entity, Kowalski Partners LLC, before disbursement to offshore beneficiaries. The transaction pattern exhibits hallmarks of layering activity designed to obscure fund origins and beneficial ownership.`}
              <br aria-hidden="true" />
              <br aria-hidden="true" />
            </p>
            <p className="leading-[24px] mb-0 text-[16px] whitespace-pre-wrap">
              {`D. Counterparty Analysis `}
              <br aria-hidden="true" />
              Network analysis identified Meridian Holdings Ltd (CUS-2020-12994) as a recipient of three wire transfers totaling $425,000. This entity exhibits characteristics consistent with shell companies:
            </p>
            <ul className="list-disc mb-0">
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Registered in high-risk offshore jurisdiction</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Limited verifiable business operations</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Beneficial ownership structure obscured</span>
              </li>
              <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">
                  No documented commercial relationship with subject
                  <br aria-hidden="true" />
                  <br aria-hidden="true" />
                </span>
              </li>
            </ul>
            <p className="leading-[24px] text-[16px] whitespace-pre-wrap">
              {`E. Business Profile Mismatch `}
              <br aria-hidden="true" />
              {`The volume and nature of wire activity is fundamentally inconsistent with the subject's declared auto detailing business, which would typically involve domestic, cash-based transactions at significantly lower values. No documented business justification exists for the international transfers.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <TextInputEditState2 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="h-full relative shrink-0 w-[6px]">
      <div className="absolute bg-[#0074e8] h-[720px] left-0 top-0 w-[6px]" data-name="status_indicator" />
    </div>
  );
}

function TextInputEditState3() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Text Input - Edit State">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[12px] py-[12px] relative w-full">
          <div className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[0px] text-[16px] w-full whitespace-pre-wrap">
            <p className="font-['Inter:Bold',sans-serif] font-bold mb-0">{`IV. ADVERSE MEDIA & REGULATORY CONCERNS `}</p>
            <p>{`Cross-referencing with adverse media sources identified a March 2024 Wall Street Journal report indicating an active SEC investigation into Kowalski Partners over alleged misrepresentation of fund performance and client fee structures (94% match confidence). This securities fraud allegation presents significant concerns regarding the legitimacy of fund sources and the subject's declared business profile. Prior Customer Screening detection CS-2024-0892 confirmed the adverse media match.`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <TextInputEditState3 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-full relative shrink-0 w-[6px]">
      <div className="absolute bg-[#0074e8] h-[720px] left-0 top-0 w-[6px]" data-name="status_indicator" />
    </div>
  );
}

function TextInputEditState4() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Text Input - Edit State">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[12px] py-[12px] relative w-full">
          <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] w-full">
            <p className="font-['Inter:Bold',sans-serif] font-bold leading-[24px] mb-0 text-[16px]">V. INVESTIGATION ACTIONS TAKEN Our financial crimes investigation team conducted the following due diligence:</p>
            <ul className="list-disc">
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Comprehensive sanctions screening against OFAC, EU, and UN lists (no exact matches identified)</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Adverse media searches (SEC investigation confirmed via Wall Street Journal, March 2024)</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Network analysis revealing ownership links to Kowalski Partners LLC and transaction links to Meridian Holdings Ltd</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Review of 12-month transaction baseline and customer profile documentation</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Cross-case linkage review identifying prior escalated detection (AML-2024-1822, closed as inconclusive)</span>
              </li>
              <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[24px] text-[16px]">Concurrent open detection review (AML-2025-2847 on Kowalski Partners LLC for funnel account activity)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <TextInputEditState4 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="h-full relative shrink-0 w-[6px]">
      <div className="absolute bg-[#0074e8] h-[720px] left-0 top-0 w-[6px]" data-name="status_indicator" />
    </div>
  );
}

function TextInputEditState5() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Text Input - Edit State">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[12px] py-[12px] relative w-full">
          <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] text-[16px] w-full whitespace-pre-wrap">
            <p className="mb-0">
              <span className="font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic">
                {`VI. CONCLUSION `}
                <br aria-hidden="true" />
              </span>
              <span className="leading-[24px]">The totality of circumstances — including the dramatic velocity increase to 62× baseline, exposure to three new high-risk jurisdictions, layering patterns through owned entities, shell company indicators on beneficiaries, absence of business justification, and concurrent SEC investigation — creates a reasonable basis to suspect that these transactions may involve proceeds of criminal activity or attempts to disguise the nature, source, or ownership of illicit funds.</span>
            </p>
            <p className="leading-[24px]">{`This activity is inconsistent with the customer's declared auto detailing business profile and exhibits multiple characteristics consistent with money laundering layering typologies. Combined exposure across related subjects and detections totals approximately $1.35M.`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px py-[12px] relative" data-name="Content">
      <TextInputEditState5 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <div className="bg-[#fffce6] relative rounded-[6px] shrink-0 w-full" data-name="Subject Information">
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
              <div className="flex flex-row items-center self-stretch">
                <Frame14 />
              </div>
              <Content />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#ffb600] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
        <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="Suspicious Activity Description">
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
              <div className="flex flex-row items-center self-stretch">
                <Frame15 />
              </div>
              <Content1 />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
        <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="KSI">
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
              <div className="flex flex-row items-center self-stretch">
                <Frame16 />
              </div>
              <Content2 />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
        <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="Adverse Media">
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
              <div className="flex flex-row items-center self-stretch">
                <Frame17 />
              </div>
              <Content3 />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
        <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="Investigation Actions Taken">
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
              <div className="flex flex-row items-center self-stretch">
                <Frame18 />
              </div>
              <Content4 />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
        <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="Conclusions">
          <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[16px] items-center pr-[16px] relative w-full">
              <div className="flex flex-row items-center self-stretch">
                <Frame19 />
              </div>
              <Content5 />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
    </div>
  );
}

function SarCenterContent() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[12px] shrink-0 w-[980px]" data-name="SAR Center Content">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Frame2 />
      <Frame />
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[24px] p-[10px] top-[24px]">
      <SarCenterContent />
    </div>
  );
}

export default function Container() {
  return (
    <div className="relative size-full" data-name="Container">
      <Frame12 />
    </div>
  );
}