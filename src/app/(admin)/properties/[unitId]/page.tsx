import type { Metadata } from "next";
import React from "react";
import UnitInformationFlow from "@/components/properties/UnitInformationFlow";

export const metadata: Metadata = {
  title: "Unit Information | Propease Dashboard",
  description: "Unit details and leasing information.",
};

export default async function UnitInformationPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;

  return <UnitInformationFlow unitId={unitId} />;
}
