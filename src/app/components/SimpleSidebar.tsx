import { useState } from "react";
import svgPaths from "../../imports/svg-raud3cjkqt";
import svgExpandedPaths from "../../imports/svg-um3n0dyqty";
import imgAvatar from "figma:asset/f4173fe96f99e9394c6f9af2d032275938bd9008.png";

type ActiveView = "home" | "search" | "queue" | "risk" | "subjectDetails" | "relationships" | "cases" | "linksExplorer" | "transactions" | "webSearch" | "content" | "narrative" | "eventLog" | "subjectOverview" | "subjectProfile" | "detectionInbox" | "subjectRelationships" | "outputs" | "subjectContent" | "disclosureHistory" | "auditTrail";

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

interface ActiveSubject {
  id: string;
  name: string;
}

interface SimpleSidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  activeInvestigation: ActiveInvestigation | null;
  activeSubject: ActiveSubject | null;
  onBackToQueue: () => void;
  onBackToSubject: () => void;
  onOpenInvestigation?: (investigation: ActiveInvestigation) => void;
  onNotificationsOpen?: () => void;
}

// --- Mock investigation folders per subject ---

interface InvestigationFolder {
  id: string;
  name: string;
  subject: string;
  status: "active" | "draft" | "closed";
}

const subjectInvestigations: Record<string, InvestigationFolder[]> = {
  "David Kowalski": [
    { id: "INV-003a", name: "Wire Activity Review", subject: "David Kowalski", status: "active" },
    { id: "INV-003b", name: "SEC Media Match", subject: "David Kowalski", status: "draft" },
  ],
  "Williams & Torres": [
    { id: "INV-001a", name: "Structuring Pattern", subject: "Williams & Torres", status: "active" },
    { id: "INV-001b", name: "SAR Filing", subject: "Williams & Torres", status: "draft" },
  ],
  "Marcus Chen": [
    { id: "INV-005a", name: "TBML Investigation", subject: "Marcus Chen", status: "active" },
  ],
  "John Rolands": [
    { id: "INV-002a", name: "Unusual Activity", subject: "John Rolands", status: "active" },
    { id: "INV-002b", name: "KYC Refresh", subject: "John Rolands", status: "draft" },
  ],
  "Elena Marchetti": [
    { id: "INV-014a", name: "Velocity Anomaly", subject: "Elena Marchetti", status: "active" },
  ],
  "Patricia Okonkwo": [
    { id: "INV-019a", name: "Layering Review", subject: "Patricia Okonkwo", status: "active" },
  ],
  "Raj Patel": [
    { id: "INV-022a", name: "Round-Tripping", subject: "Raj Patel", status: "active" },
  ],
};

function getInvestigationsForSubject(subjectName: string): InvestigationFolder[] {
  return subjectInvestigations[subjectName] || [
    { id: "INV-default", name: "Primary Investigation", subject: subjectName, status: "active" as const },
  ];
}

// --- Icon Components ---

function SearchIcon() {
  return (
    <div className="absolute inset-[13.56%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.49 17.49">
        <path d={svgPaths.p3e2185f0} stroke="white" />
      </svg>
    </div>
  );
}

function HomeIcon() {
  return (
    <div className="absolute inset-[14.58%_8.33%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 17">
        <path d={svgPaths.p29a86440} stroke="white" />
      </svg>
    </div>
  );
}

function QueueIcon() {
  return (
    <div className="absolute inset-[12.5%_8.33%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
        <path d="M2 0C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0H2ZM2 2H18V10H14L12 13H8L6 10H2V2Z" fill="white" />
      </svg>
    </div>
  );
}

function FlagIcon() {
  return (
    <div className="absolute inset-[14.58%_18.75%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 17">
        <path d={svgPaths.pe496200} fill="white" />
      </svg>
    </div>
  );
}

function DashboardIcon() {
  return (
    <div className="absolute inset-[12.5%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <path d={svgPaths.p2a1f9300} fill="white" />
      </svg>
    </div>
  );
}

function CasesIcon() {
  return (
    <div className="absolute inset-[12.5%_6.25%_6.25%_12.5%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
        <path clipRule="evenodd" d={svgPaths.pf7dd400} fill="white" fillRule="evenodd" />
        <path d={svgPaths.p426d100} fill="white" />
      </svg>
    </div>
  );
}

