import { useState } from "react";
import { SubjectOverviewContent } from "./SubjectOverviewContent";
import { SubjectProfileContent } from "./SubjectProfileContent";

interface ActiveSubject {
  id: string;
  name: string;
}

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

interface SubjectDetailsPageProps {
  subject: ActiveSubject | null;
  onOpenInvestigation?: (investigation: ActiveInvestigation, startView?: string) => void;
}

type DetailsTab = "overview" | "profile";

export function SubjectDetailsPage({ subject, onOpenInvestigation }: SubjectDetailsPageProps) {
  const [activeTab, setActiveTab] = useState<DetailsTab>("overview");

  const tabs: { key: DetailsTab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "profile", label: "Profile" },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Internal tab bar */}
      <div className="flex items-end px-[24px] border-b border-[#e7ecf1] shrink-0 bg-white">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center px-[16px] py-[10px] cursor-pointer bg-transparent border-none border-b-2 transition-colors ${
                isActive
                  ? "border-b-[#0074e8] text-[#0074e8]"
                  : "border-b-transparent text-[#656c78] hover:text-[#25282e]"
              }`}
            >
              <span className={`font-['Inter',sans-serif] text-[13px] whitespace-nowrap ${isActive ? "font-semibold" : ""}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="flex-1 min-h-0 overflow-auto">
        {activeTab === "overview" ? (
          <SubjectOverviewContent subject={subject} onOpenInvestigation={onOpenInvestigation} />
        ) : (
          <SubjectProfileContent subject={subject} />
        )}
      </div>
    </div>
  );
}
