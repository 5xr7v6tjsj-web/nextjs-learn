type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

type Albm = {
  userId: number;
  id: number;
  title: string;
};

async function fetchPosts(userId: number): Promise<Post[]> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return response.json();
}

async function fetchAlbums(userId: number): Promise<Albm[]> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/albums?userId=${userId}`,
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error("Failed to fetch albums");
  }
  return response.json();
}

export default async function UserParallelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const userId = parseInt((await params).id, 10);

  const [posts, albums] = await Promise.all([
    fetchPosts(userId),
    fetchAlbums(userId),
  ]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-8">
        User {userId} - Posts and Albums Fetched in Parallel
      </h1>

      <div className="flex gap-12">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Posts</h2>
          <ul className="space-y-6">
            {posts.map((post) => (
              <li
                key={post.id}
                className="border p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                <p className="text-gray-700">{post.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Albums</h2>
          <ul className="space-y-6">
            {albums.map((album) => (
              <li
                key={album.id}
                className="border p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold">{album.title}</h3>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
