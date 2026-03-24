import { useState, useEffect, useRef } from "react";
import { Info, ArrowUpDown, Filter, Settings, Flag } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const columns = [
  { key: "transactionId", label: "Transaction ID" },
  { key: "transactionDate", label: "Transaction Date" },
  { key: "debitCredit", label: "Debit/Credit" },
  { key: "description", label: "Description" },
  { key: "baseAmount", label: "Base Amount" },
  { key: "transactionType", label: "Transaction Type" },
  { key: "transactionChannel", label: "Transaction Channel" },
  { key: "beneficiaryName", label: "Beneficiary Name" },
  { key: "beneficiaryBank", label: "Beneficiary Bank" },
  { key: "beneficiaryAccount", label: "Beneficiary Account" },
  { key: "beneficiaryCountry", label: "Beneficiary Country" },
  { key: "originatorName", label: "Originator Name" },
  { key: "originatorBank", label: "Originator Bank" },
  { key: "originatorAccount", label: "Originator Account" },
  { key: "originatorCountry", label: "Originator Country" },
  { key: "accId", label: "Account ID" },
];

const chartData = [
  { month: "Jun '22", credit: 60000, debit: 10000 },
  { month: "Jul '22", credit: 28000, debit: 25000 },
  { month: "Aug '22", credit: 5000, debit: 12000 },
  { month: "Sep '22", credit: 5000, debit: 10000 },
  { month: "Oct '22", credit: 12000, debit: 18000 },
  { month: "Nov '22", credit: 3000, debit: 13000 },
  { month: "Dec '22", credit: 4000, debit: 22000 },
  { month: "Jan '23", credit: 6000, debit: 15000 },
  { month: "Feb '23", credit: 8000, debit: 15000 },
  { month: "Mar '23", credit: 10000, debit: 15000 },
  { month: "Apr '23", credit: 30000, debit: 25000 },
  { month: "May '23", credit: 80000, debit: 15000 },
];

interface TransactionRow {
  id: string;
  date: string;
  type: "Debit" | "Credit";
  description: string;
  amount: string;
  txType: string;
  channel: string;
  beneficiaryName: string;
  beneficiaryBank: string;
  beneficiaryAccount: string;
  beneficiaryCountry: string;
  beneficiaryFlag: string;
  originatorName: string;
  originatorBank: string;
  originatorAccount: string;
  originatorCountry: string;
  originatorFlag: string;
  accId: string;
  openDetection: boolean;
}

