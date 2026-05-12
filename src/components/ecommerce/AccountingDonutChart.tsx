"use client";

import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const series = [30, 55, 15];

const options: ApexOptions = {
  chart: {
    type: "donut",
    fontFamily: "Outfit, sans-serif",
  },
  colors: ["#5A8B98", "#F5B546", "#DF6A5D"],
  labels: ["Paid", "Outstanding Balances", "Overdue"],
  stroke: {
    show: false,
  },
  legend: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  tooltip: {
    y: {
      formatter: (value: number) => `${value}%`,
    },
  },
  plotOptions: {
    pie: {
      donut: {
        size: "55%",
      },
    },
  },
};

export default function AccountingDonutChart() {
  return (
    <div className="h-44 w-44">
      <ReactApexChart options={options} series={series} type="donut" height={176} width={176} />
    </div>
  );
}
