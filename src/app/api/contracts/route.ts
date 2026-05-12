import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, requireAuth } from "@/lib/api";

const createContractSchema = z.object({
  unitId: z.string().min(1),
  tenantId: z.string().min(1),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  monthlyRent: z.number().positive(),
  securityDeposit: z.number().min(0),
});

export async function GET() {
  const { error, session } = await requireAuth(["LANDLORD", "TENANT"]);
  if (error || !session) {
    return error;
  }

  if (session.role === "LANDLORD") {
    const contracts = await prisma.contract.findMany({
      where: { unit: { property: { landlordId: session.userId } } },
      include: {
        tenant: { select: { id: true, name: true, email: true } },
        unit: { include: { property: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ contracts });
  }

  const contracts = await prisma.contract.findMany({
    where: { tenantId: session.userId },
    include: { unit: { include: { property: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ contracts });
}

export async function POST(request: NextRequest) {
  const { error, session } = await requireAuth(["LANDLORD"]);
  if (error || !session) {
    return error;
  }

  const body = await request.json().catch(() => null);
  const parsed = createContractSchema.safeParse(body);
  if (!parsed.success) {
    return apiError("Invalid request payload.");
  }

  const unit = await prisma.unit.findUnique({
    where: { id: parsed.data.unitId },
    include: { property: true },
  });

  if (!unit || unit.property.landlordId !== session.userId) {
    return apiError("Unit not found.", 404);
  }

  const tenant = await prisma.user.findUnique({
    where: { id: parsed.data.tenantId },
    select: { id: true, role: true },
  });

  if (!tenant || tenant.role !== "TENANT") {
    return apiError("Tenant not found.", 404);
  }

  const contract = await prisma.contract.create({
    data: {
      ...parsed.data,
      status: "ACTIVE",
    },
    include: {
      tenant: { select: { id: true, name: true, email: true } },
      unit: { include: { property: true } },
    },
  });

  await prisma.unit.update({
    where: { id: parsed.data.unitId },
    data: { isOccupied: true },
  });

  return NextResponse.json({ contract }, { status: 201 });
}
