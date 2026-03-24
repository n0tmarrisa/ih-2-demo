import { useState, useCallback, useEffect } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

interface ActiveSubject {
  id: string;
  name: string;
}

interface ActiveInvestigation {
  id: string;
  name: string;
  subject: string;
}

interface DetectionInboxContentProps {
  subject: ActiveSubject | null;
  activeInvestigation?: ActiveInvestigation | null;
  onOpenInvestigation?: (investigation: ActiveInvestigation, startView?: string) => void;
}

interface Detection {
  id: string;
  title: string;
  subject: string;
  amount: string;
  currency: string;
  timeAgo: string;
  tags: { label: string; color: string; bg: string }[];
  status: "unactioned" | "in-investigation";
  assignedTo?: string;
  riskLevel: string;
  riskColor: string;
  description: string;
  riskIndicators: string[];
  transactionDetails: {
    source: string;
    destination: string;
    method: string;
    country: string;
    timestamp: string;
  };
  stats: {
    transactions: number;
    totalVolume: string;
    methods: number;
    flagged: number;
  };
  contributingTransactions: {
    txnId: string;
    date: string;
    type: "Transfer" | "Credit" | "Debit" | "Wire" | "Deposit" | "Withdrawal";
    amount: string;
    from: string;
    to: string;
    method: string;
    status: "completed" | "pending" | "flagged" | "blocked";
  }[];
}

interface InvestigationFolder {
  id: string;
  name: string;
  type: "active" | "case";
  status: string;
  detectionIds: string[];
  created: string;
}

const ITEM_TYPE = "DETECTION";

const initialDetections: Detection[] = [
  {
    id: "DET-003",
    title: "Dormant Account Activation",
    subject: "Greta Steinfeld",
    amount: "EUR 52,000",
    currency: "AML",
    timeAgo: "9d ago",
    tags: [
      { label: "AML", color: "#25282e", bg: "#e7ecf1" },
      { label: "MEDIUM", color: "#b45309", bg: "#fef3c7" },
      { label: "New", color: "#0074e8", bg: "#e6f7ff" },
    ],
    status: "unactioned",
    riskLevel: "Medium Risk",
    riskColor: "#f59e0b",
    description: "Account dormant for 14 months suddenly received a large international credit and initiated outbound transfers within hours.",
    riskIndicators: ["Dormant reactivation", "International credit", "Rapid outflow"],
    transactionDetails: {
      source: "Greta Steinfeld - Acct ****0291",
      destination: "Kessler Immobilien GmbH (Germany)",
      method: "SEPA Transfer",
      country: "DE → DE",
      timestamp: "Mar 4, 2026, 07:30 AM",
    },
    stats: { transactions: 3, totalVolume: "EUR 87,000", methods: 1, flagged: 0 },
    contributingTransactions: [
      {
        txnId: "TXN-001",
        date: "Mar 4, 2026, 07:30 AM",
        type: "Credit",
        amount: "EUR 52,000",
        from: "Kessler Immobilien GmbH (Germany)",
        to: "Greta Steinfeld - Acct ****0291",
        method: "SEPA Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-002",
        date: "Mar 4, 2026, 08:00 AM",
        type: "Transfer",
        amount: "EUR 20,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Unknown Beneficiary",
        method: "SEPA Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-003",
        date: "Mar 4, 2026, 08:30 AM",
        type: "Transfer",
        amount: "EUR 15,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Unknown Beneficiary",
        method: "SEPA Transfer",
        status: "completed",
      },
    ],
  },
  {
    id: "DET-007",
    title: "KYC Document Expiry – Unresol",
    subject: "Greta Steinfeld",
    amount: "EUR 0",
    currency: "KYC",
    timeAgo: "10d ago",
    tags: [
      { label: "KYC", color: "#25282e", bg: "#e7ecf1" },
      { label: "MEDIUM", color: "#b45309", bg: "#fef3c7" },
      { label: "New", color: "#0074e8", bg: "#e6f7ff" },
    ],
    status: "unactioned",
    riskLevel: "Medium Risk",
    riskColor: "#f59e0b",
    description: "KYC documentation has expired and requires renewal. Subject has not responded to re-verification requests.",
    riskIndicators: ["Document expiry", "Non-responsive"],
    transactionDetails: {
      source: "N/A",
      destination: "N/A",
      method: "N/A",
      country: "DE",
      timestamp: "Feb 28, 2026",
    },
    stats: { transactions: 0, totalVolume: "EUR 0", methods: 0, flagged: 0 },
    contributingTransactions: [],
  },
  {
    id: "DET-012",
    title: "Unusual Wire Transfer Pattern",
    subject: "Greta Steinfeld",
    amount: "EUR 128,500",
    currency: "AML",
    timeAgo: "5d ago",
    tags: [
      { label: "AML", color: "#25282e", bg: "#e7ecf1" },
      { label: "HIGH", color: "#dc2626", bg: "#fff2f0" },
    ],
    status: "in-investigation",
    assignedTo: "INV-4821",
    riskLevel: "High Risk",
    riskColor: "#dc2626",
    description: "Multiple wire transfers below reporting threshold sent to related entities in high-risk jurisdictions over 72-hour window.",
    riskIndicators: ["Structuring", "High-risk jurisdiction", "Related entities"],
    transactionDetails: {
      source: "Greta Steinfeld - Acct ****0291",
      destination: "Multiple (3 entities)",
      method: "Wire Transfer",
      country: "DE → CY, MT, LV",
      timestamp: "Mar 8, 2026, 02:15 PM",
    },
    stats: { transactions: 7, totalVolume: "EUR 128,500", methods: 1, flagged: 3 },
    contributingTransactions: [
      {
        txnId: "TXN-004",
        date: "Mar 8, 2026, 02:15 PM",
        type: "Wire",
        amount: "EUR 40,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 1 (Cyprus)",
        method: "Wire Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-005",
        date: "Mar 8, 2026, 02:30 PM",
        type: "Wire",
        amount: "EUR 30,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 2 (Malta)",
        method: "Wire Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-006",
        date: "Mar 8, 2026, 02:45 PM",
        type: "Wire",
        amount: "EUR 25,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 3 (Latvia)",
        method: "Wire Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-007",
        date: "Mar 8, 2026, 03:00 PM",
        type: "Wire",
        amount: "EUR 15,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 1 (Cyprus)",
        method: "Wire Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-008",
        date: "Mar 8, 2026, 03:15 PM",
        type: "Wire",
        amount: "EUR 10,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 2 (Malta)",
        method: "Wire Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-009",
        date: "Mar 8, 2026, 03:30 PM",
        type: "Wire",
        amount: "EUR 5,000",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 3 (Latvia)",
        method: "Wire Transfer",
        status: "completed",
      },
      {
        txnId: "TXN-010",
        date: "Mar 8, 2026, 03:45 PM",
        type: "Wire",
        amount: "EUR 3,500",
        from: "Greta Steinfeld - Acct ****0291",
        to: "Related Entity 1 (Cyprus)",
        method: "Wire Transfer",
        status: "completed",
      },
    ],
  },
];

