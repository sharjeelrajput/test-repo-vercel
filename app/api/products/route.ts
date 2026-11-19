import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error("GET /api/products failed:", error);
    return NextResponse.json({ success: false, message: "Unable to fetch products" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : null;
    const price = Number(body.price);

    if (!name || !Number.isFinite(price) || price < 0) {
      return NextResponse.json({ success: false, message: "A product name and valid non-negative price are required" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: { name, description, price },
    });
    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return NextResponse.json({ success: false, message: "Unable to create product" }, { status: 500 });
  }
}
