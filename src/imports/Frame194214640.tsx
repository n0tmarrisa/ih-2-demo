import svgPaths from "./svg-xstjd3gh4g";
import imgImage1 from "figma:asset/8d3b0b0142c2267fc14b1971c94e6344cbd68dbf.png";

function Content() {
  return (
    <div className="bg-[#f0f4f8] content-stretch flex items-center max-w-[318px] px-[12px] py-[4px] relative rounded-bl-[12px] rounded-br-[12px] rounded-tl-[12px] shrink-0 w-[318px]" data-name="content">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-bl-[13px] rounded-br-[13px] rounded-tl-[13px]" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] text-right">Show transactions for the past 12 months in the bar chart</p>
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative w-full">
          <div className="bg-[#e6f7ff] content-stretch flex items-center justify-center p-[4px] relative rounded-[16px] shrink-0" data-name="interactive_icon">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="AI">
              <div className="absolute inset-[4.17%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.334 18.334">
                  <path d={svgPaths.p1b270880} fill="url(#paint0_linear_56_25420)" id="Union" />
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_56_25420" x1="6.82994e-08" x2="18.334" y1="9.16699" y2="9.16699">
                      <stop stopColor="#0074E8" />
                      <stop offset="1" stopColor="#A933FB" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
          <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">AI Copilot Response</p>
          <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="menu_dots_horizontal">
              <div className="absolute inset-[42.71%_13.54%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 3.5">
                  <path d={svgPaths.pc29b700} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="relative shrink-0 w-full" data-name="body">
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative w-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-w-full not-italic relative shrink-0 text-[#25282e] text-[14px] w-[min-content]">Here is the chart with the transactions for the past 12 months...</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center max-w-[318px] relative rounded-bl-[12px] rounded-br-[12px] rounded-tr-[12px] shrink-0 w-full" data-name="content">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-bl-[13px] rounded-br-[13px] rounded-tr-[13px]" />
      <Header />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#d0d7de] h-px shrink-0 w-full" data-name="surface" />
      </div>
      <Body />
    </div>
  );
}

function PlaceContent() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="place content">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center justify-end pb-[12px] pt-[231px] px-[12px] relative size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-end max-w-[318px] relative shrink-0" data-name="chat_bubble_user">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] min-w-full not-italic relative shrink-0 text-[#656c78] text-[10px] text-right w-[min-content]">16 May, 2:44 PM</p>
            <Content />
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start max-w-[318px] relative shrink-0 w-full" data-name="chat_bubble_AI">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[#656c78] text-[10px] w-full">16 May, 2:44 PM</p>
            <Content1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[40px] relative rounded-[3px] shrink-0 w-full" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#656c78] text-[14px]">
            <p className="leading-[21px]">Ask Copilot a question...</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="send">
            <div className="absolute inset-[13.54%_13.54%_13.62%_13.44%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6033 14.568">
                <path d={svgPaths.p3a7c540} fill="var(--fill-0, #656C78)" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="relative shrink-0 w-full" data-name="items">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center px-[12px] relative w-full">
          <div className="bg-gradient-to-r content-stretch flex from-[#0074e8] gap-[8px] items-center justify-center relative shrink-0 size-[40px] to-[#a933fb]" data-name="_sidebar_item_collapsed_light">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="AI">
              <div className="absolute inset-[4.17%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                  <path d={svgPaths.p3ed94500} fill="var(--fill-0, white)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 size-[40px]" data-name="_sidebar_item_collapsed_light">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="history">
              <div className="absolute inset-[15.13%_14.57%_15.12%_14.58%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.002 16.7422">
                  <path d={svgPaths.p28054580} fill="url(#paint0_linear_56_25488)" id="Union" />
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_56_25488" x1="6.33379e-08" x2="17.0021" y1="8.37107" y2="8.37107">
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
  );
}

function TopSection() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[2]" data-name="top_section">
      <Items />
    </div>
  );
}

function Content2() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-full justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[18px] w-[793px]">
            <p className="leading-[22px]">Transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TitleBarSmall() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[2px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.08)] top-0 w-[993px]" data-name="title_bar_small">
      <Content2 />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#25282e] text-[14px] w-[min-content]">
        <p className="leading-[18px] whitespace-pre-wrap">{`         Chart View`}</p>
      </div>
      <div className="absolute left-0 overflow-clip size-[24px] top-[-3px]" data-name="AI">
        <div className="absolute inset-[4.17%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
            <path d={svgPaths.p3ed94500} fill="url(#paint0_linear_56_25446)" id="Union" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_56_25446" x1="8.19564e-08" x2="22" y1="11" y2="11">
                <stop stopColor="#0074E8" />
                <stop offset="1" stopColor="#A933FB" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function TitleBar() {
  return (
    <div className="relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-name="Title bar">
      <div className="content-stretch flex flex-col items-start pt-[16px] px-[16px] relative w-full">
        <Title />
      </div>
    </div>
  );
}

function YUnits() {
  return (
    <div className="h-full relative shrink-0" data-name="y_units">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal h-full items-end justify-between leading-[15px] not-italic pb-[23px] relative text-[#656c78] text-[12px] whitespace-nowrap">
          <p className="relative shrink-0">90k</p>
          <p className="relative shrink-0">80k</p>
          <p className="relative shrink-0">70k</p>
          <p className="relative shrink-0">60k</p>
          <p className="relative shrink-0">50k</p>
          <p className="relative shrink-0">40k</p>
          <p className="relative shrink-0">30k</p>
          <p className="relative shrink-0">20k</p>
          <p className="relative shrink-0">10k</p>
          <p className="relative shrink-0">0</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalLines() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[8px_0_6px_0] items-center justify-between" data-name="horizontal_lines">
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
    </div>
  );
}

function PlotArea() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="plot_area">
      <div className="absolute bg-white bottom-[-1.5px] h-[7.5px] left-0 opacity-0 right-0" data-name="space" />
      <div className="absolute bg-white h-[7.5px] left-0 opacity-0 right-0 top-0" data-name="space" />
      <HorizontalLines />
    </div>
  );
}

function XUnits() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal items-center justify-center leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center w-full" data-name="x_units">
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Jun ’22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Jul ’22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Aug ’22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Sep ’22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Oct ‘22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Nov ‘22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Dec ‘22</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Jan ‘23</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Feb ‘23</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Mar ‘23</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">Apr ‘23</p>
      <p className="flex-[1_0_0] min-h-px min-w-px relative">May ‘23</p>
    </div>
  );
}

function Space() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative" data-name="space">
      <PlotArea />
      <XUnits />
    </div>
  );
}

function ChartPlot() {
  return (
    <div className="content-stretch flex gap-[16px] h-[262px] items-start relative shrink-0 w-full" data-name="chart_plot">
      <YUnits />
      <Space />
    </div>
  );
}

function Content3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-0 px-[24px] top-[24px] w-[946px]" data-name="content">
      <ChartPlot />
      <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="_chart_legend_categorical">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_chart_legend_item">
          <div className="bg-[#045e54] rounded-[8px] shrink-0 size-[12px]" data-name="color" />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Credit</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_chart_legend_item">
          <div className="bg-[#389d91] rounded-[8px] shrink-0 size-[12px]" data-name="color" />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Debit</p>
        </div>
      </div>
    </div>
  );
}

function Bar() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[32px] relative size-full">
          <div className="h-[165px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 165">
              <path d={svgPaths.p2e201800} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[32px] relative size-full">
          <div className="h-[43px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 43">
              <path d={svgPaths.p19998a00} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar />
      <Bar1 />
    </div>
  );
}

function Bar2() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[53px] relative size-full">
          <div className="h-[84px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 84">
              <path d={svgPaths.p1394fd00} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar3() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[53px] relative size-full">
          <div className="h-[34px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 34">
              <path d={svgPaths.p1849e900} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar2 />
      <Bar3 />
    </div>
  );
}

function Bar4() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[87px] relative size-full">
          <div className="h-[13px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 13">
              <path d={svgPaths.p69e8f80} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar5() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[87px] relative size-full">
          <div className="h-[36px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 36">
              <path d={svgPaths.p16cbbc00} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar4 />
      <Bar5 />
    </div>
  );
}

