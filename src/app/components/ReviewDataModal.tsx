import svgPaths from "../../imports/svg-ehdozqjyco";

interface ReviewDataModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function FilterIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px] inline-block align-middle">
      <div className="absolute inset-[14.58%_15.62%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7519 14.167">
          <path d={svgPaths.pfd7ae00} fill="#656C78" />
        </svg>
      </div>
    </div>
  );
}

function SortIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px] inline-block align-middle">
      <div className="absolute inset-[29.17%_18.33%_29.17%_18.33%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5815 12.917">
          <path d={svgPaths.p12832200} fill="#0074E8" />
        </svg>
      </div>
    </div>
  );
}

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

// Data
const accountsData = [
  { id: "ACC-T2423", name: "JOHN R INC-1-20010511", productType: "Currency", debitCredit: "Debit", balance: "USD 9,539.00", openedOn: "23/04/2006" },
  { id: "ACC-D2882", name: "JOHN R INC-2-3003040", productType: "Currency", debitCredit: "Debit", balance: "USD 2,238.90", openedOn: "06/06/2006" },
  { id: "ACC-T2421", name: "JOHN R INC-4-8907080", productType: "Currency", debitCredit: "Credit", balance: "USD 1,000.90", openedOn: "13/04/2006" },
  { id: "ACC-K9090", name: "JOHN R INC-8-8009090", productType: "Currency", debitCredit: "Credit", balance: "USD 318.90", openedOn: "12/04/2006" },
];

const transactionsData = [
  { addedOn: "19/03/2022 14:55:00", txnId: "TRX-H2340", txnDate: "27/03/2023", debitCredit: "Debit", baseAmount: "USD 9,539.00", txnType: "Wire" },
  { addedOn: "19/03/2022 14:55:00", txnId: "TRX-H8783", txnDate: "27/03/2023", debitCredit: "Credit", baseAmount: "USD 9,539.00", txnType: "Wire" },
];

const aiCopilotData = [
  { addedOn: "19/03/2022 14:55:00", generatedOn: "19/03/2022 14:55:00", response: "Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper" },
  { addedOn: "19/03/2022 14:55:00", generatedOn: "19/03/2022 14:55:00", response: "Nisl purus in mollis nunc sed id semper risus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat. Nisl purus in mollis nunc sed id semper" },
];

const webSearchData = [
  { savedOn: "19/03/2022 14:55:00", title: "John Roland - Wikipedia" },
  { savedOn: "19/03/2022 14:55:00", title: "John Roland - Wikipedia" },
];

const thClass = "bg-[#f0f4f8] px-[12px] py-[10px] text-left font-['Inter',sans-serif] font-semibold text-[14px] leading-[18px] text-[#25282e] whitespace-nowrap";
const tdClass = "px-[12px] py-[16px] font-['Inter',sans-serif] font-normal text-[14px] leading-[18px] text-[#25282e] border-b border-[#e7ecf1]";

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="pb-[12px]">
      <p className="font-['Inter',sans-serif] font-semibold text-[16px] leading-[20px] text-[#25282e]">{title}</p>
    </div>
  );
}

export function ReviewDataModal({ isOpen, onClose }: ReviewDataModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-[12px] shadow-2xl w-[860px] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-[24px] shrink-0">
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] leading-[22px] text-[#25282e]">Data used in Narrative</p>
          <button
            className="flex items-center justify-center p-[8px] rounded-[20px] cursor-pointer hover:bg-[#f0f4f8] transition-colors"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Divider */}
        <div className="bg-[#e7ecf1] h-px w-full shrink-0" />

        {/* Scrollable content */}
        <div className="flex-1 overflow-auto p-[24px]">

          {/* All Accounts */}
          <SectionTitle title="All Accounts" />
          <div className="mb-[32px] overflow-x-auto">
            <table className="w-full border-collapse table-auto">
              <thead>
                <tr>
                  <th className={thClass}>
                    <span className="inline-flex items-center gap-[4px]">Account ID <FilterIcon /></span>
                  </th>
                  <th className={thClass}>
                    <span className="inline-flex items-center gap-[4px]">Account Name <FilterIcon /></span>
                  </th>
                  <th className={thClass}>Product Type</th>
                  <th className={thClass}>
                    <span className="inline-flex items-center gap-[4px]">Debit/Credit <FilterIcon /></span>
                  </th>
                  <th className={thClass}>
                    <span className="inline-flex items-center gap-[4px]">Balance Amount <FilterIcon /></span>
                  </th>
                  <th className={thClass}>
                    <span className="inline-flex items-center gap-[4px]">Opened On <FilterIcon /></span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {accountsData.map((row, i) => (
                  <tr key={i}>
                    <td className={tdClass}>{row.id}</td>
                    <td className={tdClass}>{row.name}</td>
                    <td className={tdClass}>{row.productType}</td>
                    <td className={tdClass}>{row.debitCredit}</td>
                    <td className={tdClass}>{row.balance}</td>
                    <td className={tdClass}>{row.openedOn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Transactions */}
          <SectionTitle title="Transactions" />
          <div className="mb-[32px] overflow-x-auto">
            <table className="w-full border-collapse table-auto">
              <thead>
                <tr>
                  <th className={`${thClass} text-[#0074e8]`}>
                    <span className="inline-flex items-center gap-[4px]">Added to Narrative <SortIcon /></span>
                  </th>
                  <th className={thClass}>Transaction ID</th>
                  <th className={thClass}>Transaction Date</th>
                  <th className={thClass}>Debit/Credit</th>
                  <th className={thClass}>Base amount</th>
                  <th className={thClass}>Transaction Type</th>
                </tr>
              </thead>
              <tbody>
                {transactionsData.map((row, i) => (
                  <tr key={i}>
                    <td className={tdClass}>{row.addedOn}</td>
                    <td className={tdClass}>{row.txnId}</td>
                    <td className={tdClass}>{row.txnDate}</td>
                    <td className={tdClass}>{row.debitCredit}</td>
                    <td className={tdClass}>{row.baseAmount}</td>
                    <td className={tdClass}>{row.txnType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* AI Co-pilot responses */}
          <SectionTitle title="AI Co-pilot responses" />
          <div className="mb-[32px] overflow-x-auto">
            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr>
                  <th className={thClass} style={{ width: "20%" }}>
                    <span className="inline-flex items-center gap-[4px]">Added to Narrative <SortIcon /></span>
                  </th>
                  <th className={thClass} style={{ width: "20%" }}>
                    <span className="inline-flex items-center gap-[4px]">Generated On <FilterIcon /></span>
                  </th>
                  <th className={thClass} style={{ width: "60%" }}>Response</th>
                </tr>
              </thead>
              <tbody>
                {aiCopilotData.map((row, i) => (
                  <tr key={i}>
                    <td className={tdClass}>{row.addedOn}</td>
                    <td className={tdClass}>{row.generatedOn}</td>
                    <td className={`${tdClass} break-words`}>{row.response}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Web Search results */}
          <SectionTitle title="Web Search results" />
          <div className="overflow-x-auto">
            <table className="w-full border-collapse table-auto">
              <thead>
                <tr>
                  <th className={thClass} style={{ width: "35%" }}>
                    <span className="inline-flex items-center gap-[4px]">Saved On <SortIcon /></span>
                  </th>
                  <th className={thClass}>Title</th>
                </tr>
              </thead>
              <tbody>
                {webSearchData.map((row, i) => (
                  <tr key={i}>
                    <td className={tdClass}>{row.savedOn}</td>
                    <td className={`${tdClass} text-[#0074e8] cursor-pointer hover:underline`}>{row.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
