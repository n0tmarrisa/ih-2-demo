import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// --- Mock Data ---

const kpiCards = [
  {
    label: "Open Cases",
    value: "17",
    change: "+3",
    changeType: "up" as const,
    sublabel: "vs last week",
  },
  {
    label: "Cases Closed (MTD)",
    value: "42",
    change: "+12%",
    changeType: "up" as const,
    sublabel: "vs prior month",
  },
  {
    label: "Avg Resolution Time",
    value: "3.2d",
    change: "-0.8d",
    changeType: "down" as const,
    sublabel: "vs 30-day avg",
  },
  {
    label: "SARs Filed (MTD)",
    value: "8",
    change: "+2",
    changeType: "up" as const,
    sublabel: "vs prior month",
  },
  {
    label: "AI Recommendations Used",
    value: "89%",
    change: "+5%",
    changeType: "up" as const,
    sublabel: "adoption rate",
  },
];

const closedByWeek = [
  { week: "W1", closed: 8, filed: 2 },
  { week: "W2", closed: 11, filed: 3 },
  { week: "W3", closed: 6, filed: 1 },
  { week: "W4", closed: 9, filed: 2 },
  { week: "W5", closed: 14, filed: 4 },
  { week: "W6", closed: 10, filed: 3 },
  { week: "W7", closed: 12, filed: 2 },
  { week: "W8", closed: 15, filed: 4 },
];

const riskDistribution = [
  { name: "Critical", value: 5, color: "#dc2626" },
  { name: "High", value: 7, color: "#ea580c" },
  { name: "Medium", value: 12, color: "#a46a00" },
  { name: "Low", value: 18, color: "#16a34a" },
];

const typologyBreakdown = [
  { name: "Structuring", count: 8 },
  { name: "Layering", count: 6 },
  { name: "TBML", count: 4 },
  { name: "Velocity", count: 5 },
  { name: "Unusual Activity", count: 3 },
  { name: "Fraud", count: 2 },
];

const resolutionTrend = [
  { day: "Mon", hours: 82 },
  { day: "Tue", hours: 74 },
  { day: "Wed", hours: 68 },
  { day: "Thu", hours: 71 },
  { day: "Fri", hours: 60 },
  { day: "Sat", hours: 55 },
  { day: "Sun", hours: 58 },
];

const recentActivity = [
  {
    id: "INV-001",
    action: "SAR filed",
    subject: "Williams & Torres",
    time: "2 hours ago",
    type: "sar" as const,
  },
  {
    id: "INV-014",
    action: "Case closed — Not Suspicious",
    subject: "Elena Marchetti",
    time: "4 hours ago",
    type: "closed" as const,
  },
  {
    id: "INV-002",
    action: "Escalated to senior analyst",
    subject: "John Rolands",
    time: "5 hours ago",
    type: "escalated" as const,
  },
  {
    id: "INV-019",
    action: "AI recommendation accepted",
    subject: "Patricia Okonkwo",
    time: "Yesterday",
    type: "ai" as const,
  },
  {
    id: "INV-003",
    action: "Evidence board updated",
    subject: "David Kowalski",
    time: "Yesterday",
    type: "update" as const,
  },
  {
    id: "INV-022",
    action: "Case assigned by supervisor",
    subject: "Raj Patel",
    time: "Yesterday",
    type: "assigned" as const,
  },
];

const urgentItems = [
  {
    subject: "Marcus Chen",
    id: "INV-005",
    reason: "Customer documentation due Dec 5 — 0 days remaining",
    severity: "critical" as const,
  },
  {
    subject: "Williams & Torres",
    id: "INV-001",
    reason: "SAR filing deadline in 3 days",
    severity: "critical" as const,
  },
  {
    subject: "David Kowalski",
    id: "INV-003",
    reason: "OFAC match requires 48-hour response — 1 day remaining",
    severity: "warning" as const,
  },
  {
    subject: "John Rolands",
    id: "INV-002",
    reason: "Supervisor review requested — pending 2 days",
    severity: "warning" as const,
  },
];

