"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type UnitStatus = "RENTAL" | "VACANT";

type Props = {
  unitId: string;
};

const unitMap = {
  "harbor-view-condos": {
    name: "Harbor View Condos",
    image: "/images/brand/brand-01.svg",
    status: "RENTAL" as UnitStatus,
  },
  "fairview-lofts": {
    name: "Fairview Lofts",
    image: "/images/brand/brand-02.svg",
    status: "VACANT" as UnitStatus,
  },
  "the-hudson": {
    name: "The Hudson",
    image: "/images/brand/brand-03.svg",
    status: "VACANT" as UnitStatus,
  },
  "the-summit": {
    name: "The Summit",
    image: "/images/brand/brand-04.svg",
    status: "RENTAL" as UnitStatus,
  },
};

export default function UnitInformationFlow({ unitId }: Props) {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showTenantModal, setShowTenantModal] = useState(false);

  const unit = useMemo(() => {
    return (
      unitMap[unitId as keyof typeof unitMap] ?? {
        name: "The Summit",
        image: "/images/brand/brand-04.svg",
        status: "RENTAL" as UnitStatus,
      }
    );
  }, [unitId]);

  const unitPreviewImages = ["/icons/general/home.svg", "/icons/general/home.svg", "/icons/general/home.svg"];

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-xl font-semibold text-gray-800">Unit Information</h1>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowEditModal(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-4 py-2 text-xs font-medium text-gray-700"
            >
              <Image
                src="/icons/general/edit.svg"
                alt="Edit icon"
                width={14}
                height={14}
              />
              Edit
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-4 py-2 text-xs font-medium text-gray-700"
            >
              <Image
                src="/icons/general/lease.svg"
                alt="Lease icon"
                width={14}
                height={14}
              />
              Unit Lease
            </button>
            {unit.status === "RENTAL" ? (
              <button
                type="button"
                onClick={() => setShowPaymentModal(true)}
                className="rounded-md bg-[#1D3742] px-4 py-2 text-xs font-medium text-[#F8F7EE]"
              >
                + Add Payment
              </button>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-4">
            <div className="relative h-[220px] w-full">
              {unitPreviewImages.map((imageSrc, index) => {
                const isFrontCard = index === 0;
                return (
                  <div
                    key={`${imageSrc}-${index}`}
                    className="absolute top-0 h-[190px] w-[88%] overflow-hidden rounded-[18px] border-4 border-[#F5F4ED] bg-white shadow-sm"
                    style={{
                      right: `${index * 18}px`,
                      zIndex: unitPreviewImages.length - index,
                      opacity: index === 2 ? 0.9 : 1,
                    }}
                  >
                    <div className="relative h-full w-full bg-linear-to-b from-[#F4F1E8] to-[#EAEEF7]">
                      <Image
                        src={imageSrc}
                        alt={`${unit.name} preview ${index + 1}`}
                        fill
                        className={`p-12 ${isFrontCard ? "opacity-100" : "opacity-60"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="col-span-8 rounded-xl bg-[#FEFFF8] p-4">
            <p className="text-[32px] font-semibold leading-none text-[#1D3742]">{unit.name}</p>
            <div className="mt-4 grid grid-cols-3 gap-y-2 text-xs text-gray-700">
              <p>Status</p>
              <p>Lease Date</p>
              <p>Rent</p>
              <p className={unit.status === "RENTAL" ? "text-[#2F8E5B]" : "text-gray-500"}>
                ● {unit.status === "RENTAL" ? "Rental" : "Vacant"}
              </p>
              <p>{unit.status === "RENTAL" ? "16 Sep, 2024 - 15 Sep, 2025" : "--"}</p>
              <p>$1,000 / Month</p>
              <p>Tenant Name</p>
              <p>Lease Type</p>
              <p>Deposit</p>
              <p>{unit.status === "RENTAL" ? "Sofia Martinez" : "--"}</p>
              <p>Month-to-Month</p>
              <p>$500</p>
            </div>
          </div>

          <div className="col-span-4 rounded-xl bg-[#FEFFF8] p-4">
            <p className="mb-3 inline-flex items-center gap-1.5 font-semibold text-[#1D3742]">
              <Image
                src="/icons/general/maintenance.svg"
                alt="Maintenance icon"
                width={14}
                height={14}
              />
              Maintenance
            </p>
            {unit.status === "RENTAL" ? (
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-3">
                  <p>My door is broken</p>
                  <p><span className="rounded bg-[#F5B546] px-2 py-0.5 text-[10px]">In Progress</span></p>
                  <p>Sep 12</p>
                </div>
                <div className="grid grid-cols-3">
                  <p>My window is broken</p>
                  <p><span className="rounded bg-[#DF6A5D] px-2 py-0.5 text-[10px] text-white">Request</span></p>
                  <p>Sep 06</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No maintenance requests at the moment.</p>
            )}
          </div>

          <div className="col-span-8 rounded-xl bg-[#FEFFF8] p-4">
            <p className="mb-3 inline-flex items-center gap-1.5 font-semibold text-[#1D3742]">
              <Image
                src="/icons/general/accounting.svg"
                alt="Accounting icon"
                width={14}
                height={14}
              />
              Accounting
            </p>
            {unit.status === "RENTAL" ? (
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-5">
                  <p>Rent</p>
                  <p><span className="rounded bg-[#8FD19E] px-2 py-0.5 text-[10px]">Paid</span></p>
                  <p>$1,000</p>
                  <p>Sep 04</p>
                  <p>Paid on Sep 03</p>
                </div>
                <div className="grid grid-cols-5">
                  <p>Repair</p>
                  <p><span className="rounded bg-[#DF6A5D] px-2 py-0.5 text-[10px] text-white">Overdue</span></p>
                  <p>$30</p>
                  <p>Sep 01</p>
                  <p>Broken window</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No transaction history for this period.</p>
            )}
          </div>

          <div className="col-span-6 rounded-xl bg-[#FEFFF8] p-4">
            <p className="mb-3 font-semibold text-[#1D3742]">Tenant</p>
            {unit.status === "RENTAL" ? (
              <button
                type="button"
                onClick={() => setShowTenantModal(true)}
                className="text-left text-sm text-[#1D3742] underline"
              >
                Sofia Martinez
              </button>
            ) : (
              <p className="text-sm text-gray-500">No active tenants found.</p>
            )}
          </div>

          <div className="col-span-6 rounded-xl bg-[#FEFFF8] p-4">
            <p className="mb-3 font-semibold text-[#1D3742]">Included Utilities & Services</p>
            <div className="grid grid-cols-3 gap-2 text-xs text-gray-700">
              {["Water", "Natural gas", "Carpets", "Parking for 1 Vehicles", "Electricity", "Dishwasher"].map((item) => (
                <p key={item}>✓ {item}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showEditModal ? (
        <ModalCard title="Property Information" onClose={() => setShowEditModal(false)}>
          <div className="grid grid-cols-2 gap-3">
            {["Property Name", "Unit number", "Street number and street name", "City", "Province", "Postal Code"].map((field) => (
              <input key={field} placeholder={field} className="h-9 rounded-md border border-gray-300 bg-white px-3 text-xs" />
            ))}
          </div>
        </ModalCard>
      ) : null}

      {showPaymentModal ? (
        <ModalCard title="Add Payment" onClose={() => setShowPaymentModal(false)}>
          <div className="grid grid-cols-2 gap-3">
            {["Type", "Amount", "Due Date", "Payer"].map((field) => (
              <input key={field} placeholder={field} className="h-9 rounded-md border border-gray-300 bg-white px-3 text-xs" />
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-dashed border-gray-300 p-6 text-center text-xs text-gray-500">
            Upload Receipts or Proof of Payment
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => setShowPaymentModal(false)}
              className="rounded-md bg-[#1D3742] px-4 py-2 text-xs font-medium text-[#F8F7EE]"
            >
              Add
            </button>
          </div>
        </ModalCard>
      ) : null}

      {showTenantModal ? (
        <ModalCard title="Tenant Information" onClose={() => setShowTenantModal(false)}>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="text-lg font-semibold text-[#1D3742]">Sofia Martinez</p>
            <p>604-123-4567</p>
            <p>sofia@gmail.com</p>
            <p>Lease: Sep 1, 2025 - Aug 31, 2026</p>
            <p>Rent: $1,000 / Month</p>
          </div>
        </ModalCard>
      ) : null}
    </>
  );
}

function ModalCard({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-100000 flex items-center justify-center bg-black/35 p-4">
      <div className="w-full max-w-[620px] rounded-[20px] bg-[#FEFFF8] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#1D3742]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-[#1D3742] text-lg text-[#F8F7EE]"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
