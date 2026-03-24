import { useState, useRef, useEffect } from "react";
import { SimpleSidebar } from "./components/SimpleSidebar";
import { SimpleHeader } from "./components/SimpleHeader";
import { SubjectDetailsPage } from "./components/SubjectDetailsPage";
import { CasesContent } from "./components/CasesContent";
import { LinksExplorerContent } from "./components/LinksExplorerContent";
import { RelationshipsContent } from "./components/RelationshipsContent";
import { TransactionsContent } from "./components/TransactionsContent";
import { WebSearchContent } from "./components/WebSearchContent";
import { ContentContent } from "./components/ContentContent";
import { NarrativeContent } from "./components/NarrativeContent";
import { EventLogContent } from "./components/EventLogContent";
import { AICopilotPanel } from "./components/AICopilotPanel";
import { QueueContent } from "./components/QueueContent";
import { HomeContent } from "./components/HomeContent";
import { DetectionInboxContent } from "./components/DetectionInboxContent";
import { EvidenceBoardContent } from "./components/EvidenceBoardContent";
import { SearchContent } from "./components/SearchContent";
import { OutputsContent } from "./components/OutputsContent";
import { SubjectAuditTrailContent, InvestigationAuditTrailContent } from "./components/AuditTrailContent";
import CoPilot from "../imports/CoPilot";
import type { CopilotTab } from "../imports/CoPilot";
import { NotificationsPanel } from "./components/NotificationsPanel";
import {
  WorkflowMergeBanner,
  useWorkflowMergeEvents,
  ReviewNewDataModal,
  IntegrationStatusBanner,
} from "./components/WorkflowMergeBanner";
import { MergeChangesPanel } from "./components/MergeChangesPanel";

export type ActiveView =
  | "home" | "search" | "queue" | "risk" | "subjectDetails"
  | "relationships" | "cases" | "linksExplorer" | "transactions"
  | "webSearch" | "content" | "narrative" | "eventLog"
  | "subjectOverview" | "subjectProfile" | "detectionInbox"
  | "subjectRelationships" | "outputs" | "subjectContent"
  | "disclosureHistory" | "auditTrail";

export type TopLevelView = "home" | "search" | "queue";
export type InvestigationView =
  | "risk" | "subjectDetails" | "relationships" | "cases"
  | "linksExplorer" | "transactions" | "webSearch" | "content"
  | "narrative" | "eventLog";
export type SubjectView =
  | "detectionInbox" | "subjectDetails" | "subjectRelationships"
  | "outputs" | "subjectContent" | "disclosureHistory" | "auditTrail";

export interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

export interface ActiveSubject {
  id: string;
  name: string;
}

const isTopLevelView = (view: ActiveView): view is TopLevelView =>
  view === "home" || view === "search" || view === "queue";