// --- Queue preview data ---

const queueItems = [
  {
    id: "INV-003",
    subject: "David Kowalski",
    typology: "Money Laundering - Layering",
    risk: "Critical" as const,
    detections: 3,
    amount: "$1.35M",
    age: "2d",
    status: "In Progress" as const,
  },
  {
    id: "INV-001",
    subject: "Williams & Torres",
    typology: "Structuring",
    risk: "Critical" as const,
    detections: 5,
    amount: "$892K",
    age: "5d",
    status: "SAR Draft" as const,
  },
  {
    id: "INV-005",
    subject: "Marcus Chen",
    typology: "TBML",
    risk: "High" as const,
    detections: 2,
    amount: "$2.1M",
    age: "1d",
    status: "New" as const,
  },
  {
    id: "INV-002",
    subject: "John Rolands",
    typology: "Unusual Activity",
    risk: "High" as const,
    detections: 4,
    amount: "$456K",
    age: "3d",
    status: "Escalated" as const,
  },
  {
    id: "INV-014",
    subject: "Elena Marchetti",
    typology: "Velocity Anomaly",
    risk: "Medium" as const,
    detections: 1,
    amount: "$178K",
    age: "6d",
    status: "In Progress" as const,
  },
  {
    id: "INV-019",
    subject: "Patricia Okonkwo",
    typology: "Layering",
    risk: "Medium" as const,
    detections: 2,
    amount: "$320K",
    age: "4d",
    status: "New" as const,
  },
  {
    id: "INV-022",
    subject: "Raj Patel",
    typology: "Round-Tripping",
    risk: "High" as const,
    detections: 3,
    amount: "$1.8M",
    age: "1d",
    status: "New" as const,
  },
];

// --- Queue helpers ---

function RiskBadge({ risk }: { risk: string }) {
  const config: Record<string, { bg: string; text: string }> = {
    Critical: { bg: "bg-[#fef2f2]", text: "text-[#dc2626]" },
    High: { bg: "bg-[#fff7ed]", text: "text-[#ea580c]" },
    Medium: { bg: "bg-[#fffbeb]", text: "text-[#a46a00]" },
    Low: { bg: "bg-[#f0fdf4]", text: "text-[#16a34a]" },
  };
  const c = config[risk] || config.Medium;
  return (
    <div className={`${c.bg} flex items-center px-[6px] h-[20px] rounded-[6px]`}>
      <span
        className={`font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] ${c.text} whitespace-nowrap uppercase`}
      >
        {risk}
      </span>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string }> = {
    New: { bg: "bg-[#e6f7ff]", text: "text-[#005ac2]" },
    "In Progress": { bg: "bg-[#f0f4f8]", text: "text-[#656c78]" },
    "SAR Draft": { bg: "bg-[#fef2f2]", text: "text-[#dc2626]" },
    Escalated: { bg: "bg-[#faede6]", text: "text-[#ba4707]" },
  };
  const c = config[status] || config["In Progress"];
  return (
    <div className={`${c.bg} flex items-center px-[6px] h-[20px] rounded-[6px]`}>
      <span
        className={`font-['Inter',sans-serif] font-semibold text-[10px] leading-[12px] ${c.text} whitespace-nowrap`}
      >
        {status}
      </span>
    </div>
  );
}

// --- Sub-components ---

