import { createProduct } from "@/app/prisma-db";

export async function POST(request: Request) {
  const body = await request.json();
  const { title, price, description } = body;

  const newProduct = await createProduct({ title, price, description });

  return new Response(JSON.stringify(newProduct), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}