const transactionRows: TransactionRow[] = [
  {
    id: "TXN-NUM-083-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 25,610.71",
    txType: "CHEQUE", channel: "PAYPAL", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Delia Pankburg", originatorBank: "FIRST UNION",
    originatorAccount: "DELLA PANKBUR-\nACC-258-100333", originatorCountry: "Malaysia", originatorFlag: "🇲🇾", accId: "ACC-8-199111\n25", openDetection: true,
  },
  {
    id: "TXN-NUM-401-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 13,154.33",
    txType: "OTHER", channel: "CHEQUE", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Redmond Hole", originatorBank: "THE STATE BANK AND\nTRUST COMPANY",
    originatorAccount: "REDMOND HOLE-\nACC-258-100333", originatorCountry: "Papua New\nGuinea", originatorFlag: "🇵🇬", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-376-\n20090105", date: "01/05/2016", type: "Debit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 971.97",
    txType: "CASH", channel: "PAYPAL", beneficiaryName: "Varian Hertzog", beneficiaryBank: "FIRST BANK OF\nDELAWARE", beneficiaryAccount: "ACC-889-20021722",
    beneficiaryCountry: "Turkmenistan", beneficiaryFlag: "🇹🇲", originatorName: "WENDEL BARNES", originatorBank: "Deutsche Fra HD",
    originatorAccount: "SONIA REMLER-3-\n19911125", originatorCountry: "Malaysia", originatorFlag: "🇲🇾", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-373-\n20090105", date: "01/05/2016", type: "Debit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 15,478.03",
    txType: "OTHER", channel: "OTHER", beneficiaryName: "Alphonse Rothman", beneficiaryBank: "CONTINENTAL\nSAVINGS BANK\n(DOLLAR BANK)", beneficiaryAccount: "ACC-967-20071713",
    beneficiaryCountry: "Guinea", beneficiaryFlag: "🇬🇳", originatorName: "WENDEL BARNES", originatorBank: "Deutsche Fra HD",
    originatorAccount: "SONIA REMLER-3-\n19911125", originatorCountry: "Malaysia", originatorFlag: "🇲🇾", accId: "ACC-8-199111\n25", openDetection: true,
  },
  {
    id: "TXN-NUM-589-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 13,220.38",
    txType: "CHEQUE", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Rupert Charron", originatorBank: "BANK OF LOUISVILLE\n(BKBT)",
    originatorAccount: "RUPERT CHARRON-ACC-\n583-20030315", originatorCountry: "Liechtenstein", originatorFlag: "🇱🇮", accId: "ACC-8-199111\n25", openDetection: true,
  },
  {
    id: "TXN-NUM-41-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 10,360.75",
    txType: "OTHER", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Dona Rodrick", originatorBank: "ARMED FORCES\nBANK",
    originatorAccount: "DONA RODRICK-\nACC-421-20041018", originatorCountry: "Guinea", originatorFlag: "🇬🇳", accId: "ACC-8-199111\n25", openDetection: true,
  },
  {
    id: "TXN-NUM-576-\n20090105", date: "01/05/2016", type: "Debit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 10,125.64",
    txType: "OTHER", channel: "MONEYGRAM", beneficiaryName: "Wilmot Wil'liams", beneficiaryBank: "BLIGHTON STATE\nBANK", beneficiaryAccount: "ACC-771-19990108",
    beneficiaryCountry: "Italy", beneficiaryFlag: "🇮🇹", originatorName: "WENDEL BARNES", originatorBank: "Deutsche Fra HD",
    originatorAccount: "SONIA REMLER-3-\n19911125", originatorCountry: "Malaysia", originatorFlag: "🇲🇾", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-397-\n20090105", date: "01/05/2016", type: "Debit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 32,363.96",
    txType: "WIRE", channel: "MONEYGRAM", beneficiaryName: "Megan Sekuna", beneficiaryBank: "FIRST NATIONAL\nBANK OF GWINNETT", beneficiaryAccount: "ACC-131-20000126",
    beneficiaryCountry: "Lesotho", beneficiaryFlag: "🇱🇸", originatorName: "WENDEL BARNES", originatorBank: "Deutsche Fra HD",
    originatorAccount: "SONIA REMLER-3-\n19911125", originatorCountry: "Malaysia", originatorFlag: "🇲🇾", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-578-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 34,964.74",
    txType: "WIRE", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲", originatorName: "Orilia Napper", originatorBank: "UNITED STATES\nNATIONAL BANK\n(LAST FORBIDDEN\nTILE BANK)",
    originatorAccount: "ORILIA NAPPER-\nACC-971-20041117", originatorCountry: "Malaysia", originatorFlag: "🇲🇾", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-98-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 29,157.14",
    txType: "OTHER", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Ogden Crocker", originatorBank: "HERITAGE BANK",
    originatorAccount: "OGDEN CROCKER5-\nACC-350-20030317", originatorCountry: "Northern\nMariana Islands\n(the) (MP)", originatorFlag: "🇲🇵", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-400-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 4,221.03",
    txType: "OTHER", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Griffin\nZimmerman", originatorBank: "U.S. CENTURY BANK",
    originatorAccount: "Griffin\nZimmerman-\nACC-858-200007/7", originatorCountry: "Zambia", originatorFlag: "🇿🇲", accId: "ACC-8-199111\n25", openDetection: false,
  },
  {
    id: "TXN-NUM-379-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 28,364.74",
    txType: "WIRE", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Ogden Crocker", originatorBank: "HERITAGE BANK",
    originatorAccount: "OGDEN CROCKER5-\nACC-350-20030317", originatorCountry: "Northern\nMariana Islands\n(the) (MP)", originatorFlag: "🇲🇵", accId: "ACC-8-199111\n25", openDetection: true,
  },
  {
    id: "TXN-NUM-281-\n20090105", date: "01/05/2016", type: "Credit", description: "Lorem Ipsum dolor sit amet.", amount: "EUR 29,251.14",
    txType: "OTHER", channel: "MONEYGRAM", beneficiaryName: "WENDEL BARNES", beneficiaryBank: "Deutsche Fra HD", beneficiaryAccount: "ACC-8-19911125",
    beneficiaryCountry: "Malaysia", beneficiaryFlag: "🇲🇾", originatorName: "Ogden Crocker", originatorBank: "HERITAGE BANK",
    originatorAccount: "OGDEN CROCKER5-\nACC-350-20030317", originatorCountry: "Northern\nMariana Islands\n(the) (MP)", originatorFlag: "🇲🇵", accId: "ACC-8-199111\n25", openDetection: false,
  },
];

