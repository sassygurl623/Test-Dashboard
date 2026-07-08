import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import RecentOrders from "../../components/ecommerce/RecentOrders";
import DemographicCard from "../../components/ecommerce/DemographicCard";
import PageMeta from "../../components/common/PageMeta";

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
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <EcommerceMetrics />

          <MonthlySalesChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget />
        </div>

        <div className="col-span-12">
          <StatisticsChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div>

        <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div>
      </div>
    </>
  );
}
