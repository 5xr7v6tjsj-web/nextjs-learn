import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "Blog Page",
    template: "%s | Blog Page",
  },
  description: "This is the blog page.",
};

export default async function BlogPage() {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate a delay
  return (
    <>
      <h1>This is the Blog Page</h1>
      <Link href="/">go back to home</Link>
    </>
  );
}
