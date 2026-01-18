import Modal from "@/components/modal";
import Image from "next/image";
import wallpapersImages from "../../wallpapers";

export default async function PhotoFeedPhotoModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const wallpaper = wallpapersImages.find((w) => w.id === id);
  if (!wallpaper) {
    return null;
  }
  return (
    <Modal>
      <Image
        src={wallpaper.src}
        alt={wallpaper.name}
        width={500}
        height={500}
      />
    </Modal>
  );
}
