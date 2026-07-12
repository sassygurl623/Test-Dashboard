import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useState } from "react";
import PageMeta from "../components/common/PageMeta";
import { ArrowDownIcon, ArrowUpIcon, DownloadIcon } from "../icons";
import { useTheme } from "../context/ThemeContext";
import { Modal } from "../components/ui/modal";

const financeKpis = [
  {
    label: "CASH IN",
    value: "Rp128,4B",
    trend: "12,4%",
    direction: "up" as const,
    comparison: "vs Mei 2026",
    icon: "cash-in" as const,
  },
  {
    label: "CASH OUT",
    value: "Rp104,2B",
    trend: "3,7%",
    direction: "down" as const,
    comparison: "vs Mei 2026",
    icon: "cash-out" as const,
  },
  {
    label: "NET CASH FLOW",
    value: "Rp24,2B",
    trend: "28,6%",
    direction: "up" as const,
    comparison: "vs Mei 2026",
    icon: "trend" as const,
  },
];

const budgetActualByCategory = [
  { category: "Logistic & Freight", budget: 150, actual: 132.5, variance: -17.5 },
  { category: "Solar & Fuel", budget: 100, actual: 92.3, variance: -7.7 },
  { category: "Payroll", budget: 90, actual: 85.6, variance: -4.4 },
  { category: "Royalty", budget: 70, actual: 71.8, variance: 1.8 },
  { category: "Contractor", budget: 60, actual: 55.2, variance: -4.8 },
  { category: "Bank & Interest", budget: 50, actual: 48.1, variance: -1.9 },
  { category: "Capex", budget: 80, actual: 64.7, variance: -15.3 },
  { category: "Tax", budget: 30, actual: 32.2, variance: 2.2 },
  { category: "G&A", budget: 20, actual: 18.4, variance: -1.6 },
  { category: "Others", budget: 10, actual: 9.4, variance: -0.6 },
];

const cashOutByCategory = [
  { label: "Logistic & Freight", value: 33.4, percent: 32 },
  { label: "Solar & Fuel", value: 18.8, percent: 18 },
  { label: "Payroll", value: 15.6, percent: 15 },
  { label: "Royalty", value: 12.5, percent: 12 },
  { label: "Contractor", value: 9.4, percent: 9 },
  { label: "Bank & Interest", value: 7.3, percent: 7 },
  { label: "Others", value: 7.2, percent: 7 },
];

const arAgingBuckets = [
  { label: "< 30 hari", value: 65.9, percent: 42 },
  { label: "30-60 hari", value: 43.1, percent: 28 },
  { label: "60-90 hari", value: 23.4, percent: 15 },
  { label: "90-120 hari", value: 12.4, percent: 8 },
  { label: "> 120 hari", value: 12, percent: 7 },
];

const apAgingBuckets = [
  { label: "< 30 hari", value: 32.5, percent: 33 },
  { label: "30-60 hari", value: 26.6, percent: 27 },
  { label: "60-90 hari", value: 16.8, percent: 17 },
  { label: "90-120 hari", value: 11.5, percent: 12 },
  { label: "> 120 hari", value: 11.2, percent: 11 },
];

type AgingBreakdown = {
  under30: number;
  days30to60: number;
  days60to90: number;
  days90to120: number;
  over120: number;
};

type CounterpartyType = "AR" | "AP";

type RankingItem = {
  name: string;
  amount: number;
  type: CounterpartyType;
  aging: AgingBreakdown;
};

