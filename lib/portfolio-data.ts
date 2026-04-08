/** Single source for UI + system prompt context */

export const PROFILE = {
  name: "성구",
  role: "인디웨이",
  tagline: "프로덕트 빌더 · Micro SaaS · AI 활용 제작",
} as const;

export const INTRO = {
  bio: "대기업과 스타트업에서 소프트웨어를 개발한 경험을 바탕으로, 현재는 인디웨이에서 독립적으로 프로덕트를 만들고 있습니다. AI 도구를 업무 흐름에 녹여 아이디어를 빠르게 구현하는 데 집중하고 있으며, 제작 과정과 인사이트는 글·영상·뉴스레터로 정리해 공유하고 있습니다.",
  keywords: [
    "1인 기업",
    "인디 해커",
    "Micro SaaS",
    "AI",
    "크리에이터",
    "저자",
  ] as const,
};

export type ProjectItem =
  | {
      kind: "saas";
      badge: string;
      name: string;
      description: string;
      url: string;
      stack: { label: string; icon: string; color: string }[];
    }
  | {
      kind: "book";
      badge: string;
      name: string;
      subtitle: string;
      publisher: string;
      url: string;
    };

export const PROJECTS: ProjectItem[] = [
  {
    kind: "saas",
    badge: "Micro SaaS",
    name: "프로덕트로그",
    description: "1인 개발자를 위한 피드백·프로덕트 관리 SaaS",
    url: "https://productlog.xyz",
    stack: [
      { label: "Next.js", icon: "nextdotjs", color: "000000" },
      { label: "Convex", icon: "convex", color: "FF6B4A" },
      { label: "Clerk", icon: "clerk", color: "6C47FF" },
      { label: "Shadcn", icon: "shadcnui", color: "000000" },
      { label: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
    ],
  },
  {
    kind: "saas",
    badge: "Micro SaaS",
    name: "인디로그",
    description: "1인 기업가를 위한 프로필·포트폴리오 플랫폼",
    url: "https://indielog.xyz",
    stack: [
      { label: "Next.js", icon: "nextdotjs", color: "000000" },
      { label: "Convex", icon: "convex", color: "FF6B4A" },
      { label: "Clerk", icon: "clerk", color: "6C47FF" },
      { label: "Shadcn", icon: "shadcnui", color: "000000" },
      { label: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
    ],
  },
  {
    kind: "book",
    badge: "바이브 코딩 입문서",
    name: "커서×AI로 완성하는 나만의 웹 서비스",
    subtitle: "Cursor를 활용한 웹 서비스 제작 실전서",
    publisher: "길벗",
    url: "https://product.kyobobook.co.kr/detail/S000218729929",
  },
  {
    kind: "book",
    badge: "AI 입문서",
    name: "제미나이로 일 잘하는 법",
    subtitle: "Gemini를 활용한 업무 생산성 가이드",
    publisher: "길벗",
    url: "https://product.kyobobook.co.kr/detail/S000219506535",
  },
];

export const SKILL_GROUPS = [
  {
    title: "프론트엔드",
    items: [
      { label: "React", icon: "react", color: "61DAFB" },
      { label: "Next.js", icon: "nextdotjs", color: "000000" },
      { label: "TypeScript", icon: "typescript", color: "3178C6" },
      { label: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
      { label: "Shadcn", icon: "shadcnui", color: "000000" },
    ],
  },
  {
    title: "백엔드 & 인프라",
    items: [
      { label: "Convex", icon: "convex", color: "FF6B4A" },
      { label: "Clerk", icon: "clerk", color: "6C47FF" },
      { label: "Vercel", icon: "vercel", color: "000000" },
      { label: "Turborepo", icon: "turborepo", color: "EF4444" },
    ],
  },
  {
    title: "AI 도구",
    items: [
      { label: "Cursor", icon: "cursor", color: "000000" },
      { label: "Claude Code", icon: "anthropic", color: "D4A27F" },
      { label: "Google AI Studio", icon: "google", color: "4285F4" },
      { label: "Gemini API", icon: "googlegemini", color: "8E75B2" },
    ],
  },
  {
    title: "기획 & 프로젝트 관리",
    items: [{ label: "Notion", icon: "notion", color: "000000" }],
  },
  {
    title: "디자인",
    items: [{ label: "Figma", icon: "figma", color: "F24E1E" }],
  },
] as const;

/** 최신순(현재 → 과거) */
export const EXPERIENCE = [
  {
    period: "2024 — 현재",
    title: "대표 · 프로덕트 빌더",
    org: "인디웨이",
    detail: "Micro SaaS·웹·앱 제작, 오픈소스 기여, 도서 집필, 콘텐츠·뉴스레터 운영",
  },
  {
    period: "2022 — 2024",
    title: "프론트엔드 리드",
    org: "핀테크 스타트업",
    detail: "제품 UI·프론트엔드 아키텍처 및 개발 리딩",
  },
  {
    period: "2020 — 2022",
    title: "풀스택 개발자",
    org: "헬스케어 스타트업",
    detail: "서비스 기획·백엔드·프론트엔드 구현",
  },
  {
    period: "2016 — 2019",
    title: "소프트웨어 엔지니어",
    org: "대기업",
    detail: "엔터프라이즈 소프트웨어 설계·개발·운영",
  },
] as const;

export const CONTACTS = [
  {
    label: "웹사이트",
    value: "seonggoos.com",
    href: "https://seonggoos.com",
    icon: "globe" as const,
  },
  {
    label: "이메일",
    value: "seonggoos@indieway.xyz",
    href: "mailto:seonggoos@indieway.xyz",
    icon: "mail" as const,
  },
  {
    label: "GitHub",
    value: "github.com/seonggoos",
    href: "https://github.com/seonggoos",
    icon: "github" as const,
  },
  {
    label: "YouTube",
    value: "@seonggoos",
    href: "https://youtube.com/@seonggoos",
    icon: "youtube" as const,
  },
  {
    label: "뉴스레터",
    value: "story.seonggoos.com",
    href: "https://story.seonggoos.com",
    icon: "newsletter" as const,
  },
] as const;

/** Plain-text facts for Gemini system prompt */
export function buildPortfolioContextBlock(): string {
  const projectLines = PROJECTS.map((p) => {
    if (p.kind === "saas") {
      return `- [${p.badge}] ${p.name}: ${p.description} (${p.stack.map((s) => s.label).join(", ")}) — ${p.url}`;
    }
    return `- [도서/${p.badge}] ${p.name} — ${p.subtitle} (출판: ${p.publisher}) — ${p.url}`;
  }).join("\n");

  const skillLines = SKILL_GROUPS.map(
    (g) => `${g.title}: ${g.items.map((i) => i.label).join(", ")}`,
  ).join("\n");

  const expLines = EXPERIENCE.map(
    (e) => `- ${e.period} | ${e.org} — ${e.title}: ${e.detail}`,
  ).join("\n");

  const contactLines = CONTACTS.map((c) => `- ${c.label}: ${c.href}`).join("\n");

  return `
[프로필]
이름: ${PROFILE.name}
직함/브랜드: ${PROFILE.role}
한 줄: ${PROFILE.tagline}

[소개]
${INTRO.bio}
키워드: ${INTRO.keywords.join(", ")}

[프로젝트]
${projectLines}

[기술 스택]
${skillLines}

[경력 요약]
${expLines}

[연락처]
${contactLines}
`.trim();
}