function RelationshipsIcon() {
  return (
    <div className="absolute inset-[12.5%_2.08%_11.67%_2.08%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 18.2">
        <path clipRule="evenodd" d={svgPaths.p2b706400} fill="white" fillRule="evenodd" />
        <path d={svgPaths.p17ff3a00} fill="white" />
        <path d={svgPaths.p164f5580} fill="white" />
        <path d={svgPaths.pc43b900} fill="white" />
        <path d={svgPaths.p2f5e34c0} fill="white" />
        <path d={svgPaths.p1f6cb200} fill="white" />
        <path d={svgPaths.p163c9800} fill="white" />
      </svg>
    </div>
  );
}

function TransactionsIcon() {
  return (
    <div className="absolute inset-[0_4.17%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 24.0002">
        <path clipRule="evenodd" d={svgPaths.p3e5b7f0} fill="white" fillRule="evenodd" />
      </svg>
    </div>
  );
}

function WebSearchIcon() {
  return (
    <div className="absolute inset-[8.33%_6.25%_6.25%_8.33%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5 20.5">
        <path clipRule="evenodd" d={svgPaths.p6b9ca40} fill="white" fillRule="evenodd" />
        <path d={svgPaths.p35a3e780} fill="white" />
      </svg>
    </div>
  );
}

function FolderIcon() {
  return (
    <div className="absolute inset-[16.67%_8.33%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
        <path d={svgPaths.p27696500} fill="white" />
      </svg>
    </div>
  );
}

function NarrativeIcon() {
  return (
    <div className="absolute inset-[8.33%_7.78%_7.78%_8.33%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1325 20.1325">
        <path clipRule="evenodd" d={svgPaths.p26155cb0} fill="white" fillRule="evenodd" />
        <path d={svgPaths.pbaf0700} fill="white" />
      </svg>
    </div>
  );
}

function EventLogIcon() {
  return (
    <div className="absolute inset-[8.33%_6.25%_6.25%_8.33%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5 20.5">
        <path d={svgPaths.p14b2db70} fill="white" />
        <path d={svgPaths.p3fa14f80} fill="white" />
        <path clipRule="evenodd" d={svgPaths.p1b5e6b00} fill="white" fillRule="evenodd" />
        <path d="M14 6H4V8H14V6Z" fill="white" />
        <path d={svgPaths.p310a8600} fill="white" />
      </svg>
    </div>
  );
}

function NotificationIcon() {
  return (
    <div className="absolute inset-[9.38%_16.67%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19.5">
        <path d={svgPaths.p24b67a00} fill="white" />
      </svg>
    </div>
  );
}

function LogoIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[40px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3017ef80} fill="white" />
        <path d={svgPaths.p1514ca00} fill="white" />
        <path d={svgPaths.p3491c300} fill="white" />
        <path d={svgPaths.p19cca400} fill="white" />
        <path d={svgPaths.p1779f0} fill="white" />
        <path d={svgPaths.p337e5180} fill="white" />
      </svg>
    </div>
  );
}

function WaffleIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[16.67%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path d={svgPaths.p1fb4a00} fill="white" />
        </svg>
      </div>
    </div>
  );
}

function SymphonyAILogoText() {
  return (
    <div className="h-[28px] overflow-clip relative shrink-0 w-[141px]">
      <div className="absolute h-[18.36px] left-0 overflow-clip top-[5px] w-[139.678px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 139.68 18.3616">
          <path d={svgExpandedPaths.p3923b480} fill="white" />
          <path d={svgExpandedPaths.pa87b200} fill="white" />
          <path d={svgExpandedPaths.p3c33dd00} fill="white" />
          <path d={svgExpandedPaths.p25210800} fill="white" />
          <path d={svgExpandedPaths.p25438400} fill="white" />
          <path d={svgExpandedPaths.p300a5e80} fill="white" />
          <path d={svgExpandedPaths.p18fd4900} fill="white" />
        </svg>
      </div>
    </div>
  );
}

function CollapseIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[28.12%_13.54%_28.13%_13.54%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.4997 10.5">
          <path d={svgExpandedPaths.p219771f0} fill="white" />
        </svg>
      </div>
    </div>
  );
}

function ChevronDown({ size = 16 }: { size?: number }) {
  return (
    <div className="overflow-clip relative shrink-0" style={{ width: size, height: size }}>
      <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5256 4.26203">
          <path d={svgExpandedPaths.p3b7ede00} fill="white" />
        </svg>
      </div>
    </div>
  );
}

function SmallSearchIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-[13.5%_13.54%_13.54%_13.5%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6727 11.6727">
          <path d={svgExpandedPaths.p19e63680} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function BackArrowIcon() {
  return (
    <div className="absolute inset-[25%]">
      <svg className="absolute block size-full" fill="none" viewBox="0 0 12 12">
        <path d="M7.5 2L3.5 6L7.5 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function getInitials(name: string): string {
  return name.split(/[\s&]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

// Tree chevron for expand/collapse
function TreeChevron({ expanded, size = 12 }: { expanded: boolean; size?: number }) {
  return (
    <div
      className={`shrink-0 flex items-center justify-center transition-transform duration-150 ${expanded ? "rotate-90" : ""}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
        <path d="M4.5 2.5L8 6L4.5 9.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      </svg>
    </div>
  );
}

// Person icon for subject
function PersonIcon() {
  return (
    <div className="shrink-0 size-[18px] flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="4.5" r="2.5" stroke="white" strokeWidth="1.2" />
        <path d="M2 12.5C2 10.29 4.24 8.5 7 8.5C9.76 8.5 12 10.29 12 12.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// Folder mini icon for investigation
function InvFolderIcon() {
  return (
    <div className="shrink-0 size-[14px] flex items-center justify-center">
      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
        <path d="M1.5 1C1.5 0.723 1.723 0.5 2 0.5H4.5L5.5 1.5H10C10.277 1.5 10.5 1.723 10.5 2V8.5C10.5 8.777 10.277 9 10 9H2C1.723 9 1.5 8.777 1.5 8.5V1Z" stroke="white" strokeWidth="0.8" opacity="0.8" />
      </svg>
    </div>
  );
}

// --- Nav Item Data ---

interface NavItemConfig {
  label: string;
  expandedLabel?: string;
  view: ActiveView;
  icon: React.ReactNode;
  isSubItem?: boolean;
}

const subjectNavItems: NavItemConfig[] = [
  { label: "Risks", view: "detectionInbox", icon: <FlagIcon />, isSubItem: true },
  { label: "Subject Details", view: "subjectDetails", icon: <CasesIcon />, isSubItem: true },
  { label: "Relationships", view: "subjectRelationships", icon: <RelationshipsIcon />, isSubItem: true },
  { label: "Outputs", view: "outputs", icon: <NarrativeIcon />, isSubItem: true },
  { label: "Content", view: "subjectContent", icon: <FolderIcon />, isSubItem: true },
  { label: "Disclosure History", view: "disclosureHistory", icon: <EventLogIcon />, isSubItem: true },
  { label: "Audit Trail", view: "auditTrail", icon: <DashboardIcon />, isSubItem: true },
];

const investigationSubItems: NavItemConfig[] = [
  { label: "Risk", view: "risk", icon: <FlagIcon />, isSubItem: true },
  { label: "Evidence Board", view: "linksExplorer", icon: <DashboardIcon />, isSubItem: true },
  { label: "Relationships", view: "relationships", icon: <RelationshipsIcon />, isSubItem: true },
  { label: "Transactions", view: "transactions", icon: <TransactionsIcon />, isSubItem: true },
  { label: "Web Research", view: "webSearch", icon: <WebSearchIcon />, isSubItem: true },
  { label: "Content", view: "content", icon: <FolderIcon />, isSubItem: true },
  { label: "Narrative", view: "narrative", icon: <NarrativeIcon />, isSubItem: true },
  { label: "Event Log", view: "eventLog", icon: <EventLogIcon />, isSubItem: true },
];

// Investigation-level views
const investigationViews = new Set<ActiveView>(["risk", "linksExplorer", "relationships", "transactions", "webSearch", "content", "narrative", "eventLog", "cases"]);

// Subject-level views
const subjectViews = new Set<ActiveView>(["detectionInbox", "subjectDetails", "subjectRelationships", "outputs", "subjectContent", "disclosureHistory", "auditTrail"]);

// --- Main Component ---

export function SimpleSidebar({ activeView, onViewChange, activeInvestigation, activeSubject, onBackToQueue, onBackToSubject, onOpenInvestigation, onNotificationsOpen }: SimpleSidebarProps) {
  const [expanded, setExpanded] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [subjectExpanded, setSubjectExpanded] = useState(true);
  // Track manually expanded/collapsed investigations explicitly
  // true = expanded, false = collapsed, undefined = use default (active = expanded, inactive = collapsed)
  const [investigationExpandState, setInvestigationExpandState] = useState<Record<string, boolean>>({});

  const hasInvestigation = activeInvestigation !== null;
  const hasSubject = activeSubject !== null;

  // Get investigations for the active subject
  const investigations = hasSubject ? getInvestigationsForSubject(activeSubject.name) : [];

  // Auto-expand the active investigation
  const activeInvId = activeInvestigation?.id || null;

  const toggleInvestigationExpand = (invId: string) => {
    setInvestigationExpandState((prev) => {
      // Determine current state: explicit override, or default based on active
      const currentlyExpanded = invId in prev ? prev[invId] : invId === activeInvId;
      return { ...prev, [invId]: !currentlyExpanded };
    });
  };

  const isInvestigationExpanded = (invId: string) => {
    // If there's an explicit user override, use it
    if (invId in investigationExpandState) {
      return investigationExpandState[invId];
    }
    // Default: active investigation is expanded, others are collapsed
    return invId === activeInvId;
  };

  // Handle clicking on an investigation folder — only toggle expand/collapse
  const handleInvestigationToggle = (invId: string) => {
    toggleInvestigationExpand(invId);
  };

  // Handle clicking on an investigation sub-item — activate investigation + navigate
  const handleInvestigationSubItemClick = (inv: InvestigationFolder, view: ActiveView) => {
    const isThisInvActive = activeInvId === inv.id;
    if (!isThisInvActive && onOpenInvestigation) {
      onOpenInvestigation({ id: inv.id, name: inv.name, subject: inv.subject });
      // Auto-expand when activating via sub-item click
      setInvestigationExpandState((prev) => ({ ...prev, [inv.id]: true }));
    }
    onViewChange(view);
  };

  // Is the current view a subject-level view?
  const isOnSubjectView = subjectViews.has(activeView);
  // Is the current view an investigation-level view?
  const isOnInvestigationView = investigationViews.has(activeView);

  // ==========================================
  // COLLAPSED SIDEBAR
  // ==========================================
  if (!expanded) {
    return (
      <div className="bg-[#001d4f] flex flex-col items-center h-full w-[64px]">
        {/* Logo */}
        <div className="flex flex-col items-center justify-center h-[56px] shrink-0 w-full">
          <LogoIcon />
        </div>

        {/* Product name / expand trigger */}
        <button
          onClick={() => setExpanded(true)}
          className="bg-[rgba(0,47,117,0.6)] flex flex-col items-center justify-center w-full shrink-0 pb-[8px] pt-[4px] cursor-pointer hover:bg-[rgba(0,47,117,0.8)] transition-colors"
        >
          <div className="flex items-center justify-center pt-[8px] pb-[4px]">
            <WaffleIcon />
          </div>
          <p className="font-['Inter',sans-serif] text-[14px] text-white text-center leading-[21px]">InvHub</p>
        </button>

        {/* Main nav area */}
        <div className="flex flex-col flex-1 w-full min-h-0 overflow-hidden">

          {/* === LEVEL: INVESTIGATION === */}
          {hasInvestigation && activeInvestigation && (
            <div className="flex flex-col gap-[2px] px-[16px] pt-[8px] flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {/* Back arrow */}
              <CollapsedNavItem
                label={`Back to ${activeSubject?.name || "Subject"}`}
                isActive={false}
                onClick={onBackToSubject}
                hovered={hoveredItem === "back-inv"}
                onHover={(h) => setHoveredItem(h ? "back-inv" : null)}
                small
              >
                <BackArrowIcon />
              </CollapsedNavItem>

              {/* Level indicator: investigation ID */}
              <div className="flex items-center justify-center my-[6px]">
                <div className="size-[28px] rounded-full bg-[#00439c] flex items-center justify-center" title={activeInvestigation.name}>
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path d="M1.5 1C1.5 0.723 1.723 0.5 2 0.5H4.5L5.5 1.5H10C10.277 1.5 10.5 1.723 10.5 2V8.5C10.5 8.777 10.277 9 10 9H2C1.723 9 1.5 8.777 1.5 8.5V1Z" fill="white" opacity="0.9" />
                  </svg>
                </div>
              </div>

              <div className="bg-[#00439c] h-px w-full my-[2px]" />

              {/* Investigation nav items */}
              {investigationSubItems.map((item) => (
                <CollapsedNavItem
                  key={`inv-${item.view}`}
                  label={item.label}
                  isActive={activeView === item.view}
                  onClick={() => onViewChange(item.view)}
                  isSubItem
                  hovered={hoveredItem === `inv-${item.view}`}
                  onHover={(h) => setHoveredItem(h ? `inv-${item.view}` : null)}
                  small
                >
                  {item.icon}
                </CollapsedNavItem>
              ))}
            </div>
          )}

          {/* === LEVEL: SUBJECT (no investigation) === */}
          {hasSubject && !hasInvestigation && (
            <div className="flex flex-col gap-[2px] px-[16px] pt-[8px] flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {/* Back arrow */}
              <CollapsedNavItem
                label="Back to Queue"
                isActive={false}
                onClick={onBackToQueue}
                hovered={hoveredItem === "back-subj"}
                onHover={(h) => setHoveredItem(h ? "back-subj" : null)}
                small
              >
                <BackArrowIcon />
              </CollapsedNavItem>

              {/* Level indicator: subject initials */}
              <div className="flex items-center justify-center my-[6px]">
                <div className="size-[28px] rounded-full bg-[#00439c] flex items-center justify-center" title={activeSubject!.name}>
                  <span className="font-['Inter',sans-serif] text-[11px] font-semibold text-white">
                    {getInitials(activeSubject!.name)}
                  </span>
                </div>
              </div>

              <div className="bg-[#00439c] h-px w-full my-[2px]" />

              {/* Subject nav items */}
              {subjectNavItems.map((item) => (
                <CollapsedNavItem
                  key={`subj-${item.view}`}
                  label={item.label}
                  isActive={activeView === item.view}
                  onClick={() => onViewChange(item.view)}
                  isSubItem
                  hovered={hoveredItem === `subj-${item.view}`}
                  onHover={(h) => setHoveredItem(h ? `subj-${item.view}` : null)}
                  small
                >
                  {item.icon}
                </CollapsedNavItem>
              ))}
            </div>
          )}

          {/* === LEVEL: TOP-LEVEL === */}
          {!hasSubject && (
            <div className="flex flex-col gap-[8px] px-[16px] pt-[8px] shrink-0">
              <CollapsedNavItem
                label="Home"
                isActive={activeView === "home"}
                onClick={() => onViewChange("home")}
                hovered={hoveredItem === "home"}
                onHover={(h) => setHoveredItem(h ? "home" : null)}
              >
                <HomeIcon />
              </CollapsedNavItem>
              <CollapsedNavItem
                label="Search"
                isActive={activeView === "search"}
                onClick={() => onViewChange("search")}
                hovered={hoveredItem === "search"}
                onHover={(h) => setHoveredItem(h ? "search" : null)}
              >
                <SearchIcon />
              </CollapsedNavItem>
              <CollapsedNavItem
                label="Queue"
                isActive={activeView === "queue"}
                onClick={() => onViewChange("queue")}
                hovered={hoveredItem === "queue"}
                onHover={(h) => setHoveredItem(h ? "queue" : null)}
              >
                <QueueIcon />
              </CollapsedNavItem>
            </div>
          )}

          {!hasSubject && <div className="flex-1" />}

          <div className="shrink-0">
            <div className="bg-[#00439c] h-px w-full" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center w-full shrink-0">
          <div className="px-[16px] py-[8px] w-full">
            <CollapsedNavItem
              label="Notifications"
              isActive={false}
              onClick={() => onNotificationsOpen?.()}
              hovered={hoveredItem === "notifications"}
              onHover={(h) => setHoveredItem(h ? "notifications" : null)}
            >
              <NotificationIcon />
            </CollapsedNavItem>
          </div>
          <div className="bg-[#00439c] h-px w-full" />
          <div className="h-[56px] flex items-center justify-center w-full">
            <div className="relative rounded-full size-[32px]">
              <img alt="User avatar" className="object-cover rounded-full size-full" src={imgAvatar} />
              <div className="absolute -top-[2px] -right-[2px] size-[12px] bg-[#dc2626] rounded-full border border-white" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // EXPANDED SIDEBAR
  // ==========================================
  return (
    <div className="bg-[#001d4f] flex flex-col items-center h-full w-[260px]">
      {/* Header: Logo + Collapse button */}
      <div className="h-[56px] shrink-0 w-full">
        <div className="flex flex-row items-center size-full">
          <div className="flex gap-[8px] items-center px-[16px] size-full">
            <div className="flex-1 min-w-0">
              <div className="flex flex-col justify-center h-full">
                <div className="p-[8px]">
                  <SymphonyAILogoText />
                </div>
              </div>
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="flex items-center justify-center p-[4px] rounded-[3px] shrink-0 cursor-pointer hover:bg-[#00439c]/40 transition-colors"
            >
              <CollapseIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-[#00439c] h-px shrink-0 w-full" />

      {/* Product name bar */}
      <div className="bg-[#002f75] flex gap-[8px] h-[40px] items-center px-[16px] shrink-0 w-full">
        <WaffleIcon />
        <div className="flex flex-1 gap-[4px] items-center min-w-0">
          <p className="font-['Inter',sans-serif] text-[14px] text-white leading-[21px] shrink-0">Investigation</p>
          <p className="font-['Inter',sans-serif] text-[14px] text-white leading-[21px] flex-1 min-w-0">Hub</p>
        </div>
        <ChevronDown size={16} />
      </div>

      {/* Search field */}
      <div className="shrink-0 w-full">
        <div className="flex flex-col items-center justify-center w-full">
          <div className="flex flex-col gap-[8px] items-center justify-center pb-[12px] pt-[8px] px-[12px] w-full">
            <div className="bg-white h-[32px] rounded-[3px] w-full relative">
              <div className="absolute border border-[#d0d7de] inset-0 pointer-events-none rounded-[3px]" />
              <div className="flex items-center size-full px-[8px] gap-[8px]">
                <SmallSearchIcon />
                <input
                  type="text"
                  placeholder="Search for..."
                  className="flex-1 font-['Inter',sans-serif] text-[12px] leading-[18px] text-[#25282e] placeholder:text-[#656c78] bg-transparent border-none outline-none min-w-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav content */}
      <div className="flex flex-col flex-1 w-full min-h-0 overflow-hidden">

        {/* === LEVEL: INVESTIGATION (expanded) === */}
        {hasInvestigation && activeInvestigation && (
          <div className="flex flex-col flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-[8px] pt-[8px]">
            {/* Back to subject */}
            <button
              onClick={onBackToSubject}
              className="flex items-center gap-[6px] w-full h-[32px] px-[8px] rounded-[6px] cursor-pointer hover:bg-[#00439c]/40 transition-colors shrink-0 mb-[4px]"
            >
              <div className="overflow-clip relative shrink-0 size-[18px]">
                <BackArrowIcon />
              </div>
              <p className="font-['Inter',sans-serif] text-[12px] text-[#8cb3d9] truncate flex-1 text-left">Back to {activeSubject?.name || "Subject"}</p>
            </button>

            {/* Level indicator */}
            <div className="flex items-center gap-[8px] px-[8px] py-[6px] mb-[4px] shrink-0">
              <div className="size-[24px] rounded-full bg-[#00439c] flex items-center justify-center shrink-0">
                <svg width="10" height="8" viewBox="0 0 12 10" fill="none">
                  <path d="M1.5 1C1.5 0.723 1.723 0.5 2 0.5H4.5L5.5 1.5H10C10.277 1.5 10.5 1.723 10.5 2V8.5C10.5 8.777 10.277 9 10 9H2C1.723 9 1.5 8.777 1.5 8.5V1Z" fill="white" opacity="0.9" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-['Inter',sans-serif] text-[12px] font-semibold text-white truncate">{activeInvestigation.name}</p>
                <p className="font-['Inter',sans-serif] text-[10px] text-[#8cb3d9] truncate">{activeInvestigation.id}</p>
              </div>
            </div>

            <div className="bg-[#00439c] h-px w-full mb-[4px] shrink-0" />

            {/* Investigation nav items */}
            {investigationSubItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={`inv-${item.view}`}
                  onClick={() => onViewChange(item.view)}
                  className={`flex items-center gap-[6px] w-full h-[32px] px-[8px] rounded-[6px] cursor-pointer transition-colors relative shrink-0 ${
                    isActive ? "bg-[#00439c]" : "hover:bg-[#00439c]/30"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[16px] bg-[#52b4ff] rounded-r-[3px]" />
                  )}
                  <div className="overflow-clip relative shrink-0 size-[18px]">
                    {item.icon}
                  </div>
                  <p className={`font-['Inter',sans-serif] text-[12px] leading-[18px] text-left truncate flex-1 ${
                    isActive ? "text-white font-semibold" : "text-[#b0c4de]"
                  }`}>
                    {item.label}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* === LEVEL: SUBJECT (expanded, no investigation) === */}
        {hasSubject && !hasInvestigation && (
          <div className="flex flex-col flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-[8px] pt-[8px]">
            {/* Back to queue */}
            <button
              onClick={onBackToQueue}
              className="flex items-center gap-[6px] w-full h-[32px] px-[8px] rounded-[6px] cursor-pointer hover:bg-[#00439c]/40 transition-colors shrink-0 mb-[4px]"
            >
              <div className="overflow-clip relative shrink-0 size-[18px]">
                <BackArrowIcon />
              </div>
              <p className="font-['Inter',sans-serif] text-[12px] text-[#8cb3d9] text-left">Back to Queue</p>
            </button>

            {/* Level indicator: subject */}
            <div className="flex items-center gap-[8px] px-[8px] py-[6px] mb-[4px] shrink-0">
              <div className="size-[24px] rounded-full bg-[#00439c] flex items-center justify-center shrink-0">
                <span className="font-['Inter',sans-serif] text-[10px] font-semibold text-white">
                  {getInitials(activeSubject!.name)}
                </span>
              </div>
              <p className="font-['Inter',sans-serif] text-[12px] font-semibold text-white truncate flex-1">{activeSubject!.name}</p>
            </div>

            <div className="bg-[#00439c] h-px w-full mb-[4px] shrink-0" />

            {/* Subject nav items */}
            {subjectNavItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={`subj-${item.view}`}
                  onClick={() => onViewChange(item.view)}
                  className={`flex items-center gap-[6px] w-full h-[32px] px-[8px] rounded-[6px] cursor-pointer transition-colors relative shrink-0 ${
                    isActive ? "bg-[#00439c]" : "hover:bg-[#00439c]/30"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[16px] bg-[#52b4ff] rounded-r-[3px]" />
                  )}
                  <div className="overflow-clip relative shrink-0 size-[18px]">
                    {item.icon}
                  </div>
                  <p className={`font-['Inter',sans-serif] text-[12px] leading-[18px] text-left truncate flex-1 ${
                    isActive ? "text-white font-semibold" : "text-[#b0c4de]"
                  }`}>
                    {item.label}
                  </p>
                </button>
              );
            })}

            {/* Investigation folders — to navigate into one */}
            {investigations.length > 0 && (
              <div className="mt-[8px]">
                <div className="bg-[#00439c] h-px w-full mb-[4px]" />
                <p className="px-[8px] py-[4px] font-['Inter',sans-serif] text-[10px] text-[#8c939f] uppercase tracking-[0.5px]">Investigations</p>
                {investigations.map((inv) => (
                  <button
                    key={inv.id}
                    onClick={() => onOpenInvestigation?.({ id: inv.id, name: inv.name, subject: inv.subject })}
                    className="flex items-center gap-[5px] w-full h-[28px] px-[8px] rounded-[6px] cursor-pointer hover:bg-[#00439c]/30 transition-colors shrink-0"
                  >
                    <InvFolderIcon />
                    <p className="font-['Inter',sans-serif] text-[11px] text-[#8cb3d9] truncate flex-1 text-left">{inv.name}</p>
                    {inv.status === "draft" && (
                      <div className="bg-[#895400]/30 px-[4px] h-[14px] rounded-[3px] flex items-center shrink-0">
                        <span className="font-['Inter',sans-serif] text-[8px] text-[#ffb600] uppercase">Draft</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* === LEVEL: TOP-LEVEL (expanded) === */}
        {!hasSubject && (
          <>
            <div className="flex flex-col shrink-0 w-full px-[8px] pt-[8px] pb-[4px]">
              <ExpandedNavItem
                label="Home"
                isActive={activeView === "home"}
                onClick={() => onViewChange("home")}
              >
                <HomeIcon />
              </ExpandedNavItem>
              <ExpandedNavItem
                label="Search"
                isActive={activeView === "search"}
                onClick={() => onViewChange("search")}
              >
                <SearchIcon />
              </ExpandedNavItem>
              <ExpandedNavItem
                label="Investigation Queue"
                isActive={activeView === "queue"}
                onClick={() => onViewChange("queue")}
              >
                <QueueIcon />
              </ExpandedNavItem>
            </div>
            <div className="flex-1" />
          </>
        )}

        <div className="shrink-0">
          <div className="bg-[#00439c] h-px w-full" />
        </div>
      </div>

      {/* Footer: Notifications + User profile */}
      <div className="flex flex-col items-center justify-center shrink-0 w-full">
        {/* Notifications */}
        <div className="px-[16px] py-[8px] w-full">
          <button
            onClick={() => onNotificationsOpen?.()}
            className="h-[40px] rounded-[6px] w-full cursor-pointer hover:bg-[#00439c]/40 transition-colors"
          >
            <div className="flex items-center size-full pl-[12px] pr-[8px] gap-[8px]">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <NotificationIcon />
              </div>
              <p className="flex-1 font-['Inter',sans-serif] text-[14px] leading-[21px] text-white min-w-0 text-left">Notifications</p>
              <div className="bg-[#dc2626] flex flex-col h-[20px] items-center justify-center px-[4px] rounded-[24px] shrink-0 relative">
                <div className="absolute border border-[#001d4f] inset-[-1px] pointer-events-none rounded-[25px]" />
                <p className="font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] text-white text-center">2</p>
              </div>
            </div>
          </button>
        </div>

        <div className="bg-[#00439c] h-px shrink-0 w-full" />

        {/* User profile */}
        <div className="h-[56px] shrink-0 w-full">
          <div className="flex items-center size-full px-[16px] gap-[8px]">
            <div className="relative rounded-[30px] shrink-0 size-[32px]">
              <img alt="User avatar" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgAvatar} />
              <div className="absolute bg-[#dc2626] right-[-2px] rounded-[12px] size-[12px] top-[-2px]">
                <div className="absolute border border-white inset-[-1px] pointer-events-none rounded-[13px]" />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-[2px] items-start min-w-0 text-white whitespace-nowrap">
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] leading-[21px]">John Doe</p>
              <p className="font-['Inter',sans-serif] text-[10px] leading-[12px]">johndoe@gmail.com</p>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]">
              <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.40656 5.32775">
                  <path d={svgExpandedPaths.p29e59c00} fill="white" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Collapsed Nav Item ---

interface CollapsedNavItemProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
  isSubItem?: boolean;
  hovered: boolean;
  onHover: (hovered: boolean) => void;
  small?: boolean;
}

function CollapsedNavItem({ label, isActive, onClick, children, isSubItem, hovered, onHover, small }: CollapsedNavItemProps) {
  const h = small ? "h-[32px]" : "h-[40px]";
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className={`relative ${h} w-full rounded-[6px] flex items-center justify-center cursor-pointer transition-colors ${
        isActive && isSubItem ? "bg-[#00439c]" : isActive ? "bg-[#00439c]/60" : hovered ? "bg-[#00439c]/40" : ""
      }`}
      title={label}
    >
      {isActive && isSubItem && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[4px] h-[20px] bg-[#52b4ff] rounded-tr-[4px] rounded-br-[4px]" />
      )}
      <div className={`flex items-center justify-center overflow-clip relative ${small ? "size-[20px]" : "size-[24px]"}`}>
        {children}
      </div>
      {hovered && (
        <div className="absolute left-[64px] top-1/2 -translate-y-1/2 z-50 bg-[#1a1a2e] text-white px-[10px] py-[5px] rounded-[4px] whitespace-nowrap font-['Inter',sans-serif] text-[12px] shadow-lg pointer-events-none">
          {label}
          <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-r-[4px] border-r-[#1a1a2e]" />
        </div>
      )}
    </button>
  );
}

// --- Expanded Nav Item ---

interface ExpandedNavItemProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function ExpandedNavItem({ label, isActive, onClick, children }: ExpandedNavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`h-[36px] w-full rounded-[6px] cursor-pointer transition-colors ${
        isActive ? "bg-[#00439c]" : "hover:bg-[#00439c]/40"
      }`}
    >
      <div className="flex items-center size-full pl-[10px] pr-[8px] gap-[8px]">
        <div className="overflow-clip relative shrink-0 size-[22px]">
          {children}
        </div>
        <p className={`flex-1 font-['Inter',sans-serif] text-[13px] leading-[18px] text-white text-left min-w-0 ${
          isActive ? "font-semibold" : ""
        }`}>
          {label}
        </p>
      </div>
    </button>
  );
}