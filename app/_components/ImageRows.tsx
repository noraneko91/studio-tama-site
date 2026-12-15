import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

type Row =
  | { kind: "wide"; image: ProjectImage }
  | { kind: "pair"; images: [ProjectImage, ProjectImage] }
  | { kind: "single"; image: ProjectImage };

const isPortrait = (image: ProjectImage) => image.height > image.width;

// 사진을 정돈된 줄로 나눠요.
// 가로 사진은 한 줄을 꽉 채우고, 세로 사진은 두 장씩 나란히 놓아요.
// 짝이 없는 세로 사진은 반 폭으로, 왼쪽·오른쪽을 번갈아 놓아요.
function toRows(images: ProjectImage[]): Row[] {
  const rows: Row[] = [];
  for (let i = 0; i < images.length; i++) {
    const image = images[i];
    const next = images[i + 1];
    if (!isPortrait(image)) {
      rows.push({ kind: "wide", image });
    } else if (next && isPortrait(next)) {
      rows.push({ kind: "pair", images: [image, next] });
      i++;
    } else {
      rows.push({ kind: "single", image });
    }
  }
  return rows;
}

export default function ImageRows({
  images,
  alt,
}: {
  images: ProjectImage[];
  alt: string;
}) {
  let singles = 0;
  return (
    <div className="flex flex-col gap-3 md:gap-5">
      {toRows(images).map((row) => {
        if (row.kind === "wide") {
          return (
            <Photo key={row.image.src} image={row.image} alt={alt} sizes="100vw" />
          );
        }
        if (row.kind === "pair") {
          return (
            <div key={row.images[0].src} className="grid grid-cols-2 gap-3 md:gap-5">
              {row.images.map((image) => (
                <Photo key={image.src} image={image} alt={alt} sizes="50vw" crop />
              ))}
            </div>
          );
        }
        const right = singles++ % 2 === 1;
        return (
          <div
            key={row.image.src}
            className={`w-full md:w-1/2 ${right ? "md:ml-auto md:pl-2.5" : "md:pr-2.5"}`}
          >
            <Photo image={row.image} alt={alt} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        );
      })}
    </div>
  );
}

// crop: 나란히 놓인 두 장의 높이를 3:4로 맞춰요.
function Photo({
  image,
  alt,
  sizes,
  crop = false,
}: {
  image: ProjectImage;
  alt: string;
  sizes: string;
  crop?: boolean;
}) {
  return (
    <div className="reveal overflow-hidden bg-tint">
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className={`h-auto w-full ${crop ? "aspect-[3/4] object-cover" : ""}`}
      />
    </div>
  );
}
