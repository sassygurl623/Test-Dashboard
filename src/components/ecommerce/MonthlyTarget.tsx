import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { useTheme } from "../../context/ThemeContext";

export default function MonthlyTarget() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const series = [82.7];
  const options: ApexOptions = {
    colors: ["#FFB162"],
    chart: {
      fontFamily: "Segoe UI, Arial, sans-serif",
      type: "radialBar",
      height: 310,
      parentHeightOffset: 0,
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -85,
        endAngle: 85,
        offsetY: 10,
        hollow: {
          size: "72%",
        },
        track: {
          background: isDark ? "rgba(238, 233, 223, 0.12)" : "#E4E7EC",
          strokeWidth: "100%",
          margin: 5,
        },
        dataLabels: {
          name: {
            show: true,
            offsetY: 14,
            color: isDark ? "#C9C1B1" : "#2C3B4D",
            fontSize: "14px",
            fontWeight: "400",
          },
          value: {
            fontSize: "40px",
            fontWeight: "700",
            offsetY: -20,
            color: isDark ? "#EEE9DF" : "#1B2632",
            formatter: function (val) {
              return val + "%";
            },
          },
        },
      },
    },
    fill: {
      type: "solid",
      colors: ["#FFB162"],
    },
    stroke: {
      lineCap: "round",
    },
    labels: ["of target achieved"],
  };

  return (
    <div className="apc-dashboard-hover-card flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D]">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-[#EEE9DF]">
        Monthly Sales Target
      </h3>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-[#C9C1B1]">Target</p>
          <p className="mt-1.5 text-lg font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
            Rp 30.0B
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-[#C9C1B1]">
            Achieved
          </p>
          <p className="mt-1.5 text-lg font-semibold text-[#FFB162]">
            Rp 24.8B
          </p>
        </div>
      </div>

      <div
        className="mt-0 min-h-[195px] overflow-visible"
        id="chartDarkStyle"
      >
        <div className="-translate-y-2 overflow-visible [&_.apexcharts-canvas]:!overflow-visible [&_svg]:!overflow-visible">
          <Chart
            options={options}
            series={series}
            type="radialBar"
            height={310}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-3 dark:border-white/[0.12]">
        <div>
          <p className="text-sm text-gray-500 dark:text-[#C9C1B1]">
            Remaining
          </p>
          <p className="mt-1.5 text-lg font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
            Rp 5.2B
          </p>
        </div>
        <div className="border-l border-gray-200 pl-5 dark:border-white/[0.12]">
          <p className="text-sm text-gray-500 dark:text-[#C9C1B1]">
            Days Left
          </p>
          <p className="mt-1.5 text-lg font-semibold text-[#1B2632] dark:text-[#EEE9DF]">
            6 days
          </p>
        </div>
      </div>
    </div>
  );
}
