import type { CharacterJson } from "hanzi-writer";

// 本地打包的 30 个汉字笔画数据（来源 hanzi-writer-data，离线可用）
const modules = import.meta.glob("./*.json", {
  eager: true,
  import: "default",
}) as Record<string, CharacterJson>;

const cache: Record<string, CharacterJson> = {};
for (const [path, data] of Object.entries(modules)) {
  const char = path.replace("./", "").replace(".json", "");
  cache[char] = data;
}

export function hasStrokeData(char: string): boolean {
  return !!cache[char];
}

export function strokeCount(char: string): number {
  return cache[char]?.strokes.length ?? 0;
}

/** 取原始笔画数据（轮廓路径 + 中线） */
export function getCharData(char: string): CharacterJson | undefined {
  return cache[char];
}

export const charDataLoader = (
  char: string,
  onLoad: (data: CharacterJson) => void,
  onError: (err?: unknown) => void,
) => {
  const data = cache[char];
  if (data) {
    onLoad(data);
  } else {
    onError(new Error(`缺少 ${char} 的笔画数据`));
  }
};
