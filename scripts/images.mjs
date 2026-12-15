// public/images/projects/<프로젝트 slug>/ 폴더의 사진을 읽어서
// 사진 목록과 크기(가로·세로)를 data/images.generated.ts 파일로 정리해요.
// npm run dev, npm run build를 할 때 자동으로 먼저 실행돼요. (package.json의 predev, prebuild)
// 직접 실행: npm run images

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const photosDir = join(root, "public/images/projects");
const outFile = join(root, "data/images.generated.ts");
const extensions = /\.(jpe?g|png|webp)$/i;

// 파일 앞부분만 읽어서 사진 크기를 알아내요. (추가 프로그램 없이)
function imageSize(buffer) {
  // PNG
  if (buffer.toString("ascii", 1, 4) === "PNG") {
    return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
  }
  // WebP
  if (buffer.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8 ") {
      return [buffer.readUInt16LE(26) & 0x3fff, buffer.readUInt16LE(28) & 0x3fff];
    }
    if (chunk === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
    }
    if (chunk === "VP8X") {
      return [buffer.readUIntLE(24, 3) + 1, buffer.readUIntLE(27, 3) + 1];
    }
  }
  // JPEG: SOF 표시를 찾아서 크기를 읽어요
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      const isSof =
        marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSof) {
        return [buffer.readUInt16BE(offset + 7), buffer.readUInt16BE(offset + 5)];
      }
      offset += 2 + length;
    }
  }
  return undefined;
}

const result = {};
const folders = readdirSync(photosDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const folder of folders) {
  const files = readdirSync(join(photosDir, folder))
    .filter((file) => extensions.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  result[folder] = {};
  for (const file of files) {
    const size = imageSize(readFileSync(join(photosDir, folder, file)));
    if (!size) {
      console.warn(`[images] 크기를 읽지 못했어요: ${folder}/${file}`);
      continue;
    }
    result[folder][file] = size;
  }
}

const body = Object.entries(result)
  .map(([folder, files]) => {
    const lines = Object.entries(files)
      .map(([file, [w, h]]) => `    "${file}": [${w}, ${h}],`)
      .join("\n");
    return `  "${folder}": {\n${lines}\n  },`;
  })
  .join("\n");

writeFileSync(
  outFile,
  `// 자동으로 만들어지는 파일이에요. 직접 고치지 마세요. (scripts/images.mjs)
// 프로젝트 폴더별 사진 목록과 크기 [가로, 세로]

export const photoSizes: Record<string, Record<string, [number, number]>> = {
${body}
};
`,
);

const count = Object.values(result).reduce((n, files) => n + Object.keys(files).length, 0);
console.log(`[images] 사진 ${count}장 (${folders.length}개 프로젝트) 정리 완료`);
