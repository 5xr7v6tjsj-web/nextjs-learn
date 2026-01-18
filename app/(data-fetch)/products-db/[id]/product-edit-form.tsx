"use client";

import { useActionState } from "react";
import { FormState, editProduct } from "@/actions/products";
import { Product } from "../page";

export default function EditProductPage({ product }: { product: Product }) {
  const initialState: FormState = {
    error: {},
  };

  const editProductWithId = editProduct.bind(null, product.id);

  const [state, formActive, isPending] = useActionState(
    editProductWithId,
    initialState
  );
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Create New Product</h1>
      <form action={formActive} className="space-y-4 max-w-md">
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 rounded"
            name="title"
            defaultValue={product?.title}
          />
          {state.error.title && (
            <p className="text-red-500">{state.error.title}</p>
          )}
        </div>
        <div>
          <label className="block mb-1 font-medium">Price</label>
          <input
            type="number"
            step="0.01"
            className="w-full border border-gray-300 p-2 rounded"
            name="price"
            defaultValue={product?.price}
          />
          {state.error.price && (
            <p className="text-red-500">{state.error.price}</p>
          )}
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            className="w-full border border-gray-300 p-2 rounded"
            name="description"
            defaultValue={product?.description ?? ""}
          />
          {state.error.description && (
            <p className="text-red-500">{state.error.description}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {isPending ? "Editing..." : "Edit Product"}
        </button>
      </form>
    </div>
  );
}
