let parsedCache: Record<string, string[]> | null = null;

function parseWorkScreens(): Record<string, string[]> {
  if (parsedCache) return parsedCache;
  const raw = process.env.NEXT_PUBLIC_WORK_SCREENS;
  if (!raw) {
    parsedCache = {};
    return parsedCache;
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    parsedCache = parsed && typeof parsed === 'object' ? (parsed as Record<string, string[]>) : {};
  } catch {
    parsedCache = {};
  }
  return parsedCache;
}

export function getWorkScreens(slug: string): string[] {
  return parseWorkScreens()[slug] ?? [];
}
