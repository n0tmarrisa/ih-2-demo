import svgPaths from "./svg-nz1vnb34h9";
import imgAvatar from "figma:asset/f4173fe96f99e9394c6f9af2d032275938bd9008.png";
import imgAvatar1 from "figma:asset/5745c570278b3f0eecb319f62c521279924509b0.png";
import imgAvatar2 from "figma:asset/8a87d9a350a8da48fa7d684e301797031180f223.png";
import imgAvatar3 from "figma:asset/e73d3f2dd7ffe8ed40d7ddaf92cfd8b6b061a1ed.png";
import imgAvatar4 from "figma:asset/a8f256dffb7b48b69e4c286b107771bb4afd0ebe.png";
import imgAvatar5 from "figma:asset/62b8752202c74bc722402e32654188a28bc9c804.png";

function Layer() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Layer 1">
          <g id="Vector" />
          <path d={svgPaths.p3017ef80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1514ca00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3491c300} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p19cca400} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p1779f0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p337e5180} fill="var(--fill-0, white)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] pt-[8px] relative shrink-0 w-full" data-name="icon">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="menu_waffle">
        <div className="absolute inset-[16.67%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p1fb4a00} fill="var(--fill-0, white)" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ProductName() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[8px] relative shrink-0 w-full" data-name="product_name">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[21px] min-h-px min-w-px not-italic relative text-[14px] text-center text-white">SIH</p>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[3]" data-name="header">
      <div className="content-stretch flex flex-col h-[56px] items-center justify-center relative shrink-0 w-full" data-name="navigation_logo_collapsed">
        <div className="overflow-clip relative shrink-0 size-[40px]" data-name="logo_icon">
          <Layer />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider_on-primary">
        <div className="bg-[#00439c] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <div className="bg-[rgba(0,47,117,0.6)] content-stretch flex flex-col items-center justify-center relative shrink-0 w-[64px]" data-name="product_name_collapsed">
        <Icon />
        <ProductName />
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="items">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center px-[12px] relative w-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="placeholder">
              <div className="absolute inset-[17.71%_13.64%_17.71%_13.54%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.4768 15.5">
                  <path d={svgPaths.p226bb380} fill="var(--fill-0, white)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="support_agent">
              <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
                  <g id="Vector">
                    <path d={svgPaths.p14925380} fill="var(--fill-0, white)" />
                    <path d={svgPaths.p8370870} fill="var(--fill-0, white)" />
                    <path d={svgPaths.p238cd880} fill="var(--fill-0, white)" />
                    <path d={svgPaths.p3f39ce00} fill="var(--fill-0, white)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="content_paste_search">
              <div className="absolute inset-[4.17%_8.33%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 22">
                  <g id="Vector">
                    <path d={svgPaths.p37ae4080} fill="var(--fill-0, white)" />
                    <path d={svgPaths.p3f13cd00} fill="var(--fill-0, white)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TopSection() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] isolate items-center justify-center relative shrink-0 w-full" data-name="top_section">
      <Header />
      <Items />
    </div>
  );
}

function Items1() {
  return (
    <div className="relative shrink-0 w-full" data-name="items">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center justify-center px-[12px] py-[8px] relative w-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="notifications_none">
              <div className="absolute inset-[9.38%_16.67%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19.5">
                  <path d={svgPaths.p24b67a00} fill="var(--fill-0, white)" id="Vector" />
                </svg>
              </div>
            </div>
            <div className="absolute bg-[#dc2626] right-[6px] rounded-[12px] size-[12px] top-[6px]" data-name="notification_badge">
              <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
              <div className="flex flex-col items-center justify-center size-full">
                <div className="size-full" />
              </div>
            </div>
          </div>
        </div>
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
      <Items1 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider_on-primary">
        <div className="bg-[#00439c] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <div className="content-stretch flex flex-col items-center justify-center py-[12px] relative shrink-0 w-[64px]" data-name="_user_profile_collapsed">
        <div className="relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar} />
          <div className="absolute bg-[#dc2626] right-[-2px] rounded-[12px] size-[12px] top-[-2px]" data-name="notification_badge">
            <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="size-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarNavigationBranded() {
  return (
    <div className="absolute bg-[#001d4f] content-stretch flex flex-col h-[900px] items-center justify-between left-0 top-0 w-[64px]" data-name="sidebar_navigation_branded">
      <TopSection />
      <Footer />
    </div>
  );
}

function SidebarItemCollapsed() {
  return (
    <div className="bg-[#00439c] content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="view_comfy_alt">
        <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
            <g id="Vector">
              <path d="M9 3H5V7H9V3Z" fill="var(--fill-0, white)" />
              <path d="M15 3H11V7H15V3Z" fill="var(--fill-0, white)" />
              <path d="M9 9H5V13H9V9Z" fill="var(--fill-0, white)" />
              <path d="M15 9H11V13H15V9Z" fill="var(--fill-0, white)" />
              <path d={svgPaths.p6493a00} fill="var(--fill-0, white)" />
            </g>
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#52b4ff] h-[20px] left-0 rounded-br-[4px] rounded-tr-[4px] top-1/2 w-[4px]" data-name="indicator" />
    </div>
  );
}

function SidebarItemCollapsed1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="mode_comment">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p1e1a9af0} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function SidebarItemCollapsed2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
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
    </div>
  );
}

function SidebarItemCollapsed3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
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
    </div>
  );
}

function Items2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-0 p-[12px] top-[273px] w-[64px]" data-name="items">
      <div aria-hidden="true" className="absolute border-[#00439c] border-b-[0.5px] border-solid border-t-[0.5px] inset-0 pointer-events-none" />
      <div className="relative rounded-[6px] shrink-0 w-full" data-name="_sidebar_item">
        <div className="flex flex-row items-end size-full">
          <div className="content-stretch flex items-end pb-[4px] pl-[12px] pr-[8px] pt-[13px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#8c939f] text-[12px]">KN</p>
          </div>
        </div>
      </div>
      <SidebarItemCollapsed />
      <SidebarItemCollapsed1 />
      <SidebarItemCollapsed2 />
      <SidebarItemCollapsed3 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-0 top-0">
      <SidebarNavigationBranded />
      <Items2 />
    </div>
  );
}

