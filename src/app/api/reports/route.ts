import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const reports = await prisma.vehicleReport.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    select: {
      id: true,
      query: true,
      queryType: true,
      riskLevel: true,
      riskScore: true,
      status: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ reports });
}
