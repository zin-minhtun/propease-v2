"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type UnitStatus = "RENTAL" | "VACANT";

type Unit = {
  id: string;
  name: string;
  address: string;
  city: string;
  rent: number;
  deposit: number;
  tenantName: string;
  leaseRange: string;
  maintenanceCount: number;
  status: UnitStatus;
  image: string;
};

const mockUnits: Unit[] = [
  {
    id: "harbor-view-condos",
    name: "Harbor View Condos",
    address: "7777 Field St",
    city: "Vancouver, BC, 3A3 520",
    rent: 1700,
    deposit: 850,
    tenantName: "Sofia Martinez",
    leaseRange: "Sep 16, 2024 - Sep 15, 2025",
    maintenanceCount: 1,
    status: "RENTAL",
    image: "/icons/general/home.svg",
  },
  {
    id: "fairview-lofts",
    name: "Fairview Lofts",
    address: "4792 Kevin St",
    city: "Vancouver, BC, A4Y 6F4",
    rent: 1800,
    deposit: 900,
    tenantName: "--",
    leaseRange: "--",
    maintenanceCount: 0,
    status: "VACANT",
    image: "/icons/general/home.svg",
  },
  {
    id: "the-hudson",
    name: "The Hudson",
    address: "610 Gran St",
    city: "Vancouver, BC, V9C 3T3",
    rent: 1200,
    deposit: 600,
    tenantName: "--",
    leaseRange: "--",
    maintenanceCount: 0,
    status: "VACANT",
    image: "/icons/general/home.svg",
  },
];

type FilterValue = "ALL" | "RENTAL" | "VACANT";

