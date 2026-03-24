import svgPaths from "./svg-fliv3f77dm";
import imgImage1 from "figma:asset/8d3b0b0142c2267fc14b1971c94e6344cbd68dbf.png";
import imgImage2 from "figma:asset/5bd429d827729e44d1e9890cdbe5deb30d7c8daa.png";

function Content() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[24px] py-[12px] relative w-full">
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-full justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[18px] w-[793px]">
            <p className="leading-[22px]">Subject Details</p>
          </div>
          <div className="bg-[#e6f7ff] content-stretch flex gap-[4px] items-center max-w-[326px] opacity-0 px-[8px] py-[3px] relative rounded-[12px] shrink-0" data-name="chip">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
              <div className="absolute inset-[4.17%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 14.6667">
                  <g id="Vector">
                    <path d={svgPaths.p6688780} fill="url(#paint0_linear_12_9389)" />
                    <path d={svgPaths.p78f580} fill="url(#paint1_linear_12_9389)" />
                    <path d={svgPaths.pb8fc000} fill="url(#paint2_linear_12_9389)" />
                  </g>
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_12_9389" x1="0" x2="14.7763" y1="0" y2="0.111343">
                      <stop stopColor="#0074E8" />
                      <stop offset="1" stopColor="#A933FB" />
                    </linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_12_9389" x1="0" x2="14.7763" y1="0" y2="0.111343">
                      <stop stopColor="#0074E8" />
                      <stop offset="1" stopColor="#A933FB" />
                    </linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_12_9389" x1="0" x2="14.7763" y1="0" y2="0.111343">
                      <stop stopColor="#0074E8" />
                      <stop offset="1" stopColor="#A933FB" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#005ac2] text-[12px]">Included in Narrative</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TitleBarSmall() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[995px]" data-name="title_bar_small">
      <Content />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Personal Profile</p>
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
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content1() {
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

function DataItem8() {
  return (
    <div className="content-stretch flex gap-[8px] items-start leading-[0] relative shrink-0 w-full" data-name="data item - 01">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Employment Status</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px relative text-[#25282e]">
        <p className="leading-[18px]">Employed</p>
      </div>
    </div>
  );
}

function DataItem9() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 02">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Occupation</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">Company Director</p>
    </div>
  );
}

function DataItem3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 5">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Employer</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">EcoTech Innovations</p>
    </div>
  );
}

function DataItem10() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 03">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Gender</p>
      </div>
      <p className="leading-[18px] relative shrink-0 text-[#25282e] w-[134.4px]">Male</p>
    </div>
  );
}

function DataItem11() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 04">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Day of Birth</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">23/05/1974</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="relative shrink-0 w-full" data-name="content">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start not-italic px-[24px] py-[16px] relative text-[12px] w-full">
        <DataItem8 />
        <DataItem9 />
        <DataItem3 />
        <DataItem10 />
        <DataItem11 />
      </div>
    </div>
  );
}

function Box2() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[6px] self-stretch" data-name="Box - 01">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content1 />
      </div>
      <Content2 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Financial Profile</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title1 />
    </div>
  );
}

function Actions1() {
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content3() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text1 />
          <Actions1 />
        </div>
      </div>
    </div>
  );
}

function DataItem() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 01">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Source of Funds</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">Salary</p>
    </div>
  );
}

function DataItem1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 02">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Annual Salary</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">USD 95,000.00</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start not-italic relative shrink-0 text-[12px] w-full" data-name="content">
      <DataItem />
      <DataItem1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative w-full">
        <Content4 />
      </div>
    </div>
  );
}

function Box3() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[6px] self-stretch" data-name="Box - 02">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content3 />
      </div>
      <Frame2 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Contact Information</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title2 />
    </div>
  );
}

function Actions2() {
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content5() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text2 />
          <Actions2 />
        </div>
      </div>
    </div>
  );
}

