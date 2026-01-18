import Link from "next/link";

export default function ProductPage() {
  const productId = 123;
  return (
    <>
      <h1>Welcome to the Product Page</h1>
      <h2>
        <Link href="/products/1">produce 1</Link>
      </h2>
      <h2>
        <Link href="/products/2">produce 2</Link>
      </h2>
      <h2>
        <Link href="/products/3" replace>
          produce 3
        </Link>
      </h2>
      <h2>
        <Link href={`/products/${productId}`}>produce {productId}</Link>
      </h2>
    </>
  );
}