function Bar6() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[14px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 14">
              <path d={svgPaths.p35b75d80} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar7() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[29px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 29">
              <path d={svgPaths.p3416100} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar6 />
      <Bar7 />
    </div>
  );
}

function Bar8() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[33px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 33">
              <path d={svgPaths.p1c1d4100} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar9() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[56px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 56">
              <path d={svgPaths.p1e0e0000} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar8 />
      <Bar9 />
    </div>
  );
}

function Bar10() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[8px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 8">
              <path d={svgPaths.p3d621380} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar11() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[38px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 38">
              <path d={svgPaths.p3b506e00} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar10 />
      <Bar11 />
    </div>
  );
}

function Bar12() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[12px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 12">
              <path d={svgPaths.p1b6e3800} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar13() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[68px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 68">
              <path d={svgPaths.p19818140} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar12 />
      <Bar13 />
    </div>
  );
}

function Bar14() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[18px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 18">
              <path d={svgPaths.p2db32f00} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar15() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[30px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 30">
              <path d={svgPaths.p39967b80} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar14 />
      <Bar15 />
    </div>
  );
}

function Bar16() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[41px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 41">
              <path d={svgPaths.p5bfa3a0} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar17() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[55px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 55">
              <path d={svgPaths.p3e8cf300} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar16 />
      <Bar17 />
    </div>
  );
}

function Bar18() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[31px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 31">
              <path d={svgPaths.p119ec300} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar19() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[39px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 39">
              <path d={svgPaths.p38c32d80} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar18 />
      <Bar19 />
    </div>
  );
}

function Bar20() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[26px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 26">
              <path d={svgPaths.p6b935b0} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar21() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[80px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 80">
              <path d={svgPaths.pcccf280} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar20 />
      <Bar21 />
    </div>
  );
}

function Bar22() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[205px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 205">
              <path d={svgPaths.p1a140c80} fill="var(--fill-0, #045E54)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar23() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="bar">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pt-[30px] relative size-full">
          <div className="h-[42px] relative shrink-0 w-full">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.25 42">
              <path d={svgPaths.p2e1e400} fill="var(--fill-0, #389D91)" id="Rectangle 283" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] h-full items-start min-h-px min-w-px relative">
      <Bar22 />
      <Bar23 />
    </div>
  );
}

function VerticalBars() {
  return (
    <div className="absolute content-stretch flex gap-[24px] h-[223px] items-start left-[84px] right-[40px] top-[33px]" data-name="vertical_bars">
      <Frame />
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame9 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function HorizontalBarChart() {
  return (
    <div className="h-[333px] relative shrink-0 w-full" data-name="horizontal_bar_chart">
      <Content3 />
      <VerticalBars />
    </div>
  );
}

function Transactions() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center left-[23px] rounded-[6px] top-0 w-[946px]" data-name="Transactions">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
      <TitleBar />
      <HorizontalBarChart />
      <div className="absolute content-stretch flex h-[8px] items-center justify-center left-0 opacity-0 pl-[293px] pr-[202px] py-[2px] top-[367px] w-[849px]" data-name="scroll_indicator">
        <div className="bg-[rgba(0,0,0,0.15)] flex-[1_0_0] h-[4px] min-h-px min-w-px rounded-[4px]" data-name="indicator" />
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p className="leading-[18px] whitespace-pre-wrap">{` .      List View`}</p>
      </div>
    </div>
  );
}

function TitleBar1() {
  return (
    <div className="bg-white relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full" data-name="Title bar">
      <div className="content-stretch flex flex-col gap-[10px] items-start pt-[16px] px-[16px] relative w-full">
        <Title1 />
        <div className="absolute left-[16px] overflow-clip size-[24px] top-[13px]" data-name="AI">
          <div className="absolute inset-[4.17%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
              <path d={svgPaths.p3ed94500} fill="url(#paint0_linear_56_25446)" id="Union" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_56_25446" x1="8.19564e-08" x2="22" y1="11" y2="11">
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

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Add to Narrative</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[20.83%_10.42%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6667 9.33333">
              <path d={svgPaths.p9a275c0} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label />
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Remove from Narrative</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[11.71%_8.33%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 12.2533">
              <path d={svgPaths.p4106200} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label1 />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[9px] items-start relative shrink-0">
      <Frame14 />
      <Frame13 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex items-start p-[10px] relative w-full">
        <Frame12 />
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 3">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 4">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 5">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 6">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 7">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 8">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 9">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 10">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 11">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center px-[8px] relative shrink-0" data-name="_table_row_item">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <div className="bg-[#f0f4f8] content-stretch flex h-[40px] items-center justify-center p-[8px] relative shrink-0" data-name="_table_item_selector/Checkbox">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
      <Cell1 />
      <Cell2 />
      <Cell3 />
      <Cell4 />
      <Cell5 />
      <Cell6 />
      <Cell7 />
      <Cell10 />
      <Cell11 />
    </div>
  );
}

function Cell44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 44">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #656C78)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #656C78)" />
                </g>
              </svg>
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

function Cell99() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 99">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #D0D7DE)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #D0D7DE)" />
                </g>
              </svg>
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

function Cell100() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 100">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #656C78)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #656C78)" />
                </g>
              </svg>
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

function Cell82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-px" data-name="Cell 82">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0 w-full" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #D0D7DE)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #D0D7DE)" />
                </g>
              </svg>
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

function Cell83() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 83">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #656C78)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #656C78)" />
                </g>
              </svg>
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

function Cell101() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 101">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #656C78)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #656C78)" />
                </g>
              </svg>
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

function Cell93() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 93">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #656C78)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #656C78)" />
                </g>
              </svg>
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

function Cell91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 91">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #D0D7DE)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #D0D7DE)" />
                </g>
              </svg>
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

function Cell107() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Cell 107">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center justify-center relative shrink-0" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[2px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="narrative">
            <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
                <g id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="var(--fill-0, #656C78)" fillRule="evenodd" />
                  <path d={svgPaths.pbaf0700} fill="var(--fill-0, #656C78)" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center justify-center py-[8px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="info">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path d={svgPaths.p36290900} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <Cell44 />
      <Cell99 />
      <Cell100 />
      <Cell82 />
      <Cell83 />
      <Cell101 />
      <Cell93 />
      <Cell91 />
      <Cell107 />
    </div>
  );
}

function Cell45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 44">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H2340</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell129() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 129">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H8783</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell127() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 127">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H0987</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell130() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 130">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H2340</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell128() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 128">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H1298</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell135() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 135">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H6753</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell125() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 125">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H9986</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell133() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 133">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H4912</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell123() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 123">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">TRX-H5560</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[24px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Transaction ID</p>
          </div>
        </div>
      </div>
      <Cell45 />
      <Cell129 />
      <Cell127 />
      <Cell130 />
      <Cell128 />
      <Cell135 />
      <Cell125 />
      <Cell133 />
      <Cell123 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute bg-[#0074e8] content-stretch flex flex-col items-center justify-center left-[7px] overflow-clip rounded-[2px] size-[12px] top-[4px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[12px] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">1</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#e6f7ff] h-[40px] relative shrink-0 w-full">
      <div className="absolute content-stretch flex gap-[8px] h-[40px] items-center left-0 px-[12px] py-[8px] top-0 w-[167px]" data-name="_table_header_item">
        <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Transaction Date</p>
        <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="sort">
          <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
              <path d={svgPaths.p465a370} fill="var(--fill-0, #656C78)" id="Union" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute left-[107px] overflow-clip size-[20px] top-[10px]" data-name="Sorting_multiple">
        <Frame19 />
        <div className="absolute flex inset-[20%_70%_20%_0] items-center justify-center">
          <div className="flex-none h-[6px] rotate-90 w-[12px]">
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

function Cell8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 13">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 11">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell15() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 15">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cell 3">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">27/03/2023</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[167px]">
      <Frame20 />
      <Cell8 />
      <Cell12 />
      <Cell13 />
      <Cell14 />
      <Cell15 />
      <Cell16 />
      <Cell17 />
      <Cell18 />
      <Cell19 />
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 02">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 3">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell22() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 8">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 9">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Credit</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[101px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Debit/Credit</p>
          </div>
        </div>
      </div>
      <Cell />
      <Cell9 />
      <Cell20 />
      <Cell21 />
      <Cell22 />
      <Cell23 />
      <Cell24 />
      <Cell25 />
      <Cell26 />
    </div>
  );
}

function Cell27() {
  return (
    <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 02">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 3">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell31() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 8">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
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

function Cell35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 9">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">USD 9,539.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[139px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Base amount</p>
          </div>
        </div>
      </div>
      <Cell27 />
      <Cell28 />
      <Cell29 />
      <Cell30 />
      <Cell31 />
      <Cell32 />
      <Cell33 />
      <Cell34 />
      <Cell35 />
    </div>
  );
}

function Cell36() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 02">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 3">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 4">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="bg-white content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 5">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 6">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 7">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 8">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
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
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="cell 9">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Wire</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[139px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Transaction Type</p>
          </div>
        </div>
      </div>
      <Cell36 />
      <Cell37 />
      <Cell38 />
      <Cell39 />
      <Cell40 />
      <Cell41 />
      <Cell42 />
      <Cell43 />
      <Cell46 />
    </div>
  );
}

function Cell47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 21">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 38">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 35">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell51() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 30">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 37">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 32">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 34">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 28">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[138px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Beneficiary Name</p>
          </div>
        </div>
      </div>
      <Cell47 />
      <Cell48 />
      <Cell49 />
      <Cell50 />
      <Cell51 />
      <Cell52 />
      <Cell53 />
      <Cell54 />
      <Cell55 />
    </div>
  );
}

function Cell56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 26">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 25">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 28">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell60() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 24">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 27">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 22">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 23">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 21">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/USA">
              <div className="absolute inset-[16.67%_0]" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.05%] left-[-0.21%] max-w-none top-0 w-[126.74%]" src={imgImage1} />
                </div>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">US</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[138px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Beneficiary Country</p>
          </div>
        </div>
      </div>
      <Cell56 />
      <Cell57 />
      <Cell58 />
      <Cell59 />
      <Cell60 />
      <Cell61 />
      <Cell62 />
      <Cell63 />
      <Cell64 />
    </div>
  );
}