function DataItem2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 01">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Address</p>
      </div>
      <div className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e] whitespace-pre-wrap">
        <p className="mb-0">{`228 Webster, `}</p>
        <p>Palo Alto, CA 94301, United States</p>
      </div>
    </div>
  );
}

function DataItem4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 03">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Email</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">john@rolandinc.com</p>
    </div>
  );
}

function DataItem5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 02">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">{`Phone `}</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">+1 650 321 3214</p>
    </div>
  );
}

function DataItem6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 4">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Org Unit</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">NA</p>
    </div>
  );
}

function Content6() {
  return (
    <div className="relative shrink-0 w-full" data-name="content">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start not-italic px-[24px] py-[16px] relative text-[12px] w-full">
        <DataItem2 />
        <DataItem4 />
        <DataItem5 />
        <DataItem6 />
      </div>
    </div>
  );
}

function Box6() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[6px] self-stretch" data-name="Box - 05">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content5 />
      </div>
      <Content6 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] h-[204px] items-start relative shrink-0 w-full">
      <Box2 />
      <Box3 />
      <Box6 />
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Relationship</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title3 />
    </div>
  );
}

function Actions3() {
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content7() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text3 />
          <Actions3 />
        </div>
      </div>
    </div>
  );
}

function DataItem7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 01">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Relationship Manager</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">George Young</p>
    </div>
  );
}

function DataItem12() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 02">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Branch Name</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">Mayfair Branch</p>
    </div>
  );
}

function DataItem13() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 3">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Sort Code</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">800555</p>
    </div>
  );
}

function DataItem14() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 4">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Subject Status</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">Active</p>
    </div>
  );
}

function DataItem15() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 6">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Onboarding Channel</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">Branch initiative</p>
    </div>
  );
}

function Content8() {
  return (
    <div className="relative shrink-0 w-full" data-name="content">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start not-italic px-[24px] py-[16px] relative text-[12px] w-full">
        <DataItem7 />
        <DataItem12 />
        <DataItem13 />
        <DataItem14 />
        <DataItem15 />
      </div>
    </div>
  );
}

function Box1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[6px] self-stretch shrink-0 w-[304.667px]" data-name="Box - 5">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content7 />
      </div>
      <Content8 />
    </div>
  );
}

function Title4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Tax Details</p>
    </div>
  );
}

function Text4() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title4 />
    </div>
  );
}

function Actions4() {
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content9() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text4 />
          <Actions4 />
        </div>
      </div>
    </div>
  );
}

function DataItem16() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 01">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Tax Number Type</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">FSTN</p>
    </div>
  );
}

function DataItem17() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 3">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Tax Number</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">849248333</p>
    </div>
  );
}

function DataItem18() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="data item - 02">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] w-[80px]">
        <p className="leading-[18px]">Issued By</p>
      </div>
      <p className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">US</p>
    </div>
  );
}

function Content10() {
  return (
    <div className="relative shrink-0 w-full" data-name="content">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start not-italic px-[24px] py-[16px] relative text-[12px] w-full">
        <DataItem16 />
        <DataItem17 />
        <DataItem18 />
      </div>
    </div>
  );
}

function Box4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[6px] self-stretch shrink-0 w-[304.667px]" data-name="Box - 03">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content9 />
      </div>
      <Content10 />
    </div>
  );
}

function Title5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Geographical Profile</p>
    </div>
  );
}

function Text5() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title5 />
    </div>
  );
}

function Actions5() {
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content11() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text5 />
          <Actions5 />
        </div>
      </div>
    </div>
  );
}

