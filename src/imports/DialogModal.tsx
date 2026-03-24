import svgPaths from "./svg-nbhvkoiu2e";
import imgAvatar from "figma:asset/fb0f1739677fc93d6a26f01cd7fea2c134213f1b.png";

function Title() {
  return (
    <div className="content-stretch flex gap-[16px] h-[32px] items-center relative shrink-0 w-full" data-name="title">
      <div className="flex flex-[1_0_0] flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#25282e] text-[18px]">
        <p className="leading-[22px]">Notifications</p>
      </div>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="close">
          <div className="absolute bottom-[27.42%] left-1/4 right-[27.42%] top-1/4" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.4181 11.4181">
              <path d={svgPaths.p23419100} fill="var(--fill-0, #656C78)" id="Union" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="content">
      <Title />
    </div>
  );
}

function Content() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-[16px] pt-[24px] px-[24px] relative w-full">
          <Content1 />
          <div className="absolute content-stretch flex items-center justify-center p-[4px] right-[24px] rounded-[3px] top-[24px]" data-name="interactive_icon">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="close">
              <div className="absolute bottom-[27.42%] left-1/4 right-[27.42%] top-1/4" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.4181 11.4181">
                  <path d={svgPaths.p23419100} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">All</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items />
    </div>
  );
}

function Items1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Alerts</p>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items1 />
    </div>
  );
}

function Items2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Watchlists</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items2 />
    </div>
  );
}

function Items3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Collaboration</p>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items3 />
    </div>
  );
}

function Items4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Archive</p>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items4 />
    </div>
  );
}

function DialogHeader() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="_dialog_header">
      <Content />
      <div className="bg-white content-stretch flex items-end relative shrink-0 w-full" data-name="tab_view_horizontal">
        <div className="flex flex-row items-end self-stretch">
          <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="_margin_horizontal">
            <div className="flex-[1_0_0] min-h-px min-w-px w-[24px]" data-name="indicator" />
            <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-[24px]" data-name="indicator" />
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content2 />
          <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content3 />
          <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content4 />
          <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content5 />
          <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content6 />
          <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px" data-name="indicator" />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative rounded-[26px] shrink-0 size-[48px]" data-name="avatar">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[26px] size-full" src={imgAvatar} />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[18px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Elizabeth Smith shared Category Promo Opportunity board with you</p>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[41.67%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
              <path d={svgPaths.p969b280} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <Frame />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full">10m ago</p>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Open Board</p>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Archive</p>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label1 />
      </div>
    </div>
  );
}

function Structure1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative" data-name="structure">
      <Text />
      <Actions />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="content">
      <Structure1 />
    </div>
  );
}

function Structure() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="structure">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <Avatar />
          <Content8 />
          <div className="absolute left-[24px] size-[12px] top-[16px]">
            <div className="absolute inset-[-16.67%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <circle cx="8" cy="8" fill="var(--fill-0, #DC2626)" id="Ellipse 5" r="7" stroke="var(--stroke-0, white)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toast() {
  return (
    <div className="bg-white content-stretch flex h-[141px] items-center overflow-clip relative shrink-0 w-full" data-name="toast">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Structure />
      </div>
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Layer 1">
          <g id="Vector" />
          <path d={svgPaths.p2760d700} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p3205cf00} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.p15754840} fill="var(--fill-0, black)" id="Vector_4" />
          <path d={svgPaths.p5e46800} fill="var(--fill-0, black)" id="Vector_5" />
          <path d={svgPaths.p311b3d40} fill="var(--fill-0, black)" id="Vector_6" />
          <path d={svgPaths.pcdab00} fill="var(--fill-0, black)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="icon">
      <div className="absolute left-0 size-[48px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="var(--fill-0, #E6F7FF)" id="Ellipse 4" r="24" />
        </svg>
      </div>
      <div className="absolute left-[8px] overflow-clip size-[32px] top-[8px]" data-name="logo_icon">
        <Layer />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[18px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Freight Costs are higher than the threshold you set over the past 2 days</p>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[41.67%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
              <path d={svgPaths.p969b280} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <Frame1 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full">2h ago</p>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review</p>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Archive</p>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label2 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label3 />
      </div>
    </div>
  );
}

function Structure3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative" data-name="structure">
      <Text1 />
      <Actions1 />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="content">
      <Structure3 />
    </div>
  );
}

function Structure2() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="structure">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <Icon />
          <Content9 />
        </div>
      </div>
    </div>
  );
}

function Toast1() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="toast">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Structure2 />
      </div>
      <div className="absolute left-[24px] size-[12px] top-[16px]">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <circle cx="8" cy="8" fill="var(--fill-0, #DC2626)" id="Ellipse 5" r="7" stroke="var(--stroke-0, white)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="relative rounded-[26px] shrink-0 size-[48px]" data-name="avatar">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[26px] size-full" src={imgAvatar} />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[18px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Elizabeth Smith shared Category Promo Opportunity board with you</p>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[41.67%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
              <path d={svgPaths.p969b280} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <Frame2 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full">10m ago</p>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Open Board</p>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Archive</p>
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label4 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label5 />
      </div>
    </div>
  );
}

