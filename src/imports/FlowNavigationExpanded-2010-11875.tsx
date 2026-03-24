import svgPaths from "./svg-um3n0dyqty";
import imgAvatar from "figma:asset/f4173fe96f99e9394c6f9af2d032275938bd9008.png";

function Layer() {
  return (
    <div className="absolute inset-[-0.01%_0_0_0]" data-name="Layer 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 139.68 18.3616">
        <g id="Layer 1">
          <path d={svgPaths.p3923b480} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.pa87b200} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3c33dd00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p25210800} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p25438400} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p300a5e80} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p18fd4900} fill="var(--fill-0, white)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-[-0.01%_0_0_0]" data-name="Layer 2">
      <Layer />
    </div>
  );
}

function SaiLogoHorizontalWhite() {
  return (
    <div className="absolute h-[18.36px] left-0 overflow-clip top-[5px] w-[139.678px]" data-name="SAI-logo-horizontal-white 1">
      <Layer1 />
    </div>
  );
}

function LogoSpace() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="logo_space">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="h-[28px] overflow-clip relative shrink-0 w-[141px]" data-name="division_logo">
            <SaiLogoHorizontalWhite />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-center leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">
      <p className="relative shrink-0 whitespace-nowrap">Investigation</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Hub</p>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="header">
      <div className="h-[56px] relative shrink-0 w-full" data-name="navigation_logo_expanded">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
            <LogoSpace />
            <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="menu_collapse">
                <div className="absolute inset-[28.12%_13.54%_28.13%_13.54%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.4997 10.5">
                    <path d={svgPaths.p219771f0} fill="var(--fill-0, white)" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider_on-primary">
        <div className="bg-[#00439c] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <div className="bg-[#002f75] content-stretch flex gap-[8px] h-[40px] items-center px-[16px] relative shrink-0 w-[240px]" data-name="product_name_expanded/Product Selector/Hover">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="menu_waffle">
          <div className="absolute inset-[16.67%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p1fb4a00} fill="var(--fill-0, white)" id="Union" />
            </svg>
          </div>
        </div>
        <Frame />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-down">
          <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
              <path d={svgPaths.p3b7ede00} fill="var(--fill-0, white)" id="Union" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function TopSection() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] isolate items-center relative shrink-0 w-full" data-name="top_section">
      <Header />
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[32px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="search">
            <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6727 11.6727">
                <path d={svgPaths.p19e63680} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#656c78] text-[12px]">Search for...</p>
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-[#001d4f] relative shrink-0 w-full" data-name="content">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center pb-[12px] pt-[8px] px-[12px] relative w-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input_text">
            <Field />
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubItem() {
  return (
    <div className="bg-[#00439c] h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_sub-item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="-translate-y-1/2 absolute bg-[#52b4ff] h-[20px] left-0 rounded-br-[4px] rounded-tr-[4px] top-1/2 w-[4px]" data-name="indicator" />
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="groups">
            <div className="absolute bottom-1/4 left-0 right-0 top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 12">
                <path d={svgPaths.p174c60f0} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Risk</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="dashboard">
            <div className="absolute inset-[12.5%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                <path d={svgPaths.p2a1f9300} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Evidence Board</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem1() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="business_center">
            <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
                <path d={svgPaths.p3a0d0940} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Cases</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem2() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="custom_icon">
            <div className="absolute inset-[12.5%_6.25%_6.25%_12.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
                <g id="Union">
                  <path clipRule="evenodd" d={svgPaths.pf7dd400} fill="var(--fill-0, white)" fillRule="evenodd" />
                  <path d={svgPaths.p426d100} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Subject Details</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem3() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="custom_icon">
            <div className="absolute inset-[12.5%_2.08%_11.67%_2.08%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 18.2">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p2b706400} fill="var(--fill-0, white)" fillRule="evenodd" />
                  <path d={svgPaths.p17ff3a00} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p164f5580} fill="var(--fill-0, white)" />
                  <path d={svgPaths.pc43b900} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p2f5e34c0} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p1f6cb200} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p163c9800} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Relationships</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem4() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="custom_icon">
            <div className="absolute inset-[0_4.17%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 24.0002">
                <path clipRule="evenodd" d={svgPaths.p3e5b7f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Transactions</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem5() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="custom_icon">
            <div className="absolute inset-[8.33%_6.25%_6.25%_8.33%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5 20.5">
                <g id="Union">
                  <path clipRule="evenodd" d={svgPaths.p6b9ca40} fill="var(--fill-0, white)" fillRule="evenodd" />
                  <path d={svgPaths.p35a3e780} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Web Research</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem6() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="folder_open">
            <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
                <path d={svgPaths.p27696500} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Content</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem7() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="custom_icon">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Union">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, white)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Narrative</p>
        </div>
      </div>
    </div>
  );
}