function FlowNavigationCollapsed() {
  return (
    <div className="h-[900px] relative shrink-0 w-[64px]" data-name="Flow Navigation Collapsed">
      <Group1 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#f0f4f8] overflow-clip relative rounded-[4px] size-[32px]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[20px] top-1/2">
        <div className="-scale-y-100 flex-none">
          <div className="overflow-clip relative size-[20px]" data-name="list">
            <div className="absolute inset-[29.17%_12.5%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 8.33333">
                <path d={svgPaths.p119a0000} fill="var(--fill-0, #0074E8)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#656c78] text-[18px] whitespace-nowrap">AML-2025-2891 · Kowalski Layering Network</p>
      <div className="content-stretch flex items-center justify-center relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
          <div className="absolute bottom-[34.56%] left-1/4 right-1/4 top-[34.56%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.41">
              <path d={svgPaths.p180a8a80} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function BreadcrumbMedium() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_breadcrumb_medium">
      <Content />
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="breadcrumb">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[#bac0c7] text-[22px] text-center tracking-[0.44px] w-[16px]">/</p>
      <BreadcrumbMedium />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="title">
      <Breadcrumb />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#656c78] text-[18px] text-left whitespace-nowrap">Audit Trail</p>
      <div className="content-stretch flex items-center justify-center relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
          <div className="absolute bottom-[34.56%] left-1/4 right-1/4 top-[34.56%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.41">
              <path d={svgPaths.p180a8a80} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function BreadcrumbMedium1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_breadcrumb_medium">
      <Content1 />
    </div>
  );
}

function Breadcrumb1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="breadcrumb">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[#bac0c7] text-[22px] text-center tracking-[0.44px] w-[16px]">/</p>
      <BreadcrumbMedium1 />
    </div>
  );
}

function Title1() {
  return (
    <button className="content-stretch cursor-pointer flex gap-[8px] items-center relative shrink-0" data-name="title">
      <Breadcrumb1 />
    </button>
  );
}

function TitleSection() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="title section">
      <Title />
      <Title1 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Frame25 />
        </div>
      </div>
      <TitleSection />
    </div>
  );
}

function Actions() {
  return <div className="content-stretch flex gap-[16px] h-[40px] items-center justify-end shrink-0 w-[335px]" data-name="actions" />;
}

function Core() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="core">
      <Frame26 />
      <Actions />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[1180px] top-[52px] z-[2]">
      <div className="absolute left-[1180px] overflow-clip size-[24px] top-[52px]" data-name="success">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p25adcd00} fill="var(--fill-0, #008933)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[1216px] not-italic text-[#008933] text-[14px] top-[55px] whitespace-nowrap">Audit Ready</p>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[188px]" data-name="label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Year range</p>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[40px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="search">
            <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5914 14.5914">
                <path d={svgPaths.pedcbf00} fill="var(--fill-0, black)" id="Union" />
              </svg>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">
            <p className="leading-[21px]">2024 - 2025</p>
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

function Label1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[188px]" data-name="label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Status</p>
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-white h-[40px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="search">
            <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5914 14.5914">
                <path d={svgPaths.pedcbf00} fill="var(--fill-0, black)" id="Union" />
              </svg>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">
            <p className="leading-[21px]">All</p>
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
    <div className="content-stretch flex items-start relative shrink-0 w-[188px]" data-name="label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Case/Investigation</p>
    </div>
  );
}

function Field2() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[40px] items-center px-[12px] relative rounded-[3px] shrink-0" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="search">
        <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5914 14.5914">
            <path d={svgPaths.pedcbf00} fill="var(--fill-0, black)" id="Union" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">
        <p className="leading-[21px]">25 October 2025 (ID - 3534354)</p>
      </div>
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-down">
        <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.40748 5.32772">
            <path d={svgPaths.p37cd6d70} fill="var(--fill-0, #656C78)" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[188px]" data-name="label">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Investigator (s)</p>
    </div>
  );
}

function Field3() {
  return (
    <div className="bg-white h-[40px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="search">
            <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5914 14.5914">
                <path d={svgPaths.pedcbf00} fill="var(--fill-0, black)" id="Union" />
              </svg>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">
            <p className="leading-[21px]">6 selected</p>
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

function Frame46() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-[575px]">
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[140px]" data-name="dropdown">
        <Label />
        <Field />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[140px]" data-name="dropdown">
        <Label1 />
        <Field1 />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start relative self-stretch shrink-0" data-name="dropdown">
        <Label2 />
        <Field2 />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[140px]" data-name="dropdown">
        <Label3 />
        <Field3 />
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="relative shrink-0 w-full z-[1]">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <Frame46 />
      </div>
    </div>
  );
}

