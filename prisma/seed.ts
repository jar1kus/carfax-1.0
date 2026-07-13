import { createHash } from "node:crypto";
import { PrismaClient, type Prisma } from "@prisma/client";
import { fetchVehicleData } from "../src/lib/data-sources/vehicle";

const prisma = new PrismaClient();

async function main() {
  const { report, sources } = await fetchVehicleData("VF1RFB00X68543210");
  const reportPayload = report as unknown as Prisma.InputJsonValue;
  const sourcePayload = sources as unknown as Prisma.InputJsonValue;
  const reportHash = createHash("sha256").update(`${report.query}:${JSON.stringify(report)}`).digest("hex");

  await prisma.vehicleReport.upsert({
    where: { reportHash },
    update: {
      payload: reportPayload,
      sources: sourcePayload,
      query: report.query,
      queryType: report.queryType,
      vin: report.vin,
      plate: report.plate,
      riskLevel: report.riskLevel,
      riskScore: report.riskScore,
      status: "PARTIAL",
    },
    create: {
      query: report.query,
      queryType: report.queryType,
      vin: report.vin,
      plate: report.plate,
      payload: reportPayload,
      sources: sourcePayload,
      riskLevel: report.riskLevel,
      riskScore: report.riskScore,
      status: "PARTIAL",
      reportHash,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
