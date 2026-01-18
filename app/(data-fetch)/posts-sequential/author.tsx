type Author = {
  id: number;
  name: string;
};

export async function Author({ userId }: { userId: number }) {
  const author = await fetchAuthor(userId);
  return <div className="text-lg font-semibold">Writer by: {author.name}</div>;
}

async function fetchAuthor(authorId: number): Promise<Author> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${authorId}`,
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error("Failed to fetch author");
  }
  return response.json();
}
