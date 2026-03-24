import svgPaths from "./svg-ea414tv0tg";

function EnterText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative" data-name="enter_text">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">12/01/2023 - 12/01/2024</p>
      <div className="bg-black self-stretch shrink-0 w-px" data-name="caret" />
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center px-[8px] relative rounded-[3px] shrink-0 w-[188px]" data-name="field">
      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <EnterText />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="calendar">
        <div className="absolute inset-[13.54%_19.45%]" data-name="Union">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.77441 11.667">
            <path d={svgPaths.p167ffa00} fill="var(--fill-0, #656C78)" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[16px] top-[109px] w-[1256px]">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">CDD Risk Score Over Time</p>
      </div>
      <Field />
    </div>
  );
}

function AxisTitle() {
  return (
    <div className="h-full relative shrink-0" data-name="axis_title">
      <div className="content-stretch flex flex-col h-full items-start pb-[46px] pt-[3px] relative">
        <div className="flex h-[194px] items-center justify-center relative shrink-0 w-[15px]" style={{ "--transform-inner-width": "1183", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative text-[#656c78] text-[12px] text-right w-[194px]">Risk Score</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function YUnits() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[197px] items-end justify-between leading-[0] not-italic relative shrink-0 text-[#656c78] text-[12px]" data-name="y_units">
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[21px]">
        <p className="leading-[15px]">120</p>
      </div>
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[21px]">
        <p className="leading-[15px]">100</p>
      </div>
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[15px]">
        <p className="leading-[15px]">80</p>
      </div>
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[15px]">
        <p className="leading-[15px]">60</p>
      </div>
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[16px]">
        <p className="leading-[15px]">40</p>
      </div>
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[15px]">
        <p className="leading-[15px]">20</p>
      </div>
      <div className="flex flex-col h-px justify-center relative shrink-0 w-[8px]">
        <p className="leading-[15px]">0</p>
      </div>
    </div>
  );
}

function HorizontalLines() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center justify-between" data-name="horizontal_lines">
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
      <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="line" />
    </div>
  );
}

function VerticalLines() {
  return (
    <div className="absolute content-stretch flex inset-[1px_32px] items-center justify-between" data-name="vertical_lines">
      <div className="h-full relative shrink-0 w-px" data-name="line - 01">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 196">
          <path d="M0 0H1V196H0V0Z" fill="var(--fill-0, #E7ECF1)" id="line - 01" />
        </svg>
      </div>
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 02" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 03" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 04" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 05" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 06" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 07" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 08" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 09" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 10" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 11" />
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" data-name="line - 12" />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[331px] top-[4px]">
      <div className="absolute left-[638px] size-[12px] top-[4px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9180)" id="Ellipse 95" r="6.5" stroke="var(--stroke-0, #B5161B)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9180" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#FFD7D8" stopOpacity="0.25" />
                <stop offset="1" stopColor="#B5161B" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[432px] size-[12px] top-[110px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9178)" id="Ellipse 98" r="6.5" stroke="var(--stroke-0, #FFC929)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9178" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#FFF0C3" stopOpacity="0.25" />
                <stop offset="1" stopColor="#FFC929" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[534px] size-[12px] top-[52px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9176)" id="Ellipse 101" r="6.5" stroke="var(--stroke-0, #EB625D)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9176" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#FFCBC9" stopOpacity="0.25" />
                <stop offset="1" stopColor="#EB625D" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[629px] size-[12px] top-[4px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9174)" id="Ellipse 111" r="6.5" stroke="var(--stroke-0, #B5161B)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9174" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#FFD7D8" stopOpacity="0.25" />
                <stop offset="1" stopColor="#B5161B" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[331px] size-[12px] top-[150px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9168)" id="Ellipse 110" r="6.5" stroke="var(--stroke-0, #20A54C)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9168" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#81AC8F" stopOpacity="0.25" />
                <stop offset="1" stopColor="#20A54C" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[970px] size-[12px] top-[38px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9170)" id="Ellipse 108" r="6.5" stroke="var(--stroke-0, #DC2626)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9170" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#DC2626" stopOpacity="0" />
                <stop offset="1" stopColor="#DC2626" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[1059px] size-[12px] top-[39px]">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="url(#paint0_linear_11_9170)" id="Ellipse 108" r="6.5" stroke="var(--stroke-0, #DC2626)" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_9170" x1="7" x2="7" y1="-0.72973" y2="13">
                <stop stopColor="#DC2626" stopOpacity="0" />
                <stop offset="1" stopColor="#DC2626" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function PlotArea() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="plot_area">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="absolute bg-white bottom-[-1.5px] h-[7.5px] left-0 opacity-0 right-0" data-name="space" />
      <div className="absolute bg-white h-[7.5px] left-0 opacity-0 right-0 top-0" data-name="space" />
      <HorizontalLines />
      <VerticalLines />
      <Group />
    </div>
  );
}

function XValue11() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-12">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Dec ‘22</p>
    </div>
  );
}

function XValue10() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-11">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Jan ‘23</p>
    </div>
  );
}

function XValue9() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-10">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Feb ‘23</p>
    </div>
  );
}

function XValue8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-09">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Mar ‘23</p>
    </div>
  );
}

