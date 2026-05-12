import type { Metadata } from "next";
import React from "react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";

export const metadata: Metadata = {
  title: "Leases | Propease Dashboard",
  description: "Leases page for Propease dashboard.",
};

export default function LeasesPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Leases" />
    </div>
  );
}
