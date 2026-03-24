import { useState } from "react";
import svgPaths from "../../imports/svg-31bmxd4dv5";
import { NarrativeRightPanel } from "./NarrativeRightPanel";

// --- Icon helpers ---

function EditNoteIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[18.75%_12.22%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0883 10">
          <path d={svgPaths.p3b1a2a00} fill="#005AC2" />
        </svg>
      </div>
    </div>
  );
}

function EyeIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[18.75%_4.17%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 10">
          <path d={svgPaths.p2de2e900} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[22.06%_13.35%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7267 8.94">
          <path d={svgPaths.p13a00480} fill="white" />
        </svg>
      </div>
    </div>
  );
}

function ReviewLaterIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[18.6%_8.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 10.0467">
          <path d={svgPaths.p12b24100} fill="#005AC2" />
        </svg>
      </div>
    </div>
  );
}

function AISparkleIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[4.17%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path d={svgPaths.p3ed94500} fill="url(#aiGradNarr)" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="aiGradNarr" x1="0" x2="22" y1="0" y2="22">
              <stop stopColor="#0074E8" />
              <stop offset="1" stopColor="#A933FB" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[16.67%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path d={svgPaths.p14168ea0} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function ChevronDownSmall() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
          <path d={svgPaths.p3b7ede00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

// --- Data ---

interface NarrativeSection {
  id: string;
  title: string;
  content: React.ReactNode;
  status: "pending-review" | "approved" | "approved-blue";
}

const narrativeSections: NarrativeSection[] = [
  {
    id: "section-1",
    title: "I. SUBJECT INFORMATION",
    status: "pending-review",
    content: (
      <p>
        The subject of this Suspicious Activity Report is David Kowalski (Customer ID: CUS-2022-08841), a US citizen and
        Tampa, FL-based small business owner operating under a declared auto detailing business profile. The subject has
        maintained banking relationships with our institution since January 2023, holding a Business Checking account with
        an associated entity, Kowalski Partners LLC.
      </p>
    ),
  },
  {
    id: "section-2",
    title: "II. SUSPICIOUS ACTIVITY DESCRIPTION",
    status: "approved-blue",
    content: (
      <p>
        Between November 1–15, 2025, David Kowalski conducted a series of eight wire transfers totaling approximately
        $743,000 that exhibit multiple red flags consistent with money laundering and layering activities. Total account
        volume during the detection period reached $847,000, representing a significant deviation from established
        customer baseline.
      </p>
    ),
  },
  {
    id: "section-3",
    title: "III. KEY SUSPICIOUS INDICATORS",
    status: "approved-blue",
    content: (
      <div>
        <p className="mb-[12px]">
          <span className="font-['Inter',sans-serif] font-semibold">A. Transaction Velocity Anomaly</span>
          <br />
          The customer's international wire volume during the 14-day period represents a 6,200% increase compared to their
          12-month baseline activity of approximately $12,000 monthly. This dramatic spike in offshore wire activity occurred
          without corresponding business documentation or advance notice to the institution.
        </p>
        <p className="mb-[12px]">
          <span className="font-['Inter',sans-serif] font-semibold">B. Geographic Risk Factors</span>
          <br />
          All international transactions involved counterparties located in high-risk jurisdictions including the Cayman Islands,
          British Virgin Islands, and Singapore. These represent entirely new corridors for this customer, whose prior
          international activity was limited to occasional UK-bound client payments.
        </p>
        <p className="mb-[12px]">
          <span className="font-['Inter',sans-serif] font-semibold">C. Structural Patterns</span>
          <br />
          Funds moved rapidly through the subject's owned entity, Kowalski Partners LLC, before disbursement to offshore
          beneficiaries. The transaction pattern exhibits hallmarks of layering activity designed to obscure fund origins and
          beneficial ownership.
        </p>
        <p className="mb-[12px]">
          <span className="font-['Inter',sans-serif] font-semibold">D. Counterparty Analysis</span>
          <br />
          Network analysis identified Meridian Holdings Ltd (CUS-2020-12994) as a recipient of three wire transfers totaling
          $425,000. This entity exhibits characteristics consistent with shell companies:
        </p>
        <ul className="list-disc pl-[24px] mb-[12px]">
          <li>Registered in high-risk offshore jurisdiction</li>
          <li>Limited verifiable business operations</li>
          <li>Beneficial ownership structure obscured</li>
          <li>No documented commercial relationship with subject</li>
        </ul>
        <p>
          <span className="font-['Inter',sans-serif] font-semibold">E. Business Profile Mismatch</span>
          <br />
          The volume and nature of wire activity is fundamentally inconsistent with the subject's declared auto detailing
          business, which would typically involve domestic, cash-based transactions at significantly lower values. No
          documented business justification exists for the international transfers.
        </p>
      </div>
    ),
  },
  {
    id: "section-4",
    title: "IV. ADVERSE MEDIA & REGULATORY CONCERNS",
    status: "approved-blue",
    content: (
      <p>
        Cross-referencing with adverse media sources identified a March 2024 Wall Street Journal report indicating an
        active SEC investigation into Kowalski Partners over alleged misrepresentation of fund performance and client fee
        structures (94% match confidence). This securities fraud allegation presents significant concerns regarding the
        legitimacy of fund sources and the subject's declared business profile. Prior Customer Screening detection
        CS-2024-0892 confirmed the adverse media match.
      </p>
    ),
  },
  {
    id: "section-5",
    title: "V. INVESTIGATION ACTIONS TAKEN",
    status: "approved-blue",
    content: (
      <div>
        <p className="font-['Inter',sans-serif] font-semibold mb-[4px]">Our financial crimes investigation team conducted the following due diligence:</p>
        <ul className="list-disc pl-[24px]">
          <li>Comprehensive sanctions screening against OFAC, EU, and UN lists (no exact matches identified)</li>
          <li>Adverse media searches (SEC investigation confirmed via Wall Street Journal, March 2024)</li>
          <li>Network analysis revealing ownership links to Kowalski Partners LLC and transaction links to Meridian Holdings Ltd</li>
          <li>Review of 12-month transaction baseline and customer profile documentation</li>
          <li>Cross-case linkage review identifying prior escalated detection (AML-2024-1822, closed as inconclusive)</li>
          <li>Concurrent open detection review (AML-2025-2847 on Kowalski Partners LLC for funnel account activity)</li>
        </ul>
      </div>
    ),
  },
  {
    id: "section-6",
    title: "VI. CONCLUSION",
    status: "approved-blue",
    content: (
      <div>
        <p className="mb-[12px]">
          The totality of circumstances — including the dramatic velocity increase to 62× baseline, exposure to three new
          high-risk jurisdictions, layering patterns through owned entities, shell company indicators on beneficiaries, absence
          of business justification, and concurrent SEC investigation — creates a reasonable basis to suspect that these
          transactions may involve proceeds of criminal activity or attempts to disguise the nature, source, or ownership of
          illicit funds.
        </p>
        <p>
          This activity is inconsistent with the customer's declared auto detailing business profile and exhibits multiple
          characteristics consistent with money laundering layering typologies. Combined exposure across related subjects
          and detections totals approximately $1.35M.
        </p>
      </div>
    ),
  },
];

// --- Section status labels for right panel ---

const sectionCompletionTitles = [
  "Subject Information",
  "Suspicious Activity Description",
  "Key Suspicious Indicators",
  "Adverse Media Concerns",
  "Investigation Actions Taken",
  "Conclusion",
];

// --- Section Card ---

function SectionCard({
  section,
  isFirst,
  isSelected,
  onSelect,
  onKeep,
  onReviewLater,
}: {
  section: NarrativeSection;
  isFirst: boolean;
  isSelected: boolean;
  onSelect: () => void;
  onKeep?: () => void;
  onReviewLater?: () => void;
}) {
  const isPending = section.status === "pending-review";
  const bgColor = isPending ? "bg-[#fffce6]" : "bg-white";
  const borderColor = isPending ? "border-[#ffb600]" : "border-[#0074e8]";
  const barColor = isPending ? "bg-[#ffb600]" : "bg-[#0074e8]";

  return (
    <div
      className={`${bgColor} relative rounded-[6px] w-full cursor-pointer transition-shadow ${isSelected ? "ring-2 ring-[#0074e8] shadow-md" : "hover:shadow-sm"}`}
      onClick={onSelect}
    >
      <div className="flex overflow-clip rounded-[inherit] size-full">
        <div className="flex w-full">
          {/* Status bar */}
          <div className={`${barColor} w-[6px] shrink-0 rounded-l-[6px]`} />

          {/* Content */}
          <div className="flex-1 min-w-0 py-[12px] px-[16px]">
            {/* Section text */}
            <div className="font-['Inter',sans-serif] text-[16px] leading-[24px] text-[#25282e]">
              <p className="font-['Inter',sans-serif] font-bold mb-[4px]">{section.title}</p>
              <div>{section.content}</div>
            </div>

            {/* Action bar — only on first (pending review) section */}
            {isFirst && (
              <div className="flex items-center justify-between mt-[12px]">
                <div className="flex items-center gap-[8px]">
                  <button
                    onClick={onKeep}
                    className="bg-[#0074e8] flex items-center gap-[4px] h-[32px] px-[16px] py-[7px] rounded-[3px] border-none cursor-pointer hover:bg-[#005bb5] transition-colors"
                  >
                    <CheckIcon />
                    <span className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-white whitespace-nowrap">Keep It</span>
                  </button>
                  <button
                    onClick={onReviewLater}
                    className="flex items-center gap-[4px] h-[32px] px-[16px] py-[7px] rounded-[3px] border-none bg-transparent cursor-pointer hover:bg-[#e6f7ff] transition-colors"
                  >
                    <ReviewLaterIcon />
                    <span className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-[#005ac2] whitespace-nowrap">Review Later</span>
                  </button>
                </div>

                {/* AI prompt */}
                <div className="flex items-center gap-[8px] max-w-[460px] flex-1 ml-[16px]">
                  <div className="flex items-center shrink-0">
                    <AISparkleIcon />
                  </div>
                  <div className="flex-1 relative">
                    <div className="bg-white h-[32px] rounded-[3px] w-full relative">
                      <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <input
                        type="text"
                        placeholder={'For example "Expand sources to highlight core behaviours"'}
                        className="w-full h-full px-[8px] font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e] placeholder:text-[#656c78] bg-transparent border-none outline-none"
                      />
                    </div>
                  </div>
                  <button className="flex items-center justify-center shrink-0 size-[32px] rounded-[3px] p-[4px] bg-transparent border-none cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                    <ArrowRightIcon />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className={`absolute ${borderColor} border border-solid inset-0 pointer-events-none rounded-[6px]`} />
    </div>
  );
}

// --- Dropdown ---

function Dropdown({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative w-[160px]">
      <button
        onClick={() => setOpen(!open)}
        className="bg-white h-[32px] w-full rounded-[3px] relative flex items-center cursor-pointer border-none p-0"
      >
        <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="flex items-center gap-[8px] px-[8px] w-full">
          <span className="flex-1 font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e] text-left truncate">{value}</span>
          <ChevronDownSmall />
        </div>
      </button>
      {open && (
        <div className="absolute top-[34px] left-0 bg-white border border-[#d0d7de] rounded-[3px] w-full z-20 shadow-lg">
          {options.map((opt) => (
            <div
              key={opt}
              className={`px-[8px] py-[6px] cursor-pointer hover:bg-[#e6f7ff] font-['Inter',sans-serif] text-[12px] leading-[18px] ${
                opt === value ? "text-[#0074e8] bg-[#f0f8ff]" : "text-[#25282e]"
              }`}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- Main Component ---

export function NarrativeContent() {
  const [activeMode, setActiveMode] = useState<"review" | "source">("review");
  const [format, setFormat] = useState("FinCEN (US)");
  const [typology, setTypology] = useState("Structuring");
  const [selectedSection, setSelectedSection] = useState<number>(0);

  const formatOptions = ["FinCEN (US)", "FCA (UK)", "AUSTRAC (AU)", "FINTRAC (CA)"];
  const typologyOptions = ["Structuring", "Layering", "TBML", "Smurfing", "Round-Tripping"];

  // Derive section statuses: first section is "pending", rest are "approved"
  const sectionStatuses = narrativeSections.map((section, idx) => ({
    id: section.id,
    title: sectionCompletionTitles[idx],
    completed: section.status !== "pending-review",
  }));

  return (
    <div className="flex flex-col h-full bg-[#f0f4f8] overflow-hidden">
      {/* Top toolbar */}
      <div className="bg-white shrink-0 w-full relative">
        <div className="flex items-center justify-between px-[16px] py-[0px] h-[64px]">
          {/* Left: title + mode toggle */}
          <div className="flex items-center gap-[16px]">
            <p className="font-['Inter',sans-serif] font-bold text-[14px] leading-[18px] text-[#25282e] whitespace-nowrap">
              SAR Narrative [Draft]
            </p>

            {/* Mode toggle */}
            <div className="flex items-start">
              <button
                onClick={() => setActiveMode("review")}
                className={`flex items-center gap-[4px] h-[32px] px-[16px] py-[8px] rounded-l-[3px] border border-solid cursor-pointer transition-colors ${
                  activeMode === "review"
                    ? "bg-[#e6f7ff] border-[#0074e8]"
                    : "bg-transparent border-[#d0d7de] hover:bg-[#f0f4f8]"
                }`}
              >
                <EditNoteIcon />
                <span
                  className={`font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] whitespace-nowrap ${
                    activeMode === "review" ? "text-[#005ac2]" : "text-[#656c78]"
                  }`}
                >
                  Review Mode
                </span>
              </button>
              <button
                onClick={() => setActiveMode("source")}
                className={`flex items-center gap-[4px] h-[32px] px-[16px] py-[8px] rounded-r-[3px] border border-solid cursor-pointer transition-colors ml-[-1px] ${
                  activeMode === "source"
                    ? "bg-[#e6f7ff] border-[#0074e8]"
                    : "bg-transparent border-[#d0d7de] hover:bg-[#f0f4f8]"
                }`}
              >
                <EyeIcon />
                <span
                  className={`font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] whitespace-nowrap ${
                    activeMode === "source" ? "text-[#005ac2]" : "text-[#656c78]"
                  }`}
                >
                  Source Mode
                </span>
              </button>
            </div>
          </div>

          {/* Right: dropdowns */}
          <div className="flex items-center gap-[12px]">
            <Dropdown value={format} options={formatOptions} onChange={setFormat} />
            <Dropdown value={typology} options={typologyOptions} onChange={setTypology} />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-solid inset-0 pointer-events-none" />
      </div>

      {/* Main content area with side panel */}
      <div className="flex-1 flex overflow-hidden">
        {/* Scrollable narrative content */}
        <div className="flex-1 overflow-auto">
          <div className="p-[24px]">
            <div className="bg-white rounded-[12px] relative max-w-[980px]">
              <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[12px]" />

              {/* Inner content */}
              <div className="flex flex-col gap-[16px] p-[24px]">
                {narrativeSections.map((section, idx) => (
                  <SectionCard
                    key={section.id}
                    section={section}
                    isFirst={idx === 0}
                    isSelected={selectedSection === idx}
                    onSelect={() => setSelectedSection(idx)}
                    onKeep={() => {}}
                    onReviewLater={() => {}}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="shrink-0 overflow-auto border-l border-[#e7ecf1] bg-[#f0f4f8] p-[16px]">
          <NarrativeRightPanel
            selectedSectionIndex={selectedSection}
            sectionStatuses={sectionStatuses}
          />
        </div>
      </div>
    </div>
  );
}