function NoDataFound() {
  return (
    <div className="flex items-center justify-center gap-[6px] py-[24px]">
      <Info size={16} className="text-[#0074e8]" />
      <span className="font-['Inter',sans-serif] text-[13px] text-[#656c78]">No Data Found</span>
    </div>
  );
}

function SparkleIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]">
      <div className="absolute inset-[4.17%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path
            d="M10.1816 11.8184L16 14L10.1816 16.1816L8 22L5.81836 16.1816L0 14L5.81836 11.8184L8 6L10.1816 11.8184ZM6.94531 12.9453L4.14551 14L6.94531 15.0547L8 17.8545L9.05469 15.0547L11.8545 14L9.05469 12.9453L8 10.1455L6.94531 12.9453ZM18.3633 3.63672L22 5L18.3633 6.36328L17 10L15.6367 6.36328L12 5L15.6367 3.63672L17 0L18.3633 3.63672ZM16.3408 4.34082L14.5908 5L16.3408 5.65918L17 7.40918L17.6592 5.65918L19.4092 5L17.6592 4.34082L17 2.59082L16.3408 4.34082Z"
            fill="url(#sparkle_header_grad)"
          />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="sparkle_header_grad" x1="0" x2="22" y1="11" y2="11">
              <stop stopColor="#0074E8" />
              <stop offset="1" stopColor="#A933FB" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function formatYAxis(value: number) {
  if (value >= 1000) return `${value / 1000}k`;
  return String(value);
}

/* Detection flag icon with tooltip */
function DetectionFlag() {
  const [showTooltip, setShowTooltip] = useState(false);
  return (
    <div
      className="relative flex items-center justify-center cursor-pointer"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Flag size={14} className="text-[#d32f2f] fill-[#d32f2f]" />
      {showTooltip && (
        <div className="absolute left-[20px] top-1/2 -translate-y-1/2 z-50 bg-[#25282e] text-white text-[11px] font-['Inter',sans-serif] leading-[14px] px-[10px] py-[6px] rounded-[6px] whitespace-nowrap shadow-lg">
          <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-r-[4px] border-r-[#25282e]" />
          This transaction is associated<br />with an open TM Detection
        </div>
      )}
    </div>
  );
}

/* Multi-line cell text */
function CellText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`font-['Inter',sans-serif] text-[11px] leading-[15px] whitespace-pre-line ${className}`}>
      {text}
    </span>
  );
}

interface TransactionsContentProps {
  showData?: boolean;
}

