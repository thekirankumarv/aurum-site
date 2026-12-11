export const SITE = "https://aurumrates.vercel.app";
export const REPO = "https://github.com/thekirankumarv/aurum";
export const RELEASES = `${REPO}/releases`;
export const COFFEE = "https://buymeacoffee.com/thekirankumarv";
export const LATEST = `${RELEASES}/latest`;
const API = "https://api.github.com/repos/thekirankumarv/aurum/releases/latest";

export type Latest = { version: string; url: string; size: number };

/** Newest APK on the repo; null falls back to the releases page. */
export async function latest(): Promise<Latest | null> {
  try {
    const res = await fetch(API, { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const r = await res.json();
    const apk = (r.assets ?? []).find((a: { name: string }) => a.name.endsWith(".apk"));
    if (!apk) return null;
    return { version: String(r.tag_name).replace(/^v/i, ""), url: apk.browser_download_url, size: apk.size };
  } catch {
    return null;
  }
}
