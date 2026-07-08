import PageMeta from "../components/common/PageMeta";
import Badge from "../components/ui/badge/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";

type SectionKey = "inventory" | "sales" | "shipment" | "finance" | "reports";

type SectionRow = {
  primary: string;
  secondary: string;
  value: string;
  status: "Available" | "Pending" | "In Transit" | "Closed" | "Review";
};

const sectionContent: Record<
  SectionKey,
  {
    title: string;
    description: string;
    metrics: { label: string; value: string }[];
    columns: [string, string, string, string];
    rows: SectionRow[];
  }
> = {
  inventory: {
    title: "Inventory",
    description: "Static stockpile view by mine site and coal specification.",
    metrics: [
      { label: "Available Stock", value: "184,500 MT" },
      { label: "Avg GAR", value: "4,980 kcal/kg" },
      { label: "Reserved Stock", value: "42,000 MT" },
    ],
    columns: ["Stockpile", "Specification", "Quantity", "Status"],
    rows: [
      {
        primary: "Samarinda Yard A",
        secondary: "GAR 5,000 / TM 28%",
        value: "64,000 MT",
        status: "Available",
      },
      {
        primary: "Tabang ROM",
        secondary: "GAR 4,200 / TM 32%",
        value: "78,500 MT",
        status: "Pending",
      },
      {
        primary: "Balikpapan Jetty",
        secondary: "GAR 5,800 / TM 18%",
        value: "42,000 MT",
        status: "Available",
      },
    ],
  },
  sales: {
    title: "Sales Contract",
    description: "Dummy contract pipeline for current Coal Trading commitments.",
    metrics: [
      { label: "Active Contracts", value: "18" },
      { label: "Committed Volume", value: "312,000 MT" },
      { label: "Avg Price", value: "$64.20 / MT" },
    ],
    columns: ["Buyer", "Contract", "Value", "Status"],
    rows: [
      {
        primary: "PT Nusantara Power",
        secondary: "SP-2026-071 / GAR 5,000",
        value: "$4.1M",
        status: "Closed",
      },
      {
        primary: "Korea East Energy",
        secondary: "SP-2026-086 / GAR 5,800",
        value: "$6.8M",
        status: "Review",
      },
      {
        primary: "Vietnam Industrial Coal",
        secondary: "SP-2026-094 / GAR 4,200",
        value: "$2.7M",
        status: "Pending",
      },
    ],
  },
  shipment: {
    title: "Shipment",
    description: "Static vessel and loading schedule for near-term shipments.",
    metrics: [
      { label: "Loading This Week", value: "5 vessels" },
      { label: "Volume Afloat", value: "126,000 MT" },
      { label: "On-Time Loading", value: "92%" },
    ],
    columns: ["Vessel", "Route", "Volume", "Status"],
    rows: [
      {
        primary: "MV Kalimantan Star",
        secondary: "Samarinda to Surabaya",
        value: "32,000 MT",
        status: "In Transit",
      },
      {
        primary: "MV Amber Coast",
        secondary: "Balikpapan to Busan",
        value: "58,000 MT",
        status: "Pending",
      },
      {
        primary: "MV Delta Pioneer",
        secondary: "Tabang to Ho Chi Minh",
        value: "36,000 MT",
        status: "In Transit",
      },
    ],
  },
  finance: {
    title: "Finance",
    description: "Dummy trading finance snapshot for receivables and margins.",
    metrics: [
      { label: "Open Receivables", value: "$12.4M" },
      { label: "Gross Margin", value: "14.8%" },
      { label: "Cash Cycle", value: "37 days" },
    ],
    columns: ["Account", "Period", "Amount", "Status"],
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
    ],
  },
  reports: {
    title: "Reports",
    description: "Static management report list for trading and operations.",
    metrics: [
      { label: "Reports Ready", value: "9" },
      { label: "Updated Today", value: "4" },
      { label: "Audit Items", value: "2" },
    ],
    columns: ["Report", "Coverage", "Owner", "Status"],
    rows: [
      {
        primary: "Daily Coal Position",
        secondary: "Inventory and shipments",
        value: "Operations",
        status: "Closed",
      },
      {
        primary: "Contract Exposure",
        secondary: "Buyer and price risk",
        value: "Commercial",
        status: "Review",
      },
      {
        primary: "Monthly Margin Pack",
        secondary: "Finance summary",
        value: "Finance",
        status: "Pending",
      },
    ],
  },
};

const statusColor = {
  Available: "success",
  Pending: "warning",
  "In Transit": "primary",
  Closed: "success",
  Review: "warning",
} as const;

export default function CoalSection({ section }: { section: SectionKey }) {
  const content = sectionContent[section];

  return (
    <>
      <PageMeta
        title={`${content.title} | APC Executive Dashboard`}
        description={`${content.title} section for APC Executive Dashboard using static Coal Trading data.`}
      />
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-[#EEE9DF]">
            {content.title}
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-[#C9C1B1]">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {content.metrics.map((metric) => (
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
                {content.columns.map((column) => (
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
              {content.rows.map((row) => (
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
