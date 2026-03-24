import { useState } from "react";
import svgPaths from "../../imports/svg-hkbtj4s4ou";

interface SearchResult {
  id: number;
  searchEngine: string;
  relevance: string;
  title: string;
  url: string;
  description: string;
  summary: string;
}

const mockResults: SearchResult[] = [
  {
    id: 1,
    searchEngine: "Google",
    relevance: "High",
    title: "John Roland - Wikipedia",
    url: "https://uk.wikipedia.com/in/4bba63131",
    description:
      "John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began...",
    summary:
      "John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began. Google Search is a search engine developed by Google that helps users find information on the internet using keywords and phrases. It uses a complex algorithm to rank and display results based on relevance and quality. It also offers features like autocomplete, advanced search options.",
  },
  {
    id: 2,
    searchEngine: "Google",
    relevance: "High",
    title: "John Roland - Wikipedia",
    url: "https://uk.wikipedia.com/in/4bba63131",
    description:
      "John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began...",
    summary:
      "John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began. Google Search is a search engine developed by Google that helps users find information on the internet using keywords and phrases. It uses a complex algorithm to rank and display results based on relevance and quality. It also offers features like autocomplete, advanced search options.",
  },
  {
    id: 3,
    searchEngine: "Google",
    relevance: "Low",
    title: "John Roland - Wikipedia",
    url: "https://uk.wikipedia.com/in/4bba63131",
    description:
      "John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began...",
    summary:
      "John Roland (November 25, 1941 – May 7, 2023) was an American news presenter and reporter. Pittsburgh native Roland began. Google Search is a search engine developed by Google that helps users find information on the internet using keywords and phrases. It uses a complex algorithm to rank and display results based on relevance and quality. It also offers features like autocomplete, advanced search options.",
  },
];

