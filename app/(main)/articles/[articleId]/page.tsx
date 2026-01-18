"use client";
import Link from "next/link";
import { use } from "react";
import { useSearchParams } from "next/navigation";

export default function ArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: "en" | "fr" | "es" }>;
}) {
  const { articleId } = use(params);
  const { lang = "en" } = use(searchParams);

  const clientSearchParams = useSearchParams();
  const activeLang = clientSearchParams?.get("lang") ?? lang ?? "en";

  const linkClass = (l: string) =>
    activeLang === l
      ? "font-semibold text-blue-600 underline"
      : "text-gray-600 hover:text-blue-500";

  return (
    <div>
      <h1>Article Page</h1>
      <p>Article ID: {articleId}</p>
      <p>Language: {activeLang}</p>
      <div className="space-x-4">
        <Link
          className={linkClass("en")}
          href={`/articles/${articleId}?lang=en`}
        >
          Go to en Article
        </Link>
        <Link
          className={linkClass("fr")}
          href={`/articles/${articleId}?lang=fr`}
        >
          Go to fr Article
        </Link>
        <Link
          className={linkClass("es")}
          href={`/articles/${articleId}?lang=es`}
        >
          Go to es Article
        </Link>
      </div>
    </div>
  );
}