export function TransactionsContent({ showData = false }: TransactionsContentProps) {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [chartReady, setChartReady] = useState(false);
  const chartMountedRef = useRef(false);

  useEffect(() => {
    if (showData && !chartMountedRef.current) {
      chartMountedRef.current = true;
      const id = requestAnimationFrame(() => {
        setChartReady(true);
      });
      return () => cancelAnimationFrame(id);
    }
  }, [showData]);

  const toggleRow = (idx: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const allSelected = showData && selectedRows.size === transactionRows.length;
  const someSelected = showData && selectedRows.size > 0 && !allSelected;

  const toggleAll = () => {
    if (allSelected || someSelected) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(transactionRows.map((_, i) => i)));
    }
  };

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      {/* Title Bar */}
      <div className="shrink-0 sticky top-0 bg-white z-10">
        <div className="flex items-center justify-between px-[24px] py-[12px]">
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">
            Transactions
          </p>
          <Info size={18} className="text-[#0074e8] cursor-pointer" />
        </div>
        <div className="bg-[#e7ecf1] h-px w-full" />
      </div>

      {/* Content */}
      <div className="overflow-auto flex-1">
        <div className="p-[24px] flex flex-col gap-[16px]">
          {/* Chart View Section */}
          <div className="border border-[#e7ecf1] rounded-[8px]">
            <div className="px-[16px] py-[10px] border-b border-[#e7ecf1] flex items-center gap-[8px]">
              <SparkleIcon />
              <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">
                Chart View
              </span>
            </div>
            {showData && chartReady ? (
              <div className="px-[16px] py-[16px]">
                <div className="min-w-0 min-h-[1px]" style={{ width: "100%", height: 280 }}>
                  <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                    <BarChart data={chartData} barGap={2} barCategoryGap="20%">
                      <CartesianGrid key="txn-grid" strokeDasharray="3 3" vertical={false} stroke="#e7ecf1" />
                      <XAxis
                        key="txn-xaxis"
                        dataKey="month"
                        tick={{ fontSize: 12, fill: "#656c78", fontFamily: "Inter, sans-serif" }}
                        tickLine={false}
                        axisLine={{ stroke: "#e7ecf1" }}
                      />
                      <YAxis
                        key="txn-yaxis"
                        tickFormatter={formatYAxis}
                        tick={{ fontSize: 12, fill: "#656c78", fontFamily: "Inter, sans-serif" }}
                        tickLine={false}
                        axisLine={false}
                        width={40}
                      />
                      <Tooltip
                        key="txn-tooltip"
                        formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                        contentStyle={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: 12,
                          borderRadius: 6,
                          border: "1px solid #e7ecf1",
                        }}
                      />
                      <Legend
                        key="txn-legend"
                        verticalAlign="bottom"
                        align="left"
                        iconType="circle"
                        iconSize={12}
                        wrapperStyle={{ paddingTop: 12, fontSize: 12, fontFamily: "Inter, sans-serif", color: "#656c78" }}
                      />
                      <Bar key="txn-credit" dataKey="credit" name="Credit" fill="#045e54" radius={[3, 3, 0, 0]} />
                      <Bar key="txn-debit" dataKey="debit" name="Debit" fill="#389d91" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <NoDataFound />
            )}
          </div>

          {/* List View Section */}
          <div className="border border-[#e7ecf1] rounded-[8px]">
            <div className="px-[16px] py-[10px] border-b border-[#e7ecf1] flex items-center gap-[8px]">
              <SparkleIcon />
              <span className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">
                List View
              </span>
            </div>

            {showData && (
              <div className="flex items-center justify-between px-[16px] py-[8px]">
                <div className="flex items-center gap-[8px]">
                  <button
                    className={`flex items-center gap-[4px] rounded-[4px] px-[10px] py-[4px] text-[12px] font-['Inter',sans-serif] cursor-pointer transition-colors ${
                      selectedRows.size > 0
                        ? "bg-[#0074e8] text-white border border-[#0074e8] hover:bg-[#005bb5]"
                        : "border border-[#d0d7de] text-[#656c78] bg-white hover:bg-[#f5f7fa]"
                    }`}
                  >
                    Add to Narrative
                  </button>
                  <button className="flex items-center gap-[4px] border border-[#d0d7de] rounded-[4px] px-[10px] py-[4px] text-[12px] font-['Inter',sans-serif] text-[#656c78] bg-white hover:bg-[#f5f7fa] cursor-pointer">
                    Remove from Narrative
                  </button>
                </div>
                <div className="flex items-center gap-[12px]">
                  <button className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] hover:underline cursor-pointer">
                    Export
                  </button>
                  <Settings size={14} className="text-[#656c78] cursor-pointer" />
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              {!showData && (
                <div className="flex items-center justify-end gap-[12px] px-[16px] py-[8px]">
                  <button className="font-['Inter',sans-serif] text-[12px] text-[#0074e8] hover:underline cursor-pointer">
                    Export
                  </button>
                  <Settings size={14} className="text-[#656c78] cursor-pointer" />
                </div>
              )}

              {/* Table */}
              <table className="w-full min-w-[2200px]">
                <thead>
                  <tr className="bg-[#f0f5fa]">
                    {showData && (
                      <>
                        {/* Flag column */}
                        <th className="px-[6px] py-[8px] w-[28px]" />
                        <th className="px-[10px] py-[8px] w-[40px]">
                          <input
                            type="checkbox"
                            checked={allSelected}
                            ref={(el) => {
                              if (el) el.indeterminate = someSelected;
                            }}
                            onChange={toggleAll}
                            className="cursor-pointer accent-[#0074e8]"
                          />
                        </th>
                      </>
                    )}
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className="px-[10px] py-[8px] text-left align-middle whitespace-nowrap"
                      >
                        <div className="flex items-center gap-[4px]">
                          <span className="font-['Inter',sans-serif] font-semibold text-[11px] leading-[14px] text-[#25282e]">
                            {col.label}
                          </span>
                          <ArrowUpDown size={10} className="shrink-0 text-[#656c78]" />
                          <Filter size={10} className="shrink-0 text-[#656c78]" />
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {showData ? (
                    transactionRows.map((row, idx) => {
                      const isDetection = row.openDetection;
                      const isSelected = selectedRows.has(idx);

                      let rowBg = "";
                      if (isDetection) {
                        rowBg = "bg-[#fef2f2]"; // light red for open detection
                      } else if (isSelected) {
                        rowBg = "bg-[#e8f4ff]";
                      }

                      return (
                        <tr
                          key={`${row.id}-${idx}`}
                          className={`border-b border-[#e7ecf1] transition-colors ${rowBg} ${
                            !isDetection ? "hover:bg-[#f5f7fa]" : "hover:bg-[#fde8e8]"
                          }`}
                        >
                          {/* Flag column */}
                          <td className="px-[6px] py-[8px] w-[28px] align-top">
                            {isDetection && <DetectionFlag />}
                          </td>
                          {/* Checkbox */}
                          <td className="px-[10px] py-[8px] w-[40px] align-top">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleRow(idx)}
                              className="cursor-pointer accent-[#0074e8]"
                            />
                          </td>
                          {/* Transaction ID */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.id} className="text-[#25282e]" />
                          </td>
                          {/* Transaction Date */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.date} className="text-[#25282e]" />
                          </td>
                          {/* Debit/Credit */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.type} className="text-[#25282e]" />
                          </td>
                          {/* Description */}
                          <td className="px-[10px] py-[8px] align-top max-w-[140px]">
                            <CellText text={row.description} className="text-[#656c78]" />
                          </td>
                          {/* Base Amount */}
                          <td className="px-[10px] py-[8px] align-top whitespace-nowrap">
                            <CellText text={row.amount} className="text-[#25282e]" />
                          </td>
                          {/* Transaction Type */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.txType} className="text-[#25282e]" />
                          </td>
                          {/* Transaction Channel */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.channel} className="text-[#25282e]" />
                          </td>
                          {/* Beneficiary Name */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.beneficiaryName} className="text-[#25282e]" />
                          </td>
                          {/* Beneficiary Bank */}
                          <td className="px-[10px] py-[8px] align-top max-w-[140px]">
                            <CellText text={row.beneficiaryBank} className="text-[#25282e]" />
                          </td>
                          {/* Beneficiary Account */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.beneficiaryAccount} className="text-[#25282e]" />
                          </td>
                          {/* Beneficiary Country */}
                          <td className="px-[10px] py-[8px] align-top">
                            <div className="flex items-start gap-[4px]">
                              <span className="text-[14px] leading-none">{row.beneficiaryFlag}</span>
                              <CellText text={row.beneficiaryCountry} className="text-[#25282e]" />
                            </div>
                          </td>
                          {/* Originator Name */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.originatorName} className="text-[#25282e]" />
                          </td>
                          {/* Originator Bank */}
                          <td className="px-[10px] py-[8px] align-top max-w-[160px]">
                            <CellText text={row.originatorBank} className="text-[#25282e]" />
                          </td>
                          {/* Originator Account */}
                          <td className="px-[10px] py-[8px] align-top max-w-[160px]">
                            <CellText text={row.originatorAccount} className="text-[#25282e]" />
                          </td>
                          {/* Originator Country */}
                          <td className="px-[10px] py-[8px] align-top">
                            <div className="flex items-start gap-[4px]">
                              <span className="text-[14px] leading-none">{row.originatorFlag}</span>
                              <CellText text={row.originatorCountry} className="text-[#25282e]" />
                            </div>
                          </td>
                          {/* Acc ID */}
                          <td className="px-[10px] py-[8px] align-top">
                            <CellText text={row.accId} className="text-[#25282e]" />
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={columns.length}>
                        <NoDataFound />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Disclaimer bar */}
              {showData && (
                <div className="flex items-center justify-center gap-[6px] py-[12px]">
                  <span className="font-['Inter',sans-serif] text-[12px] text-[#0074e8]">Generated by AI Disclaimer</span>
                  <Info size={14} className="text-[#0074e8]" />
                </div>
              )}

              {/* Progress bar */}
              <div className="h-[3px] w-full bg-[#e7ecf1] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}