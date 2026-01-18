export default async function articleLayout({
  children,
  params,
  searchParams,
}: {
  children: React.ReactNode;
  params: Promise<{ articleId: string }>;
  searchParams?: Promise<{ lang?: string | string[] }>;
}) {
  const { articleId } = await params;
  const { lang } = (await searchParams) ?? {};

  return (
    <div>
      <h2>Article Layout</h2>
      <p>
        articleId: <strong>{articleId}</strong> — lang: <strong>{lang}</strong>
      </p>
      <div>{children}</div>
    </div>
  );
}
