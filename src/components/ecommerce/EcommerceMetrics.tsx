import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoxIconLine,
  GroupIcon,
} from "../../icons";
import Badge from "../ui/badge/Badge";

export default function EcommerceMetrics() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/[0.12] dark:bg-[#2C3B4D] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-[#1B2632]">
          <GroupIcon className="text-gray-800 size-6 dark:text-[#FFB162]" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-[#C9C1B1]">
              Stock Available
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-[#EEE9DF]">
              184,500 MT
            </h4>
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            8.4%
          </Badge>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/[0.12] dark:bg-[#2C3B4D] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-[#1B2632]">
          <BoxIconLine className="text-gray-800 size-6 dark:text-[#FFB162]" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-[#C9C1B1]">
              Active Contracts
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-[#EEE9DF]">
              18
            </h4>
          </div>

          <Badge color="error">
            <ArrowDownIcon />
            3.2%
          </Badge>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}
    </div>
  );
}
