import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import PageMeta from "../components/common/PageMeta";
import Badge from "../components/ui/badge/Badge";
import {
  AlertIcon,
  BoxIconLine,
  CalenderIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  CloseLineIcon,
  DocsIcon,
  FileIcon,
  GridIcon,
  PaperPlaneIcon,
  TableIcon,
  TimeIcon,
  UserIcon,
} from "../icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";

type SectionKey = "trading-operations" | "finance";

type SectionRow = {
  primary: string;
  secondary: string;
  value: string;
  status: "Available" | "Pending" | "In Transit" | "Closed" | "Review";
};

type ShipmentStatus = "DELAY" | "LOADING" | "CLOSED";

type ShipmentRow = {
  shipmentId: string;
  asset: string;
  salesType: string;
  buyer: string;
  pol: string;
  pod: string;
  planMt: string;
  loadedMt: string;
  dischargedMt: string;
  loadPercent: string;
  dischargePercent: string;
  status: ShipmentStatus;
  docsBongkar: string;
  remark: string;
  laycanStart?: string;
  laycanEnd?: string;
  sourceCargo?: string;
  tbBg?: string;
  startLoading?: string;
  completedLoading?: string;
  blDate?: string;
  etdSailing?: string;
  startDischarge?: string;
  completeDischarge?: string;
};

const DASHBOARD_REFRESH_EVENT = "apc:refresh-dashboard-data";

const financeContent = {
  title: "Finance",
  description: "Dummy trading finance snapshot for receivables and margins.",
  metrics: [
    { label: "Open Receivables", value: "$12.4M" },
    { label: "Gross Margin", value: "14.8%" },
    { label: "Cash Cycle", value: "37 days" },
  ],
  columns: ["Account", "Period", "Amount", "Status"] as [
    string,
    string,
    string,
    string
  ],
  rows: [
    {
      primary: "Buyer Receivables",
      secondary: "July 2026",
      value: "$7.8M",
      status: "Pending",
    },
    {
      primary: "Freight Accruals",
      secondary: "Q3 2026",
      value: "$1.6M",
      status: "Review",
    },
    {
      primary: "Settled Invoices",
      secondary: "June 2026",
      value: "$9.3M",
      status: "Closed",
    },
  ] satisfies SectionRow[],
};

const statusColor = {
  Available: "success",
  Pending: "warning",
  "In Transit": "primary",
  Closed: "success",
  Review: "warning",
} as const;

const kpiRowOne = [
  {
    title: "Total Shipment",
    value: "3",
    unit: "shipments",
    icon: <PaperPlaneIcon />,
    tone: "blue",
  },
  { title: "Open", value: "2", unit: "shipments", icon: <FileIcon />, tone: "blue" },
  {
    title: "Closed",
    value: "1",
    unit: "shipment",
    icon: <CheckCircleIcon />,
    tone: "green",
  },
  { title: "Delay", value: "1", unit: "shipment", icon: <TimeIcon />, tone: "red" },
  {
    title: "Planned MT",
    value: "65.700",
    unit: "MT",
    icon: <DocsIcon />,
    tone: "blue",
  },
  {
    title: "Loaded MT",
    value: "41.700",
    unit: "MT",
    icon: <BoxIconLine />,
    tone: "blue",
  },
  {
    title: "Discharged MT",
    value: "8.200",
    unit: "MT",
    icon: <PaperPlaneIcon />,
    tone: "purple",
  },
];

const kpiRowTwo = [
  {
    title: "Loading Completion",
    value: "63,5%",
    unit: "",
    icon: <TableIcon />,
    tone: "green",
  },
  {
    title: "Discharge Completion",
    value: "12,5%",
    unit: "",
    icon: <DocsIcon />,
    tone: "amber",
  },
  {
    title: "Loaded Not Discharged",
    value: "33.500",
    unit: "MT",
    icon: <DocsIcon />,
    tone: "amber",
  },
  {
    title: "Open Not Closed",
    value: "2",
    unit: "shipments",
    icon: <AlertIcon />,
    tone: "amber",
  },
  {
    title: "Export Loaded",
    value: "26.000",
    unit: "MT",
    icon: <GridIcon />,
    tone: "blue",
  },
  {
    title: "Domestic Loaded",
    value: "7.500",
    unit: "MT",
    icon: <TableIcon />,
    tone: "amber",
  },
  {
    title: "Transship Loaded MT",
    value: "8.200",
    unit: "MT",
    icon: <PaperPlaneIcon />,
    tone: "purple",
  },
];

const salesTypeRows = [
  ["DOMESTIK", "1", "1", "0", "7.500", "0"],
  ["EKSPOR", "1", "1", "0", "26.000", "0"],
  ["TRANSSHIPMENT", "1", "0", "1", "8.200", "8.200"],
  ["Total", "3", "2", "1", "41.700", "8.200"],
];

const assetTypeRows = [
  ["Tongkang", "2", "1", "1", "15.700", "15.700", "8.200"],
  ["Vessel", "1", "1", "0", "50.000", "26.000", "0"],
  ["Mother Vessel", "0", "0", "0", "0", "0", "0"],
  ["Total", "3", "2", "1", "65.700", "41.700", "8.200"],
];

