import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { useTheme } from "../../context/ThemeContext";

export default function StatisticsChart() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const months = [
    "Jun 2024",
    "Jul 2024",
    "Aug 2024",
    "Sep 2024",
    "Oct 2024",
    "Nov 2024",
    "Dec 2024",
    "Jan 2025",
    "Feb 2025",
    "Mar 2025",
    "Apr 2025",
    "May 2025",
  ];

  const baseOptions: ApexOptions = {
    legend: {
      show: false,
    },
    chart: {
      fontFamily: "Segoe UI, Arial, sans-serif",
      height: 300,
      toolbar: {
        show: false,
      },
    },
    grid: {
      borderColor: isDark ? "rgba(238, 233, 223, 0.12)" : "#E4E7EC",
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      enabled: true,
      theme: isDark ? "dark" : "light",
    },
    xaxis: {
      type: "category",
      categories: months,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        rotate: 0,
        trim: false,
        style: {
          colors: Array(12).fill(isDark ? "#C9C1B1" : "#2C3B4D"),
          fontSize: "12px",
        },
      },
      tooltip: {
        enabled: false,
      },
    },
  };

  const shipmentOptions: ApexOptions = {
    ...baseOptions,
    colors: ["#FFB162"],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "44%",
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => `${Math.round(value / 1000)}K`,
        style: {
          colors: [isDark ? "#C9C1B1" : "#2C3B4D"],
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      ...baseOptions.tooltip,
      y: {
        formatter: (value) => `${value.toLocaleString()} MT`,
      },
    },
  };

  const salesOptions: ApexOptions = {
    ...baseOptions,
    colors: ["#FFB162"],
    stroke: {
      curve: "smooth",
      width: 3,
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.42,
        opacityTo: 0,
      },
    },
    markers: {
      size: 4,
      colors: ["#FFB162"],
      strokeColors: isDark ? "#2C3B4D" : "#fff",
      strokeWidth: 2,
      hover: {
        size: 6,
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => `${value.toFixed(0)}B`,
        style: {
          colors: [isDark ? "#C9C1B1" : "#2C3B4D"],
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      ...baseOptions.tooltip,
      y: {
        formatter: (value) => `Rp ${value.toFixed(1)}B`,
      },
    },
  };

  const chartCards = [
    {
      title: "Monthly Shipment Volume (MT)",
      options: shipmentOptions,
      series: [
        {
          name: "Shipment Volume",
          data: [
            95200, 107400, 118600, 126500, 112200, 95700, 84100, 78500, 71200,
            93800, 108100, 128600,
          ],
        },
      ],
      type: "bar" as const,
    },
    {
      title: "Monthly Sales (Rp)",
      options: salesOptions,
      series: [
        {
          name: "Monthly Sales",
          data: [12, 13.4, 12.3, 16.8, 18.4, 15, 16.4, 18.8, 17.2, 20.1, 21.5, 24.8],
        },
      ],
      type: "area" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:gap-6 xl:grid-cols-2">
      {chartCards.map((chart) => (
        <div
          key={chart.title}
          className="apc-dashboard-hover-card rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 shadow-theme-xs dark:border-white/[0.12] dark:bg-[#2C3B4D] sm:px-6 sm:pt-6"
        >
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-[#EEE9DF]">
              {chart.title}
            </h3>
          </div>

          <div className="max-w-full overflow-x-auto custom-scrollbar">
            <div className="min-w-[520px] xl:min-w-full">
              <Chart
                options={chart.options}
                series={chart.series}
                type={chart.type}
                height={300}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
