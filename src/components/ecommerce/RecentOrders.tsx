import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

interface Activity {
  id: number;
  name: string;
  detail: string;
  specification: string;
  value: string;
  image: string;
  status: "Loaded" | "Pending" | "Delayed";
}

const tableData: Activity[] = [
  {
    id: 1,
    name: "MV Kalimantan Star",
    detail: "Samarinda to Surabaya",
    specification: "GAR 5,000",
    value: "32,000 MT",
    status: "Loaded",
    image: "/images/product/product-01.jpg",
  },
  {
    id: 2,
    name: "PT Nusantara Power",
    detail: "Contract SP-2026-071",
    specification: "GAR 5,000",
    value: "$4.1M",
    status: "Pending",
    image: "/images/product/product-02.jpg",
  },
  {
    id: 3,
    name: "MV Amber Coast",
    detail: "Balikpapan to Busan",
    specification: "GAR 5,800",
    value: "58,000 MT",
    status: "Loaded",
    image: "/images/product/product-03.jpg",
  },
  {
    id: 4,
    name: "Vietnam Industrial Coal",
    detail: "Contract SP-2026-094",
    specification: "GAR 4,200",
    value: "$2.7M",
    status: "Delayed",
    image: "/images/product/product-04.jpg",
  },
  {
    id: 5,
    name: "Tabang ROM Stock",
    detail: "Reserved for August loading",
    specification: "GAR 4,200",
    value: "78,500 MT",
    status: "Pending",
    image: "/images/product/product-05.jpg",
  },
];

export default function RecentOrders() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-white/[0.12] dark:bg-[#2C3B4D] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-[#EEE9DF]">
            Recent Activity
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-white/[0.12] dark:bg-[#1B2632] dark:text-[#EEE9DF] dark:hover:bg-[#111A24]">
            Filter
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-white/[0.12] dark:bg-[#1B2632] dark:text-[#EEE9DF] dark:hover:bg-[#111A24]">
            See all
          </button>
        </div>
      </div>
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-gray-100 dark:border-white/[0.12] border-y">
            <TableRow>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-[#C9C1B1]"
              >
                Activity
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-[#C9C1B1]"
              >
                Volume / Value
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-[#C9C1B1]"
              >
                Specification
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-[#C9C1B1]"
              >
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.12]">
            {tableData.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-[50px] w-[50px] overflow-hidden rounded-md">
                      <img
                        src={activity.image}
                        className="h-[50px] w-[50px] object-cover"
                        alt={activity.name}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-theme-sm dark:text-[#EEE9DF]">
                        {activity.name}
                      </p>
                      <span className="text-gray-500 text-theme-xs dark:text-[#C9C1B1]">
                        {activity.detail}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-[#C9C1B1]">
                  {activity.value}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-[#C9C1B1]">
                  {activity.specification}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-[#C9C1B1]">
                  <Badge
                    size="sm"
                    color={
                      activity.status === "Loaded"
                        ? "success"
                        : activity.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  >
                    {activity.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
