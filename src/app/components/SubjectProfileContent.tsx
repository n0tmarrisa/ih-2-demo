interface ActiveSubject {
  id: string;
  name: string;
}

interface SubjectProfileContentProps {
  subject: ActiveSubject | null;
}

const personalInfo = {
  dateOfBirth: "Nov 8, 1975",
  nationality: "Germany",
  taxId: "TIN ****4420",
  address: "Kurfurstendamm 42, Berlin 10719, DE",
  phone: "+49 30 555 0177",
  email: "g.steinfeld@protonmail.com",
  occupation: "Real Estate Consultant",
  employer: "Steinfeld & Partners GmbH",
  annualIncome: "EUR 120,000",
  sourceOfWealth: "Employment / Real Estate Commissions",
  residencyStatus: "Permanent Resident — Germany",
};

const riskCompliance = {
  riskRating: "Medium",
  riskColor: "#f59e0b",
  verification: "Expired",
  verificationColor: "#dc2626",
  sanctions: "Clear",
  sanctionsColor: "#22c55e",
  pepStatus: "No",
  pepColor: "#22c55e",
  lastSanctionsCheck: "Feb 15, 2026",
  onboardingDate: "Mar 10, 2020",
  lastKycReview: "Mar 10, 2024",
  nextKycReview: "Mar 10, 2026",
  nextKycOverdue: true,
};

const accounts = [
  { id: "ACC-8-19911125", type: "Checking", currency: "EUR", balance: "EUR 45,230.17", status: "Active", opened: "Mar 10, 2020" },
  { id: "ACC-8-20210422", type: "Savings", currency: "EUR", balance: "EUR 128,500.00", status: "Active", opened: "Apr 22, 2021" },
  { id: "ACC-8-20230115", type: "Investment", currency: "USD", balance: "USD 67,800.00", status: "Active", opened: "Jan 15, 2023" },
  { id: "ACC-8-20240601", type: "Business Checking", currency: "EUR", balance: "EUR 22,150.33", status: "Active", opened: "Jun 1, 2024" },
];

const products = [
  { name: "Premium Checking", status: "Active", since: "Mar 2020" },
  { name: "High-Yield Savings", status: "Active", since: "Apr 2021" },
  { name: "Managed Portfolio", status: "Active", since: "Jan 2023" },
  { name: "Business Account", status: "Active", since: "Jun 2024" },
  { name: "Wire Transfer Service", status: "Active", since: "Mar 2020" },
  { name: "Online Banking", status: "Active", since: "Mar 2020" },
  { name: "Debit Card (Visa)", status: "Active", since: "Mar 2020" },
  { name: "Credit Card (Platinum)", status: "Closed", since: "Jan 2022 — Dec 2024" },
];

const riskTimeline = [
  {
    from: "Low", fromColor: "#22c55e",
    to: "Medium", toColor: "#f59e0b",
    trigger: "Detection Activity", triggerColor: "#f59e0b",
    description: "Risk rating elevated due to detection triggers and transaction anomalies.",
    source: "System", date: "Aug 1, 2025",
  },
  {
    from: "Low", fromColor: "#22c55e",
    to: "Low", toColor: "#22c55e",
    trigger: "Onboarding", triggerColor: "#22c55e",
    description: "Initial risk assessment based on onboarding data and automated scoring.",
    source: "System", date: "Mar 10, 2020",
  },
];

