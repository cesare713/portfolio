"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  CONTACTS,
  EXPERIENCE,
  INTRO,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from "@/lib/portfolio-data";

type TabId = "home" | "intro" | "projects" | "skills" | "experience" | "contact" | "chat";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

function ContactGlyph({ kind }: { kind: (typeof CONTACTS)[number]["icon"] }) {
  switch (kind) {
    case "globe":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "mail":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "github":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "newsletter":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h6" />
          <path d="M8 11h8" />
        </svg>
      );
    default:
      return null;
  }
}

function ProjectCard({ p }: { p: ProjectItem }) {
  const ext = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
  if (p.kind === "saas") {
    return (
      <li className="project-card">
        <div className="project-card__top">
          <span className="project-card__badge">{p.badge}</span>
          <a className="project-card__link" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} 사이트 열기`}>
            <span className="project-card__link-text">방문</span>
            {ext}
          </a>
        </div>
        <h3 className="project-card__name">{p.name}</h3>
        <p className="project-card__tagline">{p.description}</p>
        <ul className="stack-row" aria-label="기술 스택">
          {p.stack.map((s) => (
            <li key={s.label}>
              <img className="stack-row__icon" src={`https://cdn.simpleicons.org/${s.icon}/${s.color}`} width={18} height={18} alt="" loading="lazy" />
              {s.label}
            </li>
          ))}
        </ul>
      </li>
    );
  }
  return (
    <li className="project-card">
      <div className="project-card__top">
        <span className="project-card__badge project-card__badge--book">{p.badge}</span>
        <a className="project-card__link" href={p.url} target="_blank" rel="noopener noreferrer" aria-label="교보문고 도서 페이지 열기">
          <span className="project-card__link-text">상세</span>
          {ext}
        </a>
      </div>
      <h3 className="project-card__name">{p.name}</h3>
      <p className="project-card__tagline">{p.subtitle}</p>
      <p className="project-card__publisher">{p.publisher}</p>
    </li>
  );
}

