import { useState } from "react";
import svgPaths from "../../imports/svg-dvy9anis90";

function IranFlag() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="flex items-center justify-center size-full">
        <div className="w-[16px] h-[11px] rounded-[1px] overflow-hidden flex flex-col">
          <div className="bg-[#239F40] h-[3.7px] w-full" />
          <div className="bg-white h-[3.3px] w-full" />
          <div className="bg-[#DA0000] h-[3.7px] w-full" />
        </div>
      </div>
    </div>
  );
}

function USFlag() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="flex items-center justify-center size-full">
        <div className="w-[16px] h-[11px] rounded-[1px] overflow-hidden relative">
          <div className="absolute inset-0 flex flex-col">
            {[...Array(13)].map((_, i) => (
              <div key={i} className={`h-[0.846px] w-full ${i % 2 === 0 ? "bg-[#B22234]" : "bg-white"}`} />
            ))}
          </div>
          <div className="absolute top-0 left-0 w-[6.4px] h-[5.85px] bg-[#3C3B6E]" />
        </div>
      </div>
    </div>
  );
}

function GermanyFlag() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="flex items-center justify-center size-full">
        <div className="w-[16px] h-[11px] rounded-[1px] overflow-hidden flex flex-col">
          <div className="bg-[#000000] h-[3.7px] w-full" />
          <div className="bg-[#DD0000] h-[3.3px] w-full" />
          <div className="bg-[#FFCC00] h-[3.7px] w-full" />
        </div>
      </div>
    </div>
  );
}

function DataItem({ label, value, labelWidth = "w-[80px]" }: { label: string; value: React.ReactNode; labelWidth?: string }) {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <div className={`flex flex-col justify-center leading-[0] relative shrink-0 text-[#656c78] ${labelWidth}`}>
        <p className="leading-[18px]">{label}</p>
      </div>
      <div className="flex-[1_0_0] leading-[18px] min-h-px min-w-px relative text-[#25282e]">
        {typeof value === "string" ? <p>{value}</p> : value}
      </div>
    </div>
  );
}

function GeoItem({ label, flag, country }: { label: string; flag: React.ReactNode; country: string }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Inter',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#656c78] text-[12px] w-[80px]">
        <p className="leading-[18px]">{label}</p>
      </div>
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
        {flag}
        <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#25282e] text-[12px]">{country}</p>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="content-stretch flex items-start relative self-stretch shrink-0">
      <div className="bg-[#e7ecf1] h-full shrink-0 w-px" />
    </div>
  );
}

