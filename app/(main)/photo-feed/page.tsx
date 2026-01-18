import Link from "next/link";
import wallpapers from "./wallpapers";
import Image from "next/image";

export default function PhotoFeedPage() {
  return (
    <>
      <Link href="/">Go back to home</Link>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        {wallpapers.map((wallpaper) => (
          <Link
            href={`/photo-feed/${wallpaper.id}`}
            key={wallpaper.id}
            style={{ border: "1px solid #ccc", padding: "8px" }}
          >
            <Image
              src={wallpaper.src}
              alt={wallpaper.name}
              width={280}
              style={{ objectFit: "cover" }}
            />
            <h3>{wallpaper.name}</h3>
          </Link>
        ))}
      </div>
    </>
  );
}