function Cell65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 35">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 33">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 27">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 31">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 24">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 28">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 36">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 25">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">John Rolands</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 26">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 30">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 32">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell77() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 29">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 34">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell79() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 22">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell80() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 39">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 21">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 23">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 38">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Cell86() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 37">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start shrink-0 w-full" data-name="divider" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[124px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Originator Name</p>
          </div>
        </div>
      </div>
      <Cell65 />
      <Cell66 />
      <Cell67 />
      <Cell68 />
      <Cell69 />
      <Cell70 />
      <Cell71 />
      <Cell72 />
      <Cell73 />
      <Cell74 />
      <Cell75 />
      <Cell76 />
      <Cell77 />
      <Cell78 />
      <Cell79 />
      <Cell80 />
      <Cell81 />
      <Cell84 />
      <Cell85 />
      <Cell86 />
    </div>
  );
}

function Iran() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 21">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran1() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell88() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 35">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran1 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran2() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 29">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran2 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran3() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell90() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 28">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran3 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran4() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 36">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran4 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran5() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell94() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 30">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran5 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran6() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 27">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran6 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran7() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell96() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 37">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran7 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran8() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 34">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran8 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran9() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 31">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran9 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran10() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 26">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran10 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran11() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 32">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran11 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran12() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell104() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 25">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran12 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran13() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell105() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 33">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran13 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran14() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell106() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 23">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran14 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran15() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 40">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran15 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran16() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell109() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 22">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran16 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran17() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell110() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 24">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran17 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran18() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell111() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 39">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran18 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Iran19() {
  return (
    <div className="absolute inset-[16.67%_0]" data-name="iran 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
        <g clipPath="url(#clip0_56_24903)" id="iran 1">
          <path d={svgPaths.p89e8680} fill="var(--fill-0, white)" id="rect1052" />
          <path d={svgPaths.p340bc980} fill="var(--fill-0, #DA0000)" id="rect1927" />
          <g id="g772">
            <path d={svgPaths.p170d6600} fill="var(--fill-0, white)" id="rect750" />
            <path d={svgPaths.p304ff600} fill="var(--fill-0, white)" id="rect751" />
            <path d={svgPaths.p37029070} fill="var(--fill-0, white)" id="rect753" />
            <path d={svgPaths.p2c627d00} fill="var(--fill-0, white)" id="rect755" />
            <path d={svgPaths.p74f8b00} fill="var(--fill-0, white)" id="rect756" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect757" />
            <path d={svgPaths.p2e5ff080} fill="var(--fill-0, white)" id="rect758" />
            <path d={svgPaths.p21676200} fill="var(--fill-0, white)" id="rect759" />
            <path d={svgPaths.p1eece600} fill="var(--fill-0, white)" id="rect760" />
            <path d={svgPaths.p3e7dfb00} fill="var(--fill-0, white)" id="rect763" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect764" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect765" />
            <path d={svgPaths.p29be5680} fill="var(--fill-0, white)" id="rect766" />
            <path d={svgPaths.p22658800} fill="var(--fill-0, white)" id="rect767" />
            <path d={svgPaths.p3ed91c80} fill="var(--fill-0, white)" id="rect768" />
            <path d={svgPaths.p1f0c43c0} fill="var(--fill-0, white)" id="rect769" />
            <path d={svgPaths.p3d549700} fill="var(--fill-0, white)" id="rect770" />
            <path d={svgPaths.p3d529600} fill="var(--fill-0, white)" id="rect771" />
          </g>
          <g id="g791">
            <path d={svgPaths.p1b0b2100} fill="var(--fill-0, white)" id="rect792" />
            <path d={svgPaths.p1560e80} fill="var(--fill-0, white)" id="rect793" />
            <path d={svgPaths.p8b6f200} fill="var(--fill-0, white)" id="rect794" />
            <path d={svgPaths.p31225f00} fill="var(--fill-0, white)" id="rect795" />
            <path d={svgPaths.p142dbf80} fill="var(--fill-0, white)" id="rect796" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect797" />
            <path d={svgPaths.p1a9f2880} fill="var(--fill-0, white)" id="rect798" />
            <path d={svgPaths.p2c3dc500} fill="var(--fill-0, white)" id="rect799" />
            <path d={svgPaths.p36930580} fill="var(--fill-0, white)" id="rect800" />
            <path d={svgPaths.p2976e500} fill="var(--fill-0, white)" id="rect801" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect802" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect803" />
            <path d={svgPaths.p13a6e1f0} fill="var(--fill-0, white)" id="rect804" />
            <path d={svgPaths.p3fa4fc00} fill="var(--fill-0, white)" id="rect805" />
            <path d={svgPaths.p38830e00} fill="var(--fill-0, white)" id="rect806" />
            <path d={svgPaths.p293a4080} fill="var(--fill-0, white)" id="rect807" />
            <path d={svgPaths.p37315800} fill="var(--fill-0, white)" id="rect808" />
            <path d={svgPaths.pf259b80} fill="var(--fill-0, white)" id="rect809" />
          </g>
          <g id="g812">
            <path d={svgPaths.pb9ceb80} fill="var(--fill-0, white)" id="rect813" />
            <path d={svgPaths.p3ae59b30} fill="var(--fill-0, white)" id="rect814" />
            <path d={svgPaths.p380d1700} fill="var(--fill-0, white)" id="rect815" />
            <path d={svgPaths.p15215800} fill="var(--fill-0, white)" id="rect816" />
            <path d={svgPaths.p3f4480} fill="var(--fill-0, white)" id="rect817" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect818" />
            <path d={svgPaths.p38086300} fill="var(--fill-0, white)" id="rect819" />
            <path d={svgPaths.pd895200} fill="var(--fill-0, white)" id="rect820" />
            <path d={svgPaths.p3c4c9d00} fill="var(--fill-0, white)" id="rect821" />
            <path d={svgPaths.p3726eb00} fill="var(--fill-0, white)" id="rect822" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect823" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect824" />
            <path d={svgPaths.p1e737290} fill="var(--fill-0, white)" id="rect825" />
            <path d={svgPaths.p34d20100} fill="var(--fill-0, white)" id="rect826" />
            <path d={svgPaths.pc44f232} fill="var(--fill-0, white)" id="rect827" />
            <path d={svgPaths.p625b370} fill="var(--fill-0, white)" id="rect828" />
            <path d={svgPaths.p1db29c40} fill="var(--fill-0, white)" id="rect829" />
            <path d={svgPaths.p2fa9c900} fill="var(--fill-0, white)" id="rect830" />
          </g>
          <g id="g840">
            <path d={svgPaths.p7dd2200} fill="var(--fill-0, white)" id="rect841" />
            <path d={svgPaths.p352cfc00} fill="var(--fill-0, white)" id="rect842" />
            <path d={svgPaths.p32c2bc80} fill="var(--fill-0, white)" id="rect843" />
            <path d={svgPaths.p2446bf00} fill="var(--fill-0, white)" id="rect844" />
            <path d={svgPaths.p23271dc0} fill="var(--fill-0, white)" id="rect845" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect846" />
            <path d={svgPaths.p3cf76a00} fill="var(--fill-0, white)" id="rect847" />
            <path d={svgPaths.pffeeb00} fill="var(--fill-0, white)" id="rect848" />
            <path d={svgPaths.pa9f6d00} fill="var(--fill-0, white)" id="rect849" />
            <path d={svgPaths.p12d57800} fill="var(--fill-0, white)" id="rect850" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect851" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect852" />
            <path d={svgPaths.p17a3d5a0} fill="var(--fill-0, white)" id="rect853" />
            <path d={svgPaths.p26fc6700} fill="var(--fill-0, white)" id="rect854" />
            <path d={svgPaths.p29172e80} fill="var(--fill-0, white)" id="rect855" />
            <path d={svgPaths.pfb8d2c0} fill="var(--fill-0, white)" id="rect856" />
            <path d={svgPaths.pb0155c0} fill="var(--fill-0, white)" id="rect857" />
            <path d={svgPaths.p3234eb00} fill="var(--fill-0, white)" id="rect858" />
          </g>
          <g id="g859">
            <path d={svgPaths.p3bc96900} fill="var(--fill-0, white)" id="rect860" />
            <path d={svgPaths.pe214570} fill="var(--fill-0, white)" id="rect861" />
            <path d={svgPaths.p2d7dba00} fill="var(--fill-0, white)" id="rect862" />
            <path d={svgPaths.p3904100} fill="var(--fill-0, white)" id="rect863" />
            <path d={svgPaths.p1bdefe00} fill="var(--fill-0, white)" id="rect864" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect865" />
            <path d={svgPaths.p39f7f700} fill="var(--fill-0, white)" id="rect866" />
            <path d={svgPaths.pc223c0} fill="var(--fill-0, white)" id="rect867" />
            <path d={svgPaths.p2ae8ed80} fill="var(--fill-0, white)" id="rect868" />
            <path d={svgPaths.pce49200} fill="var(--fill-0, white)" id="rect869" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect870" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect871" />
            <path d={svgPaths.p1890d100} fill="var(--fill-0, white)" id="rect872" />
            <path d={svgPaths.p3aad7380} fill="var(--fill-0, white)" id="rect873" />
            <path d={svgPaths.p3d88dc00} fill="var(--fill-0, white)" id="rect874" />
            <path d={svgPaths.p117bda00} fill="var(--fill-0, white)" id="rect875" />
            <path d={svgPaths.p300df340} fill="var(--fill-0, white)" id="rect876" />
            <path d={svgPaths.p3cdefa00} fill="var(--fill-0, white)" id="rect877" />
          </g>
          <g id="g878">
            <path d={svgPaths.p3c54ef40} fill="var(--fill-0, white)" id="rect879" />
            <path d={svgPaths.p2c8117f0} fill="var(--fill-0, white)" id="rect880" />
            <path d={svgPaths.p123c3be0} fill="var(--fill-0, white)" id="rect881" />
            <path d={svgPaths.p19dade00} fill="var(--fill-0, white)" id="rect882" />
            <path d={svgPaths.p28d2fb00} fill="var(--fill-0, white)" id="rect883" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect884" />
            <path d={svgPaths.pc7a900} fill="var(--fill-0, white)" id="rect885" />
            <path d={svgPaths.p345fdc00} fill="var(--fill-0, white)" id="rect886" />
            <path d={svgPaths.p28de7300} fill="var(--fill-0, white)" id="rect887" />
            <path d={svgPaths.p23fa4700} fill="var(--fill-0, white)" id="rect888" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect889" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect890" />
            <path d={svgPaths.p2aa6c500} fill="var(--fill-0, white)" id="rect891" />
            <path d={svgPaths.p88cab00} fill="var(--fill-0, white)" id="rect892" />
            <path d={svgPaths.p10a32c00} fill="var(--fill-0, white)" id="rect893" />
            <path d={svgPaths.p14175a00} fill="var(--fill-0, white)" id="rect894" />
            <path d={svgPaths.p33a4e500} fill="var(--fill-0, white)" id="rect895" />
            <path d={svgPaths.p12d07780} fill="var(--fill-0, white)" id="rect896" />
          </g>
          <path d={svgPaths.p80bed00} fill="var(--fill-0, #239F40)" id="rect1926" />
          <g id="g897">
            <path d={svgPaths.p11004f80} fill="var(--fill-0, white)" id="rect898" />
            <path d={svgPaths.p36f52e80} fill="var(--fill-0, white)" id="rect899" />
            <path d={svgPaths.p2e6d3900} fill="var(--fill-0, white)" id="rect900" />
            <path d={svgPaths.p1218a900} fill="var(--fill-0, white)" id="rect901" />
            <path d={svgPaths.p19da9880} fill="var(--fill-0, white)" id="rect902" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect903" />
            <path d={svgPaths.p3fd7bf80} fill="var(--fill-0, white)" id="rect904" />
            <path d={svgPaths.p1255b400} fill="var(--fill-0, white)" id="rect905" />
            <path d={svgPaths.p2e138900} fill="var(--fill-0, white)" id="rect906" />
            <path d={svgPaths.p39cd2680} fill="var(--fill-0, white)" id="rect907" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect908" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect909" />
            <path d={svgPaths.p2b4b0380} fill="var(--fill-0, white)" id="rect910" />
            <path d={svgPaths.p3def2d40} fill="var(--fill-0, white)" id="rect911" />
            <path d={svgPaths.p284eaa80} fill="var(--fill-0, white)" id="rect912" />
            <path d={svgPaths.p25817870} fill="var(--fill-0, white)" id="rect913" />
            <path d={svgPaths.p24f58c00} fill="var(--fill-0, white)" id="rect914" />
            <path d={svgPaths.pf859700} fill="var(--fill-0, white)" id="rect915" />
          </g>
          <g id="g916">
            <path d={svgPaths.p9833300} fill="var(--fill-0, white)" id="rect917" />
            <path d={svgPaths.p28337100} fill="var(--fill-0, white)" id="rect918" />
            <path d={svgPaths.p8e88000} fill="var(--fill-0, white)" id="rect919" />
            <path d={svgPaths.p29da600} fill="var(--fill-0, white)" id="rect920" />
            <path d={svgPaths.p2f8edd20} fill="var(--fill-0, white)" id="rect921" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect922" />
            <path d={svgPaths.p2f664ec0} fill="var(--fill-0, white)" id="rect923" />
            <path d={svgPaths.p376e7100} fill="var(--fill-0, white)" id="rect924" />
            <path d={svgPaths.p3b212600} fill="var(--fill-0, white)" id="rect925" />
            <path d={svgPaths.p16515300} fill="var(--fill-0, white)" id="rect926" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect927" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect928" />
            <path d={svgPaths.p2e0f9600} fill="var(--fill-0, white)" id="rect929" />
            <path d={svgPaths.p1b3027c0} fill="var(--fill-0, white)" id="rect930" />
            <path d={svgPaths.p327cf080} fill="var(--fill-0, white)" id="rect931" />
            <path d={svgPaths.p13e24a80} fill="var(--fill-0, white)" id="rect932" />
            <path d={svgPaths.p3fa44c80} fill="var(--fill-0, white)" id="rect933" />
            <path d={svgPaths.p9ff8d00} fill="var(--fill-0, white)" id="rect934" />
          </g>
          <g id="g935">
            <path d={svgPaths.p936d180} fill="var(--fill-0, white)" id="rect936" />
            <path d={svgPaths.p1be611c0} fill="var(--fill-0, white)" id="rect937" />
            <path d={svgPaths.p29aebc00} fill="var(--fill-0, white)" id="rect938" />
            <path d={svgPaths.p3f24e100} fill="var(--fill-0, white)" id="rect939" />
            <path d={svgPaths.p2bbf7400} fill="var(--fill-0, white)" id="rect940" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect941" />
            <path d={svgPaths.p3ed4e240} fill="var(--fill-0, white)" id="rect942" />
            <path d={svgPaths.p2c694900} fill="var(--fill-0, white)" id="rect943" />
            <path d={svgPaths.p3b659400} fill="var(--fill-0, white)" id="rect944" />
            <path d={svgPaths.p25bb45f0} fill="var(--fill-0, white)" id="rect945" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect946" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect947" />
            <path d={svgPaths.p3cf67680} fill="var(--fill-0, white)" id="rect948" />
            <path d={svgPaths.p39df7180} fill="var(--fill-0, white)" id="rect949" />
            <path d={svgPaths.p12b52f00} fill="var(--fill-0, white)" id="rect950" />
            <path d={svgPaths.p26aff300} fill="var(--fill-0, white)" id="rect951" />
            <path d={svgPaths.p2f7f7700} fill="var(--fill-0, white)" id="rect952" />
            <path d={svgPaths.p3412a280} fill="var(--fill-0, white)" id="rect953" />
          </g>
          <g id="g954">
            <path d={svgPaths.p13ec5200} fill="var(--fill-0, white)" id="rect955" />
            <path d={svgPaths.p38e67780} fill="var(--fill-0, white)" id="rect956" />
            <path d={svgPaths.p376c3380} fill="var(--fill-0, white)" id="rect957" />
            <path d={svgPaths.p1d804c40} fill="var(--fill-0, white)" id="rect958" />
            <path d={svgPaths.p184bb00} fill="var(--fill-0, white)" id="rect959" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect960" />
            <path d={svgPaths.p20e49900} fill="var(--fill-0, white)" id="rect961" />
            <path d={svgPaths.p3633d700} fill="var(--fill-0, white)" id="rect962" />
            <path d={svgPaths.p229a8d80} fill="var(--fill-0, white)" id="rect963" />
            <path d={svgPaths.p3968b00} fill="var(--fill-0, white)" id="rect964" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect965" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect966" />
            <path d={svgPaths.p41e6e00} fill="var(--fill-0, white)" id="rect967" />
            <path d={svgPaths.p33f5000} fill="var(--fill-0, white)" id="rect968" />
            <path d={svgPaths.p94a2180} fill="var(--fill-0, white)" id="rect969" />
            <path d={svgPaths.p23cf4f80} fill="var(--fill-0, white)" id="rect970" />
            <path d={svgPaths.pc710f00} fill="var(--fill-0, white)" id="rect971" />
            <path d={svgPaths.pdcbc300} fill="var(--fill-0, white)" id="rect972" />
          </g>
          <g id="g992">
            <path d={svgPaths.p3693b280} fill="var(--fill-0, white)" id="rect993" />
            <path d={svgPaths.p12087e00} fill="var(--fill-0, white)" id="rect994" />
            <path d={svgPaths.p34a24800} fill="var(--fill-0, white)" id="rect995" />
            <path d={svgPaths.p3e8b3a00} fill="var(--fill-0, white)" id="rect996" />
            <path d={svgPaths.p1f45d900} fill="var(--fill-0, white)" id="rect997" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect998" />
            <path d={svgPaths.p27102e70} fill="var(--fill-0, white)" id="rect999" />
            <path d={svgPaths.p1a791a80} fill="var(--fill-0, white)" id="rect1000" />
            <path d={svgPaths.pccd9180} fill="var(--fill-0, white)" id="rect1001" />
            <path d={svgPaths.p228aed00} fill="var(--fill-0, white)" id="rect1002" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1003" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1004" />
            <path d={svgPaths.p3e76a80} fill="var(--fill-0, white)" id="rect1005" />
            <path d={svgPaths.pe0faf00} fill="var(--fill-0, white)" id="rect1006" />
            <path d={svgPaths.p217bbb00} fill="var(--fill-0, white)" id="rect1007" />
            <path d={svgPaths.p2f9fac00} fill="var(--fill-0, white)" id="rect1008" />
            <path d={svgPaths.p8e23a00} fill="var(--fill-0, white)" id="rect1009" />
            <path d={svgPaths.p9a50a80} fill="var(--fill-0, white)" id="rect1010" />
          </g>
          <g id="g1225">
            <path d={svgPaths.pcba5371} fill="var(--fill-0, white)" id="rect1226" />
            <path d={svgPaths.p20968800} fill="var(--fill-0, white)" id="rect1227" />
            <path d={svgPaths.p3e346b00} fill="var(--fill-0, white)" id="rect1228" />
            <path d={svgPaths.p27777180} fill="var(--fill-0, white)" id="rect1229" />
            <path d={svgPaths.p2f8d0b00} fill="var(--fill-0, white)" id="rect1230" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1231" />
            <path d={svgPaths.pcd41e70} fill="var(--fill-0, white)" id="rect1232" />
            <path d={svgPaths.p59be180} fill="var(--fill-0, white)" id="rect1233" />
            <path d={svgPaths.p7aafd30} fill="var(--fill-0, white)" id="rect1234" />
            <path d={svgPaths.p427e900} fill="var(--fill-0, white)" id="rect1235" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1236" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1237" />
            <path d={svgPaths.p11575100} fill="var(--fill-0, white)" id="rect1238" />
            <path d={svgPaths.paf94e00} fill="var(--fill-0, white)" id="rect1239" />
            <path d={svgPaths.p1d3b3b00} fill="var(--fill-0, white)" id="rect1240" />
            <path d={svgPaths.p1e79d700} fill="var(--fill-0, white)" id="rect1241" />
            <path d={svgPaths.p36d4e400} fill="var(--fill-0, white)" id="rect1242" />
            <path d={svgPaths.pc78ecf0} fill="var(--fill-0, white)" id="rect1243" />
          </g>
          <g id="g1244">
            <path d={svgPaths.p3b797500} fill="var(--fill-0, white)" id="rect1245" />
            <path d={svgPaths.p12e4b680} fill="var(--fill-0, white)" id="rect1246" />
            <path d={svgPaths.p3e00a8c0} fill="var(--fill-0, white)" id="rect1247" />
            <path d={svgPaths.p2fa66d00} fill="var(--fill-0, white)" id="rect1248" />
            <path d={svgPaths.p2997b600} fill="var(--fill-0, white)" id="rect1249" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1250" />
            <path d={svgPaths.p1783990} fill="var(--fill-0, white)" id="rect1251" />
            <path d={svgPaths.p29c93180} fill="var(--fill-0, white)" id="rect1252" />
            <path d={svgPaths.p3606db80} fill="var(--fill-0, white)" id="rect1253" />
            <path d={svgPaths.p267e4800} fill="var(--fill-0, white)" id="rect1254" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1255" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1256" />
            <path d={svgPaths.p23629900} fill="var(--fill-0, white)" id="rect1257" />
            <path d={svgPaths.p21052780} fill="var(--fill-0, white)" id="rect1258" />
            <path d={svgPaths.p32803e00} fill="var(--fill-0, white)" id="rect1259" />
            <path d={svgPaths.p1bbfe200} fill="var(--fill-0, white)" id="rect1260" />
            <path d={svgPaths.p2732cc80} fill="var(--fill-0, white)" id="rect1261" />
            <path d={svgPaths.p1d1ae590} fill="var(--fill-0, white)" id="rect1262" />
          </g>
          <g id="g1263">
            <path d={svgPaths.p3c4ca900} fill="var(--fill-0, white)" id="rect1264" />
            <path d={svgPaths.p355d9f00} fill="var(--fill-0, white)" id="rect1265" />
            <path d={svgPaths.p4bc7200} fill="var(--fill-0, white)" id="rect1266" />
            <path d={svgPaths.p19565200} fill="var(--fill-0, white)" id="rect1267" />
            <path d={svgPaths.p2e0d7700} fill="var(--fill-0, white)" id="rect1268" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1269" />
            <path d={svgPaths.p10c21c00} fill="var(--fill-0, white)" id="rect1270" />
            <path d={svgPaths.pf10e180} fill="var(--fill-0, white)" id="rect1271" />
            <path d={svgPaths.p2a9f8170} fill="var(--fill-0, white)" id="rect1272" />
            <path d={svgPaths.p18a45100} fill="var(--fill-0, white)" id="rect1273" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1274" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1275" />
            <path d={svgPaths.p3a9be000} fill="var(--fill-0, white)" id="rect1276" />
            <path d={svgPaths.p248d1800} fill="var(--fill-0, white)" id="rect1277" />
            <path d={svgPaths.p26f0f680} fill="var(--fill-0, white)" id="rect1278" />
            <path d={svgPaths.p2d329600} fill="var(--fill-0, white)" id="rect1279" />
            <path d={svgPaths.p294f38f0} fill="var(--fill-0, white)" id="rect1280" />
            <path d={svgPaths.p18f02a00} fill="var(--fill-0, white)" id="rect1281" />
          </g>
          <g id="g1282">
            <path d={svgPaths.p36d81600} fill="var(--fill-0, white)" id="rect1283" />
            <path d={svgPaths.p1600cd40} fill="var(--fill-0, white)" id="rect1284" />
            <path d={svgPaths.p310e9200} fill="var(--fill-0, white)" id="rect1285" />
            <path d={svgPaths.p2bb36000} fill="var(--fill-0, white)" id="rect1286" />
            <path d={svgPaths.p272147f0} fill="var(--fill-0, white)" id="rect1287" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1288" />
            <path d={svgPaths.p22e143f0} fill="var(--fill-0, white)" id="rect1289" />
            <path d={svgPaths.p1a9b6600} fill="var(--fill-0, white)" id="rect1290" />
            <path d={svgPaths.p2e4922f0} fill="var(--fill-0, white)" id="rect1291" />
            <path d={svgPaths.p62f6800} fill="var(--fill-0, white)" id="rect1292" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1293" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1294" />
            <path d={svgPaths.pe7a2a00} fill="var(--fill-0, white)" id="rect1295" />
            <path d={svgPaths.p2823c200} fill="var(--fill-0, white)" id="rect1296" />
            <path d={svgPaths.p37088100} fill="var(--fill-0, white)" id="rect1297" />
            <path d={svgPaths.p25463a00} fill="var(--fill-0, white)" id="rect1298" />
            <path d={svgPaths.p27c912f0} fill="var(--fill-0, white)" id="rect1299" />
            <path d={svgPaths.p28b7f000} fill="var(--fill-0, white)" id="rect1300" />
          </g>
          <g id="g1301">
            <path d={svgPaths.p14193100} fill="var(--fill-0, white)" id="rect1302" />
            <path d={svgPaths.p17672df2} fill="var(--fill-0, white)" id="rect1303" />
            <path d={svgPaths.p1931a780} fill="var(--fill-0, white)" id="rect1304" />
            <path d={svgPaths.p262f2e80} fill="var(--fill-0, white)" id="rect1305" />
            <path d={svgPaths.p3a407dc0} fill="var(--fill-0, white)" id="rect1306" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1307" />
            <path d={svgPaths.p30633700} fill="var(--fill-0, white)" id="rect1308" />
            <path d={svgPaths.p2fd7e00} fill="var(--fill-0, white)" id="rect1309" />
            <path d={svgPaths.p2d0b0a00} fill="var(--fill-0, white)" id="rect1310" />
            <path d={svgPaths.p11109000} fill="var(--fill-0, white)" id="rect1311" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1312" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1313" />
            <path d={svgPaths.p197cde00} fill="var(--fill-0, white)" id="rect1314" />
            <path d={svgPaths.p31d6b300} fill="var(--fill-0, white)" id="rect1315" />
            <path d={svgPaths.p3d80d600} fill="var(--fill-0, white)" id="rect1316" />
            <path d={svgPaths.pc149b00} fill="var(--fill-0, white)" id="rect1317" />
            <path d={svgPaths.p3300c180} fill="var(--fill-0, white)" id="rect1318" />
            <path d={svgPaths.p29f34180} fill="var(--fill-0, white)" id="rect1319" />
          </g>
          <g id="g1320">
            <path d={svgPaths.p38551300} fill="var(--fill-0, white)" id="rect1321" />
            <path d={svgPaths.p14917b00} fill="var(--fill-0, white)" id="rect1322" />
            <path d={svgPaths.p3f8b1e00} fill="var(--fill-0, white)" id="rect1323" />
            <path d={svgPaths.p186cf070} fill="var(--fill-0, white)" id="rect1324" />
            <path d={svgPaths.p1b41b680} fill="var(--fill-0, white)" id="rect1325" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1326" />
            <path d={svgPaths.p1e443000} fill="var(--fill-0, white)" id="rect1327" />
            <path d={svgPaths.p1054c680} fill="var(--fill-0, white)" id="rect1328" />
            <path d={svgPaths.p1fb68280} fill="var(--fill-0, white)" id="rect1329" />
            <path d={svgPaths.pab34eb0} fill="var(--fill-0, white)" id="rect1330" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1331" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1332" />
            <path d={svgPaths.p3c952c00} fill="var(--fill-0, white)" id="rect1333" />
            <path d={svgPaths.p1c913100} fill="var(--fill-0, white)" id="rect1334" />
            <path d={svgPaths.p1526f000} fill="var(--fill-0, white)" id="rect1335" />
            <path d={svgPaths.pebfe00} fill="var(--fill-0, white)" id="rect1336" />
            <path d={svgPaths.p1e259a00} fill="var(--fill-0, white)" id="rect1337" />
            <path d={svgPaths.pc327980} fill="var(--fill-0, white)" id="rect1338" />
          </g>
          <g id="g1339">
            <path d={svgPaths.p9ff9b00} fill="var(--fill-0, white)" id="rect1340" />
            <path d={svgPaths.p3af12800} fill="var(--fill-0, white)" id="rect1341" />
            <path d={svgPaths.p1730c3c0} fill="var(--fill-0, white)" id="rect1342" />
            <path d={svgPaths.p15429280} fill="var(--fill-0, white)" id="rect1343" />
            <path d={svgPaths.pffbc400} fill="var(--fill-0, white)" id="rect1344" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1345" />
            <path d={svgPaths.p1f18500} fill="var(--fill-0, white)" id="rect1346" />
            <path d={svgPaths.p39ec3860} fill="var(--fill-0, white)" id="rect1347" />
            <path d={svgPaths.p7aa8c00} fill="var(--fill-0, white)" id="rect1348" />
            <path d={svgPaths.p1c05fa00} fill="var(--fill-0, white)" id="rect1349" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1350" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1351" />
            <path d={svgPaths.p260c5e00} fill="var(--fill-0, white)" id="rect1352" />
            <path d={svgPaths.p3fdadd00} fill="var(--fill-0, white)" id="rect1353" />
            <path d={svgPaths.p29d4fb00} fill="var(--fill-0, white)" id="rect1354" />
            <path d={svgPaths.p2211d900} fill="var(--fill-0, white)" id="rect1355" />
            <path d={svgPaths.p3ea8600} fill="var(--fill-0, white)" id="rect1356" />
            <path d={svgPaths.p11bc6080} fill="var(--fill-0, white)" id="rect1357" />
          </g>
          <g id="g1358">
            <path d={svgPaths.p32780800} fill="var(--fill-0, white)" id="rect1359" />
            <path d={svgPaths.pd87efc1} fill="var(--fill-0, white)" id="rect1360" />
            <path d={svgPaths.p2d30b200} fill="var(--fill-0, white)" id="rect1361" />
            <path d={svgPaths.p17d9e780} fill="var(--fill-0, white)" id="rect1362" />
            <path d={svgPaths.p9317580} fill="var(--fill-0, white)" id="rect1363" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1364" />
            <path d={svgPaths.p3d162500} fill="var(--fill-0, white)" id="rect1365" />
            <path d={svgPaths.p3b891e00} fill="var(--fill-0, white)" id="rect1366" />
            <path d={svgPaths.p37694c00} fill="var(--fill-0, white)" id="rect1367" />
            <path d={svgPaths.pe9c3600} fill="var(--fill-0, white)" id="rect1368" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1369" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1370" />
            <path d={svgPaths.p3fa0fb00} fill="var(--fill-0, white)" id="rect1371" />
            <path d={svgPaths.p1e2af770} fill="var(--fill-0, white)" id="rect1372" />
            <path d={svgPaths.p2d179600} fill="var(--fill-0, white)" id="rect1373" />
            <path d={svgPaths.p3ba77f80} fill="var(--fill-0, white)" id="rect1374" />
            <path d={svgPaths.p37948880} fill="var(--fill-0, white)" id="rect1375" />
            <path d={svgPaths.p19fa9280} fill="var(--fill-0, white)" id="rect1376" />
          </g>
          <g id="g1377">
            <path d={svgPaths.p5322c00} fill="var(--fill-0, white)" id="rect1378" />
            <path d={svgPaths.p2c606680} fill="var(--fill-0, white)" id="rect1379" />
            <path d={svgPaths.p3885d290} fill="var(--fill-0, white)" id="rect1380" />
            <path d={svgPaths.p2193a9c0} fill="var(--fill-0, white)" id="rect1381" />
            <path d={svgPaths.p3a382c80} fill="var(--fill-0, white)" id="rect1382" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1383" />
            <path d={svgPaths.p176eb400} fill="var(--fill-0, white)" id="rect1384" />
            <path d={svgPaths.p2eacf00} fill="var(--fill-0, white)" id="rect1385" />
            <path d={svgPaths.p1fd60900} fill="var(--fill-0, white)" id="rect1386" />
            <path d={svgPaths.p2be6ae80} fill="var(--fill-0, white)" id="rect1387" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1388" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1389" />
            <path d={svgPaths.p2dc26180} fill="var(--fill-0, white)" id="rect1390" />
            <path d={svgPaths.p248f6100} fill="var(--fill-0, white)" id="rect1391" />
            <path d={svgPaths.p22ce4100} fill="var(--fill-0, white)" id="rect1392" />
            <path d={svgPaths.p3a146f80} fill="var(--fill-0, white)" id="rect1393" />
            <path d={svgPaths.p818c00} fill="var(--fill-0, white)" id="rect1394" />
            <path d={svgPaths.p3c1f4a00} fill="var(--fill-0, white)" id="rect1395" />
          </g>
          <g id="g1396">
            <path d={svgPaths.p9944c80} fill="var(--fill-0, white)" id="rect1397" />
            <path d={svgPaths.p10c72c80} fill="var(--fill-0, white)" id="rect1398" />
            <path d={svgPaths.p3d836480} fill="var(--fill-0, white)" id="rect1399" />
            <path d={svgPaths.p399cc620} fill="var(--fill-0, white)" id="rect1400" />
            <path d={svgPaths.p192c6e80} fill="var(--fill-0, white)" id="rect1401" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1402" />
            <path d={svgPaths.p25098f00} fill="var(--fill-0, white)" id="rect1403" />
            <path d={svgPaths.p2fec8b00} fill="var(--fill-0, white)" id="rect1404" />
            <path d={svgPaths.p24b30900} fill="var(--fill-0, white)" id="rect1405" />
            <path d={svgPaths.p17f88d00} fill="var(--fill-0, white)" id="rect1406" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1407" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1408" />
            <path d={svgPaths.p3be7e880} fill="var(--fill-0, white)" id="rect1409" />
            <path d={svgPaths.pbe87cf2} fill="var(--fill-0, white)" id="rect1410" />
            <path d={svgPaths.p3fa43480} fill="var(--fill-0, white)" id="rect1411" />
            <path d={svgPaths.paa51840} fill="var(--fill-0, white)" id="rect1412" />
            <path d={svgPaths.p2dfa4700} fill="var(--fill-0, white)" id="rect1413" />
            <path d={svgPaths.p3986d80} fill="var(--fill-0, white)" id="rect1414" />
          </g>
          <g id="g1415">
            <path d={svgPaths.p3e991f80} fill="var(--fill-0, white)" id="rect1416" />
            <path d={svgPaths.pb84ed00} fill="var(--fill-0, white)" id="rect1417" />
            <path d={svgPaths.p1a90300} fill="var(--fill-0, white)" id="rect1418" />
            <path d={svgPaths.p27b2b080} fill="var(--fill-0, white)" id="rect1419" />
            <path d={svgPaths.pb87d900} fill="var(--fill-0, white)" id="rect1420" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1421" />
            <path d={svgPaths.p32b2e400} fill="var(--fill-0, white)" id="rect1422" />
            <path d={svgPaths.p21938300} fill="var(--fill-0, white)" id="rect1423" />
            <path d={svgPaths.p34a5ab00} fill="var(--fill-0, white)" id="rect1424" />
            <path d={svgPaths.p2e681500} fill="var(--fill-0, white)" id="rect1425" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1426" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1427" />
            <path d={svgPaths.p85e4e00} fill="var(--fill-0, white)" id="rect1428" />
            <path d={svgPaths.p1f6b5680} fill="var(--fill-0, white)" id="rect1429" />
            <path d={svgPaths.p4e62cc0} fill="var(--fill-0, white)" id="rect1430" />
            <path d={svgPaths.pabc5d80} fill="var(--fill-0, white)" id="rect1431" />
            <path d={svgPaths.p3f482a00} fill="var(--fill-0, white)" id="rect1432" />
            <path d={svgPaths.pbb25c00} fill="var(--fill-0, white)" id="rect1433" />
          </g>
          <g id="g1668">
            <path d={svgPaths.p101960c0} fill="var(--fill-0, #D90000)" id="rect1224" />
            <path d={svgPaths.p35a4a750} fill="var(--fill-0, #D90000)" id="rect1645" />
            <path d={svgPaths.pf2bd700} fill="var(--fill-0, #D90000)" id="rect1646" />
            <path d={svgPaths.p2f893200} fill="var(--fill-0, #D90000)" id="rect1647" />
            <path d={svgPaths.pb45ae00} fill="var(--fill-0, #D90000)" id="rect1648" />
            <path d={svgPaths.p3fa93900} fill="var(--fill-0, #D90000)" id="rect1649" />
            <path d={svgPaths.p6550680} fill="var(--fill-0, #D90000)" id="rect1650" />
            <path d={svgPaths.p3c823f00} fill="var(--fill-0, #D90000)" id="rect1651" />
            <path d={svgPaths.p6dd4600} fill="var(--fill-0, #D90000)" id="rect1652" />
            <path d={svgPaths.p29df9d00} fill="var(--fill-0, #D90000)" id="rect1653" />
            <path d={svgPaths.pfa64e80} fill="var(--fill-0, #D90000)" id="rect1654" />
            <path d={svgPaths.pd366780} fill="var(--fill-0, #D90000)" id="rect1655" />
            <path d={svgPaths.p155d9300} fill="var(--fill-0, #D90000)" id="rect1656" />
            <path d={svgPaths.p1be18c00} fill="var(--fill-0, #D90000)" id="rect1657" />
            <path d={svgPaths.p213a7b00} fill="var(--fill-0, #D90000)" id="rect1658" />
            <path d={svgPaths.p2a766200} fill="var(--fill-0, #D90000)" id="rect1659" />
            <path d={svgPaths.p5e3d500} fill="var(--fill-0, #D90000)" id="rect1660" />
            <path d={svgPaths.pe57bd00} fill="var(--fill-0, #D90000)" id="rect1661" />
            <path d={svgPaths.p2d480e00} fill="var(--fill-0, #D90000)" id="rect1662" />
            <path d={svgPaths.p2ab6ba70} fill="var(--fill-0, #D90000)" id="rect1663" />
            <path d={svgPaths.p4e9000} fill="var(--fill-0, #D90000)" id="rect1664" />
            <path d={svgPaths.p24108a80} fill="var(--fill-0, #D90000)" id="rect1665" />
            <path d={svgPaths.p15a7ff00} fill="var(--fill-0, #D90000)" id="rect1667" />
          </g>
          <g id="g1692">
            <path d={svgPaths.p9bff280} fill="var(--fill-0, #239E3F)" id="rect1693" />
            <path d={svgPaths.p2fba3f80} fill="var(--fill-0, #239E3F)" id="rect1694" />
            <path d={svgPaths.p33459080} fill="var(--fill-0, #239E3F)" id="rect1695" />
            <path d={svgPaths.p292dc100} fill="var(--fill-0, #239E3F)" id="rect1696" />
            <path d={svgPaths.p14b2ab00} fill="var(--fill-0, #239E3F)" id="rect1697" />
            <path d={svgPaths.p1b7eff80} fill="var(--fill-0, #239E3F)" id="rect1698" />
            <path d={svgPaths.p3e56100} fill="var(--fill-0, #239E3F)" id="rect1699" />
            <path d={svgPaths.p8977e00} fill="var(--fill-0, #239E3F)" id="rect1700" />
            <path d={svgPaths.p2d174780} fill="var(--fill-0, #239E3F)" id="rect1701" />
            <path d={svgPaths.p1c873000} fill="var(--fill-0, #239E3F)" id="rect1702" />
            <path d={svgPaths.p2034ae00} fill="var(--fill-0, #239E3F)" id="rect1703" />
            <path d={svgPaths.p2fdaf280} fill="var(--fill-0, #239E3F)" id="rect1704" />
            <path d={svgPaths.p2d347280} fill="var(--fill-0, #239E3F)" id="rect1705" />
            <path d={svgPaths.p378d9c00} fill="var(--fill-0, #239E3F)" id="rect1706" />
            <path d={svgPaths.p191d500} fill="var(--fill-0, #239E3F)" id="rect1707" />
            <path d={svgPaths.p2d9f4ef0} fill="var(--fill-0, #239E3F)" id="rect1708" />
            <path d={svgPaths.p21efc580} fill="var(--fill-0, #239E3F)" id="rect1709" />
            <path d={svgPaths.pf10a780} fill="var(--fill-0, #239E3F)" id="rect1710" />
            <path d={svgPaths.p1f375000} fill="var(--fill-0, #239E3F)" id="rect1711" />
            <path d={svgPaths.p47024f0} fill="var(--fill-0, #239E3F)" id="rect1712" />
            <path d={svgPaths.p1efd5f00} fill="var(--fill-0, #239E3F)" id="rect1713" />
            <path d={svgPaths.p16c25480} fill="var(--fill-0, #239E3F)" id="rect1714" />
            <path d={svgPaths.p2312fa80} fill="var(--fill-0, #239E3F)" id="rect1715" />
          </g>
          <g id="g1043">
            <path clipRule="evenodd" d={svgPaths.p2dfc0a00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1928" />
            <path clipRule="evenodd" d={svgPaths.p1dc6c400} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1929" />
            <path clipRule="evenodd" d={svgPaths.p2cf174f0} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1930" />
            <path clipRule="evenodd" d={svgPaths.p2c6dee00} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1931" />
            <path clipRule="evenodd" d={svgPaths.p2e0e2500} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1932" />
            <path clipRule="evenodd" d={svgPaths.p379f9e80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1933" />
            <path clipRule="evenodd" d={svgPaths.p3c256000} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1934" />
            <path clipRule="evenodd" d={svgPaths.p21ec8b80} fill="var(--fill-0, #DA0000)" fillRule="evenodd" id="path1042" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_56_24903">
            <rect fill="white" height="13.3333" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Cell112() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 38">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="flag/Iran">
              <Iran19 />
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Iran</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[124px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Originator Country</p>
          </div>
        </div>
      </div>
      <Cell87 />
      <Cell88 />
      <Cell89 />
      <Cell90 />
      <Cell92 />
      <Cell94 />
      <Cell95 />
      <Cell96 />
      <Cell97 />
      <Cell98 />
      <Cell102 />
      <Cell103 />
      <Cell104 />
      <Cell105 />
      <Cell106 />
      <Cell108 />
      <Cell109 />
      <Cell110 />
      <Cell111 />
      <Cell112 />
    </div>
  );
}

function Cell113() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 01">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell114() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 02">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell115() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 3">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell116() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell117() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell118() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell119() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell120() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 8">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell121() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 9">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell122() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 10">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell124() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 11">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell126() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 12">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell131() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 13">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell132() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 14">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell134() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 15">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell136() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 16">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell137() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 17">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell138() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 18">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell139() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 19">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Cell140() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell 20">
      <div className="h-[40px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Acc-123</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[112px]">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Account ID</p>
          </div>
        </div>
      </div>
      <Cell113 />
      <Cell114 />
      <Cell115 />
      <Cell116 />
      <Cell117 />
      <Cell118 />
      <Cell119 />
      <Cell120 />
      <Cell121 />
      <Cell122 />
      <Cell124 />
      <Cell126 />
      <Cell131 />
      <Cell132 />
      <Cell134 />
      <Cell136 />
      <Cell137 />
      <Cell138 />
      <Cell139 />
      <Cell140 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[914px]">
      <Frame21 />
      <Frame30 />
      <Frame29 />
      <Frame15 />
      <Frame22 />
      <Frame23 />
      <Frame24 />
      <Frame16 />
      <Frame25 />
      <Frame26 />
      <Frame27 />
      <Frame28 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex h-[409px] items-start overflow-clip px-[16px] relative shrink-0">
      <Frame31 />
    </div>
  );
}

