import svgPaths from "../../imports/svg-octka7abp1";

// --- Data types ---

interface EscalationTrigger {
  label: string;
  value: string;
  color: string;
}

interface CustomerInfo {
  customerSince: string;
  location: string;
  riskScore: string;
  riskLevel: string;
  volume30Day: string;
}

interface PersonalInfo {
  dob: string;
  age: string;
  customerType: string;
  nationality: string;
  residencyStatus: string;
  customerRiskRating: string;
  businessType: string;
  businessTypeNote?: string;
  accounts: string;
  businessOwnerType: string;
}

interface AdverseMedia {
  title: string;
  description: string;
  source: string;
  date: string;
  confidence: string;
  verifyNote: string;
}

interface DetectionRule {
  text: string;
  tags: string[];
}

interface DetectionStat {
  value: string;
  label: string;
  sublabel: string;
}

interface BaselineStat {
  value: string;
  label: string;
  sublabel: string;
}

interface ComparisonRow {
  label: string;
  value: string;
  tag?: string;
  tagType?: "danger" | "warning" | "new";
}

interface RecommendedAction {
  title: string;
  description: string;
  severity: "critical" | "warning" | "neutral";
}

interface ReferenceInfo {
  reference: string;
  riskLevel: string;
  lastRefresh: string;
  alertCreated: string;
  createdBy: string;
  priorAlerts: string;
  priorAlertRef: string;
}

// --- Mock data ---

const recommendation = {
  text: "Recommendation: Likely Escalate — multiple risk indicators",
  confidence: "Unable to determine",
  bullets: [
    "Adverse media: Subject named in SEC investigation for securities fraud (2024)",
    "Wire pattern to offshore entities doesn't match declared business activity",
    "Rapid account balance changes — potential layering behavior",
  ],
};

const escalationTriggers: EscalationTrigger[] = [
  { label: "SAR History:", value: "None", color: "#dc2626" },
  { label: "PEP/Sanctions:", value: "Clear", color: "#dc2626" },
  { label: "Adverse Media:", value: "SEC investigation (2024)", color: "#dc2626" },
];

const highRiskJurisdiction = "High-Risk Jurisdiction: Cayman Islands, BVI";

const customerInfo: CustomerInfo = {
  customerSince: "January 2023",
  location: "Tampa, FL",
  riskScore: "45/100",
  riskLevel: "MEDIUM",
  volume30Day: "$78,400",
};

const personalInfo: PersonalInfo = {
  dob: "May 15, 1978",
  age: "47 years",
  customerType: "Small Business",
  nationality: "US Citizen",
  residencyStatus: "US Citizen",
  customerRiskRating: "Medium",
  businessType: "Auto Detailing",
  businessTypeNote: "(new)",
  accounts: "Business Checking",
  businessOwnerType: "Business Owner",
};

const adverseMedia: AdverseMedia = {
  title: "SEC Investigation — Securities Fraud Allegation",
  description:
    'Wall Street Journal, March 2024: "SEC Opens Investigation into Kowalski Partners over alleged misrepresentation of fund performance and client fee structures."',
  source: "Wall Street Journal",
  date: "Mar 15, 2024",
  confidence: "94%",
  verifyNote: "Verify: Confirm this refers to the same David Kowalski before escalating.",
};

const detectionRule: DetectionRule = {
  text: "Rule: Multiple large wire transfers to offshore jurisdictions inconsistent with declared business type",
  tags: ["OFFSHORE WIRES", "HIGH RISK JURISDICTION", "LAYERING PATTERN"],
};

const detectionStats: DetectionStat[] = [
  { value: "8", label: "Flagged Transactions", sublabel: "Wire Transfers" },
  { value: "$743,000", label: "Alert Amount", sublabel: "Across 8 Transfers" },
  { value: "14 Days", label: "Detection Window", sublabel: "Nov 1 - Nov 15, 2025" },
  { value: "3", label: "Destinations", sublabel: "Cayman, BVI, Singapore" },
];

const baselineStats: BaselineStat[] = [
  { value: "4", label: "Transactions/Month", sublabel: "Mostly Domestic" },
  { value: "$180,000", label: "Avg Monthly Volume", sublabel: "Range: $120K – $250K" },
  { value: "$12,000", label: "Avg Cash/Month", sublabel: "~7% of volume" },
  { value: "UK", label: "Typical Intl Destination", sublabel: "Client payments" },
];

const comparisonLeft: ComparisonRow[] = [
  { label: "Total volume this period", value: "$847,000", tag: "4.7x TYPICAL", tagType: "danger" },
  { label: "International Wire Volume", value: "$743,000", tag: "6.2 TYPICAL", tagType: "danger" },
  { label: "Wire Destinations", value: "Cayman, BVI, Singapore", tag: "NEW", tagType: "new" },
];

const comparisonRight: ComparisonRow[] = [
  { label: "Beneficiary Entities", value: "Shell Company Indicators", tag: "RISK", tagType: "danger" },
  { label: "Transaction Pattern", value: "Rapid In/Out", tag: "LAYERING", tagType: "danger" },
  { label: "Business Justification", value: "None documented", tag: "GAP", tagType: "danger" },
];

const analysisText =
  "Analysis: Multiple high-risk indicators. International wire volume is 62× typical, all to new offshore jurisdictions (Cayman, BVI, Singapore) with no documented business purpose. Combined with adverse media (SEC investigation) and rapid balance turnover suggesting layering, this requires escalation for SAR evaluation.";

const recommendedActions: RecommendedAction[] = [
  { title: "Escalate to L3", description: "Complex investigation, potential SAR", severity: "critical" },
  { title: "Refer to Fraud Team", description: "SEC investigation overlap", severity: "warning" },
  { title: "Make Case", description: "Formal investigation required", severity: "neutral" },
];

const referenceInfo: ReferenceInfo = {
  reference: "AML-2025-2891",
  riskLevel: "High",
  lastRefresh: "25-Oct-2025",
  alertCreated: "Nov 16, 2025",
  createdBy: "Auto-generated by TM system",
  priorAlerts: "1 Alert",
  priorAlertRef: "AML-2024-1822 (Closed)",
};

// --- Helper components ---

function DotIcon({ color }: { color: string }) {
  return (
    <div className="shrink-0 size-[16px] flex items-center justify-center">
      <svg width="11" height="11" viewBox="0 0 10.6667 10.6667" fill="none">
        <path d={svgPaths.p1529cd00} fill={color} />
      </svg>
    </div>
  );
}

function WarningIcon() {
  return (
    <div className="shrink-0 size-[24px] flex items-center justify-center">
      <svg width="18" height="16" viewBox="0 0 17.5 15.4736" fill="none">
        <path d={svgPaths.p3b8d8f00} fill="#b5161b" />
      </svg>
    </div>
  );
}

function Divider() {
  return <div className="w-px h-[18px] bg-[#e7ecf1] shrink-0" />;
}

function HorizontalRule() {
  return <div className="w-full h-px bg-[#e7ecf1]" />;
}

function Tag({ text, type = "danger" }: { text: string; type?: "danger" | "warning" | "new" | "risk" }) {
  const styles = {
    danger: "bg-[#fff2f0] text-[#b5161b]",
    warning: "bg-[#fffce6] text-[#895400]",
    new: "bg-[#fff2f0] text-[#b5161b]",
    risk: "bg-[#fff2f0] text-[#b5161b]",
  };
  return (
    <div className={`${styles[type]} flex items-center px-[6px] h-[20px] rounded-[3px]`}>
      <span className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] whitespace-nowrap">
        {text}
      </span>
    </div>
  );
}

// --- Section components ---

function RecommendationBanner() {
  return (
    <div className="bg-[#fff2f0] rounded-[6px] w-full relative overflow-hidden border border-[#b5161b]">
      <div className="flex items-center">
        <div className="bg-[#b5161b] w-[6px] self-stretch shrink-0" />
        <div className="flex-1 px-[16px] py-[12px]">
          <div className="flex gap-[8px] items-start">
            <WarningIcon />
            <div className="flex-1 flex flex-col gap-[8px]">
              <div className="flex items-start justify-between">
                <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#b5161b]">
                  {recommendation.text}
                </p>
                <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#b5161b] whitespace-nowrap ml-[16px]">
                  {recommendation.confidence}
                </p>
              </div>
              <ul className="list-disc ml-[21px] space-y-0">
                {recommendation.bullets.map((b) => (
                  <li key={b} className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#25282e]">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EscalationTriggersSection() {
  return (
    <div className="bg-[#f8fafc] rounded-[6px] w-full px-[12px] py-[16px] flex flex-col gap-[15px]">
      <div className="flex flex-col gap-[8px]">
        <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#656c78]">
          ESCALATION TRIGGERS
        </p>
        <HorizontalRule />
      </div>
      <div className="flex gap-[8px] items-center flex-wrap">
        {escalationTriggers.map((t, i) => (
          <div key={t.label} className="flex items-center gap-[4px]">
            {i > 0 && <Divider />}
            <DotIcon color={t.color} />
            <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] whitespace-nowrap">
              <span className="text-[#656c78]">{t.label}</span>
              <span className="text-[#25282e]"> {t.value}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-[4px]">
        <DotIcon color="#dc2626" />
        <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#656c78]">
          {highRiskJurisdiction}
        </p>
      </div>
    </div>
  );
}

function CustomerProfileSection() {
  return (
    <div className="grid grid-cols-4 gap-[16px] w-full">
      {/* Customer Since */}
      <div className="flex flex-col gap-[4px]">
        <div className="flex items-center gap-[8px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M5.33333 1.33333V4" stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.6667 1.33333V4" stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3ee34580} stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 6.66667H14" stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-['Inter',sans-serif] text-[14px] leading-[20px] text-[#45556c]">Customer Since</p>
        </div>
        <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[24px] text-[#0a0a0a]">
          {customerInfo.customerSince}
        </p>
      </div>
      {/* Location */}
      <div className="flex flex-col gap-[4px]">
        <div className="flex items-center gap-[8px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p14548f00} stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p17781bc0} stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-['Inter',sans-serif] text-[14px] leading-[20px] text-[#45556c]">Location</p>
        </div>
        <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[24px] text-[#0a0a0a]">
          {customerInfo.location}
        </p>
      </div>
      {/* Risk Score */}
      <div className="flex flex-col gap-[4px]">
        <div className="flex items-center gap-[8px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p37f49070} stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-['Inter',sans-serif] text-[14px] leading-[20px] text-[#45556c]">Risk Score</p>
        </div>
        <div className="flex items-center gap-[8px]">
          <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[24px] text-[#0a0a0a]">
            {customerInfo.riskScore}
          </p>
          <div className="bg-[#fffce6] flex items-center px-[8px] h-[24px] rounded-[6px]">
            <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#895400]">
              {customerInfo.riskLevel}
            </span>
          </div>
        </div>
      </div>
      {/* 30-Day Volume */}
      <div className="flex flex-col gap-[4px]">
        <div className="flex items-center gap-[8px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p3155f180} stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.pea6a680} stroke="#45556c" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-['Inter',sans-serif] text-[14px] leading-[20px] text-[#45556c]">30-Day Volume</p>
        </div>
        <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[24px] text-[#0a0a0a]">
          {customerInfo.volume30Day}
        </p>
      </div>
    </div>
  );
}

function PersonalInformationSection() {
  return (
    <div className="flex flex-col gap-[8px] w-full">
      <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e]">
        Personal Information
      </p>
      <div className="flex gap-[24px] py-[8px] flex-wrap">
        {/* Column 1 */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center gap-[3px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Date of Birth:</span>
            <div className="flex flex-col">
              <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
                {personalInfo.dob}
              </span>
              <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
                ({personalInfo.age})
              </span>
            </div>
          </div>
          <div className="flex items-center gap-[3px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Customer Type:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a] ml-[6px]">
              {personalInfo.customerType}
            </span>
          </div>
        </div>
        {/* Column 2 */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Nationality:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
              {personalInfo.nationality}
            </span>
          </div>
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Residency Status:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
              {personalInfo.residencyStatus}
            </span>
          </div>
        </div>
        {/* Column 3 */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center gap-[8px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Customer Risk Rating:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
              {personalInfo.customerRiskRating}
            </span>
          </div>
          <div className="flex items-center gap-[4px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Business Type:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
              {personalInfo.businessType}
            </span>
            {personalInfo.businessTypeNote && (
              <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
                {personalInfo.businessTypeNote}
              </span>
            )}
          </div>
        </div>
        {/* Column 4 */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center gap-[12px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Accounts:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
              {personalInfo.accounts}
            </span>
          </div>
          <div className="flex items-center gap-[4px]">
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#45556c]">Business Type:</span>
            <span className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#0a0a0a]">
              {personalInfo.businessOwnerType}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdverseMediaSection() {
  return (
    <div className="bg-[#fff2f0] rounded-[6px] w-full px-[12px] py-[16px] flex flex-col gap-[15px]">
      <div className="flex items-center gap-[15px]">
        <div className="flex items-center gap-[4px]">
          <DotIcon color="#dc2626" />
          <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e]">
            Adverse Media Hit
          </p>
        </div>
        <div className="bg-[#dc2626] flex items-center px-[8px] h-[24px] rounded-[6px]">
          <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-white whitespace-nowrap">
            REQUIRES REVIEW
          </span>
        </div>
      </div>

      <div className="bg-white rounded-[6px] border border-[#b5161b] px-[12px] py-[16px] flex flex-col gap-[8px]">
        <div>
          <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#25282e]">
            {adverseMedia.title}
          </p>
          <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-[#25282e]">
            {adverseMedia.description}
          </p>
        </div>
        <div className="flex gap-[12px] items-start">
          <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
            Source: {adverseMedia.source}
          </p>
          <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
            Date: {adverseMedia.date}
          </p>
          <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#dc2626]">
            Match Confidence: {adverseMedia.confidence}
          </p>
        </div>
      </div>

      <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#b5161b]">
        {adverseMedia.verifyNote}
      </p>
    </div>
  );
}

function DetectionEventSection() {
  return (
    <div className="flex flex-col gap-[16px] w-full">
      {/* Header */}
      <div className="flex flex-col gap-[12px]">
        <div className="flex items-center gap-[4px]">
          <DotIcon color="#dc2626" />
          <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e]">
            Detection Event
          </p>
        </div>
        <HorizontalRule />
      </div>

      {/* Rule card */}
      <div className="bg-[#fff2f0] rounded-[6px] border border-[#b5161b] overflow-hidden">
        <div className="flex items-center">
          <div className="bg-[#b5161b] w-[6px] self-stretch shrink-0" />
          <div className="flex-1 px-[16px] py-[12px] flex flex-col gap-[8px]">
            <p className="font-['Inter',sans-serif] font-bold text-[14px] leading-[18px] text-[#b5161b]">
              {detectionRule.text}
            </p>
            <div className="flex gap-[2px] flex-wrap">
              {detectionRule.tags.map((tag) => (
                <div key={tag} className="bg-[#dc2626] flex items-center px-[6px] h-[20px] rounded-[6px]">
                  <span className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-white whitespace-nowrap">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detection stat cards */}
      <div className="flex gap-[32px] w-full">
        {detectionStats.map((stat) => (
          <div
            key={stat.label}
            className="flex-1 min-w-[168px] bg-[#fff2f0] rounded-[6px] border border-[#b5161b] px-[16px] py-[14px] flex flex-col gap-[8px]"
          >
            <p className="font-['Inter',sans-serif] font-semibold text-[28px] leading-[35px] text-[#25282e] tracking-[0.56px]">
              {stat.value}
            </p>
            <div className="flex flex-col gap-[4px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#656c78]">
                {stat.label}
              </p>
              <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
                {stat.sublabel}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* View Flagged Transactions link */}
      <div className="flex justify-end w-full">
        <button className="flex items-center gap-[8px] px-[20px] py-[9.5px] bg-transparent border-none cursor-pointer hover:bg-[#f0f4f8] rounded-[3px] transition-colors">
          <span className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#005ac2]">
            View Flagged Transactions
          </span>
          <svg width="13" height="13" viewBox="0 0 13.3333 13.3333" fill="none">
            <path d={svgPaths.p8dfa900} fill="#005ac2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function CustomerBaselineSection() {
  return (
    <div className="bg-[#f8fafc] rounded-[6px] w-full px-[12px] py-[16px] flex flex-col gap-[12px]">
      <div className="flex items-center gap-[2px]">
        <div className="flex items-center gap-[4px]">
          <DotIcon color="#656c78" />
          <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e]">
            Customer Baseline
          </p>
        </div>
        <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78] ml-[2px]">-</span>
        <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78] ml-[2px]">
          What's typical for this customer (12-month average)
        </p>
      </div>

      <div className="flex gap-[32px] w-full">
        {baselineStats.map((stat) => (
          <div
            key={stat.label}
            className="flex-1 min-w-[168px] bg-white rounded-[6px] border border-[#e7ecf1] px-[16px] py-[14px] flex flex-col gap-[8px]"
          >
            <p className="font-['Inter',sans-serif] font-semibold text-[28px] leading-[35px] text-[#25282e] tracking-[0.56px]">
              {stat.value}
            </p>
            <div className="flex flex-col gap-[4px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-[#656c78]">
                {stat.label}
              </p>
              <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78]">
                {stat.sublabel}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComparisonSection() {
  return (
    <div className="flex flex-col gap-[16px] w-full">
      {/* Header */}
      <div className="flex items-center gap-[2px]">
        <div className="flex items-center gap-[4px]">
          <DotIcon color="#0074e8" />
          <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e]">
            Comparison
          </p>
        </div>
        <span className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78] ml-[2px]">-</span>
        <p className="font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#656c78] ml-[2px]">
          Detection event vs. baseline
        </p>
      </div>

      {/* Two-column comparison */}
      <div className="flex gap-[32px]">
        {/* Left column */}
        <div className="flex-1 flex flex-col gap-[10px]">
          {comparisonLeft.map((row, i) => (
            <div key={row.label}>
              <div className="flex items-center justify-between">
                <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-black">{row.label}</p>
                <div className="flex items-center gap-[8px]">
                  <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-black">{row.value}</p>
                  {row.tag && <Tag text={row.tag} type={row.tagType} />}
                </div>
              </div>
              {i < comparisonLeft.length - 1 && <div className="mt-[10px]"><HorizontalRule /></div>}
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="flex-1 flex flex-col gap-[10px]">
          {comparisonRight.map((row, i) => (
            <div key={row.label}>
              <div className="flex items-center justify-between">
                <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-black">{row.label}</p>
                <div className="flex items-center gap-[8px]">
                  <p className="font-['Inter',sans-serif] text-[14px] leading-[21px] text-black">{row.value}</p>
                  {row.tag && <Tag text={row.tag} type={row.tagType} />}
                </div>
              </div>
              {i < comparisonRight.length - 1 && <div className="mt-[10px]"><HorizontalRule /></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnalysisBanner() {
  return (
    <div className="bg-[#fff2f0] rounded-[6px] border border-[#b5161b] w-full px-[16px] py-[12px]">
      <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#b5161b]">
        {analysisText}
      </p>
    </div>
  );
}

function RecommendedActionsSection() {
  return (
    <div className="flex flex-col gap-[8px] w-full py-[12px]">
      <div className="flex items-center gap-[4px]">
        <DotIcon color="#dc2626" />
        <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e]">
          Recommended Actions
        </p>
      </div>

      <div className="flex gap-[12px] w-full">
        {recommendedActions.map((action) => {
          const borderColor =
            action.severity === "critical"
              ? "#b5161b"
              : action.severity === "warning"
              ? "#ffb600"
              : "#8c939f";
          const bgColor =
            action.severity === "critical"
              ? "#fff2f0"
              : action.severity === "warning"
              ? "#fffce6"
              : "#f8fafc";
          const textColor =
            action.severity === "critical"
              ? "#b5161b"
              : action.severity === "warning"
              ? "#895400"
              : "#656c78";
          return (
            <div
              key={action.title}
              className="w-[240px] rounded-[6px] h-[68px] flex items-center px-[12px] cursor-pointer hover:opacity-80 transition-opacity"
              style={{ backgroundColor: bgColor, border: `1px solid ${borderColor}` }}
            >
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px]" style={{ color: textColor }}>
                  {action.title}
                </p>
                <p className="font-['Inter',sans-serif] text-[12px] leading-[18px]" style={{ color: textColor }}>
                  {action.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="font-['Inter',sans-serif] text-[14px] leading-[18px] text-[#656c78]">
        <span className="font-bold">Before escalating:</span> Verify adverse media match refers to this customer.
      </p>
    </div>
  );
}

function ReferenceFooter() {
  return (
    <div className="flex flex-col gap-[12px] w-full">
      <HorizontalRule />
      <div className="flex gap-[48px] items-start">
        <div className="flex flex-col gap-[4px]">
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">Reference</p>
          <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#25282e]">
            {referenceInfo.reference}
          </p>
        </div>
        <div className="flex flex-col gap-[4px]">
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">Reference</p>
          <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#25282e]">
            {referenceInfo.riskLevel}
          </p>
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">
            Last refresh: {referenceInfo.lastRefresh}
          </p>
        </div>
        <div className="flex flex-col gap-[4px]">
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">Alert Created</p>
          <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#25282e]">
            {referenceInfo.alertCreated}
          </p>
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">
            {referenceInfo.createdBy}
          </p>
        </div>
        <div className="flex flex-col gap-[4px]">
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">Prior Alerts</p>
          <p className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[18px] text-[#25282e]">
            {referenceInfo.priorAlerts}
          </p>
          <p className="font-['Inter',sans-serif] text-[10px] leading-[12px] text-[#656c78]">
            {referenceInfo.priorAlertRef}
          </p>
        </div>
      </div>
    </div>
  );
}

// --- Main component ---

export function EvidenceBoardContent() {
  return (
    <div className="bg-[#f0f4f8] h-full overflow-y-auto">
      <div className="p-[24px]">
        <div className="bg-white border border-[#e7ecf1] w-full">
          <div className="flex flex-col gap-[24px] p-[24px]">
            <RecommendationBanner />
            <EscalationTriggersSection />
            <CustomerProfileSection />
            <PersonalInformationSection />
            <AdverseMediaSection />
            <DetectionEventSection />
            <CustomerBaselineSection />
            <ComparisonSection />
            <AnalysisBanner />
            <RecommendedActionsSection />
            <ReferenceFooter />
          </div>
        </div>
      </div>
    </div>
  );
}
