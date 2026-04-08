import fs from "node:fs";
import path from "node:path";

/**
 * 절대 URL이 필요한 OG/Twitter 메타용.
 * 배포 시 NEXT_PUBLIC_SITE_URL(권장) 또는 Vercel의 VERCEL_URL 사용.
 */
export function getMetadataBase(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    try {
      const u = explicit.endsWith("/") ? explicit : `${explicit}/`;
      return new URL(u);
    } catch {
      /* ignore invalid */
    }
  }
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return new URL(`https://${vercel}`);
  }
  return new URL("http://localhost:3000");
}

/** public/og-image.png 이 없으면 아바타 이미지 경로 사용 */
export function getOgImagePath(): "/og-image.png" | "/avatar.png" {
  const file = path.join(process.cwd(), "public", "og-image.png");
  return fs.existsSync(file) ? "/og-image.png" : "/avatar.png";
}