function XValue7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-08">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Apr ‘23</p>
    </div>
  );
}

function XValue6() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-07">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">May ‘23</p>
    </div>
  );
}

function XValue5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-06">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Jun ’23</p>
    </div>
  );
}

function XValue4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-05">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Jul ’23</p>
    </div>
  );
}

function XValue3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-04">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Aug ’23</p>
    </div>
  );
}

function XValue2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-03">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Sep ’23</p>
    </div>
  );
}

function XValue1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-02">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Oct ‘23</p>
    </div>
  );
}

function XValue() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-px" data-name="x-value-01">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] text-center whitespace-nowrap">Nov ‘23</p>
    </div>
  );
}

function XUnits() {
  return (
    <div className="relative shrink-0 w-full" data-name="x_units">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[32px] relative w-full">
          <XValue11 />
          <XValue10 />
          <XValue9 />
          <XValue8 />
          <XValue7 />
          <XValue6 />
          <XValue5 />
          <XValue4 />
          <XValue3 />
          <XValue2 />
          <XValue1 />
          <XValue />
        </div>
      </div>
    </div>
  );
}

function Space() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative" data-name="space">
      <PlotArea />
      <XUnits />
    </div>
  );
}

function ChartPlot() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[233px] items-start left-[16px] top-[151px] w-[1256px]" data-name="chart_plot">
      <AxisTitle />
      <YUnits />
      <Space />
    </div>
  );
}

function Slider() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start justify-center left-[25px] top-[394px] w-[1187px]" data-name="slider">
      <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="_chart_legend_categorical">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_chart_legend_item">
          <div className="bg-[#20a54c] rounded-[8px] shrink-0 size-[12px]" data-name="color" />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Low</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_chart_legend_item">
          <div className="bg-[#ffc929] rounded-[8px] shrink-0 size-[12px]" data-name="color" />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Medium</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_chart_legend_item">
          <div className="bg-[#eb625d] rounded-[8px] shrink-0 size-[12px]" data-name="color" />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">High</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_chart_legend_item">
          <div className="bg-[#b5161b] rounded-[8px] shrink-0 size-[12px]" data-name="color" />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Very High</p>
        </div>
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Latest Score Card</p>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items />
    </div>
  );
}

function Items1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="items">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#005ac2] text-[14px] whitespace-nowrap">Historical Scores</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0" data-name="content">
      <Items1 />
    </div>
  );
}

function Graph() {
  return (
    <div className="absolute content-stretch flex items-center left-0 px-[16px] top-[44px] w-[1288px]" data-name="Graph">
      <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative" data-name="tab_view_horizontal">
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content />
          <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full" data-name="indicator">
            <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="_tab_menu_horizontal">
          <Content1 />
          <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" data-name="indicator" />
        </div>
        <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative" data-name="indicator">
          <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">Compare</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Left Side">
      <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center opacity-30 px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <Label />
      </div>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[9px] items-start justify-end min-h-px min-w-px relative" data-name="Right Side">
      <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px]" data-name="button">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="settings">
          <div className="absolute inset-[8.33%_9.47%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4542 20">
              <path d={svgPaths.p306d88f0} fill="var(--fill-0, #656C78)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
        <LeftSide />
        <RightSide />
      </div>
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 02">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 3">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[76px] items-start relative shrink-0 w-[12px]" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-[12px]" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Space1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Space">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-[12px]" data-name="_table_header_item">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">&nbsp;</p>
          </div>
        </div>
      </div>
      <Cell8 />
      <Cell1 />
      <Cell2 />
      <Cell3 />
      <Cell4 />
    </div>
  );
}

function TableHeaderItem() {
  return <div className="bg-[#f0f4f8] content-stretch flex gap-[8px] h-[40px] items-center justify-center p-[8px] shrink-0" data-name="_table_header_item" />;
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[48px]" data-name="Cell 2">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                <path d={svgPaths.p8324e00} fill="var(--fill-0, #656C78)" id="Union" />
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

function Cell5() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[48px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                <path d={svgPaths.p8324e00} fill="var(--fill-0, #656C78)" id="Union" />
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

function Cell6() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[48px]" data-name="Cell 4">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                <path d={svgPaths.p8324e00} fill="var(--fill-0, #656C78)" id="Union" />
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

function Cell7() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[48px]" data-name="Cell 5">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                <path d={svgPaths.p8324e00} fill="var(--fill-0, #656C78)" id="Union" />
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

function Cell9() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[48px]" data-name="Cell 6">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
        <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0" data-name="interactive_icon">
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron-down">
            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                <path d={svgPaths.p8324e00} fill="var(--fill-0, #656C78)" id="Union" />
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

function ExpandControl() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Expand Control">
      <TableHeaderItem />
      <Cell />
      <Cell5 />
      <Cell6 />
      <Cell7 />
      <Cell9 />
    </div>
  );
}

function Cell10() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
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
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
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

function Cell12() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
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

function Cell13() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 3">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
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

function Cell14() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-center justify-center relative shrink-0 w-[40px]" data-name="Cell 4">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px px-[12px] relative" data-name="_table_row_item">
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

function Checkboxes() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Checkboxes">
      <div className="bg-[#f0f4f8] content-stretch flex h-[40px] items-center justify-center p-[8px] relative shrink-0" data-name="_table_item_selector/Checkbox">
        <div className="bg-white relative rounded-[6px] shrink-0 size-[24px]" data-name="checkbox_base">
          <div aria-hidden="true" className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]" />
        </div>
      </div>
      <Cell10 />
      <Cell11 />
      <Cell12 />
      <Cell13 />
      <Cell14 />
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">07/10/2023, 09:30:01</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">11/09/2023, 10:23:15</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">30/06/2023, 23:59:01</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">31/05/2023, 10:28:52</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">25/04/2023, 11:35:09</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ScoreDate() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[129px]" data-name="Score Date">
      <div className="bg-[#e6f7ff] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#005ac2] text-[14px]">Score Date</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort_ascending">
              <div className="absolute inset-[17.71%_13.55%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5815 12.917">
                  <path d={svgPaths.p12832200} fill="var(--fill-0, #005AC2)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p157c1300} fill="var(--fill-0, #005AC2)" id="Union" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">120</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">100</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">60</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">60</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">60</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function CddScore() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[125px]" data-name="CDD Score">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">CDD Score</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Batch</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Batch</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Batch</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Batch</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Real Time</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Source() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[181px]" data-name="Source">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Source</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">HIGH</p>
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

function Cell31() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">HIGH</p>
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

function Cell32() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#ffb600] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">MEDIUM</p>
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

function Cell33() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#ffb600] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">MEDIUM</p>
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

function Cell34() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="h-[76px] relative shrink-0 w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <div className="bg-[#ffb600] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0" data-name="tag">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">MEDIUM</p>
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

function CddRisk() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[174px]" data-name="CDD Risk">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">CDD Risk</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Assessment Complete</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Assessment Complete</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Assessment Complete</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Assessment Complete</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Outcome() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[176px]" data-name="Outcome">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Outcome</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 9">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">14/09/2023, 14:34:56</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 10">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ReviewedOn() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[150px]" data-name="Reviewed On">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px]">Closed On</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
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

function Cell45() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Ajay Patel</p>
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function ReviewedBy() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[149px]" data-name="Reviewed By">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] whitespace-pre-wrap">{`Closed  By`}</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="sort">
              <div className="absolute inset-[17.71%_19.8%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
                  <path d={svgPaths.p1f3fed70} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="filter">
              <div className="absolute inset-[14.58%_15.62%]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7528 14.167">
                  <path d={svgPaths.p170ed600} fill="var(--fill-0, #656C78)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Cell45 />
      <Cell46 />
      <Cell47 />
      <Cell48 />
      <Cell49 />
    </div>
  );
}

function Cell50() {
  return (
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 4">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 5">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 6">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 7">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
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
    <div className="content-stretch flex flex-col h-[77px] items-start relative shrink-0 w-full" data-name="Cell 8">
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="_table_row_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] size-full" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="divider">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" data-name="surface" />
      </div>
    </div>
  );
}

function Space2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Space">
      <div className="bg-[#f0f4f8] h-[40px] relative shrink-0 w-full" data-name="_table_header_item">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] size-full" />
        </div>
      </div>
      <Cell50 />
      <Cell51 />
      <Cell52 />
      <Cell53 />
      <Cell54 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative rounded-[6px] shrink-0 w-full">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[16px] relative w-full">
          <div className="bg-white content-stretch flex flex-col items-center relative rounded-bl-[6px] rounded-br-[6px] shrink-0 w-full" data-name="Buttons Over Table">
            <Frame />
          </div>
          <div className="bg-white content-stretch flex items-start relative shrink-0 w-[1256px]" data-name="CDD Score History Columns">
            <Space1 />
            <ExpandControl />
            <Checkboxes />
            <ScoreDate />
            <CddScore />
            <Source />
            <CddRisk />
            <Outcome />
            <ReviewedOn />
            <ReviewedBy />
            <Space2 />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function ScoreList() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip px-[16px] top-[430px] w-[1288px]" data-name="Score List">
      <Frame2 />
    </div>
  );
}

function TitleDescription() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Title + description">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
        <p className="leading-[18px]">KYC/CDD</p>
      </div>
    </div>
  );
}

function IconTitle() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Icon + title">
      <TitleDescription />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between py-[8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      <IconTitle />
    </div>
  );
}

function TitleBar() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 px-[16px] top-0 w-[1288px]" data-name="Title bar">
      <Container />
    </div>
  );
}

function KycCddPanel() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px overflow-clip relative rounded-[8px] w-[1288px]" data-name="KYC/CDD Panel">
      <Frame3 />
      <ChartPlot />
      <Slider />
      <Graph />
      <ScoreList />
      <TitleBar />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-end relative size-full">
      <KycCddPanel />
    </div>
  );
}