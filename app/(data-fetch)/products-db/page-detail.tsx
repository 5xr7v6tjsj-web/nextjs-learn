"use client";

import { removeProduct } from "@/actions/products";
import { useOptimistic } from "react";
import Link from "next/link";
import Form from "next/form";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string | null;
};

export const ProductsDetail = ({ products }: { products: Product[] }) => {
  const [optimisticProducts, setOptimisticProducts] = useOptimistic(
    products,
    (currentProducts: Product[], productId: number) => {
      return currentProducts.filter((product) => product.id !== productId);
    }
  );

  const removeProductById = async (productId: number) => {
    setOptimisticProducts(productId);
    await removeProduct(productId);
  };

  return (
    <div>
      <h1>Products from Database</h1>
      <ul className="space-y-4 p-4">
        {optimisticProducts.map((product) => (
          <li
            key={product.id}
            className="p-4 bg-white shadow-md rounded-lg text-gray-700"
          >
            <h2 className="text-xl font-semibold">
              <Link href={`products-db/${product.id}`}>{product.title}</Link>
            </h2>
            <p className="text-gray-600">Price: ${product.price}</p>
            <p className="text-gray-600">{product.description}</p>
            <Form action={removeProductById.bind(null, product.id)}>
              <button
                type="submit"
                className="px-4 py-2 mt-4 text-white bg-red-500 rounded-md"
              >
                Delete
              </button>
            </Form>
          </li>
        ))}
      </ul>
    </div>
  );
};