function InfoField({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex items-start gap-[10px] py-[8px] border-b border-[#f0f4f8] last:border-b-0">
      <span className="text-[14px] shrink-0 mt-[1px]">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[1px]">{label}</p>
        <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status, color }: { status: string; color: string }) {
  return (
    <div className="flex items-center gap-[6px]">
      <span className="size-[8px] rounded-full" style={{ backgroundColor: color }} />
      <span className="font-['Inter',sans-serif] font-semibold text-[14px]" style={{ color }}>{status}</span>
    </div>
  );
}

export function SubjectProfileContent({ subject }: SubjectProfileContentProps) {
  const name = subject?.name || "Subject";

  return (
    <div className="bg-[#f0f4f8] h-full overflow-auto">
      <div className="p-[24px]">
        {/* Alerts */}
        <div className="flex flex-col gap-[8px] mb-[16px]">
          <div className="flex items-start gap-[8px] px-[16px] py-[10px] rounded-[6px] bg-[#fff2f0] border border-[#ffc7c5]">
            <div className="size-[18px] rounded-full bg-[#dc2626] flex items-center justify-center shrink-0 mt-[1px]">
              <span className="text-white text-[11px] font-bold">!</span>
            </div>
            <div>
              <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#dc2626]">Identity Verification Expired</p>
              <p className="font-['Inter',sans-serif] text-[12px] text-[#9b1c1c]">Re-verification required. Last verified: Mar 10, 2024.</p>
            </div>
          </div>
          <div className="flex items-start gap-[8px] px-[16px] py-[10px] rounded-[6px] bg-[#fffce6] border border-[#ffe58f]">
            <div className="size-[18px] rounded-full bg-[#f59e0b] flex items-center justify-center shrink-0 mt-[1px]">
              <span className="text-white text-[11px] font-bold">!</span>
            </div>
            <div>
              <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#b45309]">KYC Review Overdue</p>
              <p className="font-['Inter',sans-serif] text-[12px] text-[#92400e]">Next review was due Mar 10, 2026. Last completed Mar 10, 2024.</p>
            </div>
          </div>
        </div>

        {/* Summary KPI row */}
        <div className="flex gap-[12px] mb-[16px]">
          {[
            { label: "Risk Rating", value: riskCompliance.riskRating, color: riskCompliance.riskColor },
            { label: "Verification", value: riskCompliance.verification, color: riskCompliance.verificationColor },
            { label: "PEP Status", value: riskCompliance.pepStatus === "No" ? "Not PEP" : "PEP", color: riskCompliance.pepColor },
            { label: "Sanctions", value: riskCompliance.sanctions, color: riskCompliance.sanctionsColor },
            { label: "Accounts", value: String(accounts.length), color: "#0074e8" },
            { label: "Products", value: String(products.filter(p => p.status === "Active").length), color: "#0074e8" },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-[6px] border border-[#e7ecf1] p-[16px] flex-1 min-w-[130px]">
              <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[6px]">{kpi.label}</p>
              <div className="flex items-center gap-[6px]">
                <span className="size-[8px] rounded-full" style={{ backgroundColor: kpi.color }} />
                <span className="font-['Inter',sans-serif] font-semibold text-[18px]" style={{ color: kpi.color }}>{kpi.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Two-column: Personal Info + Risk & Compliance */}
        <div className="grid grid-cols-2 gap-[16px] mb-[16px]">
          {/* Personal Information */}
          <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px]">
            <div className="flex items-center gap-[8px] mb-[12px]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="6" r="3" stroke="#656c78" strokeWidth="1.3" />
                <path d="M3 16c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#656c78" strokeWidth="1.3" />
              </svg>
              <span className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#25282e]">Personal Information</span>
            </div>
            <div className="flex flex-col">
              <InfoField icon="🎂" label="Date of Birth" value={personalInfo.dateOfBirth} />
              <InfoField icon="🌍" label="Nationality / Jurisdiction" value={personalInfo.nationality} />
              <InfoField icon="🆔" label="Tax ID" value={personalInfo.taxId} />
              <InfoField icon="📍" label="Address" value={personalInfo.address} />
              <InfoField icon="📞" label="Phone" value={personalInfo.phone} />
              <InfoField icon="✉️" label="Email" value={personalInfo.email} />
              <InfoField icon="💼" label="Occupation" value={personalInfo.occupation} />
              <InfoField icon="🏢" label="Employer" value={personalInfo.employer} />
              <InfoField icon="💰" label="Annual Income" value={personalInfo.annualIncome} />
              <InfoField icon="📊" label="Source of Wealth" value={personalInfo.sourceOfWealth} />
              <InfoField icon="🏠" label="Residency" value={personalInfo.residencyStatus} />
            </div>
          </div>

          {/* Risk & Compliance */}
          <div className="flex flex-col gap-[16px]">
            {/* Risk Rating */}
            <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px]">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="7" stroke="#656c78" strokeWidth="1.3" />
                  <path d="M9 5v4l3 2" stroke="#656c78" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                <span className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#25282e]">Risk & Compliance Status</span>
              </div>
              <div className="grid grid-cols-2 gap-[16px] mb-[16px]">
                <div>
                  <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[2px]">Risk Rating</p>
                  <StatusBadge status={riskCompliance.riskRating} color={riskCompliance.riskColor} />
                </div>
                <div>
                  <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[2px]">Verification</p>
                  <StatusBadge status={riskCompliance.verification} color={riskCompliance.verificationColor} />
                </div>
                <div>
                  <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[2px]">Sanctions</p>
                  <StatusBadge status={riskCompliance.sanctions} color={riskCompliance.sanctionsColor} />
                </div>
                <div>
                  <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[2px]">PEP Status</p>
                  <StatusBadge status={`PEP: ${riskCompliance.pepStatus}`} color={riskCompliance.pepColor} />
                </div>
              </div>

              {/* Risk Timeline */}
              <div className="border-t border-[#e7ecf1] pt-[12px]">
                <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#656c78] mb-[8px]">Risk Rating History</p>
                {riskTimeline.map((entry, i) => (
                  <div key={i} className="border-b border-[#f0f4f8] last:border-b-0 py-[8px]">
                    <div className="flex items-center gap-[6px] mb-[3px]">
                      <span className="font-['Inter',sans-serif] font-semibold text-[12px]" style={{ color: entry.fromColor }}>{entry.from}</span>
                      <svg width="12" height="6" viewBox="0 0 12 6" fill="none"><path d="M0 3h9M7.5 0.5L10 3 7.5 5.5" stroke="#9ca3af" strokeWidth="1" /></svg>
                      <span className="font-['Inter',sans-serif] font-semibold text-[12px]" style={{ color: entry.toColor }}>{entry.to}</span>
                      <span className="font-['Inter',sans-serif] text-[9px] px-[5px] py-[1px] rounded-[8px]" style={{ backgroundColor: entry.triggerColor + "20", color: entry.triggerColor }}>
                        {entry.trigger}
                      </span>
                    </div>
                    <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">{entry.description}</p>
                    <p className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{entry.source} · {entry.date}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CDD Review Schedule */}
            <div className="bg-[#fff8eb] rounded-[6px] border border-[#fde68a] p-[20px]">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect x="2" y="3" width="14" height="13" rx="2" stroke="#b45309" strokeWidth="1.2" />
                  <path d="M2 7h14" stroke="#b45309" strokeWidth="1.2" />
                  <path d="M6 1v3M12 1v3" stroke="#b45309" strokeWidth="1.2" />
                </svg>
                <span className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#25282e]">CDD Review Schedule</span>
              </div>
              <div className="flex flex-col gap-[8px]">
                <div><p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">Onboarding</p><p className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{riskCompliance.onboardingDate}</p></div>
                <div><p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">Last KYC Review</p><p className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{riskCompliance.lastKycReview}</p></div>
                <div><p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">Next KYC Review</p><p className="font-['Inter',sans-serif] text-[13px] text-[#dc2626] font-semibold">{riskCompliance.nextKycReview} (Overdue)</p></div>
                <div><p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">Last Sanctions Check</p><p className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{riskCompliance.lastSanctionsCheck}</p></div>
              </div>
            </div>
          </div>
        </div>

        {/* Accounts */}
        <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px] mb-[16px]">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="1" y="3" width="16" height="12" rx="2" stroke="#656c78" strokeWidth="1.3" />
              <path d="M1 7h16" stroke="#656c78" strokeWidth="1.3" />
            </svg>
            <span className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#25282e]">Accounts</span>
            <span className="bg-[#e6f7ff] text-[#0074e8] font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[1px] rounded-full">{accounts.length}</span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-[#f9fafb]">
                <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Account ID</span></th>
                <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Type</span></th>
                <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Currency</span></th>
                <th className="px-[12px] py-[8px] text-right"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Balance</span></th>
                <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Status</span></th>
                <th className="px-[12px] py-[8px] text-left"><span className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78]">Opened</span></th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc) => (
                <tr key={acc.id} className="border-t border-[#e7ecf1] hover:bg-[#f9fafb] transition-colors">
                  <td className="px-[12px] py-[10px]"><span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#0074e8]">{acc.id}</span></td>
                  <td className="px-[12px] py-[10px]"><span className="font-['Inter',sans-serif] text-[12px] text-[#25282e]">{acc.type}</span></td>
                  <td className="px-[12px] py-[10px]"><span className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{acc.currency}</span></td>
                  <td className="px-[12px] py-[10px] text-right"><span className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{acc.balance}</span></td>
                  <td className="px-[12px] py-[10px]">
                    <span className="font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[2px] rounded-[4px] bg-[#f0fdf4] text-[#16a34a]">{acc.status}</span>
                  </td>
                  <td className="px-[12px] py-[10px]"><span className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">{acc.opened}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Products & Services */}
        <div className="bg-white rounded-[6px] border border-[#e7ecf1] p-[20px]">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="2" width="14" height="14" rx="2" stroke="#656c78" strokeWidth="1.3" />
              <path d="M6 2v14M2 6h14" stroke="#656c78" strokeWidth="1.3" />
            </svg>
            <span className="font-['Inter',sans-serif] font-semibold text-[15px] text-[#25282e]">Products & Services</span>
            <span className="bg-[#e6f7ff] text-[#0074e8] font-['Inter',sans-serif] text-[10px] font-semibold px-[6px] py-[1px] rounded-full">{products.length}</span>
          </div>
          <div className="grid grid-cols-2 gap-[8px]">
            {products.map((prod) => (
              <div key={prod.name} className="flex items-center justify-between px-[12px] py-[10px] bg-[#f9fafb] rounded-[6px]">
                <div className="flex items-center gap-[8px]">
                  <span className={`size-[6px] rounded-full ${prod.status === "Active" ? "bg-[#22c55e]" : "bg-[#9ca3af]"}`} />
                  <span className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">{prod.name}</span>
                </div>
                <div className="flex items-center gap-[8px]">
                  <span className={`font-['Inter',sans-serif] text-[10px] font-semibold px-[5px] py-[1px] rounded-[4px] ${
                    prod.status === "Active" ? "bg-[#f0fdf4] text-[#16a34a]" : "bg-[#f0f4f8] text-[#656c78]"
                  }`}>
                    {prod.status}
                  </span>
                  <span className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">{prod.since}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