export function TitleHeaderWithOverview() {
  const [overviewOpen, setOverviewOpen] = useState(false);

  return (
    <div className="content-stretch flex flex-col items-start relative w-full" data-name="CCY_Title_Header">
      {/* Top Bar */}
      <div className="bg-white relative shrink-0 w-full" data-name="content">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[24px] py-[12px] relative w-full">
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="main items">
              {/* Person icon */}
              <div className="bg-[#f0f4f8] content-stretch flex items-center justify-center p-[4px] relative rounded-[40px] shrink-0 size-[64px]">
                <div className="overflow-clip relative shrink-0 size-[32px]">
                  <div className="absolute inset-[16.67%]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3333 21.3333">
                      <path d={svgPaths.p2552e040} fill="#0074E8" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Title section */}
              <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 min-w-0 flex-1 max-w-[751px]">
                <p className="font-['Inter',sans-serif] font-semibold leading-[28px] relative shrink-0 text-[#25282e] text-[22px] tracking-[0.44px] w-full">John Rolands</p>
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full flex-wrap">
                  <p className="font-['Inter',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">
                    Personal Customer ID: <span className="font-semibold">CUST-T2423</span>
                  </p>
                  <div className="content-stretch flex h-[16px] items-start relative shrink-0">
                    <div className="bg-[#e7ecf1] h-full shrink-0 w-px" />
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                    <p className="font-['Inter',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#656c78] text-[14px] whitespace-nowrap">Risk:</p>
                    <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0">
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[12px] text-white whitespace-nowrap">HIGH</p>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[24px] items-start relative shrink-0">
                    <div className="bg-[#e7ecf1] h-full shrink-0 w-px" />
                  </div>

                  {/* Overview Toggle */}
                  <div
                    className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0 cursor-pointer select-none"
                    onClick={() => setOverviewOpen(!overviewOpen)}
                  >
                    <div className="flex flex-row items-center self-stretch">
                      <div className="content-stretch flex h-full items-center relative shrink-0">
                        <p className="font-['Inter',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#25282e] text-[14px] whitespace-nowrap">Overview</p>
                      </div>
                    </div>
                    <div
                      className={`content-stretch flex h-[24px] items-center px-[4px] py-[8px] relative rounded-[12px] shrink-0 w-[44px] transition-colors duration-200 ${
                        overviewOpen ? "bg-[#0074e8] justify-end" : "bg-[#8c939f] justify-start"
                      }`}
                    >
                      <div className="bg-white rounded-[12px] shrink-0 size-[16px]" />
                    </div>
                  </div>

                  {overviewOpen && (
                    <>
                      <div className="content-stretch flex h-[24px] items-start relative shrink-0">
                        <div className="bg-[#e7ecf1] h-full shrink-0 w-px" />
                      </div>
                      <div className="bg-[#dc2626] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[15px] relative shrink-0 text-[12px] text-white uppercase whitespace-nowrap">Sanctioned</p>
                      </div>
                      <div className="bg-[#ffb600] content-stretch flex gap-[4px] h-[24px] items-center px-[8px] relative rounded-[6px] shrink-0">
                        <p className="font-['Inter',sans-serif] font-semibold leading-[15px] relative shrink-0 text-[#25282e] text-[12px] whitespace-nowrap">PEP Domestic</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-h-px min-w-px relative">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                  <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                    {/* Attachment */}
                    <div className="content-stretch flex gap-[8px] items-center justify-center p-[8px] relative rounded-[3px] shrink-0 size-[40px]">
                      <div className="overflow-clip relative shrink-0 size-[24px]">
                        <div className="absolute inset-[4.17%_27.08%]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 22">
                            <path d={svgPaths.p220b770} fill="#0074E8" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {/* Note add */}
                    <div className="content-stretch flex gap-[8px] items-center justify-center p-[8px] relative rounded-[3px] shrink-0 size-[40px]">
                      <div className="overflow-clip relative shrink-0 size-[24px]">
                        <div className="absolute inset-[8.33%_16.67%]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
                            <path d={svgPaths.p89d6000} fill="#0074E8" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {/* Vertical divider */}
                    <div className="flex h-[40px] items-center justify-center relative shrink-0 w-px">
                      <div className="bg-[#d0d7de] h-[40px] w-px" />
                    </div>
                    {/* Shield dropdown */}
                    <div className="content-stretch flex gap-[4px] h-[40px] items-center justify-center p-[8px] relative rounded-[3px] shrink-0">
                      <div className="overflow-clip relative shrink-0 size-[24px]">
                        <div className="absolute inset-[2px_3px]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
                            <g>
                              <path d={svgPaths.p3cc98880} fill="#0074E8" />
                              <path d={svgPaths.p16fc8d00} fill="#0074E8" />
                              <path d={svgPaths.p2e3fb000} fill="#0074E8" />
                              <path clipRule="evenodd" d={svgPaths.p30fd6480} fill="#0074E8" fillRule="evenodd" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="overflow-clip relative shrink-0 size-[20px]">
                        <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.40656 5.32775">
                            <path d={svgPaths.p29e59c00} fill="#005AC2" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Make Decision button */}
                  <div className="bg-[#0074e8] content-stretch flex gap-[4px] h-[32px] items-center justify-center px-[16px] py-[7px] relative rounded-[3px] shrink-0 cursor-pointer">
                    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0">
                      <div className="h-0 shrink-0 w-[48px]" />
                      <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[12px] text-white whitespace-nowrap">Make Decision</p>
                    </div>
                  </div>
                  {/* More options */}
                  <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[3px] shrink-0">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute inset-[16.67%_41.67%]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
                          <path d={svgPaths.p56f6880} fill="#656C78" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
        <div className="bg-[#e7ecf1] h-px shrink-0 w-full" />
      </div>

      {/* Expanded Subject Overview */}
      {overviewOpen && (
        <div className="bg-white content-stretch flex flex-col items-start justify-center py-[16px] relative shrink-0 w-full overflow-x-auto">
          <div className="content-stretch flex items-start px-[12px] relative shrink-0 w-full font-['Inter',sans-serif] font-normal text-[12px]">
            {/* Personal Profile */}
            <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch">
              <div className="content-stretch flex flex-col gap-[8px] items-start px-[12px] relative size-full">
                <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[14px] w-full">Personal Profile</p>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                  <DataItem label="Employment Status" value="Employed" />
                  <DataItem label="Occupation" value="Company Director" />
                  <DataItem label="Employer" value="EcoTech Innovations" />
                  <DataItem label="Gender" value="Male" />
                  <DataItem label="Day of Birth" value="23/05/1974" />
                </div>
              </div>
            </div>

            <Divider />

            {/* Financial Profile */}
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[12px] relative self-stretch shrink-0 w-[199px]">
              <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[14px] w-full">Financial Profile</p>
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                <DataItem label="Source of Funds" value="Salary" />
                <DataItem label="Annual Salary" value="USD 95,000.00" />
              </div>
            </div>

            <Divider />

            {/* Contact Information */}
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[12px] relative self-stretch shrink-0 w-[272px]">
              <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[14px] w-full">Contact Information</p>
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                <DataItem
                  label="Address"
                  value={
                    <div className="whitespace-pre-wrap">
                      <p className="mb-0">228 Webster,</p>
                      <p>Palo Alto, CA 94301, United States</p>
                    </div>
                  }
                />
                <DataItem label="Email" value="john@rolandinc.com" />
                <DataItem label="Phone" value="+1 650 321 3214" />
                <DataItem label="Org Unit" value="Tech" />
              </div>
            </div>

            <Divider />

            {/* Tax Details */}
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[12px] relative self-stretch shrink-0 w-[194px]">
              <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[14px] w-full">Tax Details</p>
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                <DataItem label="Tax Number Type" value="FSTN" />
                <DataItem label="Tax Number" value="849248333" />
                <DataItem label="Issued By" value="US" />
              </div>
            </div>

            <Divider />

            {/* Geographical Profile */}
            <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch">
              <div className="content-stretch flex flex-col gap-[8px] items-start px-[12px] relative size-full">
                <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[14px] w-full">Geographical Profile</p>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                  <GeoItem label="Country of Origin" flag={<IranFlag />} country="Iran" />
                  <GeoItem label="Country of Residence" flag={<USFlag />} country="United States" />
                  <GeoItem label="Nationality" flag={<GermanyFlag />} country="Germany" />
                </div>
              </div>
            </div>

            <Divider />

            {/* Risk Factors */}
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[12px] relative self-stretch shrink-0 w-[180px]">
              <p className="font-['Inter',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#25282e] text-[14px] w-full">Risk Factors</p>
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                <DataItem label="Adverse Media" value="No" />
                <DataItem label="RCA" value="Yes" />
                <DataItem label="On Other Watchlist" value="No" />
                <DataItem label="Special Attention Requested" value="No" />
              </div>
            </div>
          </div>

          {/* Bottom divider */}
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full mt-[16px]">
            <div className="bg-[#e7ecf1] h-px shrink-0 w-full" />
          </div>
        </div>
      )}
    </div>
  );
}