function Structure5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative" data-name="structure">
      <Text2 />
      <Actions2 />
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="content">
      <Structure5 />
    </div>
  );
}

function Structure4() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="structure">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <Avatar1 />
          <Content10 />
        </div>
      </div>
    </div>
  );
}

function Toast2() {
  return (
    <div className="bg-white content-stretch flex h-[141px] items-center overflow-clip relative shrink-0 w-full" data-name="toast">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Structure4 />
      </div>
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Layer 1">
          <g id="Vector" />
          <path d={svgPaths.p2760d700} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p3205cf00} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.p15754840} fill="var(--fill-0, black)" id="Vector_4" />
          <path d={svgPaths.p5e46800} fill="var(--fill-0, black)" id="Vector_5" />
          <path d={svgPaths.p311b3d40} fill="var(--fill-0, black)" id="Vector_6" />
          <path d={svgPaths.pcdab00} fill="var(--fill-0, black)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="icon">
      <div className="absolute left-0 size-[48px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="var(--fill-0, #E6F7FF)" id="Ellipse 4" r="24" />
        </svg>
      </div>
      <div className="absolute left-[8px] overflow-clip size-[32px] top-[8px]" data-name="logo_icon">
        <Layer1 />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[18px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Freight Costs are higher than the threshold you set over the past 2 days</p>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[41.67%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
              <path d={svgPaths.p969b280} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <Frame3 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full">2h ago</p>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Review</p>
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Archive</p>
    </div>
  );
}

function Actions3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label6 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label7 />
      </div>
    </div>
  );
}

function Structure7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative" data-name="structure">
      <Text3 />
      <Actions3 />
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="content">
      <Structure7 />
    </div>
  );
}

function Structure6() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="structure">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <Icon1 />
          <Content11 />
        </div>
      </div>
    </div>
  );
}

function Toast3() {
  return (
    <div className="bg-white content-stretch flex h-[141px] items-center overflow-clip relative shrink-0 w-full" data-name="toast">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Structure6 />
      </div>
    </div>
  );
}

function Avatar2() {
  return (
    <div className="relative rounded-[26px] shrink-0 size-[48px]" data-name="avatar">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[26px] size-full" src={imgAvatar} />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[18px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Elizabeth Smith shared Category Promo Opportunity board with you</p>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[41.67%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
              <path d={svgPaths.p969b280} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <Frame4 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full">10m ago</p>
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Open Board</p>
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Archive</p>
    </div>
  );
}

function Actions4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label8 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label9 />
      </div>
    </div>
  );
}

function Structure9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative" data-name="structure">
      <Text4 />
      <Actions4 />
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="content">
      <Structure9 />
    </div>
  );
}

function Structure8() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="structure">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <Avatar2 />
          <Content12 />
        </div>
      </div>
    </div>
  );
}

function Toast4() {
  return (
    <div className="bg-white content-stretch flex h-[141px] items-center overflow-clip relative shrink-0 w-full" data-name="toast">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Structure8 />
      </div>
    </div>
  );
}

function Layer2() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Layer 1">
          <g id="Vector" />
          <path d={svgPaths.p2760d700} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p3205cf00} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.p15754840} fill="var(--fill-0, black)" id="Vector_4" />
          <path d={svgPaths.p5e46800} fill="var(--fill-0, black)" id="Vector_5" />
          <path d={svgPaths.p311b3d40} fill="var(--fill-0, black)" id="Vector_6" />
          <path d={svgPaths.pcdab00} fill="var(--fill-0, black)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="icon">
      <div className="absolute left-0 size-[48px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="var(--fill-0, #E6F7FF)" id="Ellipse 4" r="24" />
        </svg>
      </div>
      <div className="absolute left-[8px] overflow-clip size-[32px] top-[8px]" data-name="logo_icon">
        <Layer2 />
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[18px] min-h-px min-w-px not-italic relative text-[#0074e8] text-[14px]">Freight Costs are higher than the threshold you set over the past 2 days</p>
      <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
          <div className="absolute inset-[41.67%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
              <path d={svgPaths.p969b280} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <Frame5 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] w-full">2h ago</p>
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Open Board</p>
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Dismiss</p>
    </div>
  );
}

function Actions5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label10 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <Label11 />
      </div>
    </div>
  );
}

function Structure11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative" data-name="structure">
      <Text5 />
      <Actions5 />
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="content">
      <Structure11 />
    </div>
  );
}

function Structure10() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="structure">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
          <Icon2 />
          <Content13 />
        </div>
      </div>
    </div>
  );
}

function Toast5() {
  return (
    <div className="bg-white content-stretch flex h-[141px] items-center overflow-clip relative shrink-0 w-full" data-name="toast">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Structure10 />
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start pt-[8px] relative size-full">
        <Toast />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <Toast1 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <Toast2 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <Toast3 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <Toast4 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <Toast5 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DialogModal() {
  return (
    <div className="bg-white relative size-full" data-name="dialog_modal">
      <div className="content-stretch flex flex-col items-start relative size-full">
        <DialogHeader />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
              <line id="Line 1322" stroke="var(--stroke-0, #E7ECF1)" x2="540" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <Content7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none shadow-[0px_4px_16px_0px_rgba(0,0,0,0.15)]" />
    </div>
  );
}