function Optimisation() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative rounded-[12px] shrink-0 w-full" data-name="Optimisation">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[13px]" />
      <Group />
      <Frame32 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] not-italic relative shrink-0 text-[#25282e] text-[18px] whitespace-nowrap">{`Case ID - 3534354 `}</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-px h-[22px] items-start relative shrink-0 w-[623px]" data-name="text">
      <Title2 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex gap-[15px] items-center relative shrink-0">
      <div className="bg-[#656c78] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="access_time">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p37bfb100} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">CLOSED</p>
      </div>
      <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="remove_red_eye">
          <div className="absolute inset-[18.75%_4.17%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 10">
              <path d={svgPaths.p2de2e900} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">HIGH PRIORITY</p>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-up">
        <div className="absolute inset-[36.59%_26.05%_36.45%_26.55%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.3774 6.47049">
            <path d={svgPaths.p22b9d700} fill="var(--fill-0, #656C78)" id="Union" />
          </svg>
        </div>
      </div>
      <Text />
      <Frame40 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame41 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] w-full">{`Investigation into financial discrepancies at coordinated Trade `}</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start leading-[18px] not-italic relative shrink-0 text-[12px] w-[74px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#656c78] w-full">Start Date</p>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#25282e] w-full">Jan 15, 2025</p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[48px]">Alert (1)</p>
      <div className="bg-[#0074e8] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[6px] shrink-0" data-name="tag">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">AML</p>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start leading-[18px] not-italic relative shrink-0 text-[12px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#656c78] w-[94px]">Evidence Items</p>
      <p className="decoration-solid font-['Inter:Semi_Bold',sans-serif] font-semibold min-w-full relative shrink-0 text-[#25282e] underline w-[min-content]">47 documents</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start leading-[18px] not-italic relative shrink-0 text-[12px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#656c78] w-[94px]">Label</p>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold min-w-full relative shrink-0 text-[#25282e] w-[min-content]">Info here</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] w-[115px]">Team Members (6)</p>
      <div className="content-stretch flex items-start pr-[8px] relative shrink-0" data-name="avatar_group">
        <div className="bg-[#0074e8] mr-[-8px] relative rounded-[28px] shrink-0 size-[24px]" data-name="avatar">
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="user">
            <div className="absolute inset-[19.79%_17.71%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.333 9.66707">
                <path d={svgPaths.p3292b400} fill="var(--fill-0, white)" id="Union" />
              </svg>
            </div>
          </div>
          <div className="absolute bg-[#dc2626] right-[-4px] rounded-[12px] size-[12px] top-[-4px]" data-name="notification_badge">
            <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="size-full" />
            </div>
          </div>
        </div>
        <div className="bg-[#1b1e22] mr-[-8px] relative rounded-[28px] shrink-0 size-[24px]" data-name="avatar">
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
          <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-[12px] not-italic text-[12px] text-center text-white top-[3px] whitespace-nowrap">JD</p>
          <div className="absolute bg-[#dc2626] right-[-4px] rounded-[12px] size-[12px] top-[-4px]" data-name="notification_badge">
            <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="size-full" />
            </div>
          </div>
        </div>
        <div className="mr-[-8px] relative rounded-[30px] shrink-0 size-[24px]" data-name="avatar">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar1} />
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
          <div className="absolute bg-[#dc2626] right-[-4px] rounded-[12px] size-[12px] top-[-4px]" data-name="notification_badge">
            <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="size-full" />
            </div>
          </div>
        </div>
        <div className="mr-[-8px] relative rounded-[30px] shrink-0 size-[24px]" data-name="avatar">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar2} />
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
          <div className="absolute bg-[#dc2626] right-[-4px] rounded-[12px] size-[12px] top-[-4px]" data-name="notification_badge">
            <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none rounded-[13px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="size-full" />
            </div>
          </div>
        </div>
        <div className="bg-[#0074e8] mr-[-8px] relative rounded-[28px] shrink-0 size-[24px]" data-name="_avatar_group_more">
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
          <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[calc(50%-0.5px)] not-italic text-[12px] text-center text-white top-[calc(50%-9px)] whitespace-nowrap">+2</p>
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full">
      <Frame36 />
      <div className="flex h-[45px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[45px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 1">
                <line id="Line 1" stroke="var(--stroke-0, #BAC0C7)" strokeLinecap="round" x1="0.5" x2="44.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame37 />
      <div className="flex h-[45px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[45px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 1">
                <line id="Line 1" stroke="var(--stroke-0, #BAC0C7)" strokeLinecap="round" x1="0.5" x2="44.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame38 />
      <div className="flex h-[45px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[45px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 1">
                <line id="Line 1" stroke="var(--stroke-0, #BAC0C7)" strokeLinecap="round" x1="0.5" x2="44.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame43 />
      <div className="flex h-[45px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[45px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 1">
                <line id="Line 1" stroke="var(--stroke-0, #BAC0C7)" strokeLinecap="round" x1="0.5" x2="44.5" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame44 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame39 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[16px] relative w-full">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="success">
            <div className="absolute inset-[8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <path d={svgPaths.p25adcd00} fill="var(--fill-0, #008933)" id="Vector" />
              </svg>
            </div>
          </div>
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[18px] not-italic relative shrink-0 text-[#008933] text-[14px] whitespace-nowrap">Audit Ready</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame18() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col items-start px-[24px] py-[12px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">This investigation meets all regulatory requirements for external examination and audit.</p>
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Frame28 />
        <Frame18 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-white relative rounded-[6px] shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[12px] relative w-full">
        <Frame42 />
        <Frame48 />
        <Frame29 />
      </div>
    </div>
  );
}

function Items3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Activity Timeline</p>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items3 />
    </div>
  );
}

function Items4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="info">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
            <path d={svgPaths.p32f50700} fill="var(--fill-0, #656C78)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Investigator Comparison</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items4 />
    </div>
  );
}

function Items5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Evidence Chain</p>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items5 />
    </div>
  );
}