export function PortfolioApp() {
  const [tab, setTabState] = useState<TabId>("home");
  const [homeNavOpen, setHomeNavOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [heroImgOk, setHeroImgOk] = useState(true);
  const [headerImgOk, setHeaderImgOk] = useState(true);
  const [rateLimitUntil, setRateLimitUntil] = useState<number | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [statusLine, setStatusLine] = useState("");

  const appMainRef = useRef<HTMLElement>(null);
  const appBottomRef = useRef<HTMLDivElement>(null);
  const chatThreadRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const setTab = useCallback((t: TabId) => {
    setTabState(t);
    setHomeNavOpen(false);
    if (appMainRef.current) appMainRef.current.scrollTop = 0;
  }, []);

  const measureBottom = useCallback(() => {
    const el = appBottomRef.current;
    if (!el) return;
    const h = el.offsetHeight;
    document.documentElement.style.setProperty("--app-bottom-h", `${Math.ceil(h + 8)}px`);
  }, []);

  useEffect(() => {
    const el = appBottomRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measureBottom());
    ro.observe(el);
    measureBottom();
    return () => ro.disconnect();
  }, [measureBottom, tab, messages.length, sending, statusLine, homeNavOpen]);

  useLayoutEffect(() => {
    if (tab !== "chat") return;
    const el = chatThreadRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [tab, messages, sending]);

  useEffect(() => {
    if (rateLimitUntil === null) return;
    const tick = () => {
      const left = Math.ceil((rateLimitUntil - Date.now()) / 1000);
      if (left <= 0) {
        setRateLimitUntil(null);
        setStatusLine("");
      } else {
        setStatusLine(`잠시 후 다시 물어봐주세요! (${left}초)`);
      }
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [rateLimitUntil]);

  const isHome = tab === "home";
  const inputBlocked =
    sending ||
    quotaExceeded ||
    (rateLimitUntil !== null && Date.now() < rateLimitUntil);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = chatInput.trim();
    if (!text || inputBlocked) return;

    setChatInput("");
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setTab("chat");
    setSending(true);
    if (!quotaExceeded && rateLimitUntil === null) setStatusLine("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content })),
        }),
      });
      let data: { code?: string; message?: string; retryAfterSec?: number; reply?: string } = {};
      try {
        data = await res.json();
      } catch {
        /* ignore */
      }

      if (!res.ok) {
        if (data.code === "RATE_LIMIT") {
          const sec = typeof data.retryAfterSec === "number" ? data.retryAfterSec : 60;
          setRateLimitUntil(Date.now() + sec * 1000);
          setStatusLine(`잠시 후 다시 물어봐주세요! (${sec}초)`);
        } else if (data.code === "QUOTA") {
          setQuotaExceeded(true);
          setStatusLine(data.message ?? "오늘 API 사용량을 초과했어요. 내일 다시 시도해주세요!");
        } else if (data.code === "AUTH") {
          setStatusLine(data.message ?? "API 설정을 확인해주세요.");
        } else {
          setStatusLine(data.message ?? "일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요.");
        }
        return;
      }

      const reply = typeof data.reply === "string" ? data.reply : "";
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: reply }]);
    } catch {
      setStatusLine("일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요.");
    } finally {
      setSending(false);
    }
  };

  /* cursor trail (home only) */
  useEffect(() => {
    if (!isHome) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let trailRaf = 0;
    const points: { x: number; y: number; hue: number; a: number }[] = [];
    const MAX = 48;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pushPoint = (clientX: number, clientY: number) => {
      const hue = (performance.now() * 0.08) % 360;
      points.push({ x: clientX, y: clientY, hue, a: 0.55 });
      while (points.length > MAX) points.shift();
    };

    const tickTrail = () => {
      if (!isHome) {
        trailRaf = 0;
        return;
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.a *= 0.94;
        p.hue = (p.hue + 0.35) % 360;
        const r = 6 + (i / Math.max(points.length, 1)) * 10;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, `hsla(${p.hue}, 90%, 58%, ${p.a * 0.5})`);
        g.addColorStop(0.45, `hsla(${(p.hue + 40) % 360}, 85%, 52%, ${p.a * 0.22})`);
        g.addColorStop(1, `hsla(${p.hue}, 80%, 55%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = points.length - 1; i >= 0; i--) {
        if (points[i].a < 0.02) points.splice(i, 1);
      }
      if (points.length > 0) {
        trailRaf = requestAnimationFrame(tickTrail);
      } else {
        trailRaf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      pushPoint(e.clientX, e.clientY);
      if (!trailRaf) trailRaf = requestAnimationFrame(tickTrail);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      if (trailRaf) cancelAnimationFrame(trailRaf);
      points.length = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [isHome]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && tab === "home" && homeNavOpen) setHomeNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab, homeNavOpen]);

  const chatBarVisible = tab === "home" || tab === "chat";
  const showBackdrop = isHome && homeNavOpen;

  const appClass = [
    "app",
    isHome && "app--home",
    isHome && homeNavOpen && "app--home-nav-open",
    isHome && "app--trail-on",
    tab === "chat" && "app--chat-tab",
  ]
    .filter(Boolean)
    .join(" ");

  const assistantAvatar = (
    <div className="chat-msg__avatar" aria-hidden>
      {heroImgOk ? (
        <img src="/avatar.png" alt="" width={32} height={32} onError={() => setHeroImgOk(false)} />
      ) : (
        "[성]"
      )}
    </div>
  );

  return (
    <div className={appClass} id="app">
      <canvas ref={canvasRef} id="cursor-trail" className="cursor-trail" aria-hidden />
      <div className="app-backdrop" hidden={!showBackdrop} aria-hidden={!showBackdrop} onClick={() => setHomeNavOpen(false)} />

      <header className="app-header" hidden={isHome}>
        <div className="app-header__inner">
          <a href="#" className="avatar-link" aria-label="홈으로" onClick={(e) => { e.preventDefault(); setTab("home"); }}>
            <span className="avatar avatar--sm">
              {headerImgOk ? (
                <img src="/avatar.png" alt="" className="avatar__img" width={40} height={40} onError={() => setHeaderImgOk(false)} />
              ) : (
                <span className="avatar__initial">[성]</span>
              )}
            </span>
          </a>
        </div>
      </header>

      <main ref={appMainRef} className="app-main" id="app-main">
        <section className="panel panel--home" hidden={tab !== "home"} data-tab="home">
          <div className="panel-home__content">
            <div className="panel-home__avatar">
              <span className={`avatar avatar--hero${!heroImgOk ? " avatar--placeholder" : ""}`}>
                {heroImgOk ? (
                  <img src="/avatar.png" alt="" className="avatar__img" width={240} height={240} onError={() => setHeroImgOk(false)} />
                ) : (
                  <span className="avatar__initial avatar__initial--lg">[성]</span>
                )}
              </span>
            </div>
            <div className="panel-home__text">
              <h1 className="panel-home__title">{PROFILE.name}</h1>
              <p className="panel-home__role">{PROFILE.role}</p>
              <p className="panel-home__tagline">{PROFILE.tagline}</p>
            </div>
          </div>
        </section>

        <section className="panel panel--intro" hidden={tab !== "intro"} data-tab="intro">
          <h2 className="panel__heading">소개</h2>
          <div className="intro-card">
            <p className="intro-card__bio">{INTRO.bio}</p>
          </div>
          <div className="intro-keywords">
            <h3 className="intro-keywords__label">키워드</h3>
            <ul className="chip-list chip-list--intro">
              {INTRO.keywords.map((k) => (
                <li key={k} className={`chip${k === "1인 기업" || k === "인디 해커" ? " chip--accent" : ""}`}>
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel panel--projects" hidden={tab !== "projects"} data-tab="projects">
          <h2 className="panel__heading">프로젝트</h2>
          <ul className="project-list">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.kind === "saas" ? p.name : p.url} p={p} />
            ))}
          </ul>
        </section>

        <section className="panel panel--skills" hidden={tab !== "skills"} data-tab="skills">
          <h2 className="panel__heading">기술</h2>
          <div className="skills-stack">
            {SKILL_GROUPS.map((g) => (
              <section key={g.title} className="skill-group">
                <h3 className="skill-group__title">{g.title}</h3>
                <ul className="skill-grid">
                  {g.items.map((it) => (
                    <li key={it.label} className="skill-item">
                      <img src={`https://cdn.simpleicons.org/${it.icon}/${it.color}`} width={20} height={20} alt="" loading="lazy" />
                      {it.label}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="panel panel--experience" hidden={tab !== "experience"} data-tab="experience">
          <h2 className="panel__heading">경험</h2>
          <ol className="timeline timeline--numbered">
            {EXPERIENCE.map((e) => (
              <li key={e.period} className="timeline__item">
                <div className="timeline__head">
                  <span className="timeline__period">{e.period}</span>
                </div>
                <span className="timeline__org">{e.org}</span>
                <span className="timeline__role">{e.title}</span>
                <p className="timeline__detail">{e.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel panel--contact" hidden={tab !== "contact"} data-tab="contact">
          <h2 className="panel__heading">연락처</h2>
          <ul className="contact-list">
            {CONTACTS.map((c) => (
              <li key={c.href}>
                <a className="contact-item" href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel={c.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}>
                  <span className="contact-item__icon">
                    <ContactGlyph kind={c.icon} />
                  </span>
                  <span className="contact-item__body">
                    <span className="contact-item__label">{c.label}</span>
                    <span className="contact-item__value">{c.value}</span>
                  </span>
                  <svg className="contact-item__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel panel--chat" hidden={tab !== "chat"} data-tab="chat">
          <h2 className="panel__heading">챗</h2>
          <div ref={chatThreadRef} className="chat-thread" role="log" aria-live="polite" aria-relevant="additions">
            {messages.length === 0 && !sending && (
              <p className="panel__muted">하단 입력창에 질문을 남겨 주시면 답변 드리겠습니다.</p>
            )}
            {messages.map((m) => (
              <div key={m.id} className={`chat-msg${m.role === "user" ? " chat-msg--user" : ""}`}>
                {m.role === "assistant" && assistantAvatar}
                <div className={`chat-bubble ${m.role === "user" ? "chat-bubble--user" : "chat-bubble--assistant"}`}>{m.content}</div>
              </div>
            ))}
            {sending && (
              <div className="chat-msg">
                {assistantAvatar}
                <div className="chat-bubble chat-bubble--assistant chat-bubble--typing" aria-label="응답 작성 중">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <div ref={appBottomRef} className="app-bottom" id="app-bottom">
        <div className="chat-bar__wrap" hidden={!chatBarVisible}>
          <form className="chat-bar chat-bar--visible" aria-label="채팅 입력" onSubmit={handleSend}>
            <div className={`chat-bar__inner${inputBlocked ? " chat-bar__inner--blocked" : ""}`}>
              <input
                type="text"
                className="chat-bar__input"
                placeholder="성구에게 질문을 입력해 주세요"
                autoComplete="off"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={inputBlocked}
              />
              <button type="submit" className="chat-bar__submit" aria-label="전송" disabled={inputBlocked || !chatInput.trim()}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
            {statusLine ? <p className="chat-bar__status">{statusLine}</p> : <p className="chat-bar__status" aria-hidden />}
          </form>
        </div>

        <button
          type="button"
          className="tab-reveal"
          id="tab-reveal"
          hidden={!isHome}
          aria-expanded={homeNavOpen}
          aria-controls="tab-bar"
          onClick={() => setHomeNavOpen((v) => !v)}
        >
          <span className="tab-reveal__dots" aria-hidden>
            <span className="tab-reveal__dot" />
            <span className="tab-reveal__dot" />
            <span className="tab-reveal__dot" />
          </span>
          <span className="visually-hidden">섹션 탭 열기</span>
        </button>

        <nav className="tab-bar" id="tab-bar" aria-label="섹션">
          <button type="button" className={`tab${tab === "intro" ? " tab--active" : ""}`} data-tab="intro" aria-pressed={tab === "intro"} onClick={() => setTab("intro")}>
            <span className="tab__icon" aria-hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z" />
                <line x1="9" x2="9.01" y1="9" y2="9" />
                <line x1="15" x2="15.01" y1="9" y2="9" />
              </svg>
            </span>
            <span className="tab__label">소개</span>
          </button>
          <button type="button" className={`tab${tab === "projects" ? " tab--active" : ""}`} data-tab="projects" aria-pressed={tab === "projects"} onClick={() => setTab("projects")}>
            <span className="tab__icon" aria-hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 12h.01" />
                <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                <rect width="20" height="14" x="2" y="6" rx="2" />
              </svg>
            </span>
            <span className="tab__label">프로젝트</span>
          </button>
          <button type="button" className={`tab${tab === "skills" ? " tab--active" : ""}`} data-tab="skills" aria-pressed={tab === "skills"} onClick={() => setTab("skills")}>
            <span className="tab__icon" aria-hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
              </svg>
            </span>
            <span className="tab__label">기술</span>
          </button>
          <button type="button" className={`tab${tab === "experience" ? " tab--active" : ""}`} data-tab="experience" aria-pressed={tab === "experience"} onClick={() => setTab("experience")}>
            <span className="tab__icon" aria-hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>
            </span>
            <span className="tab__label">경험</span>
          </button>
          <button type="button" className={`tab${tab === "contact" ? " tab--active" : ""}`} data-tab="contact" aria-pressed={tab === "contact"} onClick={() => setTab("contact")}>
            <span className="tab__icon" aria-hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="10" cy="8" r="5" />
                <path d="M2 21a8 8 0 0 1 10.434-7.62" />
                <circle cx="18" cy="18" r="3" />
                <path d="m22 22-1.9-1.9" />
              </svg>
            </span>
            <span className="tab__label">연락처</span>
          </button>
          <button type="button" className={`tab${tab === "chat" ? " tab--active" : ""}`} data-tab="chat" aria-pressed={tab === "chat"} onClick={() => setTab("chat")}>
            <span className="tab__icon" aria-hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <span className="tab__label">챗</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
