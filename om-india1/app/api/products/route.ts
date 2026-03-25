import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "dynamic-products.json");

function readProducts() {
  try {
    const content = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

function writeProducts(products: unknown[]) {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
}

export async function GET() {
  const products = readProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || !body.category || !body.description) {
    return NextResponse.json(
      { error: "name, category, and description are required" },
      { status: 400 }
    );
  }

  const products = readProducts();

  const newProduct = {
    id: Date.now(),
    name: body.name.trim(),
    category: body.category,
    description: body.description.trim(),
    image: body.image || "",
    features: Array.isArray(body.features) ? body.features : [],
    applications: Array.isArray(body.applications) ? body.applications : [],
    isDynamic: true,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  writeProducts(products);

  return NextResponse.json(newProduct, { status: 201 });
}
