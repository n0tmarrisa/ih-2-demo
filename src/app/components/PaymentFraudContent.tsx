import { useState } from "react";
import svgPaths from "../../imports/svg-gnicabn4lx";

const pfSubTabs = ["On Hold Payments", "Recent Payments", "Closed Detections"];

const pfRows = [
  {
    originDate: "27/03/2024,\n17:30:00",
    detectionCreated: "27/03/2024,\n17:30:00",
    direction: "Outgoing",
    baseAmount: "EUR 125,000.00",
    score: "50",
    response: null,
    country: "United States of America",
    flag: "🇺🇸",
    workflow: "PF Triage",
    reviewedOn: "",
    reviewedBy: "",
    paymentId: "100002580",
    accountId: "Acc-532-0116",
    caseName: "",
    details: {
      sourceSystem: "EXT",
      originalCcy: "EUR",
      unit: "-",
      description: "credit transfer for all payments",
      currency: "EUR",
      originalSq: "-",
      amount: "125,000.00",
      paymentType: "Credit Transfer",
      channel: "Online Business Banking",
      branchName: "BRANCH 0011",
      sortingCode: "8082",
      bicCode: "-",
      ownAccount: "N",
      transfer: "-",
    },
  },
  {
    originDate: "31/03/2024,\n17:30:00",
    detectionCreated: "31/03/2024,\n17:30:00",
    direction: "Outgoing",
    baseAmount: "EUR 75,000.00",
    score: "50",
    response: null,
    country: "United States of America",
    flag: "🇺🇸",
    workflow: "PF Triage",
    reviewedOn: "",
    reviewedBy: "",
    paymentId: "100002581",
    accountId: "Acc-532-0116",
    caseName: "",
    details: {
      sourceSystem: "EXT",
      originalCcy: "EUR",
      unit: "-",
      description: "credit transfer for all payments",
      currency: "EUR",
      originalSq: "-",
      amount: "75,000.00",
      paymentType: "Credit Transfer",
      channel: "Online Business Banking",
      branchName: "BRANCH 0011",
      sortingCode: "8082",
      bicCode: "-",
      ownAccount: "N",
      transfer: "-",
    },
  },
  {
    originDate: "31/03/2024,\n17:30:00",
    detectionCreated: "31/03/2024,\n17:30:00",
    direction: "Outgoing",
    baseAmount: "EUR 55,000.00",
    score: "50",
    response: null,
    country: "United States of America",
    flag: "🇺🇸",
    workflow: "PF Investigation",
    reviewedOn: "",
    reviewedBy: "",
    paymentId: "100002582",
    accountId: "Acc-532-0116",
    caseName: "",
    details: {
      sourceSystem: "EXT",
      originalCcy: "EUR",
      unit: "-",
      description: "credit transfer for all payments",
      currency: "EUR",
      originalSq: "-",
      amount: "55,000.00",
      paymentType: "Credit Transfer",
      channel: "Online Business Banking",
      branchName: "BRANCH 0011",
      sortingCode: "8082",
      bicCode: "-",
      ownAccount: "N",
      transfer: "-",
    },
  },
  {
    originDate: "27/03/2024,\n17:30:00",
    detectionCreated: "27/03/2024,\n17:30:00",
    direction: "Incoming",
    baseAmount: "EUR 55,000.00",
    score: "50",
    response: "RELEASED",
    country: "United States of America",
    flag: "🇺🇸",
    workflow: "PF Triage",
    reviewedOn: "28/03/2023,\n09:30:01",
    reviewedBy: "Ajay Patel",
    paymentId: "100002583",
    accountId: "Acc-532-0116",
    caseName: "",
    details: {
      sourceSystem: "EXT",
      originalCcy: "EUR",
      unit: "-",
      description: "credit transfer for all payments",
      currency: "EUR",
      originalSq: "-",
      amount: "55,000.00",
      paymentType: "Credit Transfer",
      channel: "Online Business Banking",
      branchName: "BRANCH 0011",
      sortingCode: "8082",
      bicCode: "-",
      ownAccount: "N",
      transfer: "-",
    },
  },
  {
    originDate: "27/03/2024,\n17:30:00",
    detectionCreated: "27/03/2024,\n17:30:00",
    direction: "Outgoing",
    baseAmount: "EUR 25,000.00",
    score: "50",
    response: "BLOCKED",
    country: "United States of America",
    flag: "🇺🇸",
    workflow: "PF Triage",
    reviewedOn: "28/03/2023;\n09:28:25",
    reviewedBy: "Ajay Patel",
    paymentId: "100002584",
    accountId: "Acc-532-0116",
    caseName: "",
    details: {
      sourceSystem: "EXT",
      originalCcy: "EUR",
      unit: "-",
      description: "credit transfer for all payments",
      currency: "EUR",
      originalSq: "-",
      amount: "25,000.00",
      paymentType: "Credit Transfer",
      channel: "Online Business Banking",
      branchName: "BRANCH 0011",
      sortingCode: "8082",
      bicCode: "-",
      ownAccount: "N",
      transfer: "-",
    },
  },
];