function KpiCard({
  label,
  value,
  change,
  changeType,
  sublabel,
}: (typeof kpiCards)[0]) {
  return (
    <div className="bg-white rounded-[8px] border border-[#e7ecf1] px-[20px] py-[16px] flex flex-col gap-[8px] min-w-0 flex-1">
      <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] tracking-[0.5px] uppercase">
        {label}
      </p>
      <div className="flex items-end gap-[8px]">
        <p className="font-['Inter',sans-serif] font-bold text-[28px] leading-[32px] text-[#25282e]">
          {value}
        </p>
        <div className="flex items-center gap-[4px] mb-[4px]">
          {changeType === "down" ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 2L9 8H1L5 2Z" fill="#16a34a" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 2L5 8L9 2H1Z" fill="#0074e8" />
            </svg>
          )}
          <p
            className={`font-['Inter',sans-serif] font-semibold text-[12px] ${
              changeType === "down" ? "text-[#16a34a]" : "text-[#0074e8]"
            }`}
          >
            {change}
          </p>
        </div>
      </div>
      <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">
        {sublabel}
      </p>
    </div>
  );
}

function ActivityDot({ type }: { type: string }) {
  const colors: Record<string, string> = {
    sar: "#dc2626",
    closed: "#16a34a",
    escalated: "#a46a00",
    ai: "#7c3aed",
    update: "#0074e8",
    assigned: "#656c78",
  };
  return (
    <div
      className="size-[8px] rounded-full shrink-0 mt-[6px]"
      style={{ backgroundColor: colors[type] || "#656c78" }}
    />
  );
}

// --- Main ---

interface HomeContentProps {
  onNavigateToQueue?: () => void;
  onOpenSubject?: (subject: { id: string; name: string }) => void;
}