const initialFolders: InvestigationFolder[] = [
  {
    id: "INV-4821",
    name: "Wire Fraud Ring",
    type: "active",
    status: "In Progress",
    detectionIds: ["DET-012"],
    created: "Feb 15, 2026",
  },
  {
    id: "INV-7732",
    name: "Structuring Case",
    type: "active",
    status: "In Progress",
    detectionIds: [],
    created: "Jan 22, 2026",
  },
  {
    id: "INV-8812",
    name: "Crypto Layering",
    type: "active",
    status: "New",
    detectionIds: [],
    created: "Mar 1, 2026",
  },
  {
    id: "CASE-201",
    name: "POS Fraud Review",
    type: "case",
    status: "Open",
    detectionIds: [],
    created: "Dec 10, 2025",
  },
  {
    id: "CASE-202",
    name: "Invoice Anomaly",
    type: "case",
    status: "Under Review",
    detectionIds: [],
    created: "Jan 5, 2026",
  },
];

const filterTags = [
  { label: "AML", count: 2 },
  { label: "Payment Fraud", count: undefined },
  { label: "KYC", count: 1 },
  { label: "WLM", count: undefined },
  { label: "Other", count: undefined },
];

// --- Draggable Detection Row ---
function DraggableDetectionRow({
  det,
  isSelected,
  onClick,
}: {
  det: Detection;
  isSelected: boolean;
  onClick: () => void;
}) {
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: ITEM_TYPE,
      item: { id: det.id, title: det.title },
      collect: (monitor) => ({ isDragging: monitor.isDragging() }),
    }),
    [det.id]
  );

  return (
    <div
      ref={dragRef}
      onClick={onClick}
      className={`w-full text-left px-[12px] py-[10px] border-b border-[#e7ecf1] cursor-grab transition-colors ${
        isDragging
          ? "opacity-40 bg-[#e6f7ff]"
          : isSelected
          ? "bg-[#e6f7ff]"
          : "bg-white hover:bg-[#f9fafb]"
      }`}
    >
      <div className="flex items-start justify-between mb-[2px]">
        <div className="flex items-center gap-[4px]">
          <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">⠿</span>
          <span className="size-[6px] rounded-full bg-[#dc2626] shrink-0" />
          <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] truncate">{det.title}</span>
        </div>
        <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af] shrink-0 ml-[4px]">{det.timeAgo}</span>
      </div>
      <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78] mb-[4px]">
        {det.subject} · {det.amount}
      </p>
      <div className="flex gap-[4px]">
        {det.tags.map((tag) => (
          <span
            key={tag.label}
            className="font-['Inter',sans-serif] text-[9px] font-semibold px-[5px] py-[1px] rounded-[3px]"
            style={{ backgroundColor: tag.bg, color: tag.color }}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// --- Droppable Investigation Folder ---
function DroppableFolder({
  folder,
  detections,
  onDrop,
  onOpen,
}: {
  folder: InvestigationFolder;
  detections: Detection[];
  onDrop: (detId: string, folderId: string) => void;
  onOpen: () => void;
}) {
  const [{ isOver, canDrop }, dropRef] = useDrop(
    () => ({
      accept: ITEM_TYPE,
      drop: (item: { id: string }) => {
        onDrop(item.id, folder.id);
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    }),
    [folder.id, onDrop]
  );

  const assignedDets = detections.filter((d) => folder.detectionIds.includes(d.id));
  const isActive = isOver && canDrop;

  return (
    <div
      ref={dropRef}
      onClick={onOpen}
      className={`border rounded-[6px] p-[10px] min-w-[150px] w-[170px] shrink-0 transition-all cursor-pointer ${
        isActive
          ? "border-[#0074e8] bg-[#e6f7ff] border-2 shadow-md scale-[1.02]"
          : canDrop
          ? "border-[#0074e8]/40 bg-[#f0f8ff] border-dashed"
          : "border-[#e7ecf1] bg-white"
      }`}
    >
      <div className="flex items-center gap-[6px] mb-[4px]">
        <div className={`size-[18px] rounded-[3px] flex items-center justify-center shrink-0 ${
          folder.type === "active" ? "bg-[#0074e8]" : "bg-[#7c3aed]"
        }`}>
          {folder.type === "active" ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 1h6l1 3H1l1-3zM1 4h8v5H1z" stroke="white" strokeWidth="0.8" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <rect x="1" y="2" width="8" height="7" rx="1" stroke="white" strokeWidth="0.8" />
              <path d="M1 4h8" stroke="white" strokeWidth="0.8" />
            </svg>
          )}
        </div>
        <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#25282e] truncate">{folder.name}</span>
      </div>
      <div className="flex items-center gap-[6px] mb-[6px]">
        <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{folder.id}</span>
        <span className={`font-['Inter',sans-serif] text-[9px] font-semibold px-[5px] py-[1px] rounded-[3px] ${
          folder.status === "New"
            ? "bg-[#e6f7ff] text-[#0074e8]"
            : folder.status === "In Progress"
            ? "bg-[#fef3c7] text-[#b45309]"
            : "bg-[#f0f4f8] text-[#656c78]"
        }`}>{folder.status}</span>
      </div>

      {assignedDets.length > 0 ? (
        <div className="flex flex-col gap-[3px] mb-[8px]">
          {assignedDets.map((det) => (
            <div key={det.id} className="flex items-center gap-[4px]">
              <span className="size-[5px] rounded-full bg-[#0074e8] shrink-0" />
              <span className="font-['Inter',sans-serif] text-[10px] text-[#25282e] font-semibold">{det.id}</span>
              <span className="font-['Inter',sans-serif] text-[10px] text-[#656c78] truncate">{det.amount}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={`flex flex-col items-center py-[10px] mb-[8px] rounded-[4px] border border-dashed transition-colors ${
          isActive ? "border-[#0074e8] bg-[#d1eaff]" : "border-[#d0d7de] bg-[#f9fafb]"
        }`}>
          {isActive ? (
            <div className="flex flex-col items-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4v12M4 10h12" stroke="#0074e8" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="font-['Inter',sans-serif] text-[9px] text-[#0074e8] font-semibold mt-[2px]">Drop here</span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                <rect x="1" y="1" width="18" height="14" rx="2" stroke="#d0d7de" strokeWidth="1.2" />
                <path d="M6 8h8" stroke="#d0d7de" strokeWidth="1.2" />
              </svg>
              <span className="font-['Inter',sans-serif] text-[9px] text-[#9ca3af] mt-[2px]">Empty</span>
            </div>
          )}
        </div>
      )}

      <button
        onClick={(e) => { e.stopPropagation(); onOpen(); }}
        className="font-['Inter',sans-serif] text-[10px] text-[#0074e8] hover:underline cursor-pointer bg-transparent border-none p-0 flex items-center gap-[3px]"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M3 5h4M5 3v4" stroke="#0074e8" strokeWidth="1" strokeLinecap="round" />
        </svg>
        Open Investigation
      </button>
    </div>
  );
}

// --- New Investigation Card ---
function NewInvestigationCard() {
  return (
    <div className="bg-[#f9fafb] border border-dashed border-[#d0d7de] rounded-[6px] p-[12px] min-w-[120px] w-[120px] shrink-0 flex flex-col items-center justify-center gap-[6px] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 5v14M5 12h14" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="font-['Inter',sans-serif] text-[11px] text-[#656c78] text-center">New Investigation</span>
    </div>
  );
}

// --- Main Component ---
export function DetectionInboxContent({ subject, activeInvestigation, onOpenInvestigation }: DetectionInboxContentProps) {
  const [detections, setDetections] = useState<Detection[]>(initialDetections);
  const [folders, setFolders] = useState<InvestigationFolder[]>(initialFolders);
  const [selectedDetection, setSelectedDetection] = useState<Detection | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [investigationsExpanded, setInvestigationsExpanded] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // When inside an investigation/case, find the matching folder and filter detections
  const isInsideInvestigation = !!activeInvestigation;
  const currentFolder = isInsideInvestigation
    ? folders.find((f) => f.id === activeInvestigation.id)
    : null;

  // Filter detections based on context
  const contextDetections = isInsideInvestigation && currentFolder
    ? detections.filter((d) => currentFolder.detectionIds.includes(d.id))
    : detections;

  // Clear selection when investigation context changes
  useEffect(() => {
    setSelectedDetection(null);
  }, [activeInvestigation?.id]);

  const unactionedDetections = contextDetections.filter((d) => d.status === "unactioned");
  const inInvestigationDetections = contextDetections.filter((d) => d.status === "in-investigation");

  const handleDropDetection = useCallback(
    (detId: string, folderId: string) => {
      setDetections((prev) =>
        prev.map((d) =>
          d.id === detId ? { ...d, status: "in-investigation" as const, assignedTo: folderId } : d
        )
      );
      setFolders((prev) =>
        prev.map((f) =>
          f.id === folderId && !f.detectionIds.includes(detId)
            ? { ...f, detectionIds: [...f.detectionIds, detId] }
            : f
        )
      );
      const det = detections.find((d) => d.id === detId);
      const folder = folders.find((f) => f.id === folderId);
      setSuccessMessage(`${det?.id || detId} added to ${folder?.name || folderId}`);
      setTimeout(() => setSuccessMessage(null), 3000);
    },
    [detections, folders]
  );

  const activeFolders = folders.filter((f) => f.type === "active");
  const caseFolders = folders.filter((f) => f.type === "case");

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-full bg-[#f0f4f8] relative">
        {/* Success toast */}
        {successMessage && (
          <div className="absolute top-[12px] left-1/2 -translate-x-1/2 z-50 bg-[#065f46] text-white px-[16px] py-[10px] rounded-[6px] shadow-lg flex items-center gap-[8px] animate-[fadeIn_0.2s_ease-out]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="white" strokeWidth="1.2" />
              <path d="M5 8l2 2 4-4" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-['Inter',sans-serif] text-[13px]">{successMessage}</span>
          </div>
        )}

        {/* Main content area */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Left panel: Detection list + folders */}
          <div className="w-[280px] shrink-0 bg-white border-r border-[#e7ecf1] flex flex-col overflow-hidden">
            {/* Search */}
            <div className="p-[12px] pb-[8px]">
              <div className="relative">
                <svg className="absolute left-[8px] top-1/2 -translate-y-1/2 size-[14px]" fill="none" viewBox="0 0 14 14">
                  <circle cx="6" cy="6" r="4.5" stroke="#9ca3af" strokeWidth="1" />
                  <path d="M9.5 9.5L13 13" stroke="#9ca3af" strokeWidth="1" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search detections..."
                  className="w-full h-[32px] pl-[28px] pr-[8px] border border-[#d0d7de] rounded-[4px] font-['Inter',sans-serif] text-[12px] text-[#25282e] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#0074e8] bg-white"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="px-[12px] pb-[8px]">
              <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[6px]">Filters</p>
              <div className="flex flex-wrap gap-[4px]">
                {filterTags.map((tag) => (
                  <button
                    key={tag.label}
                    className="flex items-center gap-[3px] h-[24px] px-[8px] rounded-[4px] border border-[#d0d7de] bg-white font-['Inter',sans-serif] text-[11px] text-[#25282e] cursor-pointer hover:bg-[#f0f4f8] transition-colors"
                  >
                    {tag.label}
                    {tag.count !== undefined && (
                      <span className="bg-[#0074e8] text-white text-[9px] px-[4px] py-[0.5px] rounded-full font-semibold">{tag.count}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable detection + folder area */}
            <div className="flex-1 overflow-y-auto">
              {/* Investigation/Case context header */}
              {isInsideInvestigation && currentFolder && (
                <div className={`px-[12px] py-[10px] border-b border-[#e7ecf1] ${
                  currentFolder.type === "case" ? "bg-[#f5f0ff]" : "bg-[#f0f8ff]"
                }`}>
                  <div className="flex items-center gap-[6px] mb-[4px]">
                    <div className={`size-[20px] rounded-[4px] flex items-center justify-center shrink-0 ${
                      currentFolder.type === "case" ? "bg-[#7c3aed]" : "bg-[#0074e8]"
                    }`}>
                      {currentFolder.type === "case" ? (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <rect x="1" y="1" width="8" height="8" rx="1.5" stroke="white" strokeWidth="0.8" />
                          <path d="M3 5h4" stroke="white" strokeWidth="0.8" />
                        </svg>
                      ) : (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <rect x="1" y="2" width="8" height="7" rx="1" stroke="white" strokeWidth="0.8" />
                          <path d="M1 4h8" stroke="white" strokeWidth="0.8" />
                        </svg>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] truncate">{currentFolder.name}</p>
                      <div className="flex items-center gap-[4px]">
                        <span className="font-['Inter',sans-serif] text-[10px] text-[#656c78]">{currentFolder.id}</span>
                        <span className={`font-['Inter',sans-serif] text-[9px] font-semibold px-[4px] py-[0.5px] rounded-[3px] ${
                          currentFolder.status === "New"
                            ? "bg-[#e6f7ff] text-[#0074e8]"
                            : currentFolder.status === "In Progress"
                            ? "bg-[#fef3c7] text-[#b45309]"
                            : "bg-[#f0f4f8] text-[#656c78]"
                        }`}>{currentFolder.status}</span>
                      </div>
                    </div>
                  </div>
                  <p className="font-['Inter',sans-serif] text-[10px] text-[#656c78]">
                    {currentFolder.detectionIds.length} detection{currentFolder.detectionIds.length !== 1 ? "s" : ""} assigned
                  </p>
                </div>
              )}

              {/* Detection list header */}
              {isInsideInvestigation ? (
                <div className="px-[12px] py-[6px] bg-[#f0f8ff] border-b border-[#e7ecf1]">
                  <div className="flex items-center gap-[4px]">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M3 4l2 2 2-2" stroke="#0074e8" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                    <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#0074e8]">{contextDetections.length}</span>
                    <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#0074e8]">DETECTIONS</span>
                  </div>
                </div>
              ) : (
                <div className="px-[12px] py-[6px] bg-[#fff2f0] border-y border-[#ffc7c5]">
                  <div className="flex items-center gap-[4px]">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M3 4l2 2 2-2" stroke="#dc2626" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                    <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#dc2626]">{unactionedDetections.length}</span>
                    <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#dc2626]">UNACTIONED</span>
                  </div>
                </div>
              )}

              {/* Detection rows — investigation-scoped shows all in one flat list */}
              {isInsideInvestigation ? (
                contextDetections.length > 0 ? (
                  contextDetections.map((det) => (
                    <div
                      key={det.id}
                      onClick={() => setSelectedDetection(det)}
                      className={`w-full text-left px-[12px] py-[10px] border-b border-[#e7ecf1] cursor-pointer transition-colors ${
                        selectedDetection?.id === det.id ? "bg-[#e6f7ff]" : "bg-white hover:bg-[#f9fafb]"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-[2px]">
                        <div className="flex items-center gap-[4px]">
                          <span className={`size-[6px] rounded-full shrink-0 ${det.riskColor === "#dc2626" ? "bg-[#dc2626]" : "bg-[#f59e0b]"}`} />
                          <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] truncate">{det.title}</span>
                        </div>
                        <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af] shrink-0 ml-[4px]">{det.timeAgo}</span>
                      </div>
                      <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78] mb-[4px]">
                        {det.subject} · {det.amount}
                      </p>
                      <div className="flex gap-[4px]">
                        {det.tags.map((tag) => (
                          <span
                            key={tag.label}
                            className="font-['Inter',sans-serif] text-[9px] font-semibold px-[5px] py-[1px] rounded-[3px]"
                            style={{ backgroundColor: tag.bg, color: tag.color }}
                          >
                            {tag.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center py-[32px] text-center">
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <rect x="6" y="6" width="24" height="24" rx="4" stroke="#d0d7de" strokeWidth="1.5" />
                      <path d="M12 18h12" stroke="#d0d7de" strokeWidth="1.5" />
                    </svg>
                    <p className="font-['Inter',sans-serif] text-[13px] text-[#656c78] mt-[8px] font-semibold">No detections assigned</p>
                    <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mt-[2px]">Drag detections here from the subject-level inbox</p>
                  </div>
                )
              ) : (
                /* Subject-level: show unactioned, folders, and in-investigation sections */
                <div>
                  {/* Unactioned detections */}
                  {unactionedDetections.map((det) => (
                    <DraggableDetectionRow
                      key={det.id}
                      det={det}
                      isSelected={selectedDetection?.id === det.id}
                      onClick={() => setSelectedDetection(det)}
                    />
                  ))}

                  {unactionedDetections.length === 0 && (
                    <div className="flex flex-col items-center py-[20px] text-center">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <circle cx="14" cy="14" r="10" stroke="#10b981" strokeWidth="1.5" />
                        <path d="M9 14l3 3 6-6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="font-['Inter',sans-serif] text-[11px] text-[#10b981] mt-[6px] font-semibold">All clear!</span>
                      <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">No unactioned detections</span>
                    </div>
                  )}

                  {/* Investigation folders - only at subject level */}
                  <div className="border-t border-[#e7ecf1]">
                    {/* Active Investigations header */}
                    <div className="px-[12px] py-[6px] bg-[#f0f8ff] border-b border-[#e7ecf1]">
                      <div className="flex items-center gap-[4px]">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="#0074e8" strokeWidth="1" />
                          <path d="M1 5h10" stroke="#0074e8" strokeWidth="1" />
                        </svg>
                        <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#0074e8]">{activeFolders.length} ACTIVE INVESTIGATIONS</span>
                      </div>
                    </div>

                    {activeFolders.map((folder) => (
                      <FolderRow
                        key={folder.id}
                        folder={folder}
                        detections={detections}
                        onDrop={handleDropDetection}
                        onOpen={() =>
                          onOpenInvestigation?.({ id: folder.id, name: folder.name, subject: subject?.name || "" }, "risk")
                        }
                      />
                    ))}

                    {/* Cases header */}
                    <div className="px-[12px] py-[6px] bg-[#f5f0ff] border-b border-t border-[#e7ecf1]">
                      <div className="flex items-center gap-[4px]">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <rect x="1" y="1" width="10" height="10" rx="2" stroke="#7c3aed" strokeWidth="1" />
                          <path d="M4 6h4" stroke="#7c3aed" strokeWidth="1" />
                        </svg>
                        <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#7c3aed]">{caseFolders.length} CASES</span>
                      </div>
                    </div>

                    {caseFolders.map((folder) => (
                      <FolderRow
                        key={folder.id}
                        folder={folder}
                        detections={detections}
                        onDrop={handleDropDetection}
                        onOpen={() =>
                          onOpenInvestigation?.({ id: folder.id, name: folder.name, subject: subject?.name || "" }, "risk")
                        }
                      />
                    ))}
                  </div>

                  {/* In Investigations section */}
                  <div className="px-[12px] py-[6px] bg-[#f0f4f8] border-y border-[#e7ecf1]">
                    <div className="flex items-center gap-[4px]">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M3 4l2 2 2-2" stroke="#656c78" strokeWidth="1" strokeLinecap="round" />
                      </svg>
                      <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">{inInvestigationDetections.length}</span>
                      <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">IN INVESTIGATIONS</span>
                    </div>
                  </div>

                  {inInvestigationDetections.map((det) => (
                    <div
                      key={det.id}
                      onClick={() => setSelectedDetection(det)}
                      className={`w-full text-left px-[12px] py-[10px] border-b border-[#e7ecf1] cursor-pointer transition-colors ${
                        selectedDetection?.id === det.id ? "bg-[#e6f7ff]" : "bg-white hover:bg-[#f9fafb]"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-[2px]">
                        <div className="flex items-center gap-[4px]">
                          <span className="size-[6px] rounded-full bg-[#0074e8] shrink-0" />
                          <span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] truncate">{det.title}</span>
                        </div>
                        <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af] shrink-0 ml-[4px]">{det.timeAgo}</span>
                      </div>
                      <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78] mb-[4px]">
                        {det.subject} · {det.amount}
                      </p>
                      <div className="flex items-center gap-[4px]">
                        <div className="flex gap-[4px]">
                          {det.tags.map((tag) => (
                            <span
                              key={tag.label}
                              className="font-['Inter',sans-serif] text-[9px] font-semibold px-[5px] py-[1px] rounded-[3px]"
                              style={{ backgroundColor: tag.bg, color: tag.color }}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                        {det.assignedTo && (
                          <span className="font-['Inter',sans-serif] text-[9px] text-[#0074e8] bg-[#e6f7ff] px-[5px] py-[1px] rounded-[3px]">
                            → {det.assignedTo}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}

                  {inInvestigationDetections.length === 0 && (
                    <div className="flex flex-col items-center py-[24px] text-center">
                      <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
                        <rect x="4" y="2" width="24" height="20" rx="3" stroke="#d0d7de" strokeWidth="1.5" />
                        <path d="M10 12h12" stroke="#d0d7de" strokeWidth="1.5" />
                      </svg>
                      <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mt-[6px]">No assigned detections</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Detection detail */}
          <div className="flex-1 overflow-auto">
            {selectedDetection ? (
              <div className="p-[24px]">
                {/* Action buttons */}
                <div className="flex items-center gap-[8px] mb-[16px]">
                  <button className="flex items-center gap-[4px] h-[32px] px-[12px] border border-[#d0d7de] rounded-[4px] bg-white font-['Inter',sans-serif] text-[12px] text-[#25282e] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1l1.5 3 3 .5-2 2 .5 3L6 8l-3 1.5.5-3-2-2 3-.5z" stroke="#25282e" strokeWidth="0.8" /></svg>
                    Unusual
                  </button>
                  <button className="flex items-center gap-[4px] h-[32px] px-[12px] border border-[#d0d7de] rounded-[4px] bg-white font-['Inter',sans-serif] text-[12px] text-[#25282e] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="4.5" stroke="#25282e" strokeWidth="0.8" /><path d="M4 6l1.5 1.5 3-3" stroke="#25282e" strokeWidth="0.8" /></svg>
                    Not Unusual
                  </button>
                  <button className="flex items-center gap-[4px] h-[32px] px-[12px] border border-[#d0d7de] rounded-[4px] bg-white font-['Inter',sans-serif] text-[12px] text-[#25282e] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6a4 4 0 018 0M6 2v1M2.5 3.5l.7.7M9.5 3.5l-.7.7" stroke="#25282e" strokeWidth="0.8" /></svg>
                    Reset
                  </button>
                  <button className="flex items-center gap-[4px] h-[32px] px-[12px] border border-[#d0d7de] rounded-[4px] bg-white font-['Inter',sans-serif] text-[12px] text-[#25282e] cursor-pointer hover:bg-[#f0f4f8] transition-colors">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 6h6M6 3l3 3-3 3" stroke="#25282e" strokeWidth="0.8" /></svg>
                    Move
                  </button>
                </div>

                {/* Detection header */}
                <div className="flex items-start justify-between mb-[4px]">
                  <div>
                    <div className="flex items-center gap-[8px] mb-[4px]">
                      <span className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{selectedDetection.id}</span>
                      <span className="size-[6px] rounded-full" style={{ backgroundColor: selectedDetection.riskColor }} />
                      <span className="font-['Inter',sans-serif] text-[12px]" style={{ color: selectedDetection.riskColor }}>{selectedDetection.riskLevel}</span>
                    </div>
                    <h2 className="font-['Inter',sans-serif] font-semibold text-[20px] text-[#25282e] mb-[4px]">{selectedDetection.title}</h2>
                    <button className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] hover:underline cursor-pointer bg-transparent border-none p-0 flex items-center gap-[3px]">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="3.5" stroke="#0074e8" strokeWidth="0.8" /><path d="M5 3v2l1.5 1" stroke="#0074e8" strokeWidth="0.8" /></svg>
                      View {subject?.name || "Greta Steinfeld"} Profile
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-['Inter',sans-serif] font-semibold text-[22px] text-[#25282e]">{selectedDetection.amount}</p>
                    <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{selectedDetection.currency}</p>
                  </div>
                </div>

                {/* Unassigned Detection banner */}
                {selectedDetection.status === "unactioned" && (
                  <div className="bg-[#f0e6ff] border border-[#d8b4fe] rounded-[6px] p-[12px] mt-[16px] mb-[16px] flex items-start justify-between">
                    <div className="flex items-start gap-[8px]">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-[1px]">
                        <circle cx="9" cy="9" r="7" stroke="#7c3aed" strokeWidth="1.2" />
                        <path d="M9 5v4" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" />
                        <circle cx="9" cy="12" r="0.8" fill="#7c3aed" />
                      </svg>
                      <div>
                        <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#5b21b6]">Unassigned Detection</p>
                        <p className="font-['Inter',sans-serif] text-[12px] text-[#7c3aed]">Drag to a folder in the left panel or use the button to assign</p>
                      </div>
                    </div>
                    <button className="bg-[#0074e8] h-[32px] px-[12px] rounded-[4px] font-['Inter',sans-serif] font-semibold text-[12px] text-white border-none cursor-pointer hover:bg-[#005bb5] transition-colors flex items-center gap-[4px] shrink-0">
                      + Add to Investigation ▾
                    </button>
                  </div>
                )}

                {/* Assigned to banner */}
                {selectedDetection.status === "in-investigation" && selectedDetection.assignedTo && (
                  <div className="bg-[#e6f7ff] border border-[#bae6fd] rounded-[6px] p-[12px] mt-[16px] mb-[16px] flex items-center gap-[8px]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" stroke="#0074e8" strokeWidth="1.2" />
                      <path d="M5 8l2 2 4-4" stroke="#0074e8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className="font-['Inter',sans-serif] text-[13px] text-[#0369a1]">
                      Assigned to <span className="font-semibold">{selectedDetection.assignedTo}</span>
                    </p>
                  </div>
                )}

                {/* Description */}
                <div className="bg-white border border-[#e7ecf1] rounded-[6px] p-[16px] mb-[16px]">
                  <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e] leading-[20px]">{selectedDetection.description}</p>
                </div>

                {/* Risk Indicators */}
                <div className="mb-[16px]">
                  <div className="flex items-center gap-[6px] mb-[8px]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 1l2 4 4.5.7-3.3 3.2.8 4.5L8 11.2l-4 2.2.8-4.5L1.5 5.7 6 5z" stroke="#dc2626" strokeWidth="1" fill="none" />
                    </svg>
                    <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Risk Indicators</span>
                  </div>
                  <div className="flex gap-[6px]">
                    {selectedDetection.riskIndicators.map((indicator) => (
                      <span key={indicator} className="font-['Inter',sans-serif] text-[11px] text-[#dc2626] bg-[#fff2f0] px-[8px] py-[3px] rounded-[12px] border border-[#ffc7c5]">
                        {indicator}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Transaction Details */}
                <div className="bg-white border border-[#e7ecf1] rounded-[6px] p-[16px] mb-[16px]">
                  <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e] mb-[12px]">Transaction Details</p>
                  <div className="flex flex-col gap-[10px]">
                    {[
                      { icon: "arrow-up", label: "Source", value: selectedDetection.transactionDetails.source },
                      { icon: "arrow-down", label: "Destination", value: selectedDetection.transactionDetails.destination },
                      { icon: "card", label: "Method", value: selectedDetection.transactionDetails.method },
                      { icon: "globe", label: "Country", value: selectedDetection.transactionDetails.country },
                      { icon: "clock", label: "Timestamp", value: selectedDetection.transactionDetails.timestamp },
                    ].map((item) => (
                      <div key={item.label} className="flex items-start gap-[8px]">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-[2px]">
                          {item.icon === "arrow-up" && <path d="M7 11V3M4 5l3-2 3 2" stroke="#656c78" strokeWidth="1" strokeLinecap="round" />}
                          {item.icon === "arrow-down" && <path d="M7 3v8M4 9l3 2 3-2" stroke="#656c78" strokeWidth="1" strokeLinecap="round" />}
                          {item.icon === "card" && <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="#656c78" strokeWidth="1" />}
                          {item.icon === "globe" && <circle cx="7" cy="7" r="5" stroke="#656c78" strokeWidth="1" />}
                          {item.icon === "clock" && <><circle cx="7" cy="7" r="5" stroke="#656c78" strokeWidth="1" /><path d="M7 4v3l2 1.5" stroke="#656c78" strokeWidth="1" strokeLinecap="round" /></>}
                        </svg>
                        <div>
                          <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">{item.label}</p>
                          <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-4 gap-[12px] mb-[16px]">
                  {[
                    { icon: "#", label: "Transactions", value: String(selectedDetection.stats.transactions), sub: "contributing" },
                    { icon: "$", label: "Total Volume", value: selectedDetection.stats.totalVolume, sub: "aggregate" },
                    { icon: "⚡", label: "Methods", value: String(selectedDetection.stats.methods), sub: "channel" },
                    { icon: "⚠", label: "Flagged", value: String(selectedDetection.stats.flagged), sub: "0 blocked · 0 pending" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white border border-[#e7ecf1] rounded-[6px] p-[12px]">
                      <div className="flex items-center gap-[4px] mb-[4px]">
                        <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{stat.icon}</span>
                        <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{stat.label}</span>
                      </div>
                      <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e]">{stat.value}</p>
                      <p className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{stat.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Contributing Transactions Table */}
                <div className="bg-white border border-[#e7ecf1] rounded-[6px] p-[16px]">
                  <div className="flex items-center gap-[6px] mb-[12px]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="1" y="1" width="14" height="14" rx="2" stroke="#656c78" strokeWidth="1" />
                      <path d="M4 6h8M4 9h6" stroke="#656c78" strokeWidth="1" />
                    </svg>
                    <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Contributing Transactions</span>
                    <span className="bg-[#0074e8] text-white font-['Inter',sans-serif] text-[10px] font-semibold px-[5px] py-[1px] rounded-full">{selectedDetection.contributingTransactions.length}</span>
                  </div>

                  {selectedDetection.contributingTransactions.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse min-w-[700px]">
                        <thead>
                          <tr className="border-b border-[#e7ecf1]">
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">Txn ID</th>
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">Date</th>
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">Type</th>
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">Amount</th>
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">From</th>
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">To</th>
                            <th className="text-left py-[8px] pr-[12px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">Method</th>
                            <th className="text-left py-[8px] font-['Inter',sans-serif] text-[11px] text-[#656c78] font-semibold whitespace-nowrap">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedDetection.contributingTransactions.map((txn) => (
                            <tr key={txn.txnId} className="border-b border-[#f0f4f8] hover:bg-[#f9fafb] transition-colors">
                              <td className="py-[8px] pr-[12px]">
                                <span className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] font-semibold cursor-pointer hover:underline">{txn.txnId}</span>
                              </td>
                              <td className="py-[8px] pr-[12px]">
                                <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e] whitespace-nowrap">{txn.date}</span>
                              </td>
                              <td className="py-[8px] pr-[12px]">
                                <span className={`font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[2px] rounded-[3px] whitespace-nowrap ${
                                  txn.type === "Transfer" ? "bg-[#e6f7ff] text-[#0074e8]" :
                                  txn.type === "Credit" ? "bg-[#ecfdf5] text-[#059669]" :
                                  txn.type === "Debit" ? "bg-[#fff2f0] text-[#dc2626]" :
                                  txn.type === "Wire" ? "bg-[#f5f0ff] text-[#7c3aed]" :
                                  txn.type === "Deposit" ? "bg-[#ecfdf5] text-[#059669]" :
                                  "bg-[#fef3c7] text-[#b45309]"
                                }`}>{txn.type}</span>
                              </td>
                              <td className="py-[8px] pr-[12px]">
                                <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e] font-semibold whitespace-nowrap">{txn.amount}</span>
                              </td>
                              <td className="py-[8px] pr-[12px]">
                                <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e]">{txn.from}</span>
                              </td>
                              <td className="py-[8px] pr-[12px]">
                                <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e]">{txn.to}</span>
                              </td>
                              <td className="py-[8px] pr-[12px]">
                                <span className="font-['Inter',sans-serif] text-[12px] text-[#25282e] whitespace-nowrap">{txn.method}</span>
                              </td>
                              <td className="py-[8px]">
                                <span className={`flex items-center gap-[4px] font-['Inter',sans-serif] text-[11px] whitespace-nowrap ${
                                  txn.status === "completed" ? "text-[#059669]" :
                                  txn.status === "pending" ? "text-[#b45309]" :
                                  txn.status === "flagged" ? "text-[#dc2626]" :
                                  "text-[#656c78]"
                                }`}>
                                  <span className={`size-[6px] rounded-full shrink-0 ${
                                    txn.status === "completed" ? "bg-[#059669]" :
                                    txn.status === "pending" ? "bg-[#f59e0b]" :
                                    txn.status === "flagged" ? "bg-[#dc2626]" :
                                    "bg-[#656c78]"
                                  }`} />
                                  {txn.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-[20px] text-center">
                      <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
                        <rect x="4" y="2" width="24" height="20" rx="3" stroke="#d0d7de" strokeWidth="1.5" />
                        <path d="M10 9h12M10 13h8" stroke="#d0d7de" strokeWidth="1.5" />
                      </svg>
                      <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mt-[6px]">No contributing transactions</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="8" width="32" height="32" rx="4" stroke="#d0d7de" strokeWidth="2" />
                  <path d="M16 24h16M24 16v16" stroke="#d0d7de" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="font-['Inter',sans-serif] font-semibold text-[16px] text-[#656c78] mt-[12px]">No Detection Selected</p>
                <p className="font-['Inter',sans-serif] text-[13px] text-[#9ca3af] mt-[4px]">Select a detection from the list to view details</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Investigations Console — hidden when inside an investigation/case */}
        {!isInsideInvestigation && <div className="border-t border-[#e7ecf1] bg-white shrink-0">
          <button
            onClick={() => setInvestigationsExpanded(!investigationsExpanded)}
            className="w-full flex items-center gap-[8px] px-[24px] py-[10px] cursor-pointer bg-transparent border-none"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d={investigationsExpanded ? "M4 9l3-3 3 3" : "M4 5l3 3 3-3"} stroke="#25282e" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="14" height="14" rx="2" stroke="#25282e" strokeWidth="1.2" />
              <path d="M1 6h14" stroke="#25282e" strokeWidth="1.2" />
            </svg>
            <span className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">Investigations & Cases</span>
            <span className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">· Drag detections to assign</span>
            <span className="bg-[#0074e8] text-white font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[1px] rounded-full">
              {folders.length}
            </span>
          </button>

          {investigationsExpanded && (
            <div className="px-[24px] pb-[16px]">
              <div className="flex gap-[40px]">
                {/* Active Investigations */}
                <div className="flex-1 min-w-0">
                  <div className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] mb-[8px] flex items-center gap-[4px]">
                    <div className="size-[14px] rounded-[2px] bg-[#0074e8] flex items-center justify-center">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 1h5l.5 2h-6l.5-2zM1 3h6v4H1z" stroke="white" strokeWidth="0.6" />
                      </svg>
                    </div>
                    Active Investigations
                    <span className="bg-[#e6f7ff] text-[#0074e8] font-['Inter',sans-serif] text-[10px] font-semibold px-[5px] py-[1px] rounded-full">{activeFolders.length}</span>
                  </div>
                  <div className="flex gap-[8px] overflow-x-auto pb-[4px]">
                    {activeFolders.map((folder) => (
                      <DroppableFolder
                        key={folder.id}
                        folder={folder}
                        detections={detections}
                        onDrop={handleDropDetection}
                        onOpen={() =>
                          onOpenInvestigation?.({ id: folder.id, name: folder.name, subject: subject?.name || "" }, "risk")
                        }
                      />
                    ))}
                    <NewInvestigationCard />
                  </div>
                </div>

                {/* Cases */}
                <div className="flex-1 min-w-0">
                  <div className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] mb-[8px] flex items-center gap-[4px]">
                    <div className="size-[14px] rounded-[2px] bg-[#7c3aed] flex items-center justify-center">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <rect x="1" y="1.5" width="6" height="5.5" rx="0.8" stroke="white" strokeWidth="0.6" />
                        <path d="M1 3h6" stroke="white" strokeWidth="0.6" />
                      </svg>
                    </div>
                    Cases
                    <span className="bg-[#f5f0ff] text-[#7c3aed] font-['Inter',sans-serif] text-[10px] font-semibold px-[5px] py-[1px] rounded-full">{caseFolders.length}</span>
                  </div>
                  <div className="flex gap-[8px] overflow-x-auto pb-[4px]">
                    {caseFolders.map((folder) => (
                      <DroppableFolder
                        key={folder.id}
                        folder={folder}
                        detections={detections}
                        onDrop={handleDropDetection}
                        onOpen={() =>
                          onOpenInvestigation?.({ id: folder.id, name: folder.name, subject: subject?.name || "" }, "risk")
                        }
                      />
                    ))}
                    <NewInvestigationCard />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>}
      </div>
    </DndProvider>
  );
}

// --- Folder Row (for left panel) ---
function FolderRow({
  folder,
  detections,
  onDrop,
  onOpen,
}: {
  folder: InvestigationFolder;
  detections: Detection[];
  onDrop: (detId: string, folderId: string) => void;
  onOpen: () => void;
}) {
  const [{ isOver, canDrop }, dropRef] = useDrop(
    () => ({
      accept: ITEM_TYPE,
      drop: (item: { id: string }) => {
        onDrop(item.id, folder.id);
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    }),
    [folder.id, onDrop]
  );

  const assignedCount = folder.detectionIds.filter((id) => detections.some((d) => d.id === id)).length;
  const isActive = isOver && canDrop;

  return (
    <div
      ref={dropRef}
      onClick={onOpen}
      className={`flex items-center gap-[8px] px-[12px] py-[8px] border-b border-[#e7ecf1] cursor-pointer transition-all ${
        isActive
          ? "bg-[#e6f7ff] border-l-2 border-l-[#0074e8]"
          : canDrop
          ? "bg-[#f0f8ff]"
          : "bg-white hover:bg-[#f9fafb]"
      }`}
    >
      <div className={`size-[22px] rounded-[4px] flex items-center justify-center shrink-0 ${
        folder.type === "active" ? "bg-[#0074e8]" : "bg-[#7c3aed]"
      }`}>
        {folder.type === "active" ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="white" strokeWidth="0.8" />
            <path d="M1 5h10" stroke="white" strokeWidth="0.8" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <rect x="1.5" y="1.5" width="9" height="9" rx="1.5" stroke="white" strokeWidth="0.8" />
            <path d="M4 6h4" stroke="white" strokeWidth="0.8" />
          </svg>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-[4px]">
          <span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#25282e] truncate">{folder.name}</span>
          <span className="font-['Inter',sans-serif] text-[9px] text-[#9ca3af]">{folder.id}</span>
        </div>
        <div className="flex items-center gap-[4px]">
          <span className="font-['Inter',sans-serif] text-[10px] text-[#656c78]">{assignedCount} detection{assignedCount !== 1 ? "s" : ""}</span>
          <span className={`font-['Inter',sans-serif] text-[9px] font-semibold px-[4px] py-[0.5px] rounded-[3px] ${
            folder.status === "New"
              ? "bg-[#e6f7ff] text-[#0074e8]"
              : folder.status === "In Progress"
              ? "bg-[#fef3c7] text-[#b45309]"
              : "bg-[#f0f4f8] text-[#656c78]"
          }`}>{folder.status}</span>
        </div>
      </div>
      {isActive && (
        <div className="bg-[#0074e8] text-white font-['Inter',sans-serif] text-[9px] font-semibold px-[6px] py-[2px] rounded-[3px] shrink-0">
          Drop
        </div>
      )}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
        <path d="M4.5 3l3 3-3 3" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}