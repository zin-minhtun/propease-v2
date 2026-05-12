import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, requireAuth } from "@/lib/api";

const createUnitSchema = z.object({
  propertyId: z.string().min(1),
  unitNumber: z.string().min(1),
  bedrooms: z.number().int().min(0),
  bathrooms: z.number().int().min(0),
  monthlyRent: z.number().positive(),
});

export async function GET(request: NextRequest) {
  const { error, session } = await requireAuth(["LANDLORD", "TENANT"]);
  if (error || !session) {
    return error;
  }

  const propertyId = request.nextUrl.searchParams.get("propertyId");
  if (!propertyId) {
    return apiError("propertyId is required.");
  }

  if (session.role === "LANDLORD") {
    const property = await prisma.property.findFirst({
      where: { id: propertyId, landlordId: session.userId },
      select: { id: true },
    });
    if (!property) {
      return apiError("Property not found.", 404);
    }

    const units = await prisma.unit.findMany({
      where: { propertyId },
      orderBy: { unitNumber: "asc" },
    });
    return NextResponse.json({ units });
  }

  const units = await prisma.unit.findMany({
    where: {
      propertyId,
      contracts: {
        some: {
          tenantId: session.userId,
          status: "ACTIVE",
        },
      },
    },
    orderBy: { unitNumber: "asc" },
  });
  return NextResponse.json({ units });
}

export async function POST(request: NextRequest) {
  const { error, session } = await requireAuth(["LANDLORD"]);
  if (error || !session) {
    return error;
  }

  const body = await request.json().catch(() => null);
  const parsed = createUnitSchema.safeParse(body);
  if (!parsed.success) {
    return apiError("Invalid request payload.");
  }

  const property = await prisma.property.findFirst({
    where: { id: parsed.data.propertyId, landlordId: session.userId },
    select: { id: true },
  });

  if (!property) {
    return apiError("Property not found.", 404);
  }

  const unit = await prisma.unit.create({
    data: parsed.data,
  });

  return NextResponse.json({ unit }, { status: 201 });
}
