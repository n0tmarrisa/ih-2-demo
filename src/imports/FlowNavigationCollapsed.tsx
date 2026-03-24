import svgPaths from "./svg-781as0ap15";
import imgAvatar from "figma:asset/f4173fe96f99e9394c6f9af2d032275938bd9008.png";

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
          <div className="bg-[#00439c] content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="placeholder">
              <div className="absolute inset-[14.58%_8.33%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 17">
                  <path d={svgPaths.p11aa2f00} fill="var(--fill-0, white)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[6px] shrink-0 size-[40px]" data-name="_sidebar_item_collapsed">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="placeholder">
              <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
                  <g id="Vector">
                    <path d={svgPaths.p312f4100} fill="var(--fill-0, white)" />
                    <path d={svgPaths.p14a46000} fill="var(--fill-0, white)" />
                    <path d={svgPaths.p2099ad80} fill="var(--fill-0, white)" />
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

function Group() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-[#001d4f] content-stretch flex flex-col h-[900px] items-center justify-between left-0 top-0 w-[64px]" data-name="sidebar_navigation_branded">
        <TopSection />
        <Footer />
      </div>
    </div>
  );
}

export default function FlowNavigationCollapsed() {
  return (
    <div className="relative size-full" data-name="Flow Navigation Collapsed">
      <Group />
    </div>
  );
}