const isSubjectView = (view: ActiveView): view is SubjectView =>
  view === "detectionInbox" || view === "subjectDetails" ||
  view === "subjectRelationships" || view === "outputs" ||
  view === "subjectContent" || view === "disclosureHistory" ||
  view === "auditTrail";

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [activeInvestigation, setActiveInvestigation] = useState<ActiveInvestigation | null>(null);
  const [activeSubject, setActiveSubject] = useState<ActiveSubject | null>(null);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotTab, setCopilotTab] = useState<CopilotTab>("workflows");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [visibleHeight, setVisibleHeight] = useState(0);
  const [transactionsLoaded, setTransactionsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    mergeEvents,
    dismissEvent,
    reviewNewData,
    closeReview,
    integrateWithAgent,
    reviewingEvent,
    integrationStatus,
    dismissIntegration,
    agentChanges,
    acceptChange,
    rejectChange,
    acceptAllChanges,
  } = useWorkflowMergeEvents(activeInvestigation?.id ?? null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setVisibleHeight(el.clientHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleViewChange = (view: ActiveView) => {
    if (isTopLevelView(view)) {
      setActiveInvestigation(null);
      setActiveSubject(null);
    } else if (isSubjectView(view)) {
      setActiveInvestigation(null);
    }
    setActiveView(view);
  };

  const handleOpenSubject = (subject: ActiveSubject) => {
    setActiveSubject(subject);
    setActiveInvestigation(null);
    setActiveView("detectionInbox");
  };

  const handleOpenInvestigation = (investigation: ActiveInvestigation, startView?: string) => {
    setActiveInvestigation(investigation);
    if (!activeSubject || activeSubject.name !== investigation.subject) {
      setActiveSubject({ id: investigation.id, name: investigation.subject });
    }
    setActiveView((startView || "risk") as ActiveView);
  };

  const handleBackToQueue = () => {
    setActiveInvestigation(null);
    setActiveSubject(null);
    setActiveView("queue");
  };

  const handleBackToSubject = () => {
    setActiveInvestigation(null);
    setActiveView("detectionInbox");
  };

  const renderPlaceholder = (title: string, subtitle: string) => (
    <div className="bg-white h-full flex items-center justify-center">
      <div className="text-center">
        <p className="font-['Inter',sans-serif] text-[24px] text-[#656c78]">{title}</p>
        <p className="font-['Inter',sans-serif] text-[14px] text-[#9ca3af] mt-[8px]">{subtitle}</p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeView) {
      case "home":
        return <HomeContent onNavigateToQueue={() => handleViewChange("queue")} onOpenSubject={handleOpenSubject} />;
      case "queue":
        return <QueueContent onOpenInvestigation={handleOpenInvestigation} onOpenSubject={handleOpenSubject} />;
      case "detectionInbox":
        return <DetectionInboxContent subject={activeSubject} onOpenInvestigation={handleOpenInvestigation} />;
      case "subjectRelationships":
        return <RelationshipsContent subject={activeSubject} onOpenSubject={handleOpenSubject} onViewChange={handleViewChange} />;
      case "outputs":
        return <OutputsContent subject={activeSubject} onOpenInvestigation={handleOpenInvestigation} />;
      case "subjectContent":
        return renderPlaceholder("Content", `Document repository for ${activeSubject?.name}`);
      case "disclosureHistory":
        return renderPlaceholder("Disclosure History", `2 disclosures for ${activeSubject?.name}`);
      case "auditTrail":
        return <SubjectAuditTrailContent subject={activeSubject} />;
      case "search":
        return <SearchContent onOpenSubject={handleOpenSubject} onOpenInvestigation={handleOpenInvestigation} onViewChange={handleViewChange} />;
      case "risk":
        return <DetectionInboxContent subject={activeSubject} activeInvestigation={activeInvestigation} onOpenInvestigation={handleOpenInvestigation} />;
      case "subjectDetails":
        return <SubjectDetailsPage subject={activeSubject} onOpenInvestigation={handleOpenInvestigation} />;
      case "cases":
        return <CasesContent />;
      case "linksExplorer":
        return <EvidenceBoardContent />;
      case "relationships":
        return <RelationshipsContent subject={activeSubject} investigation={activeInvestigation} onOpenSubject={handleOpenSubject} onViewChange={handleViewChange} />;
      case "transactions":
        return <TransactionsContent showData={transactionsLoaded} />;
      case "webSearch":
        return <WebSearchContent />;
      case "content":
        return <ContentContent />;
      case "narrative":
        return <NarrativeContent />;
      case "eventLog":
        return <InvestigationAuditTrailContent subject={activeSubject} investigation={activeInvestigation} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex bg-[#f5f7fa] overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      <div className={`shrink-0 hidden md:block`}>
        <SimpleSidebar
          activeView={activeView}
          onViewChange={(v) => { handleViewChange(v); setSidebarOpen(false); }}
          activeInvestigation={activeInvestigation}
          activeSubject={activeSubject}
          onBackToQueue={() => { handleBackToQueue(); setSidebarOpen(false); }}
          onBackToSubject={() => { handleBackToSubject(); setSidebarOpen(false); }}
          onOpenInvestigation={handleOpenInvestigation}
          onNotificationsOpen={() => setNotificationsOpen(true)}
        />
      </div>
      {/* Mobile sidebar drawer */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-200 md:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <SimpleSidebar
          activeView={activeView}
          onViewChange={(v) => { handleViewChange(v); setSidebarOpen(false); }}
          activeInvestigation={activeInvestigation}
          activeSubject={activeSubject}
          onBackToQueue={() => { handleBackToQueue(); setSidebarOpen(false); }}
          onBackToSubject={() => { handleBackToSubject(); setSidebarOpen(false); }}
          onOpenInvestigation={handleOpenInvestigation}
          onNotificationsOpen={() => { setNotificationsOpen(true); setSidebarOpen(false); }}
        />
      </div>

      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="shrink-0">
          <SimpleHeader
            activeView={activeView}
            onViewChange={handleViewChange}
            activeInvestigation={activeInvestigation}
            activeSubject={activeSubject}
            onBackToQueue={handleBackToQueue}
            onBackToSubject={handleBackToSubject}
            onToggleSidebar={() => setSidebarOpen(o => !o)}
          />
        </div>

        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <div
            ref={scrollContainerRef}
            className="flex flex-1 min-h-0 overflow-y-auto overflow-x-hidden"
          >
            <div className="flex-1 min-w-0">
              {activeInvestigation && (mergeEvents.length > 0 || integrationStatus !== "idle") && (
                <div className="px-[16px] pt-[12px] flex flex-col gap-[8px]">
                  {integrationStatus === "integrating" && (
                    <IntegrationStatusBanner
                      status={integrationStatus}
                      onDismiss={dismissIntegration}
                    />
                  )}
                  {integrationStatus === "complete" && agentChanges.length > 0 && (
                    <MergeChangesPanel
                      changes={agentChanges}
                      onAcceptChange={acceptChange}
                      onRejectChange={rejectChange}
                      onAcceptAll={acceptAllChanges}
                      onDismiss={dismissIntegration}
                    />
                  )}
                  <WorkflowMergeBanner
                    mergeEvents={mergeEvents}
                    onDismiss={dismissEvent}
                    onReviewNewData={reviewNewData}
                    onIntegrateWithAgent={integrateWithAgent}
                  />
                </div>
              )}

              {renderContent()}
            </div>

            <div
              className="shrink-0 self-start sticky top-0 flex"
              style={{ height: visibleHeight > 0 ? visibleHeight : "100%" }}
            >
              {copilotOpen && (
                <AICopilotPanel
                  activeTab={copilotTab}
                  onClose={() => setCopilotOpen(false)}
                  activeView={activeView}
                  onTransactionsLoad={() => setTransactionsLoaded(true)}
                />
              )}
              <CoPilot
                onToggle={() => setCopilotOpen(!copilotOpen)}
                activeTab={copilotTab}
                onTabChange={(tab) => {
                  if (tab !== copilotTab) {
                    setCopilotTab(tab);
                    setCopilotOpen(true);
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <NotificationsPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        workflowMergeCount={mergeEvents.length}
      />

      <ReviewNewDataModal
        event={reviewingEvent}
        onClose={closeReview}
        onIntegrate={integrateWithAgent}
      />
    </div>
  );
}