import svgPaths from "../../imports/svg-xb46davgxz";
import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { month: "Oct'24", tmAiScore: 30, cddScore: 45 },
  { month: "Nov'24", tmAiScore: 20, cddScore: 40 },
  { month: "Dec'24", tmAiScore: 35, cddScore: 55 },
  { month: "Jan'24", tmAiScore: 40, cddScore: 50 },
  { month: "Feb'24", tmAiScore: 90, cddScore: 70 },
  { month: "Mar'25", tmAiScore: 60, cddScore: 45 },
  { month: "Apri'25", tmAiScore: 50, cddScore: 55 },
  { month: "May'25", tmAiScore: 45, cddScore: 35 },
  { month: "Jun'25", tmAiScore: 85, cddScore: 45 },
];

export function RiskScores() {
  const [expanded, setExpanded] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="content-stretch flex flex-col items-start relative w-full" data-name="Risk Score Panel">
      {/* Accordion Header — exact Figma design */}
      <div
        className={`bg-[#f8fafc] relative shrink-0 w-full cursor-pointer ${
          expanded ? "rounded-tl-[6px] rounded-tr-[6px]" : "rounded-[6px]"
        }`}
        data-name="_accordion_header"
        onClick={() => setExpanded(!expanded)}
      >
        <div
          aria-hidden="true"
          className={`absolute border border-[#e7ecf1] border-solid inset-0 pointer-events-none ${
            expanded ? "rounded-tl-[6px] rounded-tr-[6px]" : "rounded-[6px]"
          }`}
        />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center p-[16px] relative w-full">
            {/* Text */}
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="text">
              <div className="flex flex-col font-['Inter',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#25282e] text-[14px] w-full">
                <p className="leading-[18px]">Risk Scores</p>
              </div>
            </div>

            {/* Chevron */}
            <div className="flex items-center justify-center relative shrink-0">
              <div className={`flex-none transition-transform ${expanded ? "rotate-180" : ""}`}>
                <div className="overflow-clip relative size-[24px]" data-name="chevron-down">
                  <div className="absolute inset-[36.9%_26.55%_36.46%_26.41%]" data-name="Union">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2884 6.39351">
                      <path d={svgPaths.p8324e00} fill="#656C78" id="Union" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded content — chart body */}
      {expanded && (
        <div className="bg-white relative w-full rounded-b-[6px]" data-name="AI Risk Score Card">
          <div aria-hidden="true" className="absolute border-[#e7ecf1] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-b-[6px]" />
          <div className="relative flex flex-col gap-[12px] items-center justify-center p-[16px]">
            {/* Date picker */}
            <div className="flex items-start justify-end w-full">
              <div className="flex flex-col gap-[4px] items-start">
                <div className="flex items-start">
                  <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px]">From</p>
                </div>
                <div className="bg-white flex gap-[8px] h-[40px] items-center px-[12px] rounded-[3px] relative">
                  <div aria-hidden="true" className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
                  <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px] whitespace-nowrap">01/10/2024 - 01/06/2025</p>
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="calendar_month">
                    <div className="absolute inset-[8.33%_12.5%]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.6667">
                        <path d={svgPaths.p18ec9f00} fill="#656C78" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="w-full min-w-0 overflow-hidden" style={{ height: 320, minHeight: 1 }}>
              {mounted && (
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <LineChart
                  data={chartData}
                  margin={{ top: 20, right: 20, left: 10, bottom: 10 }}
                >
                  <CartesianGrid
                    key="grid"
                    strokeDasharray="4 6"
                    stroke="#D1D5DB"
                    vertical={true}
                    horizontal={true}
                  />
                  <XAxis
                    key="xaxis"
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#4b5563", fontFamily: "Inter, sans-serif" }}
                    axisLine={{ stroke: "#D1D5DB" }}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis
                    key="yaxis"
                    label={{
                      value: "TM AI Score",
                      angle: -90,
                      position: "insideLeft",
                      offset: -5,
                      style: { fontSize: 14, fill: "#25282e", fontFamily: "Inter, sans-serif", fontWeight: 500 },
                    }}
                    tick={false}
                    axisLine={{ stroke: "#D1D5DB" }}
                    tickLine={false}
                  />
                  <Tooltip
                    key="tooltip"
                    contentStyle={{
                      fontSize: 12,
                      fontFamily: "Inter, sans-serif",
                      borderRadius: 6,
                      border: "1px solid #e7ecf1",
                    }}
                  />
                  <Line
                    key="line-tm"
                    type="linear"
                    dataKey="tmAiScore"
                    stroke="#D9723A"
                    strokeWidth={1.5}
                    dot={{ fill: "white", stroke: "#D9723A", strokeWidth: 1.5, r: 4 }}
                    activeDot={{ fill: "white", stroke: "#D9723A", strokeWidth: 2, r: 5 }}
                    name="TM AI Score"
                  />
                  <Line
                    key="line-cdd"
                    type="linear"
                    dataKey="cddScore"
                    stroke="#0074E8"
                    strokeWidth={1}
                    dot={{ fill: "white", stroke: "#0074E8", strokeWidth: 1.5, r: 4 }}
                    activeDot={{ fill: "white", stroke: "#0074E8", strokeWidth: 2, r: 5 }}
                    name="CDD Score"
                  />
                </LineChart>
              </ResponsiveContainer>
              )}
            </div>

            {/* Legend */}
            <div className="flex gap-[8px] items-center justify-center w-full">
              <p className="font-['Inter',sans-serif] font-normal leading-[18px] text-[#656c78] text-[12px]">Filter By:</p>
              <button className="flex gap-[8px] items-center cursor-pointer">
                <div className="h-0 w-[16px] relative">
                  <svg className="block" width="16" height="3" fill="none" viewBox="0 0 16 3">
                    <line stroke="#D9723A" strokeWidth="3" x2="16" y1="1.5" y2="1.5" />
                  </svg>
                </div>
                <p className="font-['Inter',sans-serif] font-normal leading-[20px] text-[12px] text-black">TM AI Score</p>
              </button>
              <button className="flex gap-[8px] items-center cursor-pointer">
                <div className="h-0 w-[16px] relative">
                  <svg className="block" width="16" height="3" fill="none" viewBox="0 0 16 3">
                    <line stroke="#0074E8" strokeWidth="3" x2="16" y1="1.5" y2="1.5" />
                  </svg>
                </div>
                <p className="font-['Inter',sans-serif] font-normal leading-[20px] text-[12px] text-black">CDD Score</p>
              </button>
            </div>

            {/* Generated by AI Disclaimer */}
            <div className="flex flex-col items-end justify-center w-full">
              <div className="flex gap-[4px] h-[32px] items-center justify-end px-[16px] py-[7px] rounded-[3px]">
                <p
                  className="bg-clip-text font-['Inter',sans-serif] font-semibold leading-[18px] text-[12px] text-[transparent]"
                  style={{ backgroundImage: "linear-gradient(150.642deg, rgb(0, 116, 232) 0%, rgb(169, 51, 251) 100%)" }}
                >
                  Generated by AI Disclaimer
                </p>
                <div className="overflow-clip relative shrink-0 size-[16px]">
                  <div className="absolute inset-[12.5%]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                      <path
                        d={svgPaths.p1ae5b080}
                        fill="url(#paint0_linear_risk_info)"
                        id="Union"
                      />
                      <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_risk_info" x1="0" x2="12" y1="0" y2="12">
                          <stop stopColor="#0074E8" />
                          <stop offset="1" stopColor="#A933FB" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}