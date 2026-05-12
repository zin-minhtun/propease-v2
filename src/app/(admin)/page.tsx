import type { Metadata } from "next";
import React from "react";
import AccountingDonutChart from "@/components/ecommerce/AccountingDonutChart";

export const metadata: Metadata = {
  title: "Propease Dashboard",
  description: "Property and unit management dashboard for landlords and tenants.",
};

const applicationRows = [
  { name: "The Summit", status: "Under Review", time: "8h" },
  { name: "The Richmond", status: "Under Review", time: "1d" },
  { name: "Fairview Lofts", status: "Invited", time: "3d" },
  { name: "Harbor View Condos", status: "Invited", time: "5d" },
  { name: "The Vancouver", status: "Invited", time: "1w" },
];

const maintenanceRows = [
  { property: "The Summit", title: "Kitchen sink faucet problem", note: "The kitchen sink faucet has been dripping continuously for the past week. I've tried tightening it, but ...", time: "1h" },
  { property: "Fairview Lofts", title: "Heater Repair", note: "The heater is not producing any warm air, and the apartment has been very cold at night. I ...", time: "2h" },
  { property: "The Vancouver", title: "Leak on the kitchen", note: "The heater is not producing any warm air, and the apartment has been very cold at night. I ...", time: "3h" },
  { property: "The Burnaby", title: "Fridge is not working", note: "The heater is not producing any warm air, and the apartment has been very cold at night. I ...", time: "1d" },
  { property: "Harbor View Condos", title: "There is no hot water", note: "The heater is not producing any warm air, and the apartment has been very cold at night. I ...", time: "2d" },
  { property: "The Richmond", title: "Giant RAT problem!!!", note: "The heater is not producing any warm air, and the apartment has been very cold at night. I ...", time: "3d" },
];

const accountingData = [
  { label: "Outstanding\nBalances", value: "$15,698.05", color: "#F5B546" },
  { label: "Overdue", value: "$2,325.00", color: "#DF6A5D" },
  { label: "Paid", value: "$31,954.55", color: "#5A8B98" },
];

