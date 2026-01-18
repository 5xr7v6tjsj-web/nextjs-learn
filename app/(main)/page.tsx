"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { Search } from "@/components/search";
import { Counter } from "@/components/counter";

export default function HomePage() {
  const theme = useTheme();
  return (
    <>
      <h1 style={{ color: theme.color.primary }}>Welcome to the Home Page</h1>
      <Search></Search>
      <Counter></Counter>
      <Link href="/blog">Go to Blog</Link>
      <Link href="/products">Go to Products</Link>
      <Link href="/articles/article-1?lang=en">Go to en Article</Link>
      <Link href="/articles/article-1?lang=fr">Go to fr Article</Link>
    </>
  );
}