function Iran() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 10.6667">
        <g clipPath="url(#clip0_8_46691)" id="iran 1">
          <path d={svgPaths.p51de440} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p25ad8200} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p24fadd00} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p3de9e600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p3b964190} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p13929800} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p1d415780} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p133f3900} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p38e6d00} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p19659800} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p12bc8a00} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p378f0080} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p133f3900} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p133f3900} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p133f3900} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p23573f00} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p9480a80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p188b9d00} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p38b50000} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p343a7a00} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p12610200} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p3cffe200} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p19df7400} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p13cf3f80} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p2af9bd00} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p26216200} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p24a6c80} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p3839080} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p2cbd7d80} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p1ef09c00} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p26216200} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p26216200} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p26216200} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p14006400} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p26f36b80} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p18147000} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p3d1b5780} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.p2db30b72} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.p3ffa8500} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p1440c100} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p782fb80} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p3fc71d00} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p2ad2d300} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p20ea8300} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p30575080} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.p5a0ff70} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p16caabf0} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p53dfac0} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p20ea8300} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p20ea8300} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p20ea8300} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p1b817400} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.p10a2ec00} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p17b4ad00} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p37efb8c0} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p30fda00} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p30fbb780} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p247a3390} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.pc27ba80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p14fbbb00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p36a87670} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p102f98c0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p2011bdf0} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.p310d1880} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.p20333500} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p91acca0} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p102f98c0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p102f98c0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p102f98c0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p2bc38600} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p11c55b00} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pa25fa00} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.p2d446c00} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p72fa300} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p2d6aba80} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.p13e4a280} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p19eefe80} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p64da880} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p20b71180} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p230a1980} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p147f1880} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.p1f300c00} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p18628000} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.p1646b200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p230a1980} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p230a1980} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p230a1980} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3723300} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p136a2e00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p1c1dde00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p33728d00} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p152e0300} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p6a19700} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2e66fe80} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p38bec700} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p22070a00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p38a6c510} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p15a70cf0} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.p2655cb00} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.pf852880} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p3a565800} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p1b969800} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p15a70cf0} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p15a70cf0} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p15a70cf0} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.pd602300} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p27431d80} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p67ae100} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p2f9dcb80} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p6098500} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p3fcc7000} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p1292300} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p239430} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p34518260} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p2adc8000} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p1fb54000} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p1024ef00} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p33ad6800} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p2c98a400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p3d8cf200} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p2dfd3140} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p1024ef00} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p1024ef00} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p1024ef00} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3bbda700} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p326d8200} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p32862d70} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.pe0344c0} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.p350b6170} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p31b0e700} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p3cd289f0} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p3a91bb80} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p25d4b800} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p28a6be00} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p3ec39400} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p5344000} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p1f393b00} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p2dd22f00} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p142b8280} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p3ec39400} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p3ec39400} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p3ec39400} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p15cfa280} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p2b405b00} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p25dbd370} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p2adbbc80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p97e0e80} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p1086d370} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p142e0600} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p17295100} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3691c100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2760eb00} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p4024f80} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p12025100} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p71ded00} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p14132c00} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p2104d000} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p4024f80} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p4024f80} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p4024f80} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p3a447d00} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p10b86900} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p352b8900} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p3f760c80} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p16dabd00} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p2d62c000} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p2affb200} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p371d0f00} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p19642900} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p2d7b1940} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.pf6a5af0} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p7134300} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p246a12c0} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p169e2300} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3acfb580} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.pf6a5af0} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.pf6a5af0} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.pf6a5af0} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p6af5080} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p19a023c0} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p19cbf1e0} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.p213b0780} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.p21888500} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.pf39e680} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p8cb83f0} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p19533200} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3c786900} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p36420480} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p125e900} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p1ebf3000} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p3ea2a500} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.p3fe6e800} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p32264200} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p125e900} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p125e900} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p125e900} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.p1403d400} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p3d16be00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p22b33780} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p2f134600} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p34bf0c80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.p27d9c900} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p262a5800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p23582500} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p75a4580} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p37d000} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p1cd8900} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.p30806180} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p13cd4800} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p2ff13cf0} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p38f38c00} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p1cd8900} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p1cd8900} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p1cd8900} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.p35632400} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p7fa4d80} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p2aae0800} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p34a50280} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.p21d82600} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p2228f800} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.pcbdee80} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.pa2b1840} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2bbfb9a0} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p6dacd00} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p1bc47a80} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p2516d000} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p1878e900} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.pc50f5f0} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p398b6300} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p1bc47a80} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p1bc47a80} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p1bc47a80} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p3e05dc00} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p7a4c600} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p3e448c00} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p3854b400} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p186acd00} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p98cd980} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p2d40e300} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p29d85e0} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p7c28e00} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p26290b00} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p21acd180} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p21d70100} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.p34564580} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p23e68880} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p334cc280} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p21acd180} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p21acd180} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p21acd180} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p2cfb8d00} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p38afef00} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p16307000} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p30857300} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.pef5ac80} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p10d43e80} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p30f63300} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.pe95ef00} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p25097e80} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p382cce80} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.p2db82500} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p3b966d00} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p15b98880} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p3ac79480} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p5b82c80} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.p2db82500} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.p2db82500} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.p2db82500} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p3236cb00} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.pf003c00} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p1dec1b00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p2d920500} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p20334700} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p140d9780} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p25484f00} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1bb7ae40} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p226cc440} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p103bbb80} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p1b6b8980} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p279fe900} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p1c888200} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p3cd4cb0} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p3db2de00} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p1b6b8980} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p1b6b8980} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p1b6b8980} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p3afd9f00} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p2426200} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pef1e780} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p34961000} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.pb51b8c0} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.paeb7c00} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p5c21f00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p2f99c700} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p39d7cd80} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p2c9c3a00} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p191a6500} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p33c6b400} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p6796f80} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p2d2b2700} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.p11ca0f00} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p191a6500} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p191a6500} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p191a6500} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p2c229f80} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p207776f0} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.p320c2d80} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p3219fc00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.p8186100} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p2d0f4f00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3d9b1100} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p3bdb59f0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p6252c00} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.p384eb800} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p138414f0} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.pe26fd00} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.pb0fa100} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p22fbb500} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p6ef2680} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p138414f0} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p138414f0} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p138414f0} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p32985d80} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p21acd480} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p13c0aa00} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p26d58d00} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p39163700} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p16aad600} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.p226f5380} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p25182bf0} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p33db7800} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p337f0a00} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3c65dd80} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3c128000} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p30381c80} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.pd9f7f70} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.p32fc2500} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3c65dd80} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3c65dd80} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3c65dd80} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p78b1a00} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p1ef4cf80} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p25261a80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p194023f0} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p1eabc00} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p3d9d0700} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p3569fb00} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p369cdf00} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p38bc3cc0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p282ef9f0} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p1ed64700} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p2733e200} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p36423380} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1f7e1580} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2121b080} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p1ed64700} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p1ed64700} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p1ed64700} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p234d4e00} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p130ff900} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p12fb38f0} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p3a5ae400} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p27a01f00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p398b8c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p3d776700} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p1813bb00} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p1db4e00} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p1a720a80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p93688f0} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p1da39180} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p26b21600} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.pdb4b240} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p3d71e00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p93688f0} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p93688f0} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p93688f0} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.p364a8100} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p1d591780} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.p103fe770} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p300e7a00} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3df35870} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3aa4c5f0} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.p1dc42d00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p10956480} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.pce1e2c0} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.p2b710d00} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p16e4cb00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.pc4eef00} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p2a8255f2} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p1731cd00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.pd723c70} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p16e4cb00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p16e4cb00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p16e4cb00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.pfb00780} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p3d857a00} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.p2df25400} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p23c0abf0} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pdf0cf00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p1dd87f80} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p7f11c00} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.p39f81380} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.pa1c4a80} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pd89d900} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3b972800} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p284fc00} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.pfa56100} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p354b880} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p4735d80} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.p31e6e480} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.p7cfc100} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p33844ec0} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p2763a80} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p3d247730} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p34d26870} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p21abc500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.p19da1e00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p3bef1780} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.pe896980} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p19d2fd80} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p31300000} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p247bae00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p3d3c760} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p18e1a200} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p274b400} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p3c144c00} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p128c8300} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p2936fca0} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p1732e680} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.pb97ec00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.pd293e80} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p2b62ac00} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p3c154c32} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p14205000} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p32d01500} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p2d082080} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p17a3e870} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p10dc7500} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p391a7680} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.p3a08dc00} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p3bdbd380} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p2d5fd400} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p33569580} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p3f98ae00} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p11eaa900} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.pffa5200} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p833c180} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p3cc1680} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p586e700} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p14ef2480} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p1a9c100} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p1b08f500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p254bb980} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_8_46691">
            <rect fill="white" height="10.6667" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Value() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Value">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="flag/Iran">
        <Iran />
      </div>
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[12px]">Iran</p>
    </div>
  );
}