function CopilotStarIcon({ id }: { id: string }) {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath={`url(#clip_${id})`}>
          <path
            d={svgPaths.p123e3f00}
            fill={`url(#grad0_${id})`}
          />
          <path
            d={svgPaths.p11f75900}
            fill={`url(#grad1_${id})`}
          />
        </g>
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id={`grad0_${id}`}
            x1="0.828125"
            x2="14.2612"
            y1="5.83594"
            y2="5.93716"
          >
            <stop stopColor="#0074E8" />
            <stop offset="1" stopColor="#A933FB" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id={`grad1_${id}`}
            x1="10.8281"
            x2="19.2238"
            y1="0.835937"
            y2="0.8992"
          >
            <stop stopColor="#0074E8" />
            <stop offset="1" stopColor="#A933FB" />
          </linearGradient>
          <clipPath id={`clip_${id}`}>
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SearchResultCard({ result, index }: { result: SearchResult; index: number }) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="flex flex-col items-start pt-[16px] px-[16px] relative w-full">
        {/* Box with bottom border */}
        <div className="flex flex-col gap-[16px] items-start pb-[16px] relative shrink-0 w-full">
          <div
            aria-hidden="true"
            className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none"
          />
          {/* Search result section */}
          <div className="flex gap-[8px] items-start relative shrink-0 w-full">
            {/* Text content */}
            <div className="flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative">
              {/* Details row */}
              <div className="content-start flex flex-wrap font-['Inter:Regular',sans-serif] font-normal gap-[8px_16px] items-start leading-[18px] text-[14px] w-full whitespace-nowrap">
                <div className="flex items-start shrink-0">
                  <span className="text-[#656c78]">{`Search Engine: `}</span>
                  <span className="text-[#25282e]">{` ${result.searchEngine}`}</span>
                </div>
                <div className="flex gap-[4px] items-start shrink-0">
                  <span className="text-[#656c78]">Financial crime relevance:</span>
                  <span className="text-[#25282e]">{result.relevance}</span>
                </div>
              </div>
              {/* Link & URL & Description */}
              <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
                <div className="flex gap-[4px] items-center shrink-0">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] text-[#0074e8] text-[16px] whitespace-nowrap">
                    {result.title}
                  </p>
                  <div className="overflow-clip relative shrink-0 size-[16px]">
                    <div className="absolute inset-[12.5%]">
                      <svg
                        className="absolute block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 12 12"
                      >
                        <path d={svgPaths.p1a01c580} fill="#0074E8" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] text-[#656c78] text-[14px] whitespace-nowrap">
                  {result.url}
                </p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] min-w-full text-[#25282e] text-[14px] w-[min-content]">
                  {result.description}
                </p>
              </div>
            </div>
            {/* Save button */}
            <button className="flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f4f8] transition-colors">
              <div
                aria-hidden="true"
                className="absolute border border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[3px]"
              />
              <div className="overflow-clip relative shrink-0 size-[16px]">
                <div className="absolute inset-[12.5%_16.67%]">
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 10.6667 12"
                  >
                    <path d={svgPaths.pd2ae5c0} fill="#0074E8" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center relative shrink-0">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#0074e8] text-[12px] whitespace-nowrap">
                  Save
                </p>
              </div>
            </button>
          </div>
          {/* Copilot summary */}
          <div className="bg-[rgba(230,247,255,0.3)] relative rounded-[6px] shrink-0 w-full">
            <div
              aria-hidden="true"
              className="absolute border border-[#0074e8] border-solid inset-[-0.5px] pointer-events-none rounded-[6.5px]"
            />
            <div className="flex flex-col gap-[16px] items-start pb-[16px] pt-[8px] px-[16px] relative w-full">
              {/* Title with icon */}
              <div className="flex gap-[8px] items-center shrink-0 w-full">
                <div className="bg-[#e6f7ff] flex items-center justify-center p-[6px] relative rounded-[1000px] shrink-0">
                  <CopilotStarIcon id={`star_${result.id}_${index}`} />
                </div>
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">
                  Copilot summary
                </p>
              </div>
              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[20px] min-h-px min-w-px text-[#25282e] text-[14px] w-full">
                {result.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pagination({
  currentPage,
  onPageChange,
}: {
  currentPage: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex flex-col items-start shrink-0 w-full">
      <div className="bg-white h-[64px] relative shrink-0 w-full">
        <div className="flex items-center justify-end size-full">
          <div className="flex gap-[8px] items-center justify-end px-[24px] py-[12px] size-full">
            <div className="flex gap-[2px] items-start shrink-0">
              {/* Prev */}
              <button
                className="flex items-center justify-center p-[8px] relative rounded-[40px] shrink-0 size-[40px] cursor-pointer hover:bg-[#f0f4f8] transition-colors"
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              >
                <div className="overflow-clip relative shrink-0 size-[24px]">
                  <div className="absolute inset-[26.12%_38.54%_26.04%_34.38%]">
                    <svg
                      className="absolute block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 6.49902 11.4816"
                    >
                      <path d={svgPaths.p1084f480} fill="#656C78" />
                    </svg>
                  </div>
                </div>
              </button>
              {/* Page 1 */}
              <button
                className={`flex items-center justify-center p-[8px] relative rounded-[40px] shrink-0 size-[40px] cursor-pointer transition-colors ${
                  currentPage === 1 ? "bg-[#e6f7ff]" : "hover:bg-[#f0f4f8]"
                }`}
                onClick={() => onPageChange(1)}
              >
                <p
                  className={`font-['Inter',sans-serif] leading-[21px] text-[14px] text-center whitespace-nowrap ${
                    currentPage === 1
                      ? "font-semibold text-[#005ac2]"
                      : "font-normal text-[#25282e]"
                  }`}
                >
                  1
                </p>
              </button>
              {/* Page 2 */}
              <button
                className={`flex items-center justify-center p-[8px] relative rounded-[40px] shrink-0 size-[40px] cursor-pointer transition-colors ${
                  currentPage === 2 ? "bg-[#e6f7ff]" : "hover:bg-[#f0f4f8]"
                }`}
                onClick={() => onPageChange(2)}
              >
                <p
                  className={`font-['Inter',sans-serif] leading-[21px] text-[14px] text-center whitespace-nowrap ${
                    currentPage === 2
                      ? "font-semibold text-[#005ac2]"
                      : "font-normal text-[#25282e]"
                  }`}
                >
                  2
                </p>
              </button>
              {/* Dots */}
              <div className="flex items-center justify-center p-[8px] relative rounded-[40px] shrink-0 size-[40px]">
                <div className="overflow-clip relative shrink-0 size-[24px]">
                  <div className="absolute inset-[42.71%_13.54%]">
                    <svg
                      className="absolute block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 17.5 3.5"
                    >
                      <path d={svgPaths.pc29b700} fill="#D0D7DE" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Next */}
              <button
                className="flex items-center justify-center p-[8px] relative rounded-[40px] shrink-0 size-[40px] cursor-pointer hover:bg-[#f0f4f8] transition-colors"
                onClick={() => onPageChange(currentPage + 1)}
              >
                <div className="overflow-clip relative shrink-0 size-[24px]">
                  <div className="absolute inset-[26.12%_38.54%_26.04%_34.38%]">
                    <svg
                      className="absolute block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 6.49902 11.4816"
                    >
                      <path d={svgPaths.p19f4be00} fill="#656C78" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebSearchContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      setHasSearched(true);
      setCurrentPage(1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      {/* Title Bar */}
      <div className="bg-white h-[48px] shrink-0 z-10">
        <div className="flex items-center px-[24px] py-[12px] size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">
            Web Search
          </p>
        </div>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

      {/* Content */}
      <div className="flex-1 overflow-auto bg-[#f0f4f8]">
        {/* Search parameters card */}
        <div className="mx-[24px] mt-[24px] rounded-[6px] relative bg-white">
          <div
            aria-hidden="true"
            className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]"
          />
          {/* Card title */}
          <div className="bg-white pt-[16px] px-[16px] rounded-tl-[6px] rounded-tr-[6px]">
            <div className="pb-[8px] relative">
              <div
                aria-hidden="true"
                className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none"
              />
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-[#25282e] leading-[18px]">
                Search parameters
              </p>
            </div>
          </div>
          {/* Search input row */}
          <div className="p-[16px]">
            <div className="flex items-center">
              {/* Input field */}
              <div className="bg-white h-[40px] relative rounded-bl-[3px] rounded-tl-[3px] flex-1">
                <div
                  aria-hidden="true"
                  className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-bl-[3px] rounded-tl-[3px]"
                />
                <div className="flex items-center size-full">
                  <div className="flex gap-[8px] items-center px-[12px] size-full">
                    <input
                      type="text"
                      placeholder="Enter search terms..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="flex-1 font-['Inter:Regular',sans-serif] font-normal text-[14px] text-[#25282e] leading-[21px] outline-none bg-transparent placeholder:text-[#656c78]"
                    />
                  </div>
                </div>
              </div>
              {/* Search button */}
              <button
                onClick={handleSearch}
                className="bg-[#0074e8] flex gap-[8px] h-[40px] items-center justify-center px-[20px] py-[9.5px] rounded-br-[3px] rounded-tr-[3px] shrink-0 cursor-pointer hover:bg-[#0063c6] transition-colors"
              >
                <div className="overflow-clip relative shrink-0 size-[20px]">
                  <div className="absolute inset-[13.56%]">
                    <svg
                      className="absolute block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 14.575 14.575"
                    >
                      <path d={svgPaths.p3863c300} fill="white" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-white leading-[21px] whitespace-nowrap">
                  {`Search `}
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Search results card */}
        {hasSearched && (
          <div className="mx-[24px] mt-[24px] rounded-[6px] relative">
            <div className="flex flex-col items-start overflow-hidden relative rounded-[6px] w-full">
              {/* Results title bar */}
              <div className="bg-white relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full">
                <div className="flex flex-col items-start pt-[16px] px-[16px] relative w-full">
                  <div className="flex flex-col items-start pb-[8px] relative shrink-0 w-full">
                    <div
                      aria-hidden="true"
                      className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none"
                    />
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] w-full">
                      Search results (24)
                    </p>
                  </div>
                </div>
              </div>

              {/* Result cards */}
              {mockResults.map((result, index) => (
                <SearchResultCard key={result.id} result={result} index={index} />
              ))}

              {/* Pagination */}
              <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
            </div>
            <div
              aria-hidden="true"
              className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]"
            />
          </div>
        )}

        {/* Bottom spacing */}
        <div className="h-[24px]" />
      </div>
    </div>
  );
}