import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// 从 .env 读取 DATABASE_URL
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaBetterSqlite3({
  url: databaseUrl,
});

// ✅ 必须传入 adapter
const prisma = new PrismaClient({ adapter });

const seedProducts = async () => {
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        {
          title: "Product 1",
          price: 19.99,
          description: "Description for Product 1",
        },
        {
          title: "Product 2",
          price: 29.99,
          description: "Description for Product 2",
        },
        {
          title: "Product 3",
          price: 39.99,
          description: "Description for Product 3",
        },
      ],
    });
    console.log("Seeded products to the database.");
  }
};

seedProducts();

export async function getProducts(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (query) {
    return prisma.product.findMany({
      where: {
        OR: [
          { title: { contains: query } },
          { description: { contains: query } },
        ],
      },
    });
  }

  return prisma.product.findMany();
}

export async function getProductById(productId: string) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.findUnique({
    where: { id: parseInt(productId, 10) },
  });
}

export async function createProduct(data: {
  title: string;
  price: number;
  description: string;
}) {
  return prisma.product.create({ data });
}

export async function updateProduct(
  productId: number,
  data: { title?: string; price?: number; description?: string }
) {
  return prisma.product.update({
    where: { id: productId },
    data,
  });
}

export async function deleteProduct(productId: number) {
  return prisma.product.delete({
    where: { id: productId },
  });
}

// export async function getReviewsByProductId(productId: string) {
//   return prisma.review.findMany({
//     where: { productId: parseInt(productId, 10) },
//   });
// }