const topArCustomers: RankingItem[] = [
  { name: "PT Bumi Bara Lestari", amount: 18.7, type: "AR", aging: { under30: 10.2, days30to60: 4.5, days60to90: 2.2, days90to120: 1.1, over120: 0.7 } },
  { name: "PT Adaro Indonesia", amount: 14.2, type: "AR", aging: { under30: 7, days30to60: 3.4, days60to90: 2, days90to120: 1, over120: 0.8 } },
  { name: "PT Indo Tambangraya", amount: 12.5, type: "AR", aging: { under30: 5.8, days30to60: 3.1, days60to90: 1.8, days90to120: 1, over120: 0.8 } },
  { name: "PT Kideco Jaya Agung", amount: 9.8, type: "AR", aging: { under30: 4.4, days30to60: 2.5, days60to90: 1.4, days90to120: 0.8, over120: 0.7 } },
  { name: "PT Berau Coal Energy", amount: 8.3, type: "AR", aging: { under30: 3.5, days30to60: 2.1, days60to90: 1.3, days90to120: 0.8, over120: 0.6 } },
];

const topApVendors: RankingItem[] = [
  { name: "PT ABC Logistics", amount: 12.4, type: "AP", aging: { under30: 5.1, days30to60: 3, days60to90: 2, days90to120: 1.2, over120: 1.1 } },
  { name: "PT Prima Mining Service", amount: 9.6, type: "AP", aging: { under30: 3.6, days30to60: 2.5, days60to90: 1.6, days90to120: 1, over120: 0.9 } },
  { name: "PT Dieselindo Utama", amount: 8.3, type: "AP", aging: { under30: 3, days30to60: 2.1, days60to90: 1.5, days90to120: 0.9, over120: 0.8 } },
  { name: "PT Bank Mandiri (Interest)", amount: 6.2, type: "AP", aging: { under30: 2, days30to60: 1.7, days60to90: 1.1, days90to120: 0.8, over120: 0.6 } },
  { name: "PT Surya Energi Perkasa", amount: 5.7, type: "AP", aging: { under30: 1.8, days30to60: 1.5, days60to90: 1, days90to120: 0.8, over120: 0.6 } },
];

const donutColors = [
  "#FFB162",
  "#A35139",
  "#2C3B4D",
  "#D9853F",
  "#7F8C8D",
  "#C9C1B1",
  "#667085",
];

const agingColors = ["#FFB162", "#D9853F", "#A35139", "#7F8C8D", "#C9C1B1"];

const formatNumber = (value: number) =>
  value.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function FinanceCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`apc-dashboard-hover-card rounded-2xl border border-gray-200 bg-white shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D] ${className}`}
    >
      {children}
    </section>
  );
}

function FinanceIcon({ type }: { type: (typeof financeKpis)[number]["icon"] }) {
  if (type === "trend") {
    return <ArrowUpIcon className="!size-6 rotate-45 fill-current" />;
  }

  return (
    <DownloadIcon
      className={`size-6 ${type === "cash-out" ? "rotate-180" : ""}`}
    />
  );
}

