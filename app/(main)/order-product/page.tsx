"use client";
import { useRouter, redirect } from "next/navigation";

export default function orderProductPage() {
  const router = useRouter();
  const handleClick = () => {
    // router.push("/");
    redirect("/");
  };
  return (
    <>
      <h1>Order Product Page</h1>
      <button onClick={handleClick}>place order</button>
    </>
  );
}