export default function PropertiesFlow() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterValue>("ALL");
  const [showAddUnitModal, setShowAddUnitModal] = useState(false);
  const [rentCycle, setRentCycle] = useState("Select a rent type");
  const [isRentCycleOpen, setIsRentCycleOpen] = useState(false);
  const rentCycleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rentCycleRef.current && !rentCycleRef.current.contains(event.target as Node)) {
        setIsRentCycleOpen(false);
      }
    }

    if (isRentCycleOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isRentCycleOpen]);

  const filteredUnits = useMemo(() => {
    return mockUnits.filter((unit) => {
      const matchesFilter = filter === "ALL" ? true : unit.status === filter;
      const matchesQuery =
        query.trim() === ""
          ? true
          : `${unit.name} ${unit.address} ${unit.city}`
              .toLowerCase()
              .includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.5 17.5L13.875 13.875M9.16667 15C12.3883 15 15 12.3883 15 9.16667C15 5.945 12.3883 3.33333 9.16667 3.33333C5.945 3.33333 3.33334 5.945 3.33334 9.16667C3.33334 12.3883 5.945 15 9.16667 15Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search"
                className="h-8 w-[220px] rounded-[9px] border border-gray-200 bg-white pl-8 pr-3 text-xs text-gray-700 outline-none focus:border-[#1D3742]"
              />
            </div>
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-[9px] border border-gray-200 bg-white text-[#1D3742]"
              aria-label="Open filters"
            >
              <Image
                src="/icons/general/filter.svg"
                alt="Filter icon"
                width={14}
                height={14}
              />
            </button>
            <button
              type="button"
              onClick={() => setFilter("RENTAL")}
              className={`rounded-full border px-3 py-1 text-[10px] font-medium ${
                filter === "RENTAL"
                  ? "border-[#1D3742] bg-[#1D3742] text-[#F8F7EE]"
                  : "border-gray-200 bg-gray-100 text-gray-700"
              }`}
            >
              Rental
            </button>
            <button
              type="button"
              onClick={() => setFilter("VACANT")}
              className={`rounded-full border px-3 py-1 text-[10px] font-medium ${
                filter === "VACANT"
                  ? "border-[#1D3742] bg-[#1D3742] text-[#F8F7EE]"
                  : "border-gray-200 bg-gray-100 text-gray-700"
              }`}
            >
              Vacant
            </button>
            <button
              type="button"
              onClick={() => setFilter("ALL")}
              className={`rounded-full border px-3 py-1 text-[10px] font-medium ${
                filter === "ALL"
                  ? "border-[#1D3742] bg-[#1D3742] text-[#F8F7EE]"
                  : "border-gray-200 bg-gray-100 text-gray-700"
              }`}
            >
              All
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAddUnitModal(true)}
            className="inline-flex items-center gap-1 rounded-[9px] bg-[#1D3742] px-4 py-2 text-xs font-medium text-[#F8F7EE]"
          >
            <span className="text-base leading-none">+</span>
            <span>Add Unit</span>
          </button>
        </div>

        <div className="space-y-1.5">
          {filteredUnits.map((unit) => (
            <Link
              href={`/properties/${unit.id}`}
              key={unit.id}
              className="grid grid-cols-[80px_1.3fr_1fr_1.2fr_90px] items-center gap-4 rounded-xl bg-[#FEFFF8] px-3 py-3"
            >
              <div className="relative h-12 w-20 overflow-hidden rounded-md bg-gray-200">
                <Image src={unit.image} alt={unit.name} fill className="object-contain p-2" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{unit.name}</p>
                <p className="text-[11px] text-gray-600">{unit.address}, {unit.city}</p>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-700">
                <Image
                  src="/icons/general/dollar-circle.svg"
                  alt="Dollar icon"
                  width={24}
                  height={24}
                />
                <div>
                  <p>Rent: ${unit.rent.toLocaleString()} / Month</p>
                  <p>Deposit: ${unit.deposit.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-700">
                <Image
                  src="/icons/general/home.svg"
                  alt="Home icon"
                  width={24}
                  height={24}
                />
                <div>
                  <p className="font-medium">{unit.tenantName}</p>
                  <p>{unit.leaseRange}</p>
                  {unit.maintenanceCount > 0 ? (
                    <p className="text-[#C15B2A]">{unit.maintenanceCount} Maintenance request</p>
                  ) : null}
                </div>
              </div>
              <div className="text-[11px] font-medium">
                <span
                  className={`inline-flex items-center gap-1 ${
                    unit.status === "RENTAL" ? "text-[#2F8E5B]" : "text-gray-500"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-current" />
                  {unit.status === "RENTAL" ? "Rental" : "Vacant"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {showAddUnitModal ? (
        <div className="fixed inset-0 z-100000 flex items-center justify-center bg-black/35 p-4">
          <div className="w-full max-w-[640px] rounded-[20px] bg-[#FEFFF8] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#1D3742]">Property Information</h2>
              <button
                type="button"
                onClick={() => setShowAddUnitModal(false)}
                className="h-9 w-9 rounded-full bg-[#1D3742] text-lg text-[#F8F7EE]"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                "Property Name",
                "Unit number",
                "Street number and street name",
                "City",
                "Province",
                "Postal Code",
              ].map((field) => (
                <label key={field} className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-gray-700">{field}</span>
                  <input
                    className="h-9 rounded-md border border-gray-300 bg-white px-3 text-xs"
                  />
                </label>
              ))}
            </div>

            <div className="mt-4 border-t border-dashed border-gray-300 pt-4">
              <p className="mb-3 text-base font-semibold text-[#1D3742]">Finantials</p>
              <div className="grid grid-cols-2 gap-3">
                {["Rent", "Deposit", "Pay the rent of each", "Pet deposit"].map((field) => (
                  <label key={field} className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-gray-700">
                      {field}
                      {field === "Deposit" ? (
                        <span className="ml-1 text-[11px] font-normal text-gray-500">
                          (BC maximum allowed half of rent)
                        </span>
                      ) : field === "Pet deposit" ? (
                        <span className="ml-1 text-[11px] font-normal text-gray-500">
                          (Optional)
                        </span>
                      ) : null}
                    </span>
                    {field === "Pay the rent of each" ? (
                      <div className="relative" ref={rentCycleRef}>
                        <button
                          type="button"
                          onClick={() => setIsRentCycleOpen((prev) => !prev)}
                          className={`flex h-9 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 text-xs ${
                            rentCycle === "Select a rent type" ? "text-gray-400" : "text-gray-700"
                          }`}
                        >
                          <span>{rentCycle}</span>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className={`transition-transform ${isRentCycleOpen ? "rotate-180" : ""}`}
                          >
                            <path
                              d="M5 7.5L10 12.5L15 7.5"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                        {isRentCycleOpen ? (
                          <div className="absolute left-0 top-10 z-20 w-full overflow-hidden rounded-md border border-[#1D3742] bg-[#1D3742] shadow-lg">
                            {["Day", "Week", "Month"].map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => {
                                  setRentCycle(option);
                                  setIsRentCycleOpen(false);
                                }}
                                className="block w-full px-3 py-2 text-left text-xs text-[#F8F7EE] hover:bg-[#254954]"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <input
                        className="h-9 rounded-md border border-gray-300 bg-white px-3 text-xs"
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-dashed border-gray-300 pt-4">
              <p className="mb-3 text-sm font-semibold text-[#1D3742]">Included Utilities & Services</p>
              <div className="grid grid-cols-3 gap-2 text-xs text-gray-700">
                {[
                  "Water",
                  "Natural gas",
                  "Garbage collection",
                  "Refrigerator",
                  "Carpets",
                  "Cablevision",
                  "Sewage disposal",
                  "Recycling services",
                  "Dishwasher",
                  "Parking for __ Vehicles",
                  "Electricity",
                  "Snow removal",
                ].map((item) => (
                  <label key={item} className="flex items-center gap-2">
                    <input type="checkbox" className="h-3.5 w-3.5 accent-[#1D3742]" />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddUnitModal(false)}
                className="rounded-md border border-gray-300 px-4 py-2 text-xs font-medium text-gray-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setShowAddUnitModal(false)}
                className="rounded-md bg-[#1D3742] px-4 py-2 text-xs font-medium text-[#F8F7EE]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