const statusRows = [
  ["WAIT LOADING", "0", "bg-[#FFB162]"],
  ["LOADING", "1", "bg-[#FFB162]"],
  ["LOADING DONE", "0", "bg-[#C9C1B1]"],
  ["SAILING", "0", "bg-[#2563eb]"],
  ["WAIT DISCHARGE", "1", "bg-[#2563eb]"],
  ["DISCHARGING", "0", "bg-[#64748b]"],
  ["CLOSED", "1", "bg-[#16a34a]"],
  ["DELAY START", "0", "bg-[#dc2626]"],
];

const financeQuickRead = [
  {
    metric: "2",
    label: "Open shipment belum closed",
    description: "Shipment masih butuh follow-up ops/finance.",
    icon: <CalenderIcon />,
    tone: "blue",
  },
  {
    metric: "33.500 MT",
    label: "Loaded belum bongkar (MT)",
    description: "Tonase sudah loading tetapi belum tercatat discharged.",
    icon: <DocsIcon />,
    tone: "amber",
  },
  {
    metric: "26.000 MT",
    label: "Export loaded MT",
    description: "Exposure shipment ekspor.",
    icon: <GridIcon />,
    tone: "blue",
  },
  {
    metric: "7.500 MT",
    label: "Domestic loaded MT",
    description: "Exposure penjualan domestik.",
    icon: <TableIcon />,
    tone: "amber",
  },
  {
    metric: "1",
    label: "Delay shipment",
    description: "Shipment yang butuh eskalasi.",
    icon: <TimeIcon />,
    tone: "red",
  },
  {
    metric: "2",
    label: "Docs loading complete",
    description: "Dokumen loading siap untuk proses berikutnya.",
    icon: <FileIcon />,
    tone: "green",
  },
  {
    metric: "1",
    label: "Docs discharge complete",
    description: "Dokumen bongkar siap untuk finance/closing.",
    icon: <DocsIcon />,
    tone: "purple",
  },
];

const shipmentRows: ShipmentRow[] = [
  {
    shipmentId: "SHP-2026-001",
    asset: "Tongkang",
    salesType: "DOMESTIK",
    buyer: "ANTAM",
    pol: "JETTY TIA BUNATI - KALSEL",
    pod: "PLTU ANTAM POMALAA",
    planMt: "7.500",
    loadedMt: "7.500",
    dischargedMt: "0",
    loadPercent: "100,0%",
    dischargePercent: "0,0%",
    status: "DELAY",
    docsBongkar: "PARTIAL",
    remark: "Contoh: loading selesai, menunggu bongkar",
    laycanStart: "28 Sep 2025",
    laycanEnd: "11 Okt 2025",
    sourceCargo: "BPAC",
    tbBg: "TB. PERKASA 13 / BG. PSPM 13",
    startLoading: "26 Sep 2025 08:00",
    completedLoading: "28 Sep 2025 09:15",
    blDate: "30 Sep 2025 10:00",
    etdSailing: "06 Okt 2025 14:30",
    startDischarge: "11 Okt 2025 07:00",
  },
  {
    shipmentId: "SHP-2026-002",
    asset: "Vessel",
    salesType: "EKSPOR",
    buyer: "GLENCORE",
    pol: "TANJUNG KAMPEH - SUMSEL",
    pod: "CHINA",
    planMt: "50.000",
    loadedMt: "26.000",
    dischargedMt: "0",
    loadPercent: "52,0%",
    dischargePercent: "0,0%",
    status: "LOADING",
    docsBongkar: "NOT RECEIVED",
    remark: "Contoh: proses loading",
    laycanStart: "—",
    laycanEnd: "—",
    sourceCargo: "—",
    tbBg: "—",
    startLoading: "—",
    completedLoading: "—",
    blDate: "—",
    etdSailing: "—",
    startDischarge: "—",
    completeDischarge: "—",
  },
  {
    shipmentId: "SHP-2026-003",
    asset: "Tongkang",
    salesType: "TRANSSHIPMENT",
    buyer: "TSS / GLENCORE",
    pol: "JETTY CITRA - KALSEL",
    pod: "BUNATI AT MV",
    planMt: "8.200",
    loadedMt: "8.200",
    dischargedMt: "8.200",
    loadPercent: "100,0%",
    dischargePercent: "100,0%",
    status: "CLOSED",
    docsBongkar: "COMPLETE",
    remark: "Contoh: closed",
    laycanStart: "—",
    laycanEnd: "—",
    sourceCargo: "—",
    tbBg: "—",
    startLoading: "—",
    completedLoading: "—",
    blDate: "—",
    etdSailing: "—",
    startDischarge: "—",
    completeDischarge: "—",
  },
];

