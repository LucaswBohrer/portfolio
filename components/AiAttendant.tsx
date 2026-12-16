"use client";

import { useEffect, useRef, useState } from "react";
import { useLang, type Lang } from "@/lib/i18n";

/**
 * Protótipo de atendente IA (widget flutuante).
 * Sem chave de API no servidor, a rota /api/atendente responde em
 * modo demo local — o selo "demo" aparece no cabeçalho do chat.
 */

const MAX_MESSAGES_PER_VISITOR = 15;
const WHATSAPP_URL =
  "https://wa.me/5551997505450?text=" +
  encodeURIComponent("Olá, Lucas! Vi seu portfólio e queria conversar.");

const copy: Record<
  Lang,
  {
    open: string;
    title: string;
    subtitle: string;
    demoBadge: string;
    placeholder: string;
    send: string;
    close: string;
    whatsapp: string;
    greeting: string;
    limit: string;
    error: string;
    suggestions: string[];
  }
> = {
  pt: {
    open: "Perguntar ao atendente IA",
    title: "Atendente IA",
    subtitle: "Projetos, sites e contato do Lucas",
    demoBadge: "demo",
    placeholder: "Pergunta algo…",
    send: "Enviar",
    close: "Fechar chat",
    whatsapp: "Falar no WhatsApp",
    greeting:
      "Oi! Sou o atendente virtual do Lucas. Posso responder sobre os projetos dele, sites para negócios locais e como entrar em contato. O que tu quer saber?",
    limit: "Limite de mensagens desta visita atingido — continua pelo WhatsApp, que o Lucas responde por lá.",
    error: "Algo falhou por aqui. Tenta de novo ou chama no WhatsApp.",
    suggestions: ["Quanto custa um site?", "Quais são os projetos?", "Como falo com o Lucas?"],
  },
  en: {
    open: "Ask the AI assistant",
    title: "AI assistant",
    subtitle: "Lucas's projects, websites and contact",
    demoBadge: "demo",
    placeholder: "Ask something…",
    send: "Send",
    close: "Close chat",
    whatsapp: "Chat on WhatsApp",
    greeting:
      "Hi! I'm Lucas's virtual assistant. I can answer about his projects, local-business websites and how to reach him. What would you like to know?",
    limit: "Message limit for this visit reached — please continue on WhatsApp.",
    error: "Something failed here. Try again or message him on WhatsApp.",
    suggestions: ["How much is a website?", "What are his projects?", "How do I reach Lucas?"],
  },
  es: {
    open: "Preguntar al asistente IA",
    title: "Asistente IA",
    subtitle: "Proyectos, sitios y contacto de Lucas",
    demoBadge: "demo",
    placeholder: "Pregunta algo…",
    send: "Enviar",
    close: "Cerrar chat",
    whatsapp: "Hablar por WhatsApp",
    greeting:
      "¡Hola! Soy el asistente virtual de Lucas. Puedo responder sobre sus proyectos, sitios para negocios locales y cómo contactarlo. ¿Qué quieres saber?",
    limit: "Límite de mensajes de esta visita alcanzado — sigue por WhatsApp.",
    error: "Algo falló aquí. Inténtalo de nuevo o escríbele por WhatsApp.",
    suggestions: ["¿Cuánto cuesta un sitio?", "¿Cuáles son los proyectos?", "¿Cómo hablo con Lucas?"],
  },
};

type Message = { role: "user" | "assistant"; content: string };

export default function AiAttendant() {
  const { lang } = useLang();
  const t = copy[lang];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [demo, setDemo] = useState<boolean | null>(null);
  const [sentCount, setSentCount] = useState(() => {
    if (typeof window === "undefined") return 0;
    const stored = Number(sessionStorage.getItem("ai-attendant-count") ?? "0");
    return Number.isFinite(stored) ? stored : 0;
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    }
  }, [open, messages, loading]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function send(text: string) {
    const content = text.trim().slice(0, 800);
    if (!content || loading) return;
    if (sentCount >= MAX_MESSAGES_PER_VISITOR) {
      setMessages((prev) => [...prev, { role: "assistant", content: t.limit }]);
      return;
    }
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    const newCount = sentCount + 1;
    setSentCount(newCount);
    sessionStorage.setItem("ai-attendant-count", String(newCount));
    try {
      const res = await fetch("/api/atendente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12), lang }),
      });
      const data = (await res.json()) as { reply?: string; demo?: boolean };
      if (typeof data.demo === "boolean") setDemo(data.demo);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply ?? t.error },
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: t.error }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section
          aria-label={t.title}
          className="hairline flex h-[min(560px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl bg-surface/95 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <header className="flex items-center gap-3 border-b border-line px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/[0.08] text-accent">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display flex items-center gap-2 text-[15px] font-semibold text-fog">
                {t.title}
                {demo && (
                  <span className="chip rounded-md border border-warn/30 bg-warn/10 px-1.5 py-0.5 text-warn">
                    {t.demoBadge}
                  </span>
                )}
              </p>
              <p className="truncate text-[12px] text-muted">{t.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-tint/[0.06] hover:text-fog"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-3 text-[13.5px] leading-relaxed text-fog">
              {t.greeting}
            </div>
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-accent px-4 py-3 text-[13.5px] leading-relaxed font-medium text-ink"
                    : "max-w-[88%] rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-3 text-[13.5px] leading-relaxed text-fog"
                }
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div aria-live="polite" className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
                    style={{ animationDelay: `${i * 180}ms` }}
                  />
                ))}
              </div>
            )}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {t.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1.5 text-[12.5px] font-medium text-accent transition-colors hover:bg-accent/[0.14]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-line px-4 py-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={800}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                className="min-w-0 flex-1 rounded-xl border border-line bg-ink/40 px-3.5 py-2.5 text-[14px] text-fog outline-none placeholder:text-dim focus:border-accent/50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={t.send}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-ink transition-opacity disabled:opacity-40"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-3 flex items-center justify-center gap-2 rounded-xl border border-ok/30 bg-ok/[0.08] px-4 py-2.5 text-[13.5px] font-semibold text-ok transition-colors hover:bg-ok/[0.16]"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
              </svg>
              {t.whatsapp}
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="font-display flex items-center gap-2.5 rounded-full border border-accent/30 bg-surface/90 py-3 pr-5 pl-4 text-[14px] font-semibold text-fog shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-accent/60"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ok" />
        </span>
        {t.open}
      </button>
    </div>
  );
}