function Field4() {
  return (
    <div className="bg-[#f0f4f8] h-[40px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="search">
            <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5914 14.5914">
                <path d={svgPaths.p10d4c500} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">Search for...</p>
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center pr-[16px] relative w-full">
          <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative" data-name="tab_view_horizontal">
            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
              <Content3 />
              <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
            </div>
            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
              <Content4 />
              <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full" data-name="indicator">
                <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
              <Content5 />
              <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full" data-name="indicator">
                <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
              </div>
            </div>
            <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative" data-name="indicator">
              <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[188px]" data-name="input_text">
            <Field4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start justify-center p-[16px] relative w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">{`Investigation Timeline & Actions`}</p>
          <Frame19 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[17.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="Icon">
          <path d={svgPaths.p1cac7900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p3db08480} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p1241c300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-gradient-to-r from-[#0074e8] relative rounded-[33554400px] shrink-0 size-[32px] to-[#a933fb]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container3() {
  return <div className="bg-[#e7ecf1] flex-[1_0_0] min-h-px min-w-px w-[1.75px]" data-name="Container" />;
}

function Container1() {
  return (
    <div className="h-[134px] relative shrink-0 w-[35px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] items-center relative size-full">
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#25282e] text-[14px] top-px whitespace-nowrap">Case closed</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#e6f7ff] flex-[1_0_0] h-[26.5px] min-h-px min-w-px relative rounded-[3px]" data-name="Badge">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7px] py-[1.75px] relative size-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">AI Agent - Data Gathering</p>
        </div>
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="h-[27px] relative rounded-[3px] shrink-0 w-[156px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Doe (Supervisor)</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-0 size-[10.5px] top-[5.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g clipPath="url(#clip0_2055_26360)" id="Icon">
          <path d="M5.25 2.625V5.25L7 6.125" id="Vector" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
          <path d={svgPaths.p36d47780} id="Vector_2" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
        </g>
        <defs>
          <clipPath id="clip0_2055_26360">
            <rect fill="white" height="10.5" width="10.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[21px] relative shrink-0 w-[271px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon2 />
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[14px] not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">2025-01-15 14:35:12 UTC</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[26px] relative shrink-0 w-[473px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7px] items-center relative size-full">
        <div className="relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
          <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar3} />
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
          <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
        </div>
        <Badge1 />
        <Text1 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[7px] h-[26.5px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge />
      <Container7 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.5px] h-[57px] items-start left-0 top-0 w-[380.547px]" data-name="Container">
      <Heading />
      <Container6 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[21px] left-0 top-[64px] w-[760.656px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">Customer profile, transaction history, and account details compiled from CRM system</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[21px] relative shrink-0 w-[69.781px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[70px]">IP: System</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[21px] relative shrink-0 w-[137.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[138px]">Location: Automated</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">Show Closing Note</p>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[21px] items-center left-0 top-[92px] w-[616px]" data-name="Container">
      <Text2 />
      <Text3 />
      <Text4 />
      <Text5 />
      <div className="h-[32px] relative rounded-[3px] shrink-0 w-[132px]" data-name="button">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center px-[16px] py-[7px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="visibility">
            <div className="absolute inset-[18.75%_4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 10">
                <path d={svgPaths.pf4d0000} fill="var(--fill-0, #005AC2)" id="Vector" />
              </svg>
            </div>
          </div>
          <Label4 />
        </div>
      </div>
      <Text6 />
    </div>
  );
}

function Container4() {
  return (
    <div className="flex-[1_0_0] h-[134px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container5 />
        <Paragraph />
        <Container8 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[14px] h-[134px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container4 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[17.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="Icon">
          <path d={svgPaths.p1cac7900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p3db08480} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p1241c300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-gradient-to-r from-[#0074e8] relative rounded-[33554400px] shrink-0 size-[32px] to-[#a933fb]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container12() {
  return <div className="bg-[#e7ecf1] flex-[1_0_0] min-h-px min-w-px w-[1.75px]" data-name="Container" />;
}

function Container10() {
  return (
    <div className="h-[134px] relative shrink-0 w-[35px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] items-center relative size-full">
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#25282e] text-[14px] top-px whitespace-nowrap">Data Retrieved</p>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#e6f7ff] flex-[1_0_0] h-[26.5px] min-h-px min-w-px relative rounded-[3px]" data-name="Badge">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7px] py-[1.75px] relative size-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">AI Agent - Data Gathering</p>
        </div>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-0 size-[10.5px] top-[5.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g clipPath="url(#clip0_2055_26360)" id="Icon">
          <path d="M5.25 2.625V5.25L7 6.125" id="Vector" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
          <path d={svgPaths.p36d47780} id="Vector_2" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
        </g>
        <defs>
          <clipPath id="clip0_2055_26360">
            <rect fill="white" height="10.5" width="10.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[21px] relative shrink-0 w-[186.578px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon4 />
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[14px] not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">2025-01-15 14:32:48 UTC</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[7px] h-[26.5px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge2 />
      <Text7 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.5px] h-[57px] items-start left-0 top-0 w-[380.547px]" data-name="Container">
      <Heading1 />
      <Container15 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[21px] left-0 top-[64px] w-[760.656px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">Customer profile, transaction history, and account details compiled from CRM system</p>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[21px] relative shrink-0 w-[69.781px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[70px]">IP: System</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute h-[21px] left-[151.34px] top-0 w-[7.875px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">Hide attachments (3 files)</p>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[21px] relative shrink-0 w-[137.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[138px]">Location: Automated</p>
        <Text11 />
        <div className="absolute content-stretch flex gap-[4px] h-[32px] items-center justify-center left-[172.34px] px-[16px] py-[7px] rounded-[3px] top-[-5.5px] w-[175px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="visibility_off">
            <div className="absolute inset-[10.1%_4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 12.7667">
                <path d={svgPaths.p38d35c80} fill="var(--fill-0, #005AC2)" id="Vector" />
              </svg>
            </div>
          </div>
          <Label5 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[21px] items-center left-0 top-[92px] w-[760.656px]" data-name="Container">
      <Text8 />
      <Text9 />
      <Text10 />
    </div>
  );
}

function Container13() {
  return (
    <div className="flex-[1_0_0] h-[134px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container14 />
        <Paragraph1 />
        <Container16 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[14px] h-[134px] items-start relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <Container13 />
    </div>
  );
}

function Cell9() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] whitespace-nowrap">Passport copy</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] whitespace-nowrap">6 months statement</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[14px] whitespace-nowrap">Nominee details</p>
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
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[151px]" data-name="Column - 02">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Attachments</p>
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
      <Cell4 />
      <Cell5 />
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Identity proof</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Bank statement</p>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Identity proof</p>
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
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[110px]" data-name="Column - 04">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Type</p>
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
      <Cell6 />
      <Cell7 />
    </div>
  );
}

function Cell3() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell - 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="pointer-events-none relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
              <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgAvatar4} />
              <div aria-hidden="true" className="absolute border border-solid border-white inset-0 rounded-[30px]" />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Leopoldo Boutique (me)</p>
          </div>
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
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="bg-[#d0d7de] relative rounded-[28px] shrink-0 size-[32px]" data-name="avatar">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="AI_filled">
                <div className="absolute inset-[4.17%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.333 18.333">
                    <path d={svgPaths.p136cb000} fill="var(--fill-0, #1B1E22)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Agent</p>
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
    <div className="bg-white content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell - 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="pointer-events-none relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
              <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgAvatar5} />
              <div aria-hidden="true" className="absolute border border-solid border-white inset-0 rounded-[30px]" />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Alday Banamex</p>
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
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[229px]" data-name="Column - 14">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Added by</p>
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
      <Cell3 />
      <Cell1 />
      <Cell2 />
    </div>
  );
}

function Cell10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">
              {`The passport is `}
              <br aria-hidden="true" />
              expired
            </p>
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 w-[20px]" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Statement shows transactions with ..</p>
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 w-[20px]" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full whitespace-pre-wrap">
        {`To be also `}
        <br aria-hidden="true" />
        investigated ...
      </p>
    </div>
  );
}

function Cell12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Cell25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 25">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">228 Webster, Palo Alto, CA 94301, United States</p>
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 w-[20px]" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">6391 Elgin St. Celina, Delaware 10299</p>
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame1 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">8502 Preston Rd. Inglewood, Maine 98380</p>
    </div>
  );
}

function Cell14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame2 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">3891 Ranchview Dr. Richardson, California 62639</p>
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 11">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame3 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">3517 W. Gray St. Utica, Pennsylvania 57867</p>
    </div>
  );
}