function DataItem19() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 01">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Country of Origin</p>
      </div>
      <Value />
    </div>
  );
}

function Value1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Value">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="flag/USA">
        <div className="absolute inset-[16.67%_0]" data-name="image 1">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
          </div>
        </div>
      </div>
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[12px]">United States</p>
    </div>
  );
}

function DataItem20() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 02">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Country of Residence</p>
      </div>
      <Value1 />
    </div>
  );
}

function Value2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Value">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="flag/Germany">
        <div className="absolute inset-[16.67%_0]" data-name="image 2">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">Germany</p>
    </div>
  );
}

function DataItem21() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="data item - 03">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">Nationality</p>
      </div>
      <Value2 />
    </div>
  );
}

function Content12() {
  return (
    <div className="relative shrink-0 w-full" data-name="content">
      <div className="content-stretch flex flex-col gap-[4px] items-start px-[24px] py-[16px] relative w-full">
        <DataItem19 />
        <DataItem20 />
        <DataItem21 />
      </div>
    </div>
  );
}

function Box5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[6px] self-stretch shrink-0 w-[304.667px]" data-name="Box - 04">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content11 />
      </div>
      <Content12 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[16px] h-[240px] items-start relative shrink-0 w-full">
      <Box1 />
      <Box4 />
      <Box5 />
    </div>
  );
}

