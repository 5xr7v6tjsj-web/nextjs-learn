type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

import { Suspense } from "react";
import { Author } from "./author";

export default async function PostsSequentialPage() {
  const response1 = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });
  if (!response1.ok) {
    throw new Error("Failed to fetch post 1");
  }
  const posts: Post[] = await response1.json();

  const filteredPosts = posts.filter((post) => post.id % 10 === 1);
  if (filteredPosts.length === 0) {
    throw new Error("Post with ID 1 not found");
  }

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-8">
        Posts Fetched Sequentially
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="border p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-bold mb-4">{post.title}</h2>
            <p className="text-gray-700">{post.body}</p>
            <Suspense fallback={<div>Loading author...</div>}>
              <Author userId={post.userId} />
            </Suspense>
          </div>
        ))}
      </div>
    </div>
  );
}
