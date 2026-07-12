import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import PageMeta from "../../components/common/PageMeta";
import { ArrowDownIcon, ArrowUpIcon } from "../../icons";

const kpiCards = [
  {
    label: "Total Sales",
    value: "Rp 24.8B",
    previous: "Rp 22.1B",
    change: "12.4%",
    trend: "up",
  },
  {
    label: "Sales Tonnage",
    value: "128.6K MT",
    previous: "120.6K MT",
    change: "6.7%",
    trend: "up",
  },
  {
    label: "Net Income",
    value: "Rp 6.3B",
    previous: "Rp 5.4B",
    change: "15.8%",
    trend: "up",
  },
  {
    label: "Number of Shipment",
    value: "32",
    previous: "31",
    change: "3.2%",
    trend: "up",
  },
];

export default function Home() {
  return (
    <>
      <PageMeta
        title="APC Executive Dashboard"
        description="APC Executive Dashboard using static inventory, contract, shipment, and finance data."
      />
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-wide text-[#A35139]">
          PT Apabila Prima Coal
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-[#1B2632] dark:text-white">
          APC Executive Dashboard
        </h1>
        <p className="mt-2 text-sm text-[#2C3B4D] dark:text-[#C9C1B1]">
          Executive coal trading overview with static operational and financial
          data.
        </p>
      </div>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:col-span-7">
          {kpiCards.map((card) => {
            const isPositive = card.trend === "up";
            const TrendIcon = isPositive ? ArrowUpIcon : ArrowDownIcon;

            return (
              <div
                key={card.label}
                className="apc-dashboard-hover-card rounded-2xl border border-gray-200 bg-white p-5 shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D]"
              >
                <p className="text-base font-medium text-[#2C3B4D] dark:text-[#C9C1B1]">
                  {card.label}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
                  {card.value}
                </h2>

                <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-start gap-4">
                  <p
                    className={`text-sm font-medium ${
                      isPositive
                        ? "text-success-600 dark:text-success-500"
                        : "text-[#A35139] dark:text-[#FFB162]"
                    }`}
                  >
                    <span className="flex items-center gap-1 text-base">
                      {card.change}
                      <TrendIcon className="size-4" />
                    </span>
                    <span className="mt-1 block text-xs font-normal text-gray-500 dark:text-[#C9C1B1]">
                      vs previous period
                    </span>
                  </p>
                  <span className="h-10 border-l border-dashed border-gray-300 dark:border-white/[0.18]" />
                  <div>
                    <p className="text-base font-semibold text-[#2C3B4D] dark:text-[#EEE9DF]">
                      {card.previous}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-[#C9C1B1]">
                      Previous
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget />
        </div>

        <div className="col-span-12">
          <StatisticsChart />
        </div>
      </div>
    </>
  );
}