function Title6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#25282e] text-[16px] whitespace-nowrap">Risk Factors</p>
    </div>
  );
}

function Text6() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="text">
      <Title6 />
    </div>
  );
}

function Actions6() {
  return <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px" data-name="actions" />;
}

function Content13() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Text6 />
          <Actions6 />
        </div>
      </div>
    </div>
  );
}

function DataItem22() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[260px]" data-name="data item - 4">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[100px]">
        <p className="leading-[18px]">Adverse Media</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">No</p>
      </div>
    </div>
  );
}

function DataItem23() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[260px]" data-name="data item - 2">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[100px]">
        <p className="leading-[18px]">RCA</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px relative text-[#25282e]">
        <p className="leading-[18px]">Yes</p>
      </div>
    </div>
  );
}

function DataItem24() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[260px]" data-name="data item - 3">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[100px]">
        <p className="leading-[18px]">On Other Watchlist</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">No</p>
      </div>
    </div>
  );
}

function DataItem25() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[260px]" data-name="data item - 6">
      <div className="flex flex-col justify-center relative shrink-0 text-[#656c78] w-[100px]">
        <p className="leading-[18px]">Special Attention Requested</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#25282e] whitespace-nowrap">
        <p className="leading-[18px]">No</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[10px] items-start leading-[0] not-italic relative shrink-0 text-[12px] w-full">
      <DataItem22 />
      <DataItem23 />
      <DataItem24 />
      <DataItem25 />
    </div>
  );
}

function Content14() {
  return (
    <div className="relative shrink-0 w-full" data-name="content">
      <div className="content-stretch flex flex-col items-start px-[24px] py-[16px] relative w-full">
        <Frame5 />
      </div>
    </div>
  );
}

