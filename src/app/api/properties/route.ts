import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, requireAuth } from "@/lib/api";

const createPropertySchema = z.object({
  title: z.string().min(2),
  address: z.string().min(4),
  city: z.string().min(2),
  country: z.string().min(2),
});

export async function GET() {
  const { error, session } = await requireAuth(["LANDLORD", "TENANT"]);
  if (error || !session) {
    return error;
  }

  if (session.role === "LANDLORD") {
    const properties = await prisma.property.findMany({
      where: { landlordId: session.userId },
      include: { units: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ properties });
  }

  const contracts = await prisma.contract.findMany({
    where: { tenantId: session.userId },
    include: { unit: { include: { property: true } } },
    orderBy: { createdAt: "desc" },
  });
  const properties = contracts.map((contract) => contract.unit.property);
  return NextResponse.json({ properties });
}

export async function POST(request: NextRequest) {
  const { error, session } = await requireAuth(["LANDLORD"]);
  if (error || !session) {
    return error;
  }

  const body = await request.json().catch(() => null);
  const parsed = createPropertySchema.safeParse(body);

  if (!parsed.success) {
    return apiError("Invalid request payload.");
  }

  const property = await prisma.property.create({
    data: {
      landlordId: session.userId,
      ...parsed.data,
    },
  });

  return NextResponse.json({ property }, { status: 201 });
}
