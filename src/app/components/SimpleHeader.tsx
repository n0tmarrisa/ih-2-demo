import svgPaths from "../../imports/svg-qc1hlig2ch";

type ActiveView = "home" | "search" | "queue" | "risk" | "subjectDetails" | "relationships" | "cases" | "linksExplorer" | "transactions" | "webSearch" | "content" | "narrative" | "eventLog" | "subjectOverview" | "subjectProfile" | "detectionInbox" | "subjectRelationships" | "outputs" | "subjectContent" | "disclosureHistory" | "auditTrail";

type SubjectView = "detectionInbox" | "subjectDetails" | "subjectRelationships" | "outputs" | "subjectContent" | "disclosureHistory" | "auditTrail";

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

interface ActiveSubject {
  id: string;
  name: string;
}

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface SimpleHeaderProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  activeInvestigation: ActiveInvestigation | null;
  activeSubject: ActiveSubject | null;
  onBackToQueue: () => void;
  onBackToSubject?: () => void;
  onToggleSidebar?: () => void;
}

const subjectViewTabs: { key: SubjectView; label: string; badge?: number }[] = [
  { key: "detectionInbox", label: "Risks", badge: 2 },
  { key: "subjectDetails", label: "Subject Details" },
  { key: "subjectRelationships", label: "Relationships", badge: 4 },
  { key: "outputs", label: "Outputs", badge: 5 },
  { key: "subjectContent", label: "Content" },
  { key: "disclosureHistory", label: "Disclosure History", badge: 2 },
  { key: "auditTrail", label: "Audit Trail" },
];

const isSubjectView = (view: ActiveView): view is SubjectView =>
  view === "detectionInbox" || view === "subjectDetails" || view === "subjectRelationships" || view === "outputs" || view === "subjectContent" || view === "disclosureHistory" || view === "auditTrail";

function getBreadcrumbs(
  activeView: ActiveView,
  activeInvestigation: ActiveInvestigation | null,
  activeSubject: ActiveSubject | null,
  onViewChange: (view: ActiveView) => void,
  onBackToQueue: () => void,
  onBackToSubject?: () => void,
): BreadcrumbItem[] {
  const viewLabels: Record<string, string> = {
    home: "Home",
    search: "Search",
    queue: "Investigation Queue",
    risk: "Risks",
    subjectDetails: "Subject Details",
    relationships: "Relationships",
    cases: "Cases",
    linksExplorer: "Evidence Board",
    transactions: "Transactions",
    webSearch: "Web Research",
    content: "Content",
    narrative: "Narrative",
    eventLog: "Event Log",
    subjectOverview: "Subject Overview",
    subjectProfile: "Subject Profile",
    detectionInbox: "Risks",
    subjectRelationships: "Relationships",
    outputs: "Outputs",
    subjectContent: "Content",
    disclosureHistory: "Disclosure History",
    auditTrail: "Audit Trail",
  };

  // Top-level views get simple breadcrumbs
  if (activeView === "home" || activeView === "search" || activeView === "queue") {
    return [{ label: viewLabels[activeView] }];
  }

  // Subject-level views
  if (isSubjectView(activeView) && activeSubject) {
    return [
      { label: activeSubject.name },
    ];
  }

  // Inside an investigation with a subject context
  if (activeInvestigation && activeSubject) {
    return [
      { label: activeSubject.name, onClick: onBackToSubject },
      { label: activeInvestigation.name },
      { label: viewLabels[activeView] || activeView },
    ];
  }

  // Inside an investigation without subject context
  if (activeInvestigation) {
    return [
      { label: activeInvestigation.subject, onClick: onBackToSubject },
      { label: activeInvestigation.name },
      { label: viewLabels[activeView] || activeView },
    ];
  }

  // Fallback
  return [{ label: viewLabels[activeView] || activeView }];
}

