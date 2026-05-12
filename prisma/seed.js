/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const landlordPassword = await bcrypt.hash("Landlord@123", 10);
  const tenantPassword = await bcrypt.hash("Tenant@123", 10);

  const landlord = await prisma.user.upsert({
    where: { email: "landlord@propease.local" },
    update: {},
    create: {
      name: "Demo Landlord",
      email: "landlord@propease.local",
      passwordHash: landlordPassword,
      role: "LANDLORD",
    },
  });

  const tenant = await prisma.user.upsert({
    where: { email: "tenant@propease.local" },
    update: {},
    create: {
      name: "Demo Tenant",
      email: "tenant@propease.local",
      passwordHash: tenantPassword,
      role: "TENANT",
    },
  });

  const property = await prisma.property.create({
    data: {
      landlordId: landlord.id,
      title: "Sunset Apartment",
      address: "123 Lake Road",
      city: "Yangon",
      country: "Myanmar",
    },
  });

  const unit = await prisma.unit.create({
    data: {
      propertyId: property.id,
      unitNumber: "A-101",
      bedrooms: 2,
      bathrooms: 1,
      monthlyRent: 450,
      isOccupied: true,
    },
  });

  await prisma.contract.create({
    data: {
      unitId: unit.id,
      tenantId: tenant.id,
      startDate: new Date("2026-01-01"),
      endDate: new Date("2026-12-31"),
      monthlyRent: 450,
      securityDeposit: 900,
      status: "ACTIVE",
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