const detailSubTabs = ["Payments", "Sender", "Receiver", "Device"];

function SortIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[17.71%_19.8%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0792 12.917">
          <path d={svgPaths.p465a370} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function FilterIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[14.58%_15.62%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
          <path d={svgPaths.pfd7ae00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
          <path d={svgPaths.p8324e00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function InteractiveCheckbox({
  checked,
  onChange,
  indeterminate,
}: {
  checked: boolean;
  onChange: () => void;
  indeterminate?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[6px] shrink-0 size-[24px] cursor-pointer ${
        checked || indeterminate ? "bg-[#0074e8]" : "bg-white"
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
    >
      {checked ? (
        <svg className="absolute inset-0 size-full" viewBox="0 0 24 24" fill="none">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="white" />
        </svg>
      ) : indeterminate ? (
        <svg className="absolute inset-0 size-full" viewBox="0 0 24 24" fill="none">
          <rect x="6" y="11" width="12" height="2" rx="1" fill="white" />
        </svg>
      ) : (
        <div
          aria-hidden="true"
          className="absolute border-2 border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[6px]"
        />
      )}
    </div>
  );
}

function ResponseBadge({ value }: { value: string | null }) {
  if (!value) {
    return (
      <div className="overflow-clip relative shrink-0 size-[16px]">
        <div className="absolute inset-[12.5%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path d={svgPaths.p29a5000} fill="#0074E8" />
          </svg>
        </div>
      </div>
    );
  }
  if (value === "RELEASED") {
    return (
      <div className="flex items-center gap-[6px]">
        <div className="size-[8px] rounded-full bg-[#16a34a]" />
        <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[16px] text-[#16a34a]">
          RELEASED
        </span>
      </div>
    );
  }
  // BLOCKED
  return (
    <div className="flex items-center gap-[6px]">
      <div className="size-[8px] rounded-full bg-[#dc2626]" />
      <span className="font-['Inter',sans-serif] font-semibold text-[12px] leading-[16px] text-[#dc2626]">
        BLOCKED
      </span>
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-[16px] items-start">
      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[120px] shrink-0">
        {label}
      </p>
      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px]">
        {value}
      </p>
    </div>
  );
}

function DetailFieldWithFlag({ label, flag, country }: { label: string; flag: string; country: string }) {
  return (
    <div className="flex gap-[16px] items-center">
      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[120px] shrink-0">
        {label}
      </p>
      <div className="flex items-center gap-[6px]">
        <span className="text-[14px]">{flag}</span>
        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px]">{country}</p>
      </div>
    </div>
  );
}

function SenderTab() {
  return (
    <div className="flex flex-col gap-[20px]">
      {/* Main sender info */}
      <div className="grid grid-cols-3 gap-x-[48px] gap-y-[8px]">
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Sender Name" value="DION WORLEY" />
          <DetailField label="Address" value="2854 WEEKS BOULEVARD" />
          <DetailField label="City" value="" />
          <DetailFieldWithFlag label="Country Code" flag="🇹🇻" country="Tuvalu (TV)" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Account Name" value="DION HELEN WORLEY(548)" />
          <DetailField label="Account Type" value="0020" />
          <DetailField label="Account" value="" />
          <DetailField label="External ID" value="" />
          <DetailField label="Account Type" value="IBAN" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Region" value="MONONGALIA" />
          <DetailField label="Postal Code" value="27362" />
          <DetailField label="Race" value="FlexParty" />
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#e7ecf1]" />

      {/* Bank Details */}
      <div>
        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#d97706] text-[12px] mb-[12px]">Bank Details</p>
        <div className="grid grid-cols-3 gap-x-[48px] gap-y-[8px]">
          <div className="flex flex-col gap-[8px]">
            <DetailField label="Name" value="Washington Mutual" />
            <DetailField label="Address" value="" />
            <DetailField label="Postal Code" value="" />
          </div>
          <div className="flex flex-col gap-[8px]">
            <DetailField label="Region" value="" />
            <DetailField label="City" value="" />
            <DetailField label="External ID" value="" />
          </div>
          <div className="flex flex-col gap-[8px]">
            <DetailField label="External ID Type" value="BIC" />
            <DetailFieldWithFlag label="Bank Country" flag="🇪🇸" country="Spain (ES)" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ReceiverTab() {
  return (
    <div className="flex flex-col gap-[20px]">
      {/* Main receiver info */}
      <div className="grid grid-cols-3 gap-x-[48px] gap-y-[8px]">
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Receiver Name" value="Aileen Mcclain" />
          <DetailField label="Address" value="" />
          <DetailField label="City" value="" />
          <DetailFieldWithFlag label="Country Code" flag="🇮🇪" country="Ireland (IE)" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Account Name" value="Signe Oliver" />
          <DetailField label="Account Type" value="Investment Account" />
          <DetailField label="Account" value="1111-805690" />
          <DetailField label="External ID" value="" />
          <DetailField label="Account Type" value="IBAN" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Region" value="" />
          <DetailField label="Postal Code" value="CounterParty" />
          <DetailField label="Race" value="" />
          <DetailField label="Segment" value="N/A" />
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#e7ecf1]" />

      {/* Bank Details */}
      <div>
        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#d97706] text-[12px] mb-[12px]">Bank Details</p>
        <div className="grid grid-cols-3 gap-x-[48px] gap-y-[8px]">
          <div className="flex flex-col gap-[8px]">
            <DetailField label="Name" value="Schneider" />
            <DetailField label="Address" value="" />
            <DetailField label="Postal Code" value="" />
          </div>
          <div className="flex flex-col gap-[8px]">
            <DetailField label="Region" value="" />
            <DetailField label="City" value="" />
            <DetailField label="External ID" value="9999-979993" />
          </div>
          <div className="flex flex-col gap-[8px]">
            <DetailField label="External ID Type" value="BIC" />
            <DetailFieldWithFlag label="Bank Country" flag="🇮🇪" country="Ireland (IE)" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DeviceTab() {
  return (
    <div className="flex flex-col gap-[20px]">
      {/* Device info */}
      <div className="grid grid-cols-3 gap-x-[48px] gap-y-[8px]">
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Device ID" value="DVC-8827-XK41" />
          <DetailField label="Device Type" value="Mobile" />
          <DetailField label="OS" value="Android 14" />
          <DetailField label="Browser" value="Chrome 122.0" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <DetailField label="IP Address" value="185.92.124.37" />
          <DetailField label="Location" value="Frankfurt, Germany" />
          <DetailField label="ISP" value="Deutsche Telekom AG" />
          <DetailField label="VPN Detected" value="No" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <DetailField label="Risk Score" value="35" />
          <DetailField label="First Seen" value="12/01/2024" />
          <DetailField label="Last Seen" value="27/03/2024" />
          <DetailField label="Session Count" value="14" />
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#e7ecf1]" />

      {/* Geolocation Details */}
      <div>
        <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#d97706] text-[12px] mb-[12px]">Geolocation Details</p>
        <div className="grid grid-cols-3 gap-x-[48px] gap-y-[8px]">
          <div className="flex flex-col gap-[8px]">
            <DetailField label="Latitude" value="50.1109" />
            <DetailField label="Longitude" value="8.6821" />
          </div>
          <div className="flex flex-col gap-[8px]">
            <DetailFieldWithFlag label="Country" flag="🇩🇪" country="Germany (DE)" />
            <DetailField label="Region" value="Hesse" />
          </div>
          <div className="flex flex-col gap-[8px]">
            <DetailField label="Timezone" value="CET (UTC+1)" />
            <DetailField label="Proxy" value="No" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PaymentFraudContent() {
  const [activeSubTab, setActiveSubTab] = useState(0);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [detailTabs, setDetailTabs] = useState<Record<number, number>>({});
  const hasSelection = selectedRows.size > 0;

  const toggleRow = (index: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === pfRows.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(pfRows.map((_, i) => i)));
    }
  };

  const toggleExpand = (index: number) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const getDetailTab = (index: number) => detailTabs[index] ?? 0;
  const setDetailTab = (rowIndex: number, tabIndex: number) => {
    setDetailTabs((prev) => ({ ...prev, [rowIndex]: tabIndex }));
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full px-[24px]">
      <div className="relative rounded-[6px] shrink-0 w-full">
        <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
          {/* Sub tabs */}
          <div className="bg-white relative shrink-0 w-full">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex items-center px-[16px] relative w-full">
                <div className="bg-white content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative">
                  {pfSubTabs.map((tab, index) => (
                    <div
                      key={tab}
                      className="content-stretch flex flex-col items-center relative shrink-0 cursor-pointer"
                      onClick={() => setActiveSubTab(index)}
                    >
                      <div className="content-stretch flex flex-col items-start justify-center px-[16px] py-[11px] relative shrink-0">
                        <p
                          className={`font-['Inter',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[14px] whitespace-nowrap ${
                            activeSubTab === index ? "text-[#005ac2]" : "text-[#656c78]"
                          }`}
                        >
                          {tab}
                        </p>
                      </div>
                      {activeSubTab === index ? (
                        <div className="bg-[#0074e8] h-[2px] shrink-0 w-full" />
                      ) : (
                        <div className="bg-[#e7ecf1] h-[2px] relative shrink-0 w-full">
                          <div
                            aria-hidden="true"
                            className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px] min-h-px min-w-px relative">
                    <div
                      aria-hidden="true"
                      className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Button bar */}
          <div className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex gap-[10px] items-start px-[16px] py-[10px] relative w-full">
                {/* Left buttons */}
                <div
                  className={`content-stretch flex gap-[9px] items-start relative shrink-0 ${
                    hasSelection ? "" : "opacity-30"
                  }`}
                >
                  {/* Block button */}
                  <div
                    className={`bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 ${
                      hasSelection ? "cursor-pointer hover:bg-[#f0f4f8]" : "pointer-events-none"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]"
                    />
                    <div className="overflow-clip relative shrink-0 size-[16px]">
                      <div className="absolute inset-[12.5%]">
                        <svg
                          className="absolute block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 12 12"
                        >
                          <path d={svgPaths.p30f29ea0} fill="#656C78" />
                          <path d={svgPaths.p22781380} fill="#656C78" />
                          <path d={svgPaths.p249b1400} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] not-italic shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
                      Block
                    </p>
                  </div>

                  {/* Release button */}
                  <div
                    className={`bg-white content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 ${
                      hasSelection ? "cursor-pointer hover:bg-[#f0f4f8]" : "pointer-events-none"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute border border-[#656c78] border-solid inset-0 pointer-events-none rounded-[3px]"
                    />
                    <div className="overflow-clip relative shrink-0 size-[16px]">
                      <div className="absolute inset-[8.33%]">
                        <svg
                          className="absolute block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 13.3333 13.3333"
                        >
                          <path d={svgPaths.p2f12a180} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                    <p className="font-['Inter',sans-serif] font-semibold leading-[18px] not-italic shrink-0 text-[#656c78] text-[12px] whitespace-nowrap">
                      Release
                    </p>
                  </div>
                </div>

                {/* Right side — settings */}
                <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px min-w-px relative">
                  <div className="content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[3px] shrink-0 size-[32px] cursor-pointer">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[8.33%_9.47%]">
                        <svg
                          className="absolute block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 19.4542 20"
                        >
                          <path d={svgPaths.p306d88f0} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data table */}
          <div className="bg-white content-stretch flex items-start relative shrink-0 w-full overflow-x-auto">
            <table className="w-full min-w-[1400px]">
              <thead>
                <tr>
                  {/* Expand */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[48px] px-[8px]">
                    <div className="flex items-center justify-center">
                      <ChevronDown />
                    </div>
                  </th>
                  {/* Checkbox */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[40px] px-[8px]">
                    <InteractiveCheckbox
                      checked={selectedRows.size === pfRows.length}
                      onChange={toggleAll}
                      indeterminate={selectedRows.size > 0 && selectedRows.size < pfRows.length}
                    />
                  </th>
                  {/* Origination Date */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Origination Date
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Detection Created On */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Detection Created On
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Direction */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Direction
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Base Amount */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#0074e8] text-[14px] text-left whitespace-nowrap">
                        Base Amount
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Score */}
                  <th className="bg-[#f0f4f8] h-[40px] w-[70px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Score
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Response */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Response
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Counterparty Country */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Counterparty Country
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Workflow */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Workflow
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Reviewed On */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Reviewed On
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Reviewed By */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Reviewed By
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Payment ID */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Payment ID
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                  {/* Account ID */}
                  <th className="bg-[#f0f4f8] h-[40px]">
                    <div className="flex gap-[8px] items-center px-[12px] py-[4px]">
                      <p className="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] text-left whitespace-nowrap">
                        Account ID
                      </p>
                      <SortIcon />
                      <FilterIcon />
                    </div>
                  </th>
                </tr>
              </thead>
              {pfRows.map((row, index) => {
                const isExpanded = expandedRows.has(index);
                const activeDetailTab = getDetailTab(index);
                return (
                  <tbody key={index}>
                    <tr className={`hover:bg-[#f9fafb] ${isExpanded ? "bg-[#f9fafb]" : ""}`}>
                      {/* Expand */}
                      <td className={`h-[51px] w-[48px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <div
                          className="flex items-center justify-center h-full cursor-pointer"
                          onClick={() => toggleExpand(index)}
                        >
                          <div className={`overflow-clip relative shrink-0 size-[24px] transition-transform ${isExpanded ? "rotate-180" : ""}`}>
                            <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                                <path d={svgPaths.p8324e00} fill="#656C78" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </td>
                      {/* Checkbox */}
                      <td className={`h-[51px] w-[40px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <div className="flex items-center px-[8px]">
                          <InteractiveCheckbox checked={selectedRows.has(index)} onChange={() => toggleRow(index)} />
                        </div>
                      </td>
                      {/* Origination Date */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">{row.originDate}</p>
                      </td>
                      {/* Detection Created On */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">{row.detectionCreated}</p>
                      </td>
                      {/* Direction */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.direction}</p>
                      </td>
                      {/* Base Amount */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">{row.baseAmount}</p>
                      </td>
                      {/* Score */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.score}</p>
                      </td>
                      {/* Response */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <ResponseBadge value={row.response} />
                      </td>
                      {/* Counterparty Country */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <div className="flex items-center gap-[6px]">
                          <span className="text-[16px]">{row.flag}</span>
                          <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.country}</p>
                        </div>
                      </td>
                      {/* Workflow */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.workflow}</p>
                      </td>
                      {/* Reviewed On */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-pre-line">{row.reviewedOn}</p>
                      </td>
                      {/* Reviewed By */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.reviewedBy}</p>
                      </td>
                      {/* Payment ID */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.paymentId}</p>
                      </td>
                      {/* Account ID */}
                      <td className={`h-[51px] px-[12px] ${isExpanded ? "" : "border-b border-[#e7ecf1]"}`}>
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.accountId}</p>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr>
                        <td colSpan={14} className="border-b border-[#e7ecf1] bg-white">
                          <div className="px-[24px] py-[16px]">
                            <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] mb-[12px]">Details</p>
                            <div className="flex items-end mb-[20px]">
                              {detailSubTabs.map((tab, ti) => (
                                <div key={tab} className="flex flex-col items-center shrink-0 cursor-pointer" onClick={() => setDetailTab(index, ti)}>
                                  <div className="px-[16px] py-[8px]">
                                    <p className={`font-['Inter',sans-serif] font-semibold leading-[21px] text-[14px] whitespace-nowrap ${activeDetailTab === ti ? "text-[#005ac2]" : "text-[#656c78]"}`}>{tab}</p>
                                  </div>
                                  <div className={`h-[2px] w-full ${activeDetailTab === ti ? "bg-[#0074e8]" : "bg-[#e7ecf1]"}`} />
                                </div>
                              ))}
                              <div className="bg-[#e7ecf1] flex-[1_0_0] h-[2px]" />
                            </div>
                            {activeDetailTab === 0 && (
                              <div className="grid grid-cols-3 gap-x-[48px] gap-y-[12px]">
                                <div className="flex flex-col gap-[12px]">
                                  <DetailField label="Source System" value={row.details.sourceSystem} />
                                  <DetailField label="Original Ccy" value={row.details.originalCcy} />
                                  <DetailField label="Unit" value={row.details.unit} />
                                  <DetailField label="Description" value={row.details.description} />
                                  <DetailField label="Currency" value={row.details.currency} />
                                </div>
                                <div className="flex flex-col gap-[12px]">
                                  <DetailField label="Original Sq" value={row.details.originalSq} />
                                  <DetailField label="Amount" value={row.details.amount} />
                                  <DetailField label="Payment Type" value={row.details.paymentType} />
                                  <DetailField label="Channel" value={row.details.channel} />
                                  <DetailField label="Branch Name" value={row.details.branchName} />
                                </div>
                                <div className="flex flex-col gap-[12px]">
                                  <DetailField label="Sorting Code" value={row.details.sortingCode} />
                                  <DetailField label="BIC Code" value={row.details.bicCode} />
                                  <DetailField label="Own Account" value={row.details.ownAccount} />
                                  <DetailField label="Transfer" value={row.details.transfer} />
                                </div>
                              </div>
                            )}
                            {activeDetailTab === 1 && <SenderTab />}
                            {activeDetailTab === 2 && <ReceiverTab />}
                            {activeDetailTab === 3 && <DeviceTab />}
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                );
              })}
            </table>
          </div>

          {/* Scrollbar indicator */}
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex flex-col items-center px-[10px] py-[4px] relative w-full">
              <div className="bg-[rgba(0,0,0,0.15)] h-[4px] rounded-[4px] w-[60px]" />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute border border-[#e7ecf1] border-solid inset-[-1px] pointer-events-none rounded-[7px]"
        />
      </div>
    </div>
  );
}