function Content4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-full" data-name="Content">
      <Frame18 />
      <Frame17 />
    </div>
  );
}

function Transactions1() {
  return (
    <div className="absolute h-[503px] left-[23px] rounded-[6px] top-[391px] w-[946px]" data-name="Transactions">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <TitleBar1 />
        <Content4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="bg-clip-text bg-gradient-to-r font-['Inter:Semi_Bold',sans-serif] font-semibold from-[#0074e8] leading-[18px] not-italic relative shrink-0 text-[12px] text-[transparent] to-[#a933fb] whitespace-nowrap">Generated by AI Disclaimer</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="absolute bg-[#f8fafc] bottom-0 content-stretch flex flex-col h-[32px] items-center justify-center left-0 px-[24px] py-[4px] w-[993px]">
      <div className="content-stretch flex gap-[4px] items-center justify-center px-[4px] relative rounded-[3px] shrink-0" data-name="button">
        <Label2 />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p32f50700} fill="url(#paint0_linear_56_25492)" id="Vector" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_56_25492" x1="4.96705e-08" x2="13.3333" y1="6.66667" y2="6.66667">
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

function Frame33() {
  return (
    <div className="absolute h-[950px] left-0 top-[72px] w-[993px]">
      <Transactions />
      <Transactions1 />
      <Frame32 />
    </div>
  );
}

export default function Frame34() {
  return (
    <div className="relative size-full">
      <div className="absolute content-stretch flex h-[842px] items-start right-0 top-0" data-name="Copilot">
        <div className="content-stretch flex h-full items-start relative shrink-0" data-name="AI_copilot_framework">
          <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[342px]" data-name="_AI_copilot_exploration" style={{ backgroundImage: "linear-gradient(102.271deg, rgb(204, 227, 252) 0%, rgb(247, 243, 250) 52.877%, rgb(255, 251, 248) 100%)" }}>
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
                  <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] min-h-px min-w-px not-italic relative text-[#25282e] text-[18px]">AI Copilot Exploration</p>
                  <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="plus">
                      <div className="absolute inset-[17.71%]" data-name="Union">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5 15.5">
                          <path d={svgPaths.p3143c300} fill="var(--fill-0, #656C78)" id="Union" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <PlaceContent />
            <div className="bg-white relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-name="user_text_input">
              <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input_text">
                  <Field />
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 content-stretch flex items-start left-0 top-0" data-name="divider">
              <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="surface" />
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col gap-[117px] h-full isolate items-center relative shrink-0 w-[40px]" data-name="AI_copilot_framework">
            <TopSection />
            <div className="absolute bottom-0 content-stretch flex items-start left-0 top-0 z-[1]" data-name="divider">
              <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="surface" />
            </div>
          </div>
        </div>
      </div>
      <TitleBarSmall />
      <Frame33 />
    </div>
  );
}