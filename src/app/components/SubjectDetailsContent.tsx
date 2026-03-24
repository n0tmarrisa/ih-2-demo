function IranFlag() {
  return (
    <div className="w-[22px] h-[16px] rounded-[2px] overflow-hidden flex flex-col shrink-0">
      <div className="bg-[#239F40] h-[5.3px] w-full" />
      <div className="bg-white h-[5.3px] w-full" />
      <div className="bg-[#DA0000] h-[5.3px] w-full" />
    </div>
  );
}

function USFlag() {
  return (
    <div className="w-[22px] h-[16px] rounded-[2px] overflow-hidden relative shrink-0">
      <div className="absolute inset-0 flex flex-col">
        {[...Array(13)].map((_, i) => (
          <div key={i} className={`h-[1.23px] w-full ${i % 2 === 0 ? "bg-[#B22234]" : "bg-white"}`} />
        ))}
      </div>
      <div className="absolute top-0 left-0 w-[8.8px] h-[8.5px] bg-[#3C3B6E]" />
    </div>
  );
}

function GermanyFlag() {
  return (
    <div className="w-[22px] h-[16px] rounded-[2px] overflow-hidden flex flex-col shrink-0">
      <div className="bg-[#000000] h-[5.3px] w-full" />
      <div className="bg-[#DD0000] h-[5.3px] w-full" />
      <div className="bg-[#FFCC00] h-[5.3px] w-full" />
    </div>
  );
}

function FilterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
      <path d="M1.75 2.625C1.75 2.14175 2.14175 1.75 2.625 1.75H11.375C11.8582 1.75 12.25 2.14175 12.25 2.625V3.85723C12.25 4.08925 12.1578 4.31181 11.9937 4.47587L8.75625 7.71337C8.59219 7.87744 8.5 8.1 8.5 8.33202V10.5L5.5 12.25V8.33202C5.5 8.1 5.40781 7.87744 5.24375 7.71337L2.00625 4.47587C1.84219 4.31181 1.75 4.08925 1.75 3.85723V2.625Z" stroke="#656C78" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface DataField {
  label: string;
  value: string;
}

interface ProfileCardProps {
  title: string;
  fields: DataField[];
}

