"use client";

export default function Error({ error }: { error: Error }) {
  console.error(error);
  return (
    <div>Something went wrong while loading data-fetch/server-client page.</div>
  );
}