export function HomeContent({ onNavigateToQueue, onOpenSubject }: HomeContentProps) {
  return (
    <div className="bg-[#f0f4f8] h-full overflow-y-auto">
      <div className="px-[24px] py-[24px] flex flex-col gap-[20px] max-w-[1400px]">
        {/* Greeting */}
        <div>
          <p className="font-['Inter',sans-serif] font-bold text-[22px] leading-[28px] text-[#25282e]">
            Good morning, Sarah
          </p>
          <p className="font-['Inter',sans-serif] text-[14px] text-[#656c78] mt-[4px]">
            Wednesday, March 12, 2026 &mdash; You have{" "}
            <span className="font-semibold text-[#dc2626]">3 urgent items</span>{" "}
            requiring attention.
          </p>
        </div>

        {/* KPI Row */}
        <div className="flex gap-[12px] flex-wrap">
          {kpiCards.map((kpi) => (
            <KpiCard key={kpi.label} {...kpi} />
          ))}
        </div>

        {/* Urgent / Action Required */}
        <div className="bg-white rounded-[8px] border border-[#e7ecf1] overflow-hidden">
          <div className="flex items-center gap-[8px] px-[20px] py-[14px] border-b border-[#e7ecf1]">
            <svg width="16" height="14" viewBox="0 0 17.5 15.47" fill="none">
              <path
                d="M8.75 0L17.5 15.47H0L8.75 0ZM8.75 3.1L2.54 13.87H14.96L8.75 3.1ZM8 6.5H9.5V10.5H8V6.5ZM8 11.5H9.5V13H8V11.5Z"
                fill="#dc2626"
              />
            </svg>
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">
              Action Required
            </p>
            <div className="bg-[#dc2626] rounded-full size-[20px] flex items-center justify-center ml-[4px]">
              <p className="font-['Inter',sans-serif] font-semibold text-[10px] text-white">
                {urgentItems.filter((i) => i.severity === "critical").length}
              </p>
            </div>
          </div>
          <div className="divide-y divide-[#e7ecf1]">
            {urgentItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-[12px] px-[20px] py-[12px] hover:bg-[#f9fafb] transition-colors cursor-pointer"
              >
                <div
                  className={`w-[4px] h-[36px] rounded-full shrink-0 ${
                    item.severity === "critical"
                      ? "bg-[#dc2626]"
                      : "bg-[#a46a00]"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-[8px]">
                    <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e]">
                      {item.subject}
                    </p>
                    <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af]">
                      {item.id}
                    </p>
                  </div>
                  <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] mt-[2px]">
                    {item.reason}
                  </p>
                </div>
                <svg
                  width="6"
                  height="10"
                  viewBox="0 0 6 10"
                  fill="none"
                  className="shrink-0"
                >
                  <path d="M1 1L5 5L1 9" stroke="#9ca3af" strokeWidth="1.5" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Row */}
        <div className="flex gap-[16px]">
          {/* Cases Closed & SARs Filed */}
          <div className="flex-[2] bg-white rounded-[8px] border border-[#e7ecf1] p-[20px] min-w-0">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[4px]">
              Cases Closed &amp; SARs Filed
            </p>
            <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[16px]">
              Last 8 weeks
            </p>
            <div className="h-[200px] min-w-0 w-full">
              <ResponsiveContainer width="100%" height={200} minWidth={1} minHeight={1}>
                <BarChart
                  id="home-bar-chart"
                  data={closedByWeek}
                  margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    key="home-bar-grid"
                    strokeDasharray="3 3"
                    stroke="#e7ecf1"
                    vertical={false}
                  />
                  <XAxis
                    key="home-bar-xaxis"
                    dataKey="week"
                    tick={{
                      fontSize: 11,
                      fill: "#9ca3af",
                      fontFamily: "Inter, sans-serif",
                    }}
                    axisLine={{ stroke: "#e7ecf1" }}
                    tickLine={false}
                  />
                  <YAxis
                    key="home-bar-yaxis"
                    tick={{
                      fontSize: 11,
                      fill: "#9ca3af",
                      fontFamily: "Inter, sans-serif",
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    key="home-bar-tooltip"
                    contentStyle={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      borderRadius: 6,
                      border: "1px solid #e7ecf1",
                    }}
                  />
                  <Bar
                    key="home-bar-closed"
                    dataKey="closed"
                    name="Closed"
                    fill="#0074e8"
                    radius={[3, 3, 0, 0]}
                    barSize={18}
                  />
                  <Bar
                    key="home-bar-filed"
                    dataKey="filed"
                    name="SARs Filed"
                    fill="#dc2626"
                    radius={[3, 3, 0, 0]}
                    barSize={18}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-[16px] mt-[12px] justify-center">
              <div className="flex items-center gap-[6px]">
                <div className="size-[10px] rounded-[2px] bg-[#0074e8]" />
                <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">
                  Cases Closed
                </p>
              </div>
              <div className="flex items-center gap-[6px]">
                <div className="size-[10px] rounded-[2px] bg-[#dc2626]" />
                <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">
                  SARs Filed
                </p>
              </div>
            </div>
          </div>

          {/* Risk Distribution */}
          <div className="flex-1 bg-white rounded-[8px] border border-[#e7ecf1] p-[20px] min-w-0">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[4px]">
              Open Cases by Risk
            </p>
            <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[8px]">
              Current portfolio
            </p>
            <div className="h-[160px] min-w-0 w-full">
              <ResponsiveContainer width="100%" height={160} minWidth={1} minHeight={1}>
                <PieChart id="home-pie-chart">
                  <Pie
                    key="home-pie-risk"
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {riskDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    key="home-pie-tooltip"
                    contentStyle={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      borderRadius: 6,
                      border: "1px solid #e7ecf1",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-x-[16px] gap-y-[6px] justify-center mt-[4px]">
              {riskDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-[6px]">
                  <div
                    className="size-[8px] rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78]">
                    {item.name} ({item.value})
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Second Row: Resolution Trend + Typology */}
        <div className="flex gap-[16px]">
          {/* Avg Resolution Time Trend */}
          <div className="flex-1 bg-white rounded-[8px] border border-[#e7ecf1] p-[20px] min-w-0">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[4px]">
              Avg Resolution Time
            </p>
            <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[16px]">
              Hours, last 7 days
            </p>
            <div className="h-[180px] min-w-0 w-full">
              <ResponsiveContainer width="100%" height={180} minWidth={1} minHeight={1}>
                <AreaChart
                  id="home-area-chart"
                  data={resolutionTrend}
                  margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    key="home-area-grid"
                    strokeDasharray="3 3"
                    stroke="#e7ecf1"
                    vertical={false}
                  />
                  <XAxis
                    key="home-area-xaxis"
                    dataKey="day"
                    tick={{
                      fontSize: 11,
                      fill: "#9ca3af",
                      fontFamily: "Inter, sans-serif",
                    }}
                    axisLine={{ stroke: "#e7ecf1" }}
                    tickLine={false}
                  />
                  <YAxis
                    key="home-area-yaxis"
                    tick={{
                      fontSize: 11,
                      fill: "#9ca3af",
                      fontFamily: "Inter, sans-serif",
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    key="home-area-tooltip"
                    contentStyle={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      borderRadius: 6,
                      border: "1px solid #e7ecf1",
                    }}
                    formatter={(v: number) => [`${v}h`, "Avg Time"]}
                  />
                  <Area
                    key="home-area-hours"
                    type="monotone"
                    dataKey="hours"
                    stroke="#0074e8"
                    strokeWidth={2}
                    fill="#0074e8"
                    fillOpacity={0.1}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Typology Breakdown */}
          <div className="flex-1 bg-white rounded-[8px] border border-[#e7ecf1] p-[20px] min-w-0">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e] mb-[4px]">
              Cases by Typology
            </p>
            <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mb-[16px]">
              Active investigations
            </p>
            <div className="flex flex-col gap-[10px]">
              {typologyBreakdown.map((item) => {
                const max = Math.max(...typologyBreakdown.map((t) => t.count));
                const pct = (item.count / max) * 100;
                return (
                  <div key={item.name} className="flex items-center gap-[12px]">
                    <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] w-[110px] shrink-0 text-right">
                      {item.name}
                    </p>
                    <div className="flex-1 h-[20px] bg-[#f0f4f8] rounded-[3px] overflow-hidden">
                      <div
                        className="h-full bg-[#0074e8] rounded-[3px] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e] w-[24px] text-right">
                      {item.count}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-[8px] border border-[#e7ecf1] overflow-hidden">
          <div className="px-[20px] py-[14px] border-b border-[#e7ecf1]">
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">
              Recent Activity
            </p>
          </div>
          <div className="divide-y divide-[#e7ecf1]">
            {recentActivity.map((item) => (
              <div
                key={item.id + item.action}
                className="flex items-start gap-[10px] px-[20px] py-[12px] hover:bg-[#f9fafb] transition-colors"
              >
                <ActivityDot type={item.type} />
                <div className="flex-1 min-w-0">
                  <p className="font-['Inter',sans-serif] text-[13px] text-[#25282e]">
                    <span className="font-semibold">{item.subject}</span>
                    {" — "}
                    {item.action}
                  </p>
                  <p className="font-['Inter',sans-serif] text-[11px] text-[#9ca3af] mt-[2px]">
                    {item.id} &middot; {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Summary Bar */}
        <div
          className="rounded-[8px] p-[20px] flex gap-[32px] flex-wrap"
          style={{
            backgroundImage:
              "linear-gradient(165deg, rgb(230, 247, 255) 0%, rgb(251, 240, 255) 100%)",
          }}
        >
          <div className="flex items-center gap-[10px]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <defs>
                <linearGradient id="perfGrad" x1="0" x2="20" y1="0" y2="20">
                  <stop stopColor="#0074E8" />
                  <stop offset="1" stopColor="#A933FB" />
                </linearGradient>
              </defs>
              <circle cx="10" cy="10" r="9" stroke="url(#perfGrad)" strokeWidth="2" />
              <path d="M6 10L9 13L14 7" stroke="url(#perfGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">
              Monthly Performance
            </p>
          </div>
          <div className="flex gap-[32px] flex-wrap">
            {[
              { label: "Cases/Week", value: "10.5", target: "8.0" },
              { label: "SAR Accuracy", value: "96%", target: "90%" },
              { label: "AI Adoption", value: "89%", target: "75%" },
              { label: "Avg Quality Score", value: "4.7/5", target: "4.0" },
            ].map((m) => (
              <div key={m.label} className="flex flex-col">
                <p className="font-['Inter',sans-serif] text-[11px] text-[#656c78] uppercase tracking-[0.5px]">
                  {m.label}
                </p>
                <p className="font-['Inter',sans-serif] font-bold text-[18px] text-[#25282e] leading-[24px]">
                  {m.value}
                </p>
                <p className="font-['Inter',sans-serif] text-[10px] text-[#9ca3af]">
                  Target: {m.target}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* My Queue */}
        <div className="bg-white rounded-[8px] border border-[#e7ecf1] overflow-hidden">
          <div className="flex items-center justify-between px-[20px] py-[14px] border-b border-[#e7ecf1]">
            <div className="flex items-center gap-[8px]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2H14V4H2V2ZM2 6H14V8H2V6ZM2 10H10V12H2V10Z" fill="#0074e8" />
              </svg>
              <p className="font-['Inter',sans-serif] font-semibold text-[14px] text-[#25282e]">
                My Queue
              </p>
              <div className="bg-[#0074e8] rounded-full size-[20px] flex items-center justify-center ml-[2px]">
                <p className="font-['Inter',sans-serif] font-semibold text-[10px] text-white">
                  {queueItems.length}
                </p>
              </div>
            </div>
            {onNavigateToQueue && (
              <button
                onClick={onNavigateToQueue}
                className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#0074e8] bg-transparent border-none cursor-pointer hover:underline"
              >
                View Full Queue
              </button>
            )}
          </div>

          {/* Queue Table Header */}
          <div className="flex items-center px-[20px] py-[10px] bg-[#f8fafc] border-b border-[#e7ecf1]">
            <div className="w-[100px] shrink-0">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Case ID</p>
            </div>
            <div className="flex-[2] min-w-0">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Subject</p>
            </div>
            <div className="flex-[2] min-w-0">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Typology</p>
            </div>
            <div className="w-[80px] shrink-0">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Risk</p>
            </div>
            <div className="w-[50px] shrink-0 text-center">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Det.</p>
            </div>
            <div className="w-[80px] shrink-0 text-right">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Exposure</p>
            </div>
            <div className="w-[40px] shrink-0 text-center">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Age</p>
            </div>
            <div className="w-[90px] shrink-0 text-right">
              <p className="font-['Inter',sans-serif] font-semibold text-[11px] text-[#656c78] uppercase tracking-[0.5px]">Status</p>
            </div>
          </div>

          {/* Queue Rows */}
          <div className="divide-y divide-[#e7ecf1]">
            {queueItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center px-[20px] py-[10px] hover:bg-[#f9fafb] transition-colors cursor-pointer"
                onClick={() => onOpenSubject?.({ id: item.id, name: item.subject })}
              >
                <div className="w-[100px] shrink-0">
                  <p className="font-['Inter',sans-serif] text-[12px] text-[#9ca3af]">{item.id}</p>
                </div>
                <div className="flex-[2] min-w-0">
                  <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-[#25282e] truncate">{item.subject}</p>
                </div>
                <div className="flex-[2] min-w-0">
                  <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78] truncate">{item.typology}</p>
                </div>
                <div className="w-[80px] shrink-0">
                  <RiskBadge risk={item.risk} />
                </div>
                <div className="w-[50px] shrink-0 text-center">
                  <p className="font-['Inter',sans-serif] text-[12px] text-[#25282e]">{item.detections}</p>
                </div>
                <div className="w-[80px] shrink-0 text-right">
                  <p className="font-['Inter',sans-serif] font-semibold text-[12px] text-[#25282e]">{item.amount}</p>
                </div>
                <div className="w-[40px] shrink-0 text-center">
                  <p className="font-['Inter',sans-serif] text-[12px] text-[#656c78]">{item.age}</p>
                </div>
                <div className="w-[90px] shrink-0 flex justify-end">
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}