function SidebarItem8() {
  return (
    <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="custom_icon">
            <div className="absolute inset-[12.5%_2.08%_11.67%_2.08%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 18.2">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p2b706400} fill="var(--fill-0, white)" fillRule="evenodd" />
                  <path d={svgPaths.p17ff3a00} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p164f5580} fill="var(--fill-0, white)" />
                  <path d={svgPaths.pc43b900} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p2f5e34c0} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p1f6cb200} fill="var(--fill-0, white)" />
                  <path d={svgPaths.p163c9800} fill="var(--fill-0, white)" />
                </g>
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Event Log</p>
        </div>
      </div>
    </div>
  );
}

function SubItems() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="sub_items">
      <SidebarSubItem />
      <SidebarItem />
      <SidebarItem1 />
      <SidebarItem2 />
      <SidebarItem3 />
      <SidebarItem4 />
      <SidebarItem5 />
      <SidebarItem6 />
      <SidebarItem7 />
      <SidebarItem8 />
    </div>
  );
}

function Items() {
  return (
    <div className="relative shrink-0 w-full" data-name="items">
      <div className="content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[8px] relative w-full">
        <div className="relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
          <div className="flex flex-row items-end size-full">
            <div className="content-stretch flex items-end pb-[4px] pl-[12px] pr-[8px] pt-[13px] relative w-full">
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#8c939f] text-[12px]">Subject Name</p>
            </div>
          </div>
        </div>
        <SubItems />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="footer">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider_on-primary">
        <div className="bg-[#00439c] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <Items />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider_on-primary">
        <div className="bg-[#00439c] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative w-full">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Filter/Select All">
        <Content />
      </div>
      <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="home">
              <div className="absolute inset-[14.58%_8.33%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 17">
                  <path d={svgPaths.p29a86440} id="Vector" stroke="var(--stroke-0, white)" />
                </svg>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Home</p>
          </div>
        </div>
      </div>
      <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="person_search">
              <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
                  <path d={svgPaths.p18bc8180} id="Vector" stroke="var(--stroke-0, white)" />
                </svg>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Investigation Queue</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function MinWith() {
  return <div className="h-[0.001px] shrink-0 w-[12px]" data-name="min_with" />;
}

function Items1() {
  return (
    <div className="relative shrink-0 w-full" data-name="items">
      <div className="content-stretch flex flex-col items-start px-[16px] py-[8px] relative w-full">
        <div className="h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="notifications_none">
                <div className="absolute inset-[9.38%_16.67%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19.5">
                    <path d={svgPaths.p24b67a00} fill="var(--fill-0, white)" id="Vector" />
                  </svg>
                </div>
              </div>
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-white">Notifications</p>
              <div className="bg-[#dc2626] content-stretch flex flex-col h-[20px] items-center justify-center px-[4px] py-[8px] relative rounded-[24px] shrink-0" data-name="notification_badge">
                <div aria-hidden="true" className="absolute border border-[#001d4f] border-solid inset-[-1px] pointer-events-none rounded-[25px]" />
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">2</p>
                <MinWith />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px not-italic relative text-white whitespace-nowrap" data-name="content">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] relative shrink-0 text-[14px]">John Doe</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] relative shrink-0 text-[10px]">johndoe@gmail.com</p>
    </div>
  );
}

function Footer1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="footer">
      <Items1 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider_on-primary">
        <div className="bg-[#00439c] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <div className="h-[56px] relative shrink-0 w-full" data-name="_user_profile_expanded">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
            <div className="relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar} />
              <div className="absolute bg-[#dc2626] right-[-2px] rounded-[12px] size-[12px] top-[-2px]" data-name="notification_badge">
                <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
                <div className="flex flex-col items-center justify-center size-full">
                  <div className="size-full" />
                </div>
              </div>
            </div>
            <Content1 />
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-down">
              <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.40656 5.32775">
                  <path d={svgPaths.p29e59c00} fill="var(--fill-0, white)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FlowNavigationExpanded() {
  return (
    <div className="bg-[#001d4f] content-stretch flex flex-col items-center relative size-full" data-name="Flow Navigation Expanded">
      <TopSection />
      <Frame1 />
      <Footer1 />
    </div>
  );
}