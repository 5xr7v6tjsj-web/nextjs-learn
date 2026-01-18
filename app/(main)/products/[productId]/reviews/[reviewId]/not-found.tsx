"use client";

import { usePathname } from "next/navigation";

export default function ReviewNotFoundPage() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/");
  const productId = pathSegments[2];
  const reviewId = pathSegments[4];
  return (
    <h1>
      Review {reviewId} for Product {productId} Not Found
    </h1>
  );
}
