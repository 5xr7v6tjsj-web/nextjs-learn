import Image from "next/image";
import wallpapers, { wallpaper } from "../wallpapers";

export default async function PhotoFeedDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const wallpaper = wallpapers.find((wallpaper) => wallpaper.id === id);
  if (!wallpaper) {
    return <h1>Photo not found</h1>;
  }
  return (
    <>
      <h1>Photo Feed Detail Page</h1>
      <h1>{wallpaper.name}</h1>
      <Image src={wallpaper.src} alt={wallpaper.name} width={560} />
    </>
  );
}