export default function Dashboard() {
  return (
    <div className="space-y-4 lg:space-y-5">
      <div className="text-xl font-semibold text-gray-800 dark:text-white/90">
        Dashboard overview
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-9 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-[30px] bg-[#FEFFF8] p-6 min-h-[280px] flex flex-col">
              <h3 className="text-[32px] font-semibold leading-none text-[#1D3742]">Accounting</h3>
              <div className="mt-4 flex flex-1 items-center justify-between gap-4">
                <div className="space-y-3">
                  {accountingData.map((item) => (
                    <div key={item.label} className="flex items-stretch gap-2.5">
                      <span
                        className="block w-4 rounded-full self-stretch"
                        style={{ backgroundColor: item.color }}
                      />
                      <div>
                        <p className="whitespace-pre-line text-xs font-semibold leading-tight text-gray-800">{item.label}</p>
                        <p className="text-xs text-gray-600">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <AccountingDonutChart />
              </div>
            </div>

            <div className="rounded-[30px] bg-[#FEFFF8] p-6 min-h-[280px] flex flex-col">
              <h3 className="text-[32px] font-semibold leading-none text-[#1D3742]">Applications</h3>
              <div className="mt-4 flex-1 divide-y divide-gray-200">
                {applicationRows.map((row) => (
                  <div key={row.name} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-1.5 text-sm">
                    <p className="font-medium text-gray-800">{row.name}</p>
                    <p className={row.status === "Under Review" ? "text-[#CE7A1A]" : "text-gray-500"}>{row.status}</p>
                    <p className="text-gray-600">{row.time}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] bg-[#FEFFF8] p-6 min-h-[280px] flex flex-col">
              <h3 className="text-[32px] font-semibold leading-none text-[#1D3742]">Expiring Leases</h3>
              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div className="flex flex-wrap gap-2">
                  {["0-30 Days", "31-60 Days", "61-90 Days", "All"].map((tab, idx) => (
                    <button
                      key={tab}
                      type="button"
                      className={`rounded-full border px-3 py-1 text-xs ${idx === 0 ? "bg-[#1D3742] text-[#F8F7EE] border-[#1D3742]" : "border-gray-300 text-gray-700"}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="relative space-y-6 py-2">
                  <div className="absolute -bottom-6 top-0 left-[70px] w-px bg-gray-700/80" />
                  {[
                    { name: "Offers", value: 5, color: "#F5B546", width: "35%" },
                    { name: "Renewals", value: 9, color: "#5A8B98", width: "70%" },
                    { name: "Move outs", value: 2, color: "#DF6A5D", width: "20%" },
                  ].map((item) => (
                    <div key={item.name} className="grid grid-cols-[70px_1fr] items-center gap-0">
                      <p className="text-sm text-gray-800">{item.name}</p>
                      <div className="flex items-center gap-2">
                        <div className="h-7" style={{ width: item.width }}>
                          <div className="h-full w-full rounded-r-full" style={{ backgroundColor: item.color }} />
                        </div>
                        <p className="text-sm text-gray-700">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[30px] bg-[#FEFFF8] p-6 min-h-[280px] flex flex-col">
              <h3 className="text-[32px] font-semibold leading-none text-[#1D3742]">Tenant Insurance</h3>
              <div className="mt-4 flex flex-1">
                <div className="grid w-full flex-1 grid-cols-[90px_1fr] gap-8 items-stretch">
                  <div className="h-full overflow-hidden rounded-[15px] border border-gray-200">
                    <div
                      className="h-[18%]"
                      style={{
                        backgroundColor: "#DF6A5D",
                        backgroundImage:
                          "repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 6px)",
                      }}
                    />
                    <div className="h-[52%] bg-[#DF6A5D]" />
                    <div
                      className="h-[14%]"
                      style={{
                        backgroundColor: "#5A8B98",
                        backgroundImage:
                          "repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 6px)",
                      }}
                    />
                    <div className="h-[16%] bg-[#5A8B98]" />
                  </div>
                  <div className="h-full space-y-3 text-sm flex flex-col justify-between">
                    <div>
                      <p className="text-xl font-semibold text-gray-800">Insured (7)</p>
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-3">
                          <span
                            className="h-7 w-7 rounded-xl border border-[#B95A52]"
                            style={{
                              backgroundColor: "#DF6A5D",
                              backgroundImage:
                                "repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 6px)",
                            }}
                          />
                          <p className="text-base text-gray-800">Expiring in 30 days (2)</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="h-7 w-7 rounded-xl bg-[#DF6A5D]" />
                          <p className="text-base text-gray-800">Not expiring soon (5)</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-gray-800">Uninsured (3)</p>
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-3">
                          <span
                            className="h-7 w-7 rounded-xl border border-[#477B88]"
                            style={{
                              backgroundColor: "#5A8B98",
                              backgroundImage:
                                "repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 6px)",
                            }}
                          />
                          <p className="text-base text-gray-800">Not Notified (1)</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="h-7 w-7 rounded-xl bg-[#5A8B98]" />
                          <p className="text-base text-gray-800">Notified (2)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-[30px] bg-[#FEFFF8] p-6"
          >
            <h3 className="text-[32px] font-semibold leading-none text-[#1D3742]">Properties</h3>
            <div className="mt-4">
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                <p>Vacant (3)</p>
                <p>Rental (7)</p>
              </div>
              <div className="mt-2 h-5 overflow-hidden rounded-full bg-gray-200">
                <div className="flex h-full w-full">
                  <div className="h-full w-[30%] bg-[#DF6A5D]" />
                  <div className="h-full w-[70%] bg-[#5A8B98]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[30px] bg-[#FEFFF8] p-6 xl:col-span-3">
          <h3 className="text-[32px] font-semibold leading-none text-[#1D3742]">Maintenance</h3>
          <div className="mt-4 space-y-3">
            {maintenanceRows.map((item) => (
              <div key={`${item.property}-${item.time}`} className="border-b border-gray-200 pb-2 last:border-0">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-[#5A8B98]">{item.property}</p>
                  <p className="text-sm text-gray-700">{item.time}</p>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-gray-800">{item.title}</p>
                <p className="text-xs leading-4 text-gray-600">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
