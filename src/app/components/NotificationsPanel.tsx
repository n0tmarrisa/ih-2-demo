import { useState } from "react";
import svgPaths from "../../imports/svg-nbhvkoiu2e";
import imgAvatar from "figma:asset/fb0f1739677fc93d6a26f01cd7fea2c134213f1b.png";

interface NotificationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  workflowMergeCount?: number;
}

type TabId = "all" | "alerts" | "workflows" | "collaboration" | "archive";

interface NotificationItem {
  id: string;
  type: "person" | "system" | "workflow-merge";
  title: string;
  subtitle?: string;
  time: string;
  unread: boolean;
  primaryAction: string;
  secondaryAction: string;
  category: TabId[];
}

const notifications: NotificationItem[] = [
  {
    id: "wm1",
    type: "workflow-merge",
    title: "New detection merged into active AML/KYC workflow for David Kowalski",
    subtitle: "Detection \"Structuring Alert — Multiple Cash Deposits Below $10K\" was appended. SLA unchanged. Review new data and let the agent integrate it into your completed work.",
    time: "Just now",
    unread: true,
    primaryAction: "Review & Integrate",
    secondaryAction: "Acknowledge",
    category: ["all", "workflows"],
  },
  {
    id: "wm2",
    type: "workflow-merge",
    title: "New detection merged into active Fraud workflow for Maria Chen",
    subtitle: "Detection \"Unusual Wire Transfer Pattern\" was appended. SLA unchanged. Agent can update your narrative and risk assessment with the new data.",
    time: "35m ago",
    unread: true,
    primaryAction: "Review & Integrate",
    secondaryAction: "Acknowledge",
    category: ["all", "workflows"],
  },
  {
    id: "n1",
    type: "person",
    title: "Elizabeth Smith shared Category Promo Opportunity board with you",
    time: "10m ago",
    unread: true,
    primaryAction: "Open Board",
    secondaryAction: "Archive",
    category: ["all", "collaboration"],
  },
  {
    id: "n2",
    type: "system",
    title: "Freight Costs are higher than the threshold you set over the past 2 days",
    time: "2h ago",
    unread: true,
    primaryAction: "Review",
    secondaryAction: "Archive",
    category: ["all", "alerts"],
  },
  {
    id: "wm3",
    type: "workflow-merge",
    title: "New detection merged into active AML/KYC workflow for James Wilson",
    subtitle: "Detection \"Rapid Movement of Funds\" was appended. Agent integrated new data into existing narrative and evidence.",
    time: "3h ago",
    unread: false,
    primaryAction: "View Integration",
    secondaryAction: "Archive",
    category: ["all", "workflows"],
  },
  {
    id: "n3",
    type: "person",
    title: "Elizabeth Smith shared Category Promo Opportunity board with you",
    time: "10m ago",
    unread: false,
    primaryAction: "Open Board",
    secondaryAction: "Archive",
    category: ["all", "collaboration"],
  },
  {
    id: "n4",
    type: "system",
    title: "Freight Costs are higher than the threshold you set over the past 2 days",
    time: "2h ago",
    unread: false,
    primaryAction: "Review",
    secondaryAction: "Archive",
    category: ["all", "alerts"],
  },
];

const tabs: { id: TabId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "alerts", label: "Alerts" },
  { id: "workflows", label: "Workflows" },
  { id: "collaboration", label: "Collaboration" },
  { id: "archive", label: "Archive" },
];

// System icon (the wave/analytics logo from Figma)
function SystemIcon() {
  return (
    <div className="relative shrink-0 size-[48px]">
      <div className="absolute left-0 size-[48px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="#E6F7FF" r="24" />
        </svg>
      </div>
      <div className="absolute left-[8px] overflow-clip size-[32px] top-[8px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p2760d700} fill="black" />
          <path d={svgPaths.p3205cf00} fill="black" />
          <path d={svgPaths.p15754840} fill="black" />
          <path d={svgPaths.p5e46800} fill="black" />
          <path d={svgPaths.p311b3d40} fill="black" />
          <path d={svgPaths.pcdab00} fill="black" />
        </svg>
      </div>
    </div>
  );
}

// Person avatar
function PersonAvatar() {
  return (
    <div className="relative rounded-[26px] shrink-0 size-[48px]">
      <img
        alt="User"
        className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[26px] size-full"
        src={imgAvatar}
      />
    </div>
  );
}

// Workflow merge icon (amber warning circle)
function WorkflowMergeIcon() {
  return (
    <div className="relative shrink-0 size-[48px]">
      <div className="absolute left-0 size-[48px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="#FEF3C7" r="24" />
        </svg>
      </div>
      <div className="absolute left-[12px] top-[12px]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            fill="#D97706"
          />
          <line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="17" r="1" fill="white" />
        </svg>
      </div>
    </div>
  );
}

