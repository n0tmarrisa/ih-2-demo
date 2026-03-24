import svgPaths from "./svg-v6lyz9mmux";

function SearchEngine() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Search engine">
      <p className="relative shrink-0 text-[#656c78]">{`Search Engine: `}</p>
      <p className="relative shrink-0 text-[#25282e]">{` Google`}</p>
    </div>
  );
}

function FinancialCrimeRelevance() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Financial crime relevance">
      <p className="relative shrink-0 text-[#656c78]">Financial crime relevance:</p>
      <p className="relative shrink-0 text-[#25282e]">High</p>
    </div>
  );
}

function Details() {
  return (
    <div className="content-start flex flex-wrap font-['Inter:Regular',sans-serif] font-normal gap-[8px_16px] items-start leading-[18px] not-italic relative shrink-0 text-[14px] w-full whitespace-nowrap" data-name="details">
      <SearchEngine />
      <FinancialCrimeRelevance />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Link">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#0074e8] text-[16px] whitespace-nowrap">John Roland - Wikipedia</p>
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="open_in_new">
        <div className="absolute inset-[12.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1a01c580} fill="var(--fill-0, #0074E8)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function WebSearchResult() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Web search result">
      <Link />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">{`https://uk.wikipedia.com/in/4bba63131`}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-w-full not-italic relative shrink-0 text-[#25282e] text-[14px] w-[min-content]">John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began...</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-name="Text">
      <Details />
      <WebSearchResult />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#0074e8] text-[12px] whitespace-nowrap">Save</p>
    </div>
  );
}

function SearchResultSection() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Search result section">
      <Text />
      <div className="content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Style=Outlined">
          <div className="absolute inset-[12.5%_16.67%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 12">
              <path d={svgPaths.pd2ae5c0} fill="var(--fill-0, #0074E8)" id="Vector" />
            </svg>
          </div>
        </div>
        <Label />
      </div>
    </div>
  );
}

function StarFourPointsOutline() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="star-four-points-outline">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_17_11222)" id="star-four-points-outline">
          <path d={svgPaths.p123e3f00} fill="url(#paint0_linear_17_11222)" id="Vector" />
          <path d={svgPaths.p11f75900} fill="url(#paint1_linear_17_11222)" id="Vector_2" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_17_11222" x1="0.828125" x2="14.2612" y1="5.83594" y2="5.93716">
            <stop stopColor="#0074E8" />
            <stop offset="1" stopColor="#A933FB" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_17_11222" x1="10.8281" x2="19.2238" y1="0.835937" y2="0.8992">
            <stop stopColor="#0074E8" />
            <stop offset="1" stopColor="#A933FB" />
          </linearGradient>
          <clipPath id="clip0_17_11222">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#e6f7ff] content-stretch flex items-center justify-center p-[6px] relative rounded-[1000px] shrink-0">
      <StarFourPointsOutline />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="title">
      <Frame />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Copilot summary</p>
    </div>
  );
}

function SummaryFromGenAi() {
  return (
    <div className="bg-[rgba(230,247,255,0.3)] relative rounded-[6px] shrink-0 w-full" data-name="Summary from Gen AI">
      <div aria-hidden="true" className="absolute border border-[#0074e8] border-solid inset-[-0.5px] pointer-events-none rounded-[6.5px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[16px] pt-[8px] px-[16px] relative w-full">
        <Title />
        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[20px] min-h-px min-w-px not-italic relative text-[#25282e] text-[14px] w-full">John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began. Google Search is a search engine developed by Google that helps users find information on the internet using keywords and phrases. It uses a complex algorithm to rank and display results based on relevance and quality. It also offers features like autocomplete, advanced search options.</p>
      </div>
    </div>
  );
}

function Box() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pb-[16px] relative shrink-0 w-full" data-name="Box">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <SearchResultSection />
      <SummaryFromGenAi />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-white content-stretch flex flex-col items-start left-0 pt-[16px] px-[16px] top-0 w-[1274px]" data-name="Web search Card">
        <Box />
      </div>
    </div>
  );
}