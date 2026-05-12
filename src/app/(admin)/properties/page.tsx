import type { Metadata } from "next";
import React from "react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import PropertiesFlow from "@/components/properties/PropertiesFlow";

export const metadata: Metadata = {
  title: "Properties | Propease Dashboard",
  description: "Manage landlord properties and units in Propease.",
};

export default function PropertiesPage() {
  return (
    <div className="space-y-4">
      <PageBreadcrumb pageTitle="Properties" />
      <PropertiesFlow />
    </div>
  );
}