// Unread red dot
function UnreadDot() {
  return (
    <div className="absolute left-[24px] size-[12px] top-[16px] z-10">
      <div className="absolute inset-[-2px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <circle cx="8" cy="8" fill="#DC2626" r="7" stroke="white" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

// Three-dot menu icon
function MoreIcon() {
  return (
    <div className="flex items-center justify-center p-[4px] rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f3f7] transition-colors">
      <div className="overflow-clip relative shrink-0 size-[20px]">
        <div className="absolute inset-[41.67%_16.67%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 3.33333">
            <path d={svgPaths.p969b280} fill="#656C78" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// Close icon (X)
function CloseIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute bottom-[27.42%] left-1/4 right-[27.42%] top-1/4">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.4181 11.4181">
          <path d={svgPaths.p23419100} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

// Separator line
function Separator() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 540 1">
          <line stroke="#E7ECF1" x2="540" y1="0.5" y2="0.5" />
        </svg>
      </div>
    </div>
  );
}

// Individual notification card
function NotificationCard({ item }: { item: NotificationItem }) {
  const isWorkflowMerge = item.type === "workflow-merge";

  return (
    <div className={`flex items-center overflow-clip relative shrink-0 w-full ${isWorkflowMerge && item.unread ? "bg-[#FFFBEB]" : "bg-white"}`}>
      <div className="flex flex-1 flex-row items-center self-stretch">
        <div className="flex-1 h-full relative">
          <div className="flex flex-row justify-center size-full">
            <div className="flex gap-[16px] items-start justify-center px-[24px] py-[16px] relative size-full">
              {/* Avatar/Icon */}
              {item.type === "person" ? <PersonAvatar /> : item.type === "workflow-merge" ? <WorkflowMergeIcon /> : <SystemIcon />}

              {/* Content */}
              <div className="flex flex-1 gap-[8px] items-start min-w-0">
                <div className="flex flex-1 flex-col gap-[12px] items-start justify-center min-w-0">
                  {/* Text */}
                  <div className="flex flex-col gap-[4px] items-start shrink-0 w-full">
                    <div className="flex gap-[4px] items-start shrink-0 w-full">
                      <p className={`flex-1 font-['Inter',sans-serif] font-bold leading-[18px] text-[14px] min-w-0 ${isWorkflowMerge ? "text-[#92400e]" : "text-[#0074e8]"}`}>
                        {item.title}
                      </p>
                      <MoreIcon />
                    </div>
                    {item.subtitle && (
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#78716c] text-[13px] w-full">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#656c78] text-[14px] w-full">
                      {item.time}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-[8px] items-start shrink-0">
                    <button className={`flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] rounded-[3px] shrink-0 cursor-pointer transition-colors ${isWorkflowMerge ? "bg-[#d97706] hover:bg-[#b45309]" : "bg-[#0074e8] hover:bg-[#005ac2]"}`}>
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] text-white whitespace-nowrap">
                        {item.primaryAction}
                      </p>
                    </button>
                    <button className="flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f3f7] transition-colors">
                      <p className={`font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] whitespace-nowrap ${isWorkflowMerge ? "text-[#92400e]" : "text-[#0074e8]"}`}>
                        {item.secondaryAction}
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unread dot */}
      {item.unread && <UnreadDot />}
    </div>
  );
}

export function NotificationsPanel({ isOpen, onClose, workflowMergeCount }: NotificationsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>("all");

  const filteredNotifications =
    activeTab === "all"
      ? notifications
      : notifications.filter((n) => n.category.includes(activeTab));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[540px] max-w-[calc(100vw-64px)] bg-white shadow-[0px_4px_16px_0px_rgba(0,0,0,0.15)] flex flex-col"
        style={{ animation: "slideInLeft 0.2s ease-out" }}
      >
        {/* Header */}
        <div className="flex flex-col items-center shrink-0 w-full">
          {/* Title row */}
          <div className="shrink-0 w-full">
            <div className="flex flex-row items-center size-full">
              <div className="flex gap-[16px] items-center pb-[16px] pt-[24px] px-[24px] relative w-full">
                <div className="flex flex-1 flex-col justify-center min-w-0">
                  <p className="font-['Inter',sans-serif] font-bold leading-[22px] text-[#25282e] text-[18px]">
                    Notifications
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="flex items-center justify-center p-[4px] rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f3f7] transition-colors"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Tab bar */}
          <div className="bg-white flex items-end shrink-0 w-full">
            <div className="flex flex-row items-end self-stretch">
              {/* Left margin indicator */}
              <div className="flex flex-col h-full items-start shrink-0">
                <div className="flex-1 w-[24px]" />
                <div className="bg-[#e7ecf1] h-[2px] shrink-0 w-[24px]" />
              </div>
            </div>

            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex flex-col items-center shrink-0 cursor-pointer bg-transparent border-none"
                >
                  <div className="flex flex-col items-start justify-center px-[16px] py-[11px]">
                    <div className="flex gap-[8px] items-center shrink-0">
                      <p
                        className={`font-['Inter',sans-serif] font-semibold leading-[18px] text-[14px] whitespace-nowrap ${
                          isActive ? "text-[#005ac2]" : "text-[#656c78]"
                        }`}
                      >
                        {tab.label}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`h-[2px] shrink-0 w-full ${
                      isActive ? "bg-[#0074e8]" : "bg-[#e7ecf1]"
                    }`}
                  />
                </button>
              );
            })}

            {/* Fill remaining space */}
            <div className="bg-[#e7ecf1] flex-1 h-[2px] self-end" />
          </div>
        </div>

        {/* Separator under tabs */}
        <Separator />

        {/* Notification list */}
        <div className="flex-1 overflow-y-auto flex flex-col items-start pt-[8px]">
          {filteredNotifications.map((item, index) => (
            <div key={item.id} className="w-full">
              <NotificationCard item={item} />
              {index < filteredNotifications.length - 1 && <Separator />}
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="flex items-center justify-center w-full py-[48px]">
              <p className="font-['Inter',sans-serif] text-[14px] text-[#656c78]">
                No notifications in this category
              </p>
            </div>
          )}
        </div>

        {/* Border overlay */}
        <div
          aria-hidden="true"
          className="absolute border border-[#e7ecf1] inset-0 pointer-events-none"
        />
      </div>

      {/* Slide-in animation */}
      <style>{`
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}