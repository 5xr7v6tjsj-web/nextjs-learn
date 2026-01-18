import { Metadata } from "next";

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ productId: "1" }, { productId: "2" }, { productId: "3" }];
}

type props = {
  params: Promise<{ productId: string }>;
};

export async function generateMetadata({ params }: props): Promise<Metadata> {
  const productId = (await params).productId;
  const description = await new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`This is the detail page for product ${productId}.`);
    }, 100);
  });
  return {
    title: `Product Detail - ${productId}`,
    description: description,
  };
}

export default async function ProductDetailPage({ params }: props) {
  const productId = (await params).productId;
  return <h1>Product Detail Page {productId}</h1>;
}
