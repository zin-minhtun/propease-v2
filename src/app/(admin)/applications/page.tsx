import type { Metadata } from "next";
import React from "react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";

export const metadata: Metadata = {
  title: "Applications | Propease Dashboard",
  description: "Applications page for Propease dashboard.",
};

export default function ApplicationsPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Applications" />
    </div>
  );
}