function loadTradingOperationsData() {
  return {
    kpiRowOne: [...kpiRowOne],
    kpiRowTwo: [...kpiRowTwo],
    salesTypeRows: salesTypeRows.map((row) => [...row]),
    assetTypeRows: assetTypeRows.map((row) => [...row]),
    statusRows: statusRows.map((row) => [...row]),
    financeQuickRead: [...financeQuickRead],
    shipmentRows: shipmentRows.map((row) => ({ ...row })),
    charts: {
      loadedMtBySalesType: {
        categories: ["DOMESTIK", "EKSPOR", "TRANSSHIPMENT"],
        series: [7500, 26000, 8200],
      },
      plannedMtByAssetType: {
        categories: ["Tongkang", "Vessel", "Mother Vessel"],
        series: [15700, 50000, 0],
      },
    },
  };
}

const toneClasses: Record<string, string> = {
  blue: "bg-[#dbeafe] text-[#1d4ed8] dark:bg-[#1B2632] dark:text-[#FFB162]",
  green: "bg-[#dcfce7] text-[#15803d] dark:bg-[#1B2632] dark:text-[#86efac]",
  amber: "bg-[#fff1df] text-[#d9853f] dark:bg-[#1B2632] dark:text-[#FFB162]",
  red: "bg-[#fee2e2] text-[#dc2626] dark:bg-[#1B2632] dark:text-[#FFB162]",
  purple: "bg-[#ede9fe] text-[#6d28d9] dark:bg-[#1B2632] dark:text-[#C9C1B1]",
};

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D] ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="rounded-t-xl bg-[#1B2632] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white dark:bg-[#111A24]">
      {title}
    </div>
  );
}

function KpiStrip({ items }: { items: typeof kpiRowOne }) {
  return (
    <Card className="overflow-hidden">
      <div className="trading-kpi-grid">
        {items.map((item) => (
          <div
            key={item.title}
            className="apc-dashboard-hover-card flex min-w-0 items-center gap-3 px-4 py-4"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                toneClasses[item.tone]
              }`}
            >
              <span className="size-5">{item.icon}</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
                {item.title}
              </p>
              <p className="mt-1 text-xl font-semibold leading-none text-[#1B2632] dark:text-[#EEE9DF]">
                {item.value}
              </p>
              {item.unit && (
                <p className="mt-1 text-xs font-semibold text-[#2C3B4D] dark:text-[#C9C1B1]">
                  {item.unit}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function SummaryTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: string[];
  rows: string[][];
}) {
  return (
    <Card className="overflow-hidden">
      <SectionHeader title={title} />
      <div className="overflow-x-auto">
        <Table className="min-w-[560px]">
          <TableHeader className="border-b border-gray-200 dark:border-white/[0.12]">
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column}
                  isHeader
                  className="px-4 py-2 text-left text-xs font-semibold text-[#1B2632] dark:text-[#EEE9DF]"
                >
                  {column}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200 dark:divide-white/[0.12]">
            {rows.map((row) => {
              const isTotal = row[0] === "Total";
              return (
                <TableRow key={row.join("-")}>
                  {row.map((cell, index) => (
                    <TableCell
                      key={`${cell}-${index}`}
                      className={`px-4 py-2.5 text-xs ${
                        isTotal
                          ? "font-bold text-[#1B2632] dark:text-[#EEE9DF]"
                          : "font-medium text-[#2C3B4D] dark:text-[#C9C1B1]"
                      } ${index === 0 ? "text-left" : "text-center"}`}
                    >
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}

function parseMt(value: string) {
  return Number(value.replace(/\./g, "").replace(",", ".")) || 0;
}

function calculatePercent(numerator: string, denominator: string) {
  const denominatorValue = parseMt(denominator);
  if (!denominatorValue) return 0;

  return Math.min(100, Math.max(0, (parseMt(numerator) / denominatorValue) * 100));
}

function percentLabel(value: number) {
  return `${value.toLocaleString("id-ID", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  })}%`;
}

function getShipmentStatusClass(status: ShipmentStatus) {
  if (status === "DELAY") return "bg-[#fee2e2] text-[#dc2626]";
  if (status === "LOADING") return "bg-[#fff1df] text-[#d9853f]";
  return "bg-[#dcfce7] text-[#15803d]";
}

function stopRowClick(event: MouseEvent<HTMLTableRowElement>) {
  const target = event.target as HTMLElement;
  return Boolean(
    target.closest("button,a,input,select,textarea,[data-stop-shipment-row-click]")
  );
}

function ModalSection({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white p-3 dark:border-white/[0.12] dark:bg-[#2C3B4D] ${className}`}
    >
      <h3 className="text-sm font-bold uppercase tracking-wide text-[#1B2632] dark:text-[#EEE9DF]">
        {title}
      </h3>
      {children}
    </div>
  );
}