function Box() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[6px] self-stretch" data-name="Box - 01">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="_table_header">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
        <Content13 />
      </div>
      <Content14 />
    </div>
  );
}

function RiskFactors() {
  return (
    <div className="content-stretch flex h-[218px] items-start relative shrink-0 w-[304.67px]" data-name="Risk Factors">
      <Box />
    </div>
  );
}

function SubjectDetails() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[946px]" data-name="Subject_details">
      <Frame />
      <Frame1 />
      <RiskFactors />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18px] justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-[914px]">
        <p className="leading-[18px]">Accounts</p>
      </div>
    </div>
  );
}

function Cell9() {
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

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[118px]" data-name="Column - 2">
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
      <Cell9 />
      <Cell10 />
      <Cell8 />
      <Cell11 />
      <Cell12 />
    </div>
  );
}

function Cell1() {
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

function Cell2() {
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

function Cell3() {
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

function Cell4() {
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

function Cell5() {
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

function Column8() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[208px]" data-name="Column - 01">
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

function Cell7() {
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

function Cell13() {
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

function Cell14() {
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

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[117px]" data-name="Column - 3">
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
      <Cell6 />
      <Cell7 />
      <Cell />
      <Cell13 />
      <Cell14 />
    </div>
  );
}

function Cell15() {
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

function Cell16() {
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

function Cell17() {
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

function Cell18() {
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

function Cell19() {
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

function Column6() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[144px]" data-name="Column - 8">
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
      <Cell15 />
      <Cell16 />
      <Cell17 />
      <Cell18 />
      <Cell19 />
    </div>
  );
}

function Cell20() {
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

function Cell21() {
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

function Cell22() {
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

function Cell23() {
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

function Cell24() {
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

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[24px]" data-name="Column - 5">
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
      <Cell20 />
      <Cell21 />
      <Cell22 />
      <Cell23 />
      <Cell24 />
    </div>
  );
}

function Cell25() {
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

function Cell26() {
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

function Cell27() {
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

function Cell28() {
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

function Cell29() {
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

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[118px]" data-name="Column - 6">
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

function Cell31() {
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

function Cell32() {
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

function Cell33() {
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

function Cell34() {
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

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-name="Column - 7">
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

function Cell36() {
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

function Cell37() {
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

function Cell38() {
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

function Cell39() {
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

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[118px]" data-name="Column - 4">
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

function Cell41() {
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

function Cell42() {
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

function Cell43() {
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

function Cell44() {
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

function Column7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="Column - 9">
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
      <Cell40 />
      <Cell41 />
      <Cell42 />
      <Cell43 />
      <Cell44 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px overflow-clip relative">
      <Column />
      <Column8 />
      <Column1 />
      <Column6 />
      <Column3 />
      <Column4 />
      <Column5 />
      <Column2 />
      <Column7 />
    </div>
  );
}

function AccountsList() {
  return (
    <div className="relative shrink-0 w-full" data-name="Accounts List">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start px-[16px] relative w-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function AccountsPanel() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 rounded-[6px] top-0 w-[1291px]" data-name="Accounts Panel">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      <div className="relative shrink-0 w-full" data-name="Title">
        <div className="content-stretch flex flex-col items-start pt-[16px] px-[16px] relative w-full">
          <Frame4 />
        </div>
      </div>
      <AccountsList />
    </div>
  );
}

function AccountsPanelHolder() {
  return (
    <div className="h-[377px] overflow-clip relative shrink-0 w-full" data-name="Accounts Panel Holder">
      <AccountsPanel />
    </div>
  );
}

function MainPageContent() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[22px] top-[73px] w-[949px]" data-name="Main Page Content">
      <SubjectDetails />
      <AccountsPanelHolder />
    </div>
  );
}

export default function Frame6() {
  return (
    <div className="relative size-full">
      <TitleBarSmall />
      <MainPageContent />
    </div>
  );
}