function ProfileCard({ title, fields }: ProfileCardProps) {
  return (
    <div className="bg-white rounded-[6px] relative flex-1 min-w-0 self-stretch">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      {/* Header */}
      <div className="relative shrink-0 w-full">
        <div aria-hidden="true" className="absolute border-b border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        <div className="flex items-center px-[24px] py-[12px]">
          <p className="font-['Inter',sans-serif] font-semibold leading-[24px] text-[#25282e] text-[16px]">{title}</p>
        </div>
      </div>
      {/* Content */}
      <div className="px-[24px] py-[16px] flex flex-col gap-[4px]">
        {fields.map((field) => (
          <div key={field.label} className="flex gap-[8px] items-start w-full">
            <div className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[80px] shrink-0">
              {field.label}
            </div>
            <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] flex-1 min-w-0">{field.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface GeoField {
  label: string;
  flag: React.ReactNode;
  country: string;
}

function GeoProfileCard({ title, fields }: { title: string; fields: GeoField[] }) {
  return (
    <div className="bg-white rounded-[6px] relative flex-1 min-w-0 self-stretch">
      <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="relative shrink-0 w-full">
        <div aria-hidden="true" className="absolute border-b border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
        <div className="flex items-center px-[24px] py-[12px]">
          <p className="font-['Inter',sans-serif] font-semibold leading-[24px] text-[#25282e] text-[16px]">{title}</p>
        </div>
      </div>
      <div className="px-[24px] py-[16px] flex flex-col gap-[4px]">
        {fields.map((field) => (
          <div key={field.label} className="flex gap-[8px] items-center w-full">
            <div className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[80px] shrink-0">
              {field.label}
            </div>
            <div className="flex gap-[8px] items-center flex-1 min-w-0">
              {field.flag}
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px]">{field.country}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Accounts data
const accountsData = [
  { id: "ACC-T2423", name: "JOHN R INC-1-20010511", productType: "Currency", debitCredit: "Debit", balance: "USD 9,539.00", openedOn: "23/04/2006", channel: "Online" },
  { id: "ACC-D2882", name: "JOHN R INC-2-3003040", productType: "Currency", debitCredit: "Debit", balance: "USD 2,238.90", openedOn: "06/06/2006", channel: "Online" },
  { id: "ACC-T2421", name: "JOHN R INC-4-8907080", productType: "Currency", debitCredit: "Credit", balance: "USD 1,000.90", openedOn: "13/04/2006", channel: "Online" },
  { id: "ACC-K9090", name: "JOHN R INC-8-8009090", productType: "Currency", debitCredit: "Credit", balance: "USD 318.90", openedOn: "12/04/2006", channel: "Online" },
  { id: "ACC-T0987", name: "JOHN R INC-0-9090909", productType: "Currency", debitCredit: "Credit", balance: "USD 100,318.90", openedOn: "12/11/2006", channel: "Online" },
];

const accountColumns = [
  { key: "id", label: "Account ID", active: true },
  { key: "name", label: "Account Name", active: true },
  { key: "productType", label: "Product Type" },
  { key: "debitCredit", label: "Debit/Credit Balance" },
  { key: "balance", label: "Balance Amount" },
  { key: "openedOn", label: "Opened On" },
  { key: "channel", label: "Channel" },
];

export function SubjectDetailsContent() {
  return (
    <div className="bg-white flex flex-col w-full">
      {/* Title bar */}
      <div className="px-[24px] py-[12px] sticky top-0 bg-white z-10">
        <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px]">Subject Details</p>
      </div>
      <div className="bg-[#e7ecf1] h-px w-full" />

      {/* Content */}
      <div className="p-[24px] flex flex-col gap-[16px]">
        {/* Row 1: Personal Profile | Financial Profile | Contact Information */}
        <div className="flex gap-[16px] w-full">
          <ProfileCard
            title="Personal Profile"
            fields={[
              { label: "Employment Status", value: "Employed" },
              { label: "Occupation", value: "Company Director" },
              { label: "Employer", value: "EcoTech Innovations" },
              { label: "Gender", value: "Male" },
              { label: "Day of Birth", value: "23/05/1974" },
            ]}
          />
          <ProfileCard
            title="Financial Profile"
            fields={[
              { label: "Source of Funds", value: "Salary" },
              { label: "Annual Salary", value: "USD 95,000.00" },
            ]}
          />
          <ProfileCard
            title="Contact Information"
            fields={[
              { label: "Address", value: "228 Webster, Palo Alto, CA 94301, United States" },
              { label: "Email", value: "john@rolandinc.com" },
              { label: "Phone", value: "+1 650 321 3214" },
              { label: "Org Unit", value: "NA" },
            ]}
          />
        </div>

        {/* Row 2: Relationship | Tax Details | Geographical Profile */}
        <div className="flex gap-[16px] w-full">
          <ProfileCard
            title="Relationship"
            fields={[
              { label: "Relationship Manager", value: "George Young" },
              { label: "Branch Name", value: "Mayfair Branch" },
              { label: "Sort Code", value: "800555" },
              { label: "Subject Status", value: "Active" },
              { label: "Onboarding Channel", value: "Branch initiative" },
            ]}
          />
          <ProfileCard
            title="Tax Details"
            fields={[
              { label: "Tax Number Type", value: "FSTN" },
              { label: "Tax Number", value: "849248333" },
              { label: "Issued By", value: "US" },
            ]}
          />
          <GeoProfileCard
            title="Geographical Profile"
            fields={[
              { label: "Country of Origin", flag: <IranFlag />, country: "Iran" },
              { label: "Country of Residence", flag: <USFlag />, country: "United States" },
              { label: "Nationality", flag: <GermanyFlag />, country: "Germany" },
            ]}
          />
        </div>

        {/* Risk Factors */}
        <div className="flex gap-[16px] w-full">
          <div className="bg-white rounded-[6px] relative w-full max-w-[50%]">
            <div aria-hidden="true" className="absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none rounded-[6px]" />
            <div className="relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-b border-[#e7ecf1] border-solid inset-0 pointer-events-none" />
              <div className="flex items-center px-[24px] py-[12px]">
                <p className="font-['Inter',sans-serif] font-semibold leading-[24px] text-[#25282e] text-[16px]">Risk Factors</p>
              </div>
            </div>
            <div className="px-[24px] py-[16px] flex flex-col gap-[4px]">
              {[
                { label: "Adverse Media", value: "No" },
                { label: "RCA", value: "Yes" },
                { label: "On Other Watchlist", value: "No" },
                { label: "Special Attention Requested", value: "No" },
              ].map((field) => (
                <div key={field.label} className="flex gap-[8px] items-start w-full">
                  <div className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px] w-[80px] shrink-0">
                    {field.label}
                  </div>
                  <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px] flex-1 min-w-0">{field.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accounts */}
        <div className="w-full">
          <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-[#25282e] leading-[22px] pb-[12px]">Accounts</p>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr>
                  {accountColumns.map((col) => (
                    <th
                      key={col.key}
                      className={`h-[48px] text-left ${col.active ? "bg-[#e6f7ff]" : "bg-[#f0f4f8]"} border-b border-[#e7ecf1]`}
                    >
                      <div className="flex gap-[4px] items-center px-[12px] py-[8px]">
                        <p className={`font-['Inter',sans-serif] font-semibold leading-[18px] text-[14px] whitespace-nowrap ${col.active ? "text-[#005ac2]" : "text-[#25282e]"}`}>
                          {col.label}
                        </p>
                        <FilterIcon />
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {accountsData.map((row) => (
                  <tr key={row.id}>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.id}</p>
                    </td>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">{row.name}</p>
                    </td>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.productType}</p>
                    </td>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.debitCredit}</p>
                    </td>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px] text-right">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">{row.balance}</p>
                    </td>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.openedOn}</p>
                    </td>
                    <td className="border-b border-[#e7ecf1] px-[12px] py-[16px]">
                      <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[14px]">{row.channel}</p>
                    </td>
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