function Cell16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 12">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame4 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">4140 Parker Rd. Allentown, New Mexico 31134</p>
    </div>
  );
}

function Cell17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 13">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame5 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">3891 Ranchview Dr. Richardson, California 62639</p>
    </div>
  );
}

function Cell18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 14">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame6 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">{`2972 Westheimer Rd. Santa Ana, Illinois 85486 `}</p>
    </div>
  );
}

function Cell19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 15">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame7 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">2118 Thornridge Cir. Syracuse, Connecticut 35624</p>
    </div>
  );
}

function Cell20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 17">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame8 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">8502 Preston Rd. Inglewood, Maine 98380</p>
    </div>
  );
}

function Cell21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 18">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame9 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">2464 Royal Ln. Mesa, New Jersey 45463</p>
    </div>
  );
}

function Cell22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 19">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame10 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">2464 Royal Ln. Mesa, New Jersey 45463</p>
    </div>
  );
}

function Cell23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 20">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame11 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">8502 Preston Rd. Inglewood, Maine 98380</p>
    </div>
  );
}

function Cell24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 21">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame12 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">2715 Ash Dr. San Jose, South Dakota 83475</p>
    </div>
  );
}

function Cell26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 22">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame13 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">2464 Royal Ln. Mesa, New Jersey 45463</p>
    </div>
  );
}

function Cell27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 23">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame14 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Frame15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">4517 Washington Ave. Manchester, Kentucky 39495</p>
    </div>
  );
}

function Cell28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 24">
      <div className="relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame15 />
            <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="button">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p29a5000} fill="var(--fill-0, #0074E8)" id="Vector" />
                  </svg>
                </div>
              </div>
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

function Column2() {
  return (
    <div className="content-stretch flex flex-col h-[220px] items-start overflow-clip relative shrink-0 w-[230px]" data-name="Column - 05">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Notes</p>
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
      <Cell25 />
      <Cell13 />
      <Cell14 />
      <Cell15 />
      <Cell16 />
      <Cell17 />
      <Cell18 />
      <Cell19 />
      <Cell20 />
      <Cell21 />
      <Cell22 />
      <Cell23 />
      <Cell24 />
      <Cell26 />
      <Cell27 />
      <Cell28 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[141px]">
      <div className="absolute bg-[#e6f7ff] content-stretch flex gap-[8px] h-[40px] items-center left-0 px-[12px] py-[8px] top-0" data-name="_table_header_item">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Added on</p>
        <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="sort_ascending">
          <div className="absolute inset-[17.71%_13.55%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5807 12.917">
              <path d={svgPaths.p232a5e00} fill="var(--fill-0, #005AC2)" id="Union" />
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
      <div className="absolute bottom-1/4 left-[65.25%] overflow-clip right-[20.57%] top-1/4" data-name="Sorting_multiple">
        <Frame16 />
        <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
          <div className="-rotate-90 flex-none h-[6px] w-[12px]">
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

function Cell() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">27/03/2023</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="timer">
              <div className="absolute inset-[6.25%_12.5%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 17.5">
                  <g id="Vector">
                    <path d="M10 0H5V1.66667H10V0Z" fill="var(--fill-0, #DC2626)" />
                    <path d={svgPaths.pcf93e80} fill="var(--fill-0, #DC2626)" />
                  </g>
                </svg>
              </div>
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

function Cell29() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="cell 2">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">27/03/2023</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="timer">
              <div className="absolute inset-[6.25%_12.5%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 17.5">
                  <g id="Vector">
                    <path d="M10 0H5V1.66667H10V0Z" fill="var(--fill-0, #DC2626)" />
                    <path d={svgPaths.pcf93e80} fill="var(--fill-0, #DC2626)" />
                  </g>
                </svg>
              </div>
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

function Cell30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 11">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 12">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 13">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 14">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 15">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 16">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 17">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 18">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 19">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 20">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 21">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 22">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 23">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">31/03/2023</p>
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
    <div className="content-stretch flex flex-col h-[220px] items-start overflow-clip relative shrink-0 w-[138px]" data-name="Column - 06">
      <Frame17 />
      <Cell />
      <Cell29 />
      <Cell30 />
      <Cell31 />
      <Cell32 />
      <Cell33 />
      <Cell34 />
      <Cell35 />
      <Cell36 />
      <Cell37 />
      <Cell38 />
      <Cell39 />
      <Cell40 />
      <Cell41 />
      <Cell42 />
      <Cell43 />
      <Cell44 />
      <Cell45 />
      <Cell46 />
      <Cell47 />
    </div>
  );
}

function Cell48() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[11px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">NA</p>
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
                <div className="absolute inset-[12.5%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                    <path d={svgPaths.p688dcc0} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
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

function Cell49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">NA</p>
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
                <div className="absolute inset-[12.5%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                    <path d={svgPaths.p688dcc0} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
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

function Cell50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">NA</p>
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
                <div className="absolute inset-[12.5%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                    <path d={svgPaths.p688dcc0} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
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

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[142px]" data-name="Column - 09">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Organisation Unit</p>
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
      <Cell48 />
      <Cell49 />
      <Cell50 />
    </div>
  );
}

function Cell51() {
  return (
    <div className="content-stretch flex flex-col h-[59px] items-start relative shrink-0 w-[170px]" data-name="Cell 01">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Company Director</p>
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
                <div className="absolute inset-[12.5%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                    <path d={svgPaths.p688dcc0} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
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

function Cell52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[170px]" data-name="Cell 4">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Banking</p>
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
                <div className="absolute inset-[12.5%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                    <path d={svgPaths.p688dcc0} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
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

function Cell53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[170px]" data-name="Cell 5">
      <div className="h-[58px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Education</p>
            <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="info">
                <div className="absolute inset-[12.5%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9999 17.9999">
                    <path d={svgPaths.p688dcc0} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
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

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-name="Column - 10">
      <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center px-[12px] py-[8px] relative shrink-0 w-[170px]" data-name="_table_header_item">
        <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Primary Activity/Occupation</p>
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
          <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
              <path d={svgPaths.pfd7ae00} fill="var(--fill-0, #656C78)" id="Union" />
            </svg>
          </div>
        </div>
      </div>
      <Cell51 />
      <Cell52 />
      <Cell53 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex h-[1027px] items-start overflow-clip relative shrink-0 w-[840px]">
      <Column />
      <Column1 />
      <Column6 />
      <Column2 />
      <Column3 />
      <Column4 />
      <Column5 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col h-[232px] items-start px-[16px] relative shrink-0 w-[856px]">
      <Frame20 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[17.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="Icon">
          <path d={svgPaths.p1cac7900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p3db08480} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p1241c300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
        </g>
      </svg>
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-gradient-to-r from-[#0074e8] relative rounded-[33554400px] shrink-0 size-[32px] to-[#a933fb]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Container20() {
  return <div className="bg-[#e7ecf1] flex-[1_0_0] min-h-px min-w-px w-[1.75px]" data-name="Container" />;
}

function Container18() {
  return (
    <div className="h-[134px] relative shrink-0 w-[35px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] items-center relative size-full">
        <Container19 />
        <Container20 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#25282e] text-[14px] top-px whitespace-nowrap">Adverse Media Search</p>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-[#e6f7ff] h-[26.5px] relative rounded-[3px] shrink-0 w-[181.656px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[7px] py-[1.75px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">AI Agent - Web Research</p>
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="absolute left-0 size-[10.5px] top-[5.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g clipPath="url(#clip0_2055_26360)" id="Icon">
          <path d="M5.25 2.625V5.25L7 6.125" id="Vector" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
          <path d={svgPaths.p36d47780} id="Vector_2" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
        </g>
        <defs>
          <clipPath id="clip0_2055_26360">
            <rect fill="white" height="10.5" width="10.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon6 />
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[14px] not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">2025-01-15 14:33:02 UTC</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[7px] h-[26.5px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge3 />
      <Text12 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.5px] h-[57px] items-start left-0 top-0 w-[375.281px]" data-name="Container">
      <Heading2 />
      <Container23 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[21px] left-0 top-[64px] w-[760.656px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">Searched 15 sources. Found 3 news articles mentioning entity</p>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[21px] relative shrink-0 w-[69.781px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[70px]">IP: System</p>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute h-[21px] left-[146.34px] top-[-2px] w-[7.875px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">Show attachments (5 files)</p>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[21px] relative shrink-0 w-[137.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[138px]">Location: Automated</p>
        <Text16 />
        <div className="absolute content-stretch flex gap-[4px] h-[32px] items-center justify-center left-[168.22px] px-[16px] py-[7px] rounded-[3px] top-[-7.5px] w-[175px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="visibility">
            <div className="absolute inset-[18.75%_4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 10">
                <path d={svgPaths.pf4d0000} fill="var(--fill-0, #005AC2)" id="Vector" />
              </svg>
            </div>
          </div>
          <Label6 />
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[21px] items-center left-0 top-[92px] w-[760.656px]" data-name="Container">
      <Text13 />
      <Text14 />
      <Text15 />
    </div>
  );
}

function Container21() {
  return (
    <div className="flex-[1_0_0] h-[134px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container22 />
        <Paragraph2 />
        <Container24 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[14px] h-[134px] items-start relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Container21 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[17.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="Icon">
          <path d={svgPaths.pc11e590} id="Vector" stroke="var(--stroke-0, #0074E8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p1bcfabf0} id="Vector_2" stroke="var(--stroke-0, #0074E8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
        </g>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-[#a8dfff] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Container28() {
  return <div className="bg-[#e7ecf1] flex-[1_0_0] min-h-px min-w-px w-[1.75px]" data-name="Container" />;
}

function Container26() {
  return (
    <div className="h-[134px] relative shrink-0 w-[35px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] items-center relative size-full">
        <Container27 />
        <Container28 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#25282e] text-[14px] top-px whitespace-nowrap">Evidence Reviewed</p>
    </div>
  );
}

function Badge4() {
  return (
    <div className="h-[27px] relative rounded-[3px] shrink-0 w-[188px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Doe (L3 Investigator)</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-0 size-[10.5px] top-[5.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g clipPath="url(#clip0_2055_26360)" id="Icon">
          <path d="M5.25 2.625V5.25L7 6.125" id="Vector" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
          <path d={svgPaths.p36d47780} id="Vector_2" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
        </g>
        <defs>
          <clipPath id="clip0_2055_26360">
            <rect fill="white" height="10.5" width="10.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[21px] relative shrink-0 w-[271px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon8 />
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[14px] not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">2025-01-15 14:35:12 UTC</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[7px] h-[26px] items-center relative shrink-0 w-[473px]" data-name="Container">
      <div className="relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar4} />
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
      </div>
      <Badge4 />
      <Text17 />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.5px] h-[57px] items-start left-0 top-0 w-[454px]" data-name="Container">
      <Heading3 />
      <Container31 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[21px] left-0 top-[64px] w-[760.656px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">Reviewed AI-compiled evidence package and transaction analysis</p>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[21px] relative shrink-0 w-[100.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[101px]">IP: 192.168.1.45</p>
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute h-[21px] left-[171.92px] top-0 w-[7.875px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[12px] whitespace-nowrap">Show attachments (5 files)</p>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[21px] relative shrink-0 w-[164.766px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[165px]">Location: New York, USA</p>
        <Text21 />
        <div className="absolute content-stretch flex gap-[4px] h-[32px] items-center justify-center left-[193.8px] px-[16px] py-[7px] rounded-[3px] top-[-5.5px] w-[175px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="visibility">
            <div className="absolute inset-[18.75%_4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 10">
                <path d={svgPaths.pf4d0000} fill="var(--fill-0, #005AC2)" id="Vector" />
              </svg>
            </div>
          </div>
          <Label7 />
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[21px] items-center left-0 top-[92px] w-[760.656px]" data-name="Container">
      <Text18 />
      <Text19 />
      <Text20 />
    </div>
  );
}

function Container29() {
  return (
    <div className="flex-[1_0_0] h-[134px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container30 />
        <Paragraph3 />
        <Container32 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[14px] h-[134px] items-start relative shrink-0 w-full" data-name="Container">
      <Container26 />
      <Container29 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[17.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="Icon">
          <path d={svgPaths.pc11e590} id="Vector" stroke="var(--stroke-0, #E87900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p1bcfabf0} id="Vector_2" stroke="var(--stroke-0, #E87900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
        </g>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-[#ffd9b0] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Container36() {
  return <div className="bg-[#d0d7de] flex-[1_0_0] min-h-px min-w-px w-[1.75px]" data-name="Container" />;
}

function Container34() {
  return (
    <div className="h-[134px] relative shrink-0 w-[35px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] items-center relative size-full">
        <Container35 />
        <Container36 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[27px] left-0 not-italic text-[#25282e] text-[18px] top-px whitespace-nowrap">Network Analysis Started</p>
    </div>
  );
}

function Badge5() {
  return (
    <div className="h-[26px] relative rounded-[3px] shrink-0 w-[178px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Sarah Chen (L2 Analyst)</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-0 size-[10.5px] top-[5.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g clipPath="url(#clip0_2055_26360)" id="Icon">
          <path d="M5.25 2.625V5.25L7 6.125" id="Vector" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
          <path d={svgPaths.p36d47780} id="Vector_2" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
        </g>
        <defs>
          <clipPath id="clip0_2055_26360">
            <rect fill="white" height="10.5" width="10.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[21px] relative shrink-0 w-[186.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon10 />
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[14px] not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">2025-01-15 14:42:33 UTC</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex gap-[7px] h-[26.5px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar4} />
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
      </div>
      <Badge5 />
      <Text22 />
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.5px] h-[57px] items-start left-0 top-0 w-[447px]" data-name="Container">
      <Heading4 />
      <Container39 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[21px] left-0 top-[64px] w-[760.656px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">Initiated graph analytics on entity relationships across 23 entities</p>
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[21px] relative shrink-0 w-[99.75px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[100px]">IP: 192.168.1.89</p>
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[21px] relative shrink-0 w-[141.734px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[142px]">Location: London, UK</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[21px] items-center left-0 top-[92px] w-[760.656px]" data-name="Container">
      <Text23 />
      <Text24 />
      <Text25 />
    </div>
  );
}

function Container37() {
  return (
    <div className="flex-[1_0_0] h-[134px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container38 />
        <Paragraph4 />
        <Container40 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[14px] h-[134px] items-start relative shrink-0 w-full" data-name="Container">
      <Container34 />
      <Container37 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[17.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="Icon">
          <path d={svgPaths.pc11e590} id="Vector" stroke="var(--stroke-0, #0074E8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
          <path d={svgPaths.p1bcfabf0} id="Vector_2" stroke="var(--stroke-0, #0074E8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45833" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-[#a8dfff] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Container44() {
  return <div className="bg-[#e7ecf1] flex-[1_0_0] min-h-px min-w-px w-[1.75px]" data-name="Container" />;
}

function Container42() {
  return (
    <div className="h-[134px] relative shrink-0 w-[35px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7px] items-center relative size-full">
        <Container43 />
        <Container44 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#25282e] text-[14px] top-px whitespace-nowrap">Case Opened</p>
    </div>
  );
}

function Badge6() {
  return (
    <div className="h-[26.5px] relative rounded-[3px] shrink-0 w-[162.375px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Doe (L2 Analyst)</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[3px]" />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-0 size-[10.5px] top-[5.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g clipPath="url(#clip0_2055_26360)" id="Icon">
          <path d="M5.25 2.625V5.25L7 6.125" id="Vector" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
          <path d={svgPaths.p36d47780} id="Vector_2" stroke="var(--stroke-0, #656C78)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.875" />
        </g>
        <defs>
          <clipPath id="clip0_2055_26360">
            <rect fill="white" height="10.5" width="10.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text26() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon12 />
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[14px] not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">2025-01-15 14:32:45 UTC</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex gap-[7px] h-[27px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="relative rounded-[30px] shrink-0 size-[32px]" data-name="avatar">
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar4} />
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
      </div>
      <Badge6 />
      <Text26 />
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.5px] h-[57px] items-start left-0 top-0 w-[421px]" data-name="Container">
      <Heading5 />
      <Container47 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[21px] leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-[64px] w-[760.656px] whitespace-nowrap" data-name="Paragraph">
      <p className="absolute left-0 top-0">Alert AML-2025-0847 escalated from L1 to L2 investigation</p>
      <p className="absolute left-[410px] top-0">2 Evidences attached</p>
      <p className="absolute left-[397px] top-0">•</p>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[21px] relative shrink-0 w-[100.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[101px]">IP: 192.168.1.45</p>
      </div>
    </div>
  );
}

function Text28() {
  return (
    <div className="h-[21px] relative shrink-0 w-[7.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[21px] relative shrink-0 w-[164.766px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#656c78] text-[14px] top-0 w-[165px]">Location: New York, USA</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[21px] items-center left-0 top-[92px] w-[760.656px]" data-name="Container">
      <Text27 />
      <Text28 />
      <Text29 />
    </div>
  );
}

function Container45() {
  return (
    <div className="flex-[1_0_0] h-[134px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container46 />
        <Paragraph5 />
        <Container48 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex gap-[14px] h-[134px] items-start relative shrink-0 w-full" data-name="Container">
      <Container42 />
      <Container45 />
    </div>
  );
}

function AuditTrail() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] h-[380px] items-center relative shrink-0 w-full" data-name="AuditTrail">
      <Container />
      <Container9 />
      <Frame21 />
      <Container17 />
      <Container25 />
      <Container33 />
      <Container41 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col h-[1214px] items-start overflow-x-clip overflow-y-auto p-[24px] relative shrink-0 w-[904px]">
      <AuditTrail />
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-white h-[1255px] relative rounded-[12px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Frame30 />
        <Frame31 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-[1528px] items-start justify-center min-h-px min-w-px relative z-[2]">
      <Frame45 />
      <Frame27 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="AI">
        <div className="absolute inset-[4.17%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
            <path d={svgPaths.p3ed94500} fill="url(#paint0_linear_2055_26392)" id="Vector" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2055_26392" x1="0" x2="22" y1="0" y2="22">
                <stop stopColor="#0074E8" />
                <stop offset="1" stopColor="#A933FB" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">AI Insights</p>
    </div>
  );
}

function SmallNode() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-full" data-name="Small Node" style={{ backgroundImage: "linear-gradient(131.262deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#25282e] text-[0px] text-[14px] w-full whitespace-pre-wrap">
            <p className="mb-0">
              <span className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] not-italic">High Priority Case:</span>
              <span className="leading-[21px]">{` Customer Michael Chen shows repeated large cash deposits totaling $311,000 over the past 90 days.`}</span>
            </p>
            <p className="leading-[21px] mb-0">&nbsp;</p>
            <p className="mb-0">
              <span className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] not-italic">Pattern Observed:</span>
              <span className="leading-[21px]">{` Cash deposits on Oct 12, Oct 25, and Nov 3 exceed normal monthly activity and are inconsistent with declared salary range.`}</span>
            </p>
            <p className="leading-[21px] mb-0">&nbsp;</p>
            <p className="mb-0">
              <span className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] not-italic">Adverse Media:</span>
              <span className="leading-[21px]">{` Related medium-risk news mention of securities investigation (Oct 15, 2025).`}</span>
            </p>
            <p className="leading-[21px] mb-0">&nbsp;</p>
            <p>
              <span className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] not-italic">Trail summary:</span>
              <span className="leading-[21px]">{` Jona Simons (L1) moved it to L2 after 20 days with 14 attachments. L2 and L3 took 3 and 6 days respectively before escalating to supervisor.`}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[6px] shrink-0 w-full">
      <SmallNode />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame23 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Frame24 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-[17px] w-[318px]">
      <Frame33 />
      <Frame35 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
      <Frame47 />
    </div>
  );
}

function PlaceContent() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="place content">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[12px] relative size-full">
          <Frame22 />
        </div>
      </div>
    </div>
  );
}

function Field5() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">
            <p className="leading-[21px]">Start by asking your queries</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="send">
            <div className="absolute inset-[13.54%_13.55%_13.63%_13.44%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.604 14.568">
                <path d={svgPaths.pa570480} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiCopilotExploration() {
  return (
    <div className="content-stretch flex flex-col h-[897px] items-start overflow-clip relative shrink-0 w-[342px]" data-name="_AI_copilot_exploration" style={{ backgroundImage: "linear-gradient(101.032deg, rgb(204, 227, 252) 0%, rgb(247, 243, 250) 52.877%, rgb(255, 251, 248) 100%)" }}>
      <div className="bg-white relative shrink-0 w-full" data-name="copilot_header">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative w-full">
            <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-right">
                <div className="absolute inset-[26.12%_38.54%_26.04%_34.38%]" data-name="Union">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.49902 11.4816">
                    <path d={svgPaths.p19f4be00} fill="var(--fill-0, #656C78)" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] min-h-px min-w-px not-italic relative text-[#25282e] text-[18px]">AI Copilot</p>
            <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="settings">
                <div className="absolute inset-[8.33%_9.47%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4542 20">
                    <path d={svgPaths.p306d88f0} fill="var(--fill-0, #656C78)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="open_in_full">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p147e65f2} fill="var(--fill-0, #656C78)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <PlaceContent />
      <div className="bg-white relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-name="user_text_input">
        <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input_text">
            <Field5 />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[-171px] content-stretch flex items-start left-0 top-[171px]" data-name="divider">
        <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="surface" />
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <AiCopilotExploration />
    </div>
  );
}

function AuditReady() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[342px] z-[1]" data-name="Audit ready">
      <Frame49 />
    </div>
  );
}

function Content2() {
  return (
    <div className="h-[2754px] relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] isolate items-start justify-center p-[24px] relative size-full">
          <Frame34 />
          <AuditReady />
        </div>
      </div>
    </div>
  );
}

function ContentWrapper() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[1329px]" data-name="Content Wrapper">
      <div className="bg-white content-stretch flex flex-col h-[56px] items-start justify-center px-[24px] py-[8px] relative shrink-0 w-[1376px]" data-name="SAR Drop Down">
        <Core />
      </div>
      <Optimisation />
      <Content2 />
    </div>
  );
}

function TopSection1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-name="Top Section">
      <div className="content-stretch flex items-start relative shrink-0" data-name="Explorer Tool">
        <div className="bg-gradient-to-r content-stretch flex from-[#0074e8] items-center justify-center p-[8px] relative rounded-[3px] shrink-0 size-[40px] to-[#a933fb]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="AI">
            <div className="absolute inset-[29.17%_29.17%_4.17%_4.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p31782000} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[4.17%_4.17%_54.17%_54.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path d={svgPaths.p1705e200} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-start relative shrink-0" data-name="Explorer Tool">
        <div className="content-stretch flex items-center justify-center p-[8px] relative rounded-[3px] shrink-0 size-[40px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="history">
            <div className="absolute inset-[15.13%_14.57%_15.12%_14.58%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.002 16.7422">
                <path d={svgPaths.p28054580} fill="url(#paint0_linear_2055_26439)" id="Union" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2055_26439" x1="6.33379e-08" x2="17.0021" y1="8.37107" y2="8.37107">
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
  );
}

function MiddleSection() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-name="Middle Section">
      <div className="content-stretch flex items-start relative shrink-0" data-name="Explorer Tool">
        <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[4px] shrink-0 size-[40px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="plus">
            <div className="absolute inset-[17.71%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5 15.5">
                <path d={svgPaths.p3143c300} fill="var(--fill-0, #005AC2)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-start relative shrink-0" data-name="Explorer Tool">
        <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[4px] shrink-0 size-[40px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Style=Outlined">
            <div className="absolute inset-[20.83%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 14">
                <path d={svgPaths.p35d810c0} fill="var(--fill-0, #656C78)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-start relative shrink-0" data-name="Explorer Tool">
        <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[4px] shrink-0 size-[40px]" data-name="button">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="cog">
            <div className="absolute inset-[13.54%_13.54%_13.54%_13.58%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.4902 17.5">
                <path d={svgPaths.p17c89780} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InvestigationDetailsAudit() {
  return (
    <div className="bg-[#f0f4f8] content-stretch flex items-start relative size-full" data-name="Investigation Details / Audit">
      <FlowNavigationCollapsed />
      <ContentWrapper />
      <div className="absolute bg-white content-stretch flex flex-col gap-[6px] h-[844px] items-start left-[1400px] top-[56px]" data-name="Toolbar">
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-l border-solid inset-0 pointer-events-none" />
        <TopSection1 />
        <div className="h-0 relative shrink-0 w-full" data-name="Divider">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 1">
              <line id="Divider" stroke="var(--stroke-0, #E7ECF1)" x2="40" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <MiddleSection />
        <div className="h-0 relative shrink-0 w-full" data-name="Divider">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 1">
              <line id="Divider" stroke="var(--stroke-0, #E7ECF1)" x2="40" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}