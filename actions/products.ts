"use server";

import { createProduct, updateProduct, deleteProduct } from "@/app/prisma-db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type Errors = {
  title?: string;
  price?: string;
  description?: string;
};

export type FormState = {
  error: Errors;
};

async function createNewProduct(prevState: FormState, data: FormData) {
  const title = data.get("title") as string;
  const price = parseFloat(data.get("price") as string);
  const description = data.get("description") as string;

  const errors: Errors = {};

  if (!title || title.length < 3) {
    errors.title = "Title must be at least 3 characters long.";
  }

  if (isNaN(price) || price <= 0) {
    errors.price = "Price must be a positive number.";
  }

  if (!description || description.length < 10) {
    errors.description = "Description must be at least 10 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return { error: errors };
  }

  await createProduct({ title, price, description });
  redirect("/products-db");
  return { error: {} };
}

async function editProduct(id: number, prevState: FormState, data: FormData) {
  const title = data.get("title") as string;
  const price = parseFloat(data.get("price") as string);
  const description = data.get("description") as string;

  const errors: Errors = {};

  if (!title || title.length < 3) {
    errors.title = "Title must be at least 3 characters long.";
  }

  if (isNaN(price) || price <= 0) {
    errors.price = "Price must be a positive number.";
  }

  if (!description || description.length < 10) {
    errors.description = "Description must be at least 10 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return { error: errors };
  }

  await updateProduct(id, { title, price, description });
  redirect("/products-db");
  return { error: {} };
}

async function removeProduct(id: number) {
  await deleteProduct(id);
  revalidatePath("/products-db");
}

export { createNewProduct, editProduct, removeProduct };