function ExecutiveKpiCard({ kpi }: { kpi: (typeof financeKpis)[number] }) {
  const positive = kpi.direction === "up";
  const TrendIcon = positive ? ArrowUpIcon : ArrowDownIcon;

  return (
    <FinanceCard className="flex min-h-[220px] flex-col justify-between p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#2C3B4D] dark:text-[#C9C1B1]">
            {kpi.label}
          </p>
          <p className="mt-4 text-[30px] font-bold leading-none text-[#1B2632] dark:text-[#EEE9DF]">
            {kpi.value}
          </p>
        </div>
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
            positive
              ? "bg-success-50 text-success-700 dark:bg-success-900/40 dark:text-success-300"
              : "bg-error-50 text-error-700 dark:bg-error-900/40 dark:text-error-200"
          }`}
        >
          <FinanceIcon type={kpi.icon} />
        </span>
      </div>
      <div>
        <p
          className={`inline-flex items-center gap-1 text-sm font-semibold ${
            positive
              ? "text-success-700 dark:text-success-300"
              : "text-error-700 dark:text-error-200"
          }`}
        >
          <TrendIcon className="size-4" />
          {kpi.trend}
        </p>
        <p className="mt-1 text-xs text-gray-500 dark:text-[#C9C1B1]">
          {kpi.comparison}
        </p>
      </div>
    </FinanceCard>
  );
}

function BudgetAchievementCard({ isDark }: { isDark: boolean }) {
  const options: ApexOptions = {
    chart: {
      type: "radialBar",
      fontFamily: "Segoe UI, Arial, sans-serif",
      sparkline: { enabled: true },
      parentHeightOffset: 0,
    },
    colors: ["#FFB162"],
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        offsetY: 7,
        hollow: { size: "64%" },
        track: {
          background: isDark ? "rgba(238, 233, 223, 0.12)" : "#E4E7EC",
          strokeWidth: "100%",
          margin: 3,
        },
        dataLabels: {
          name: {
            show: true,
            offsetY: 5,
            color: isDark ? "#C9C1B1" : "#667085",
            fontSize: "12px",
            fontWeight: 500,
          },
          value: {
            offsetY: -24,
            color: isDark ? "#EEE9DF" : "#1B2632",
            fontSize: "30px",
            fontWeight: 700,
            formatter: (value) => `${Math.round(value)}%`,
          },
        },
      },
    },
    stroke: { lineCap: "round" },
    labels: ["of budget used"],
  };

  return (
    <FinanceCard className="flex min-h-[220px] flex-col p-5">
      <p className="text-xs font-semibold tracking-wide text-[#2C3B4D] dark:text-[#C9C1B1]">
        BUDGET ACHIEVEMENT
      </p>
      <div className="-mb-7 -mt-2 flex-1 overflow-visible">
        <Chart options={options} series={[78]} type="radialBar" height={170} />
      </div>
      <div className="grid grid-cols-2 gap-3 border-t border-gray-200 pt-3 dark:border-white/[0.12]">
        <div>
          <p className="text-[11px] text-gray-500 dark:text-[#C9C1B1]">Budget Used</p>
          <p className="mt-1 text-sm font-semibold text-[#1B2632] dark:text-[#EEE9DF]">Rp780,6B</p>
        </div>
        <div className="border-l border-gray-200 pl-3 dark:border-white/[0.12]">
          <p className="text-[11px] text-gray-500 dark:text-[#C9C1B1]">Total Budget</p>
          <p className="mt-1 text-sm font-semibold text-[#1B2632] dark:text-[#EEE9DF]">Rp1.000B</p>
        </div>
      </div>
    </FinanceCard>
  );
}

function CardHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="border-b border-gray-200 px-5 py-4 dark:border-white/[0.12] sm:px-6">
      <h2 className="text-sm font-bold text-[#1B2632] dark:text-[#EEE9DF]">{title}</h2>
      <p className="mt-1 text-xs text-gray-500 dark:text-[#C9C1B1]">{subtitle}</p>
    </div>
  );
}

function BudgetActualChart({ isDark }: { isDark: boolean }) {
  const textColor = isDark ? "#C9C1B1" : "#475467";
  const options: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "Segoe UI, Arial, sans-serif",
      parentHeightOffset: 0,
    },
    colors: ["#C9C1B1", "#FFB162", "#7F8C8D"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "70%",
        borderRadius: 2,
        dataLabels: { position: "top" },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -16,
      formatter: (value) => Number(value).toFixed(1),
      style: { fontSize: "9px", fontWeight: 600, colors: [textColor] },
      background: { enabled: false },
    },
    stroke: { show: true, width: 1, colors: ["transparent"] },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontSize: "12px",
      labels: { colors: textColor },
      markers: { size: 5 },
    },
    grid: {
      borderColor: isDark ? "rgba(238,233,223,0.12)" : "#E4E7EC",
      strokeDashArray: 3,
      padding: { top: 30, right: 8, bottom: 30, left: 4 },
    },
    xaxis: {
      categories: budgetActualByCategory.map((item) => item.category),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        rotate: -45,
        rotateAlways: true,
        trim: false,
        style: { colors: Array(10).fill(textColor), fontSize: "10px" },
      },
    },
    yaxis: {
      min: -40,
      max: 180,
      tickAmount: 5,
      title: { text: "Rp B", style: { color: textColor, fontWeight: 500 } },
      labels: { style: { colors: [textColor], fontSize: "10px" } },
    },
    tooltip: {
      theme: isDark ? "dark" : "light",
      y: { formatter: (value) => `Rp ${formatNumber(value)}B` },
    },
  };

  const series = [
    { name: "Budget", data: budgetActualByCategory.map((item) => item.budget) },
    { name: "Actual", data: budgetActualByCategory.map((item) => item.actual) },
    { name: "Variance", data: budgetActualByCategory.map((item) => item.variance) },
  ];

  return (
    <FinanceCard className="min-w-0 overflow-hidden">
      <CardHeader title="BUDGET VS ACTUAL BY CATEGORY (THIS MONTH)" subtitle="Period: Jun 2026" />
      <div className="overflow-x-auto px-3 pb-2 pt-1 custom-scrollbar sm:px-5">
        <div className="min-w-[700px]">
          <Chart options={options} series={series} type="bar" height={360} />
        </div>
      </div>
    </FinanceCard>
  );
}

function DonutChart({
  labels,
  values,
  colors,
  centerLabel,
  isDark,
  height = 220,
}: {
  labels: string[];
  values: number[];
  colors: string[];
  centerLabel: string;
  isDark: boolean;
  height?: number;
}) {
  const options: ApexOptions = {
    chart: { type: "donut", fontFamily: "Segoe UI, Arial, sans-serif" },
    colors,
    labels,
    stroke: { width: 3, colors: [isDark ? "#2C3B4D" : "#FFFFFF"] },
    legend: { show: false },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
          labels: {
            show: true,
            name: {
              show: true,
              offsetY: -8,
              color: isDark ? "#EEE9DF" : "#1B2632",
              fontSize: "20px",
              fontWeight: 700,
            },
            value: {
              show: true,
              offsetY: 6,
              color: isDark ? "#C9C1B1" : "#667085",
              fontSize: "12px",
              fontWeight: 500,
            },
            total: {
              show: true,
              showAlways: true,
              label: centerLabel,
              color: isDark ? "#EEE9DF" : "#1B2632",
              fontSize: "20px",
              fontWeight: 700,
              formatter: () => "Total",
            },
          },
        },
      },
    },
    tooltip: { theme: isDark ? "dark" : "light", y: { formatter: (value) => `Rp ${formatNumber(value)}B` } },
  };

  return <Chart options={options} series={values} type="donut" height={height} />;
}

function CashOutCard({ isDark }: { isDark: boolean }) {
  return (
    <FinanceCard className="min-w-0 overflow-hidden">
      <CardHeader title="CASH OUT BY CATEGORY (THIS MONTH)" subtitle="Total Cash Out: Rp104,2B" />
      <div className="grid items-center gap-2 p-4 sm:grid-cols-[minmax(180px,0.9fr)_minmax(230px,1.1fr)] sm:p-5">
        <div className="mx-auto w-full max-w-[250px]">
          <DonutChart
            labels={cashOutByCategory.map((item) => item.label)}
            values={cashOutByCategory.map((item) => item.value)}
            colors={donutColors}
            centerLabel="Rp104,2B"
            isDark={isDark}
            height={250}
          />
        </div>
        <MetricLegend items={cashOutByCategory} colors={donutColors} />
      </div>
    </FinanceCard>
  );
}

function MetricLegend({
  items,
  colors,
}: {
  items: { label: string; value: number; percent: number }[];
  colors: string[];
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-gray-200 dark:border-white/[0.12]">
      {items.map((item, index) => (
        <div
          key={item.label}
          className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-b border-gray-100 px-3 py-2 text-xs last:border-b-0 dark:border-white/[0.08]"
        >
          <span className="flex min-w-0 items-center gap-2 font-medium text-[#2C3B4D] dark:text-[#EEE9DF]">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: colors[index] }} />
            <span className="truncate" title={item.label}>{item.label}</span>
          </span>
          <span className="font-semibold text-[#1B2632] dark:text-[#EEE9DF]">{formatNumber(item.value)}</span>
          <span className="w-8 text-right text-gray-500 dark:text-[#C9C1B1]">{item.percent}%</span>
        </div>
      ))}
    </div>
  );
}

type AgingItem = { label: string; value: number; percent: number };

function AgingCard({
  title,
  total,
  buckets,
  rankingTitle,
  rankingLabel,
  ranking,
  isDark,
  onSelect,
}: {
  title: string;
  total: string;
  buckets: AgingItem[];
  rankingTitle: string;
  rankingLabel: string;
  ranking: RankingItem[];
  isDark: boolean;
  onSelect: (item: RankingItem) => void;
}) {
  return (
    <FinanceCard className="min-w-0 overflow-hidden">
      <CardHeader title={`${title} (THIS MONTH)`} subtitle={`Total ${title}: ${total}`} />
      <div className="grid gap-4 p-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:p-5">
        <div className="mx-auto w-full max-w-[210px] self-center">
          <DonutChart
            labels={buckets.map((item) => item.label)}
            values={buckets.map((item) => item.value)}
            colors={agingColors}
            centerLabel={total}
            isDark={isDark}
            height={210}
          />
        </div>
        <div className="min-w-0 overflow-hidden rounded-lg border border-gray-200 dark:border-white/[0.12]">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-2 bg-[#EEE9DF] px-3 py-2 text-[11px] font-semibold text-[#1B2632] dark:bg-[#1B2632] dark:text-[#EEE9DF]">
            <span>Aging Bucket</span><span>Rp B</span><span>%</span>
          </div>
          {buckets.map((item, index) => (
            <div key={item.label} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-t border-gray-100 px-3 py-2 text-xs dark:border-white/[0.08]">
              <span className="flex items-center gap-2 text-[#2C3B4D] dark:text-[#EEE9DF]">
                <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: agingColors[index] }} />
                {item.label}
              </span>
              <span className="font-medium text-[#1B2632] dark:text-[#EEE9DF]">{formatNumber(item.value)}</span>
              <span className="w-8 text-right text-gray-500 dark:text-[#C9C1B1]">{item.percent}%</span>
            </div>
          ))}
          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-2 border-t border-gray-300 bg-gray-50 px-3 py-2 text-xs font-bold text-[#1B2632] dark:border-white/[0.18] dark:bg-[#1B2632]/60 dark:text-[#EEE9DF]">
            <span>TOTAL</span><span>{total}</span><span className="w-8 text-right">100%</span>
          </div>
        </div>
        <div className="overflow-x-auto sm:col-span-2 custom-scrollbar">
          <table className="w-full min-w-[430px] border-separate border-spacing-0 overflow-hidden rounded-lg border border-gray-200 text-xs dark:border-white/[0.12]">
            <caption className="bg-[#EEE9DF] px-3 py-2 text-left text-xs font-bold text-[#1B2632] dark:bg-[#1B2632] dark:text-[#EEE9DF]">
              {rankingTitle}
            </caption>
            <thead>
              <tr className="text-left text-gray-500 dark:text-[#C9C1B1]">
                <th className="border-t border-gray-200 px-3 py-2 font-semibold dark:border-white/[0.12]">{rankingLabel}</th>
                <th className="border-t border-gray-200 px-3 py-2 text-right font-semibold dark:border-white/[0.12]">Amount (Rp B)</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((item) => (
                <tr
                  key={item.name}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelect(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(item);
                    }
                  }}
                  className="cursor-pointer text-[#2C3B4D] transition-colors hover:bg-[#FFB162]/15 focus:bg-[#FFB162]/15 focus:outline-hidden dark:text-[#EEE9DF] dark:hover:bg-[#FFB162]/10 dark:focus:bg-[#FFB162]/10"
                >
                  <td className="border-t border-gray-100 px-3 py-2 dark:border-white/[0.08]">{item.name}</td>
                  <td className="border-t border-gray-100 px-3 py-2 text-right font-semibold dark:border-white/[0.08]">{formatNumber(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </FinanceCard>
  );
}

const agingBucketDefinitions = [
  { key: "under30", label: "< 30 hari" },
  { key: "days30to60", label: "30-60 hari" },
  { key: "days60to90", label: "60-90 hari" },
  { key: "days90to120", label: "90-120 hari" },
  { key: "over120", label: "> 120 hari" },
] as const;

function CounterpartyAgingModal({
  item,
  isDark,
  onClose,
}: {
  item: RankingItem | null;
  isDark: boolean;
  onClose: () => void;
}) {
  if (!item) return null;

  const detailBuckets = agingBucketDefinitions.map(({ key, label }) => {
    const value = item.aging[key];
    return {
      label,
      value,
      percent: (value / item.amount) * 100,
    };
  });
  const counterpartyLabel = item.type === "AR" ? "Customer" : "Vendor";
  const dialogTitleId = `${item.type.toLowerCase()}-aging-detail-title`;

  return (
    <Modal
      isOpen
      onClose={onClose}
      showCloseButton={false}
      className="mx-4 max-h-[calc(100vh-32px)] max-w-[860px] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-theme-xl dark:border-white/[0.12] dark:bg-[#1B2632]"
    >
      <div role="dialog" aria-modal="true" aria-labelledby={dialogTitleId}>
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 p-5 dark:border-white/[0.12] sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 id={dialogTitleId} className="text-xl font-bold text-[#1B2632] dark:text-[#EEE9DF]">
                {item.type} Aging Detail
              </h2>
              <span className="rounded-full bg-[#FFB162]/25 px-2.5 py-1 text-xs font-bold text-[#A35139] dark:bg-[#FFB162]/20 dark:text-[#FFB162]">
                {item.type}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-[#C9C1B1]">
              {counterpartyLabel}: <span className="font-semibold text-[#1B2632] dark:text-[#EEE9DF]">{item.name}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close aging detail"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[#1B2632] transition-colors hover:bg-gray-200 focus:outline-hidden focus:ring-3 focus:ring-[#FFB162]/35 dark:bg-[#2C3B4D] dark:text-[#EEE9DF] dark:hover:bg-[#3A4B60]"
          >
            <svg className="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="grid gap-5 p-5 md:grid-cols-[280px_minmax(0,1fr)] sm:p-6">
          <div className="rounded-xl border border-gray-200 bg-[#EEE9DF]/50 p-4 dark:border-white/[0.12] dark:bg-[#2C3B4D]">
            <p className="text-xs font-semibold uppercase text-gray-500 dark:text-[#C9C1B1]">Total Outstanding</p>
            <p className="mt-2 text-2xl font-bold text-[#1B2632] dark:text-[#EEE9DF]">Rp{formatNumber(item.amount)}B</p>
            <div className="mt-2">
              <DonutChart
                labels={detailBuckets.map((bucket) => bucket.label)}
                values={detailBuckets.map((bucket) => bucket.value)}
                colors={agingColors}
                centerLabel={`Rp${formatNumber(item.amount)}B`}
                isDark={isDark}
                height={235}
              />
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 dark:border-white/[0.12]">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 bg-[#EEE9DF] px-4 py-3 text-xs font-semibold text-[#1B2632] dark:bg-[#2C3B4D] dark:text-[#EEE9DF]">
              <span>Aging Bucket</span><span>Amount (Rp B)</span><span>%</span>
            </div>
            {detailBuckets.map((bucket, index) => (
              <div key={bucket.label} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 border-t border-gray-100 px-4 py-3 text-sm dark:border-white/[0.08]">
                <span className="flex items-center gap-2 text-[#2C3B4D] dark:text-[#EEE9DF]">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: agingColors[index] }} />
                  {bucket.label}
                </span>
                <span className="font-semibold text-[#1B2632] dark:text-[#EEE9DF]">{formatNumber(bucket.value)}</span>
                <span className="w-12 text-right text-gray-500 dark:text-[#C9C1B1]">{bucket.percent.toFixed(1)}%</span>
              </div>
            ))}
            <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-t border-gray-300 bg-[#FFB162]/15 px-4 py-3 text-sm font-bold text-[#1B2632] dark:border-white/[0.18] dark:bg-[#FFB162]/10 dark:text-[#EEE9DF]">
              <span>TOTAL</span><span>Rp{formatNumber(item.amount)}B</span><span className="w-12 text-right">100%</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function PeriodSelector() {
  return (
    <button
      type="button"
      className="inline-flex h-11 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 text-sm font-semibold text-[#1B2632] shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D] dark:text-[#EEE9DF]"
      aria-label="Selected finance period: Jun 2026"
    >
      <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M5 2.5v3M15 2.5v3M3 7.5h14M4.5 4h11A1.5 1.5 0 0 1 17 5.5v10A1.5 1.5 0 0 1 15.5 17h-11A1.5 1.5 0 0 1 3 15.5v-10A1.5 1.5 0 0 1 4.5 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      Jun 2026
      <svg className="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}

export default function FinanceDashboard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [selectedCounterparty, setSelectedCounterparty] = useState<RankingItem | null>(null);

  return (
    <>
      <PageMeta
        title="Finance Dashboard | APC Executive Dashboard"
        description="Executive financial overview of cash flow, budget performance, and financial position."
      />

      <div className="space-y-5 md:space-y-6">
        <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-[#A35139]">PT Apabila Prima Coal</p>
            <h1 className="mt-1 text-2xl font-bold text-[#1B2632] dark:text-[#EEE9DF] sm:text-3xl">Finance Dashboard</h1>
            <p className="mt-2 text-sm text-[#2C3B4D] dark:text-[#C9C1B1]">Executive financial overview of cash flow, budget performance, and financial position.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 xl:justify-end">
            <PeriodSelector />
            <div className="min-w-[155px]">
              <p className="text-xs font-medium text-gray-500 dark:text-[#C9C1B1]">Pembaruan terakhir</p>
              <p className="mt-0.5 text-sm font-semibold text-[#1B2632] dark:text-[#EEE9DF]">12 Jul 2026, 00.00</p>
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FFB162] px-5 text-sm font-semibold text-[#1B2632] shadow-theme-xs transition duration-200 ease-out hover:bg-[#f5a24d] hover:shadow-theme-md active:translate-y-px active:shadow-none focus:outline-hidden focus:ring-3 focus:ring-[#FFB162]/35"
            >
              <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.25 6.25V2.5H12.5M15.18 8.44A5.83 5.83 0 0 0 4.2 6.5M3.75 13.75v3.75H7.5M4.82 11.56A5.83 5.83 0 0 0 15.8 13.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Muat ulang data
            </button>
          </div>
        </header>

        <div className="finance-kpi-grid">
          {financeKpis.map((kpi) => <ExecutiveKpiCard key={kpi.label} kpi={kpi} />)}
          <BudgetAchievementCard isDark={isDark} />
        </div>

        <div className="finance-analysis-grid">
          <BudgetActualChart isDark={isDark} />
          <CashOutCard isDark={isDark} />
        </div>

        <div className="finance-aging-grid">
          <AgingCard title="AR AGING" total="Rp156,8B" buckets={arAgingBuckets} rankingTitle="TOP 5 AR" rankingLabel="Customer" ranking={topArCustomers} isDark={isDark} onSelect={setSelectedCounterparty} />
          <AgingCard title="AP AGING" total="Rp98,6B" buckets={apAgingBuckets} rankingTitle="TOP 5 AP" rankingLabel="Vendor" ranking={topApVendors} isDark={isDark} onSelect={setSelectedCounterparty} />
        </div>
      </div>

      <CounterpartyAgingModal
        item={selectedCounterparty}
        isDark={isDark}
        onClose={() => setSelectedCounterparty(null)}
      />
    </>
  );
}