export function SimpleHeader({ activeView, onViewChange, activeInvestigation, activeSubject, onBackToQueue, onBackToSubject, onToggleSidebar }: SimpleHeaderProps) {
  const breadcrumbs = getBreadcrumbs(activeView, activeInvestigation, activeSubject, onViewChange, onBackToQueue, onBackToSubject);
  const isInsideInvestigation = activeInvestigation !== null;
  const isInsideSubject = activeSubject !== null && isSubjectView(activeView);
  const showBackToQueue = isInsideSubject || isInsideInvestigation;

  return (
    <div className="bg-white w-full border-b border-[#e5e7eb]">
      {/* Top bar */}
      <div className="h-[56px] flex items-center px-[16px] md:px-[24px]">
        {/* Left side with back button, menu icon and breadcrumbs */}
        <div className="flex items-center gap-[12px] flex-1 min-w-0">
          {/* Mobile hamburger */}
          <button
            onClick={onToggleSidebar}
            className="flex items-center justify-center size-[36px] rounded-[6px] hover:bg-[#f0f4f8] transition-colors cursor-pointer md:hidden shrink-0"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="#25282e" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          {/* Back to Queue button */}
          {showBackToQueue && (
            <button
              onClick={onBackToQueue}
              className="flex items-center gap-[6px] cursor-pointer bg-transparent border-none p-0 shrink-0 group"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 8H4M4 8L8 4M4 8L8 12" stroke="#0074E8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-['Inter',sans-serif] text-[14px] text-[#0074e8] group-hover:underline">Back to Queue</span>
            </button>
          )}

          {/* Menu Icon */}
          {!showBackToQueue && (
            <div className="bg-[#f0f4f8] rounded-[4px] size-[32px] flex items-center justify-center shrink-0">
              <div className="size-[20px] rotate-180">
                <div className="overflow-clip relative size-[20px]">
                  <div className="absolute inset-[29.17%_12.5%]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 8.33333">
                      <path d={svgPaths.p119a0000} fill="#0074E8" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Breadcrumbs */}
          <div className="flex items-center gap-[8px] min-w-0 overflow-hidden">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              const isClickable = !isLast && crumb.onClick !== undefined;

              return (
                <div key={`${crumb.label}-${index}`} className="flex items-center gap-[8px] shrink-0">
                  {index > 0 && (
                    <p className="font-['Inter',sans-serif] text-[22px] leading-[28px] text-[#bac0c7] text-center tracking-[0.44px] w-[16px] select-none">
                      /
                    </p>
                  )}
                  {isClickable ? (
                    <button
                      onClick={crumb.onClick}
                      className="font-['Inter',sans-serif] text-[18px] leading-[22px] text-[#656c78] hover:text-[#0074e8] hover:underline cursor-pointer bg-transparent border-none p-0 transition-colors"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <p className={`font-['Inter',sans-serif] text-[18px] leading-[22px] text-[#656c78] ${isLast ? "font-bold" : ""}`}>
                      {crumb.label}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side — customer profile bar when inside subject */}
        <div className="flex items-center gap-[16px] shrink-0">
          {(isInsideSubject || isInsideInvestigation) && activeSubject && (
            <div className="flex items-center gap-[12px]">
              <div className="flex items-center gap-[6px]">
                <div className="size-[28px] rounded-full bg-[#0074e8] flex items-center justify-center shrink-0">
                  <span className="font-['Inter',sans-serif] text-[11px] text-white font-semibold">
                    {activeSubject.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <span className="font-['Inter',sans-serif] text-[14px] text-[#25282e] font-semibold">{activeSubject.name}</span>
              </div>
              <div className="flex items-center gap-[8px]">
                <span className="flex items-center gap-[4px]">
                  <span className="size-[8px] rounded-full bg-[#f59e0b]" />
                  <span className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">Medium</span>
                </span>
                <span className="flex items-center gap-[4px]">
                  <span className="size-[8px] rounded-full bg-[#dc2626]" />
                  <span className="font-['Inter',sans-serif] text-[12px] text-[#dc2626]">Expired</span>
                </span>
                <span className="flex items-center gap-[4px]">
                  <span className="size-[8px] rounded-full bg-[#0074e8]" />
                  <span className="font-['Inter',sans-serif] text-[12px] text-[#0074e8]">2 Detections</span>
                </span>
              </div>
            </div>
          )}
          {isInsideInvestigation && (
            <button className="bg-[#0074e8] h-[40px] px-[20px] py-[9.5px] rounded-[3px] flex items-center justify-center hover:bg-[#005bb5] transition-colors cursor-pointer">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px] text-white whitespace-nowrap">
                Make Decision
              </p>
            </button>
          )}
        </div>
      </div>

      {/* Subject-level tab bar */}
      {isInsideSubject && (
        <div className="flex items-end px-[16px] md:px-[24px] border-t border-[#e7ecf1] overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {subjectViewTabs.map((tab) => {
            const isActive = activeView === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => onViewChange(tab.key)}
                className={`flex items-center gap-[4px] px-[12px] py-[10px] cursor-pointer bg-transparent border-none border-b-2 transition-colors ${
                  isActive
                    ? "border-b-[#0074e8] text-[#0074e8]"
                    : "border-b-transparent text-[#656c78] hover:text-[#25282e]"
                }`}
              >
                <span className={`font-['Inter',sans-serif] text-[13px] whitespace-nowrap ${isActive ? "font-semibold" : ""}`}>
                  {tab.label}
                </span>
                {tab.badge !== undefined && (
                  <span className={`font-['Inter',sans-serif] text-[11px] px-[5px] py-[1px] rounded-[10px] ${
                    isActive ? "bg-[#e6f7ff] text-[#0074e8]" : "bg-[#f0f4f8] text-[#656c78]"
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}