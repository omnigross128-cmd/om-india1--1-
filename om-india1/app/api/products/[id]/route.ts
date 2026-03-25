import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "dynamic-products.json");

function readProducts() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function writeProducts(products: unknown[]) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const products = readProducts();
  const index = products.findIndex(
    (p: { id: number | string }) => String(p.id) === params.id
  );

  if (index === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  products[index] = {
    ...products[index],
    name: body.name?.trim() ?? products[index].name,
    category: body.category ?? products[index].category,
    description: body.description?.trim() ?? products[index].description,
    image: body.image ?? products[index].image,
    features: Array.isArray(body.features) ? body.features : products[index].features,
    applications: Array.isArray(body.applications) ? body.applications : products[index].applications,
  };

  writeProducts(products);
  return NextResponse.json(products[index]);
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const products = readProducts();
  const filtered = products.filter(
    (p: { id: number | string }) => String(p.id) !== params.id
  );

  if (filtered.length === products.length) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  writeProducts(filtered);
  return NextResponse.json({ success: true });
}