function DetailIcon({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "amber" | "green" | "purple" | "muted";
}) {
  const toneClass =
    tone === "amber"
      ? "bg-[#fff1df] text-[#d9853f] dark:bg-[#1B2632] dark:text-[#FFB162]"
      : tone === "green"
      ? "bg-[#dcfce7] text-[#15803d] dark:bg-[#1B2632] dark:text-[#86efac]"
      : tone === "purple"
      ? "bg-[#ede9fe] text-[#6d28d9] dark:bg-[#1B2632] dark:text-[#C9C1B1]"
      : tone === "muted"
      ? "bg-gray-100 text-gray-500 dark:bg-[#1B2632] dark:text-[#C9C1B1]"
      : "bg-[#dbeafe] text-[#1d4ed8] dark:bg-[#1B2632] dark:text-[#FFB162]";

  return (
    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${toneClass}`}>
      <span className="size-4">{children}</span>
    </span>
  );
}

function ProgressDonut({
  title,
  label,
  percent,
  color,
}: {
  title: string;
  label: string;
  percent: number;
  color: string;
}) {
  const remaining = Math.max(0, 100 - percent);
  const options: ApexOptions = {
    chart: {
      type: "donut",
      toolbar: { show: false },
      fontFamily: "Segoe UI, Arial, sans-serif",
      sparkline: { enabled: true },
    },
    colors: [color, "#D1D5DB"],
    dataLabels: { enabled: false },
    legend: { show: false },
    stroke: { width: 0 },
    tooltip: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
        },
      },
    },
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-gray-200 p-3 dark:border-white/[0.12]">
      <p className="text-xs font-bold uppercase text-[#1B2632] dark:text-[#EEE9DF]">
        {title}
      </p>
      <div className="mt-3 grid min-w-0 items-center gap-3 sm:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]">
        <div className="relative mx-auto h-[128px] w-[128px]">
          <Chart options={options} series={[percent, remaining]} type="donut" height={128} />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-xl font-bold text-[#1B2632] dark:text-[#EEE9DF]">
              {Math.round(percent)}%
            </p>
            <p className="text-xs font-semibold text-[#2C3B4D] dark:text-[#C9C1B1]">
              {label}
            </p>
          </div>
        </div>
        <div className="min-w-0 space-y-3 text-xs">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <span className="inline-flex min-w-0 items-center gap-2 font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
              <span className="min-w-0 truncate">{label}</span>
            </span>
            <span className="shrink-0 font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
              {percentLabel(percent)}
            </span>
          </div>
          <div className="flex min-w-0 items-center justify-between gap-2">
            <span className="inline-flex min-w-0 items-center gap-2 font-semibold text-[#2C3B4D] dark:text-[#C9C1B1]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D1D5DB]" />
              <span className="min-w-0 truncate">Remaining</span>
            </span>
            <span className="shrink-0 font-semibold text-[#2C3B4D] dark:text-[#C9C1B1]">
              {percentLabel(remaining)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShipmentDetailModal({
  shipment,
  onClose,
}: {
  shipment: ShipmentRow | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shipment) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [shipment, onClose]);

  if (!shipment) return null;

  const routeItems = [
    { label: "POL", value: shipment.pol, icon: <PaperPlaneIcon /> },
    { label: "POD", value: shipment.pod, icon: <PaperPlaneIcon /> },
    { label: "Laycan Start", value: shipment.laycanStart || "—", icon: <CalenderIcon /> },
    { label: "Laycan End", value: shipment.laycanEnd || "—", icon: <CalenderIcon /> },
    { label: "Source Cargo", value: shipment.sourceCargo || "—", icon: <BoxIconLine /> },
    { label: "TB/BG", value: shipment.tbBg || "—", icon: <PaperPlaneIcon /> },
  ];

  const timeline = [
    { label: "Start Loading", value: shipment.startLoading || "—", icon: <TableIcon /> },
    { label: "Completed Loading", value: shipment.completedLoading || "—", icon: <CheckCircleIcon /> },
    { label: "BL Date", value: shipment.blDate || "—", icon: <DocsIcon /> },
    { label: "ETD / Sailing", value: shipment.etdSailing || "—", icon: <PaperPlaneIcon /> },
    { label: "Start Discharge", value: shipment.startDischarge || "—", icon: <BoxIconLine /> },
    { label: "Complete Discharge", value: shipment.completeDischarge || "—", icon: <CheckCircleIcon /> },
  ];
  const currentStageIndex =
    shipment.status === "CLOSED" ? 5 : shipment.status === "DELAY" ? 3 : 1;
  const loadPercent = calculatePercent(shipment.loadedMt, shipment.planMt);
  const dischargePercent = calculatePercent(shipment.dischargedMt, shipment.loadedMt);

  return (
    <div
      className="fixed inset-0 z-99999 flex items-center justify-center bg-[#0B1220]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shipment-detail-title"
        tabIndex={-1}
        className="max-h-[calc(100vh-32px)] w-full max-w-[1180px] overflow-y-auto rounded-xl border border-gray-200 bg-white p-4 shadow-theme-xl outline-none dark:border-white/[0.12] dark:bg-[#1B2632]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2
            id="shipment-detail-title"
            className="text-xl font-bold text-[#1B2632] dark:text-[#EEE9DF]"
          >
            Shipment Detail
          </h2>
          <button
            type="button"
            aria-label="Close shipment detail"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[#1B2632] transition hover:bg-gray-200 dark:bg-[#2C3B4D] dark:text-[#EEE9DF] dark:hover:bg-[#111A24]"
          >
            <CloseLineIcon className="size-5" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 dark:divide-white/[0.12] dark:border-white/[0.12] md:grid-cols-5 md:divide-x md:divide-y-0">
          {[
            { label: "Shipment ID", value: shipment.shipmentId },
            {
              label: "Status",
              value: (
                <span
                  className={`inline-flex rounded-full px-5 py-1.5 text-sm font-bold ${getShipmentStatusClass(
                    shipment.status
                  )}`}
                >
                  {shipment.status}
                </span>
              ),
            },
            {
              label: "Asset Type",
              value: (
                <span className="inline-flex items-center gap-3">
                  <DetailIcon>
                    <PaperPlaneIcon />
                  </DetailIcon>
                  {shipment.asset}
                </span>
              ),
            },
            {
              label: "Sales Type",
              value: (
                <span className="inline-flex items-center gap-3">
                  <DetailIcon tone="amber">
                    <TableIcon />
                  </DetailIcon>
                  {shipment.salesType}
                </span>
              ),
            },
            {
              label: "Buyer",
              value: (
                <span className="inline-flex items-center gap-3">
                  <DetailIcon>
                    <UserIcon />
                  </DetailIcon>
                  {shipment.buyer}
                </span>
              ),
            },
          ].map((item) => (
            <div key={item.label} className="px-3 py-2.5">
              <p className="text-xs font-bold text-[#1B2632] dark:text-[#C9C1B1]">
                {item.label}
              </p>
              <div className="mt-1.5 text-base font-bold text-[#1B2632] dark:text-[#EEE9DF]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.38fr)_minmax(0,1fr)]">
          <ModalSection title="Ringkasan Utama">
            <div className="mt-3 grid grid-cols-1 divide-y divide-gray-200 dark:divide-white/[0.12] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {[
                { label: "Plan MT", value: shipment.planMt, unit: "MT", icon: <DocsIcon />, tone: "blue" as const },
                { label: "Loaded MT", value: shipment.loadedMt, unit: "MT", icon: <PaperPlaneIcon />, tone: "green" as const },
                { label: "Discharged MT", value: shipment.dischargedMt, unit: "MT", icon: <TableIcon />, tone: "amber" as const },
                { label: "Docs Bongkar", value: shipment.docsBongkar, unit: "", icon: <DocsIcon />, tone: "purple" as const },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex min-h-[150px] flex-col items-center justify-center px-4 py-4 text-center first:pl-0 last:pr-0 sm:min-h-[160px]"
                >
                  <div className="flex flex-col items-center">
                    <DetailIcon tone={item.tone}>{item.icon}</DetailIcon>
                    <p className="mt-2 text-sm font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-3 text-[34px] font-bold leading-none text-[#1B2632] dark:text-[#EEE9DF]">
                    {item.value}
                  </p>
                  {item.unit && (
                    <p className="mt-1 text-[13px] font-semibold text-[#2C3B4D] dark:text-[#C9C1B1]">
                      {item.unit}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </ModalSection>

          <ModalSection title="Rute & Jadwal">
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {routeItems.map((item) => (
                <div
                  key={item.label}
                  className="flex min-w-0 gap-2 rounded-lg bg-[#EEE9DF]/50 p-2.5 dark:bg-[#1B2632]"
                >
                  <span className="mt-1 shrink-0 text-[#1B2632] dark:text-[#FFB162]">
                    <span className="size-4">{item.icon}</span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#2C3B4D] dark:text-[#C9C1B1]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-bold leading-tight text-[#1B2632] dark:text-[#EEE9DF]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ModalSection>
        </div>

        <ModalSection title="Timeline Status" className="mt-3">
          <div className="mt-3 overflow-x-auto pb-1">
            <div className="grid min-w-[760px] grid-cols-6">
              {timeline.map((stage, index) => {
                const isCompleted =
                  shipment.status === "CLOSED" ? index <= currentStageIndex : index < currentStageIndex;
                const isCurrent = shipment.status !== "CLOSED" && index === currentStageIndex;
                const stageColor = isCurrent
                  ? "bg-[#1d4ed8] text-white"
                  : isCompleted
                  ? "bg-[#FFB162] text-white"
                  : "bg-gray-300 text-white dark:bg-[#C9C1B1]/50";
                const lineColor = index < currentStageIndex ? "bg-[#FFB162]" : "bg-gray-300 dark:bg-[#C9C1B1]/50";

                return (
                  <div key={stage.label} className="relative text-center">
                    {index < timeline.length - 1 && (
                      <span
                        className={`absolute left-1/2 right-[-50%] top-4 h-0.5 ${lineColor}`}
                      />
                    )}
                    <div className="relative z-1 mx-auto flex h-8 w-8 items-center justify-center rounded-full shadow-theme-sm">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full ${stageColor}`}>
                        <span className="size-4">{stage.icon}</span>
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-bold uppercase text-[#1B2632] dark:text-[#EEE9DF]">
                      {stage.label}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#2C3B4D] dark:text-[#C9C1B1]">
                      {stage.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </ModalSection>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
          <ModalSection title="Persentase Progress">
            <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-2">
              <ProgressDonut
                title="% Load"
                label="Loaded"
                percent={loadPercent}
                color="#1d4ed8"
              />
              <ProgressDonut
                title="% Discharge"
                label="Discharged"
                percent={dischargePercent}
                color="#FFB162"
              />
            </div>
          </ModalSection>

          <ModalSection title="Remark">
            <p className="mt-4 text-sm font-medium leading-6 text-[#1B2632] dark:text-[#EEE9DF]">
              {shipment.remark}
            </p>
          </ModalSection>
        </div>
      </div>
    </div>
  );
}

function TradingOperationsDashboard() {
  const [tradingData, setTradingData] = useState(loadTradingOperationsData);
  const [selectedShipment, setSelectedShipment] = useState<ShipmentRow | null>(null);
  const {
    kpiRowOne: currentKpiRowOne,
    kpiRowTwo: currentKpiRowTwo,
    salesTypeRows: currentSalesTypeRows,
    assetTypeRows: currentAssetTypeRows,
    statusRows: currentStatusRows,
    financeQuickRead: currentFinanceQuickRead,
    shipmentRows: currentShipmentRows,
    charts,
  } = tradingData;

  useEffect(() => {
    const handleDashboardRefresh = (event: Event) => {
      const refreshEvent = event as CustomEvent<{
        tasks?: Promise<unknown>[];
      }>;
      const refreshTask = Promise.resolve().then(() => {
        const nextData = loadTradingOperationsData();
        setTradingData(nextData);
        setSelectedShipment((currentShipment) => {
          if (!currentShipment) return null;
          return (
            nextData.shipmentRows.find(
              (shipment) => shipment.shipmentId === currentShipment.shipmentId
            ) ?? null
          );
        });
      });

      refreshEvent.detail?.tasks?.push(refreshTask);
    };

    window.addEventListener(DASHBOARD_REFRESH_EVENT, handleDashboardRefresh);

    return () => {
      window.removeEventListener(DASHBOARD_REFRESH_EVENT, handleDashboardRefresh);
    };
  }, []);

  const closeShipmentModal = () => {
    setSelectedShipment(null);
  };

  const openShipmentModal = (shipment: ShipmentRow) => {
    setSelectedShipment(shipment);
  };

  const handleShipmentRowClick = (
    event: MouseEvent<HTMLTableRowElement>,
    shipment: ShipmentRow
  ) => {
    if (stopRowClick(event)) return;
    openShipmentModal(shipment);
  };

  const handleShipmentRowKeyDown = (
    event: KeyboardEvent<HTMLTableRowElement>,
    shipment: ShipmentRow
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openShipmentModal(shipment);
    }
  };

  const chartBase: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "Segoe UI, Arial, sans-serif",
    },
    colors: ["#1B2632"],
    plotOptions: {
      bar: {
        borderRadius: 3,
        columnWidth: "36%",
        dataLabels: {
          position: "top",
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (value) => `${Number(value).toLocaleString("id-ID")}`,
      style: {
        colors: ["#FFB162"],
        fontSize: "12px",
        fontWeight: 600,
      },
      offsetY: -20,
    },
    grid: {
      borderColor: "#D8D0C2",
      strokeDashArray: 3,
      padding: {
        top: 20,
      },
    },
    xaxis: {
      labels: {
        style: { colors: "#1B2632" },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#2C3B4D" },
        formatter: (value) => `${Number(value).toLocaleString("id-ID")}`,
      },
    },
    tooltip: {
      theme: "light",
    },
  };

  return (
    <>
      <PageMeta
        title="Trading Operations | APC Executive Dashboard"
        description="Dashboard Monitoring Shipment for APC Executive Dashboard."
      />
      <div className="w-full max-w-none space-y-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#A35139]">
              Trading Operations
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
              Dashboard Monitoring Shipment
            </h1>
            <p className="mt-2 text-sm text-[#2C3B4D] dark:text-[#C9C1B1]">
              Operational overview of sales, shipments, and inventory position.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button className="inline-flex h-11 items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-[#1B2632] shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D] dark:text-[#EEE9DF]">
              <CalenderIcon className="size-5 text-[#1B2632] dark:text-[#FFB162]" />
              May 2025
              <ChevronDownIcon className="size-4" />
            </button>
            <p className="text-xs font-medium text-[#2C3B4D] dark:text-[#C9C1B1]">
              Last updated: 26 May 2025 15:30
            </p>
            <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-[#1B2632] shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D] dark:text-[#EEE9DF]">
              <TimeIcon className="size-4 text-[#1B2632] dark:text-[#FFB162]" />
              Refresh
            </button>
          </div>
        </div>

        <KpiStrip items={currentKpiRowOne} />
        <KpiStrip items={currentKpiRowTwo} />

        <div className="trading-summary-grid">
          <SummaryTable
            title="Sales Type Summary"
            columns={[
              "Sales Type",
              "Shipment",
              "Open",
              "Closed",
              "Loaded MT",
              "Discharged MT",
            ]}
            rows={currentSalesTypeRows}
          />
          <SummaryTable
            title="Asset Type Summary"
            columns={[
              "Asset Type",
              "Shipment",
              "Open",
              "Closed",
              "Planned MT",
              "Loaded MT",
              "Discharged MT",
            ]}
            rows={currentAssetTypeRows}
          />
          <Card className="overflow-hidden">
            <SectionHeader title="Operational Status Summary" />
            <div className="px-4 pb-4">
              <Table>
                <TableHeader className="border-b border-gray-200 dark:border-white/[0.12]">
                  <TableRow>
                    <TableCell
                      isHeader
                      className="py-2 text-left text-xs font-semibold text-[#1B2632] dark:text-[#EEE9DF]"
                    >
                      Current Stage
                    </TableCell>
                    <TableCell
                      isHeader
                      className="py-2 text-center text-xs font-semibold text-[#1B2632] dark:text-[#EEE9DF]"
                    >
                      Count
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentStatusRows.map(([stage, count, dot]) => (
                    <TableRow key={stage}>
                      <TableCell className="py-1.5 text-xs font-medium text-[#2C3B4D] dark:text-[#C9C1B1]">
                        <span className="inline-flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                          {stage}
                        </span>
                      </TableCell>
                      <TableCell className="py-1.5 text-center text-xs font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
                        {count}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>

        <Card className="overflow-hidden">
          <SectionHeader title="Finance Quick Read" />
          <div className="finance-quick-grid">
            {currentFinanceQuickRead.map((item) => (
              <div
                key={item.label}
                className="apc-dashboard-hover-card flex min-w-0 gap-3 px-4 py-4"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    toneClasses[item.tone]
                  }`}
                >
                  <span className="size-5">{item.icon}</span>
                </div>
                <div>
                  <p className="text-xl font-semibold leading-none text-[#1B2632] dark:text-[#EEE9DF]">
                    {item.metric}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#2C3B4D] dark:text-[#C9C1B1]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="shipment-toolbar-grid border-b border-gray-200 px-4 py-3 dark:border-white/[0.12]">
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#1B2632] dark:text-[#EEE9DF]">
              Shipment Snapshot
            </h2>
            <div className="relative">
              <input
                className="h-10 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm text-[#1B2632] shadow-theme-xs placeholder:text-[#2C3B4D]/60 focus:border-[#FFB162] focus:outline-hidden focus:ring-3 focus:ring-[#FFB162]/20 dark:border-white/[0.12] dark:bg-[#1B2632] dark:text-[#EEE9DF]"
                placeholder="Search shipment ID, vessel, buyer..."
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-[#1B2632] dark:text-[#C9C1B1]">
                *
              </span>
            </div>
            {["Status", "Sales Type", "Asset Type", "Docs Status"].map((label) => (
              <label key={label} className="shipment-toolbar-filter flex min-w-0 items-center gap-2">
                <span className="shrink-0 text-[11px] font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
                  {label}
                </span>
                <select className="h-10 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-2 text-sm text-[#1B2632] shadow-theme-xs dark:border-white/[0.12] dark:bg-[#1B2632] dark:text-[#EEE9DF]">
                  <option>All</option>
                </select>
              </label>
            ))}
            <button className="h-10 shrink-0 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-[#1B2632] shadow-theme-xs dark:border-white/[0.12] dark:bg-[#1B2632] dark:text-[#EEE9DF]">
              Clear Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <Table className="min-w-[1320px]">
              <TableHeader className="sticky top-0 z-10 bg-[#1B2632] text-white dark:bg-[#111A24]">
                <TableRow>
                  {[
                    "Shipment ID",
                    "Asset",
                    "Sales Type",
                    "Buyer",
                    "POL",
                    "POD",
                    "Plan MT",
                    "Loaded MT",
                    "Discharged MT",
                    "Load %",
                    "Disch %",
                    "Status",
                    "Docs Bongkar",
                    "Remark",
                  ].map((column) => (
                    <TableCell
                      key={column}
                      isHeader
                      className="px-3 py-2 text-left text-xs font-semibold"
                    >
                      {column}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-200 dark:divide-white/[0.12]">
                {currentShipmentRows.map((row) => {
                  const cells = [
                    row.shipmentId,
                    row.asset,
                    row.salesType,
                    row.buyer,
                    row.pol,
                    row.pod,
                    row.planMt,
                    row.loadedMt,
                    row.dischargedMt,
                    row.loadPercent,
                    row.dischargePercent,
                    row.status,
                    row.docsBongkar,
                    row.remark,
                  ];

                  return (
                  <tr
                    key={row.shipmentId}
                    role="button"
                    tabIndex={0}
                    onClick={(event) => handleShipmentRowClick(event, row)}
                    onKeyDown={(event) => handleShipmentRowKeyDown(event, row)}
                    className="cursor-pointer transition-colors hover:bg-[#EEE9DF]/70 focus:bg-[#EEE9DF]/70 focus:outline-none dark:hover:bg-[#1B2632]/55 dark:focus:bg-[#1B2632]/55"
                  >
                    {cells.map((cell, index) => {
                      const isStatus = index === 11;
                      const statusClass =
                        cell === "DELAY"
                          ? "bg-red-100 !text-red-700 dark:bg-[#7f1d1d] dark:!text-red-100"
                          : cell === "LOADING"
                          ? "bg-amber-100 !text-amber-800 dark:bg-[#78350f] dark:!text-amber-100"
                          : cell === "CLOSED"
                          ? "bg-emerald-100 !text-emerald-700 dark:bg-[#064e3b] dark:!text-emerald-100"
                          : "";
                      return (
                        <TableCell
                          key={`${row.shipmentId}-${index}`}
                          className={`px-3 py-2 text-xs font-medium text-[#1B2632] dark:text-[#EEE9DF] ${
                            isStatus ? `text-center font-bold ${statusClass}` : ""
                          }`}
                        >
                          {cell}
                        </TableCell>
                      );
                    })}
                  </tr>
                  );
                })}
                <TableRow>
                  <TableCell className="px-3 py-2 text-xs font-bold text-[#1B2632] dark:text-[#EEE9DF]">
                    Total
                  </TableCell>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <TableCell key={index} className="px-3 py-2">
                      {" "}
                    </TableCell>
                  ))}
                  {["65.700", "41.700", "8.200"].map((total) => (
                    <TableCell
                      key={total}
                      className="px-3 py-2 text-xs font-bold text-[#1B2632] dark:text-[#EEE9DF]"
                    >
                      {total}
                    </TableCell>
                  ))}
                  {Array.from({ length: 5 }).map((_, index) => (
                    <TableCell key={`tail-${index}`} className="px-3 py-2">
                      {" "}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </Card>

        <div className="trading-chart-grid">
          <Card className="px-5 pb-5 pt-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#1B2632] dark:text-[#EEE9DF]">
              Loaded MT by Sales Type
            </h2>
            <Chart
              options={{
                ...chartBase,
                xaxis: {
                  ...chartBase.xaxis,
                  categories: charts.loadedMtBySalesType.categories,
                },
              }}
              series={[{ name: "Loaded MT", data: charts.loadedMtBySalesType.series }]}
              type="bar"
              height={250}
            />
          </Card>
          <Card className="px-5 pb-5 pt-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#1B2632] dark:text-[#EEE9DF]">
              Planned MT by Asset Type
            </h2>
            <Chart
              options={{
                ...chartBase,
                xaxis: {
                  ...chartBase.xaxis,
                  categories: charts.plannedMtByAssetType.categories,
                },
              }}
              series={[{ name: "Planned MT", data: charts.plannedMtByAssetType.series }]}
              type="bar"
              height={250}
            />
          </Card>
        </div>
      </div>
      <ShipmentDetailModal shipment={selectedShipment} onClose={closeShipmentModal} />
    </>
  );
}

function FinanceSection() {
  return (
    <>
      <PageMeta
        title={`${financeContent.title} | APC Executive Dashboard`}
        description={`${financeContent.title} section for APC Executive Dashboard using static Coal Trading data.`}
      />
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-[#EEE9DF]">
            {financeContent.title}
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-[#C9C1B1]">
            {financeContent.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {financeContent.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/[0.12] dark:bg-[#2C3B4D]"
            >
              <p className="text-sm text-gray-500 dark:text-[#C9C1B1]">
                {metric.label}
              </p>
              <p className="mt-3 text-2xl font-semibold text-gray-900 dark:text-[#EEE9DF]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-white/[0.12] dark:bg-[#2C3B4D] sm:px-6">
          <Table>
            <TableHeader className="border-gray-100 dark:border-white/[0.12] border-y">
              <TableRow>
                {financeContent.columns.map((column) => (
                  <TableCell
                    key={column}
                    isHeader
                    className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-[#C9C1B1]"
                  >
                    {column}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.12]">
              {financeContent.rows.map((row) => (
                <TableRow key={`${row.primary}-${row.secondary}`}>
                  <TableCell className="py-4">
                    <p className="font-medium text-gray-800 text-theme-sm dark:text-[#EEE9DF]">
                      {row.primary}
                    </p>
                  </TableCell>
                  <TableCell className="py-4 text-gray-500 text-theme-sm dark:text-[#C9C1B1]">
                    {row.secondary}
                  </TableCell>
                  <TableCell className="py-4 text-gray-500 text-theme-sm dark:text-[#C9C1B1]">
                    {row.value}
                  </TableCell>
                  <TableCell className="py-4 text-gray-500 text-theme-sm dark:text-[#C9C1B1]">
                    <Badge size="sm" color={statusColor[row.status]}>
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}

export default function CoalSection({ section }: { section: SectionKey }) {
  if (section === "trading-operations") {
    return <TradingOperationsDashboard />;
  }

  return <FinanceSection />;
}
