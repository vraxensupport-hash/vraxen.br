'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageCircle } from 'lucide-react';
import { waLink } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   Vraxen Chatbot, HTML/CSS/JS puro (React), sem libs pesadas.
   Base de conhecimento: /chatbot-knowledge.json (extraída do site).
   NUNCA informa preço, sempre conduz para o WhatsApp.
   ──────────────────────────────────────────────────────────── */

type Sender = 'bot' | 'user';
type Msg = { id: number; from: Sender; text: string };

type QuickReply = { id: string; label: string; response: string };
type Knowledge = {
  greeting: string;
  proactiveMessage: string;
  pricingPolicy: string;
  quickReplies: QuickReply[];
  leadCapture: { askName: string; askContact: string; askNeed: string; closing: string };
  faq: { q: string; a: string }[];
  services: { name: string; summary: string }[];
};

/* Fallback caso o JSON não carregue */
const FALLBACK: Knowledge = {
  greeting: 'Oii! 👋 Que bom te ver por aqui! Eu sou o assistente da Vraxen. Me conta: o que você quer tirar do papel hoje?',
  proactiveMessage: 'Oi! 👋 Tá procurando um site ou um sistema pro seu negócio? Posso te ajudar, é rapidinho 😊',
  pricingPolicy:
    'Boa pergunta! 😊 Aqui a gente não trabalha com tabela de preço: cada projeto é diferente e o valor depende do que você precisa. Me chama no WhatsApp que montamos um orçamento sob medida pra você, sem compromisso, combinado?',
  quickReplies: [
    { id: 'site', label: 'Quero um site', response: 'Boa escolha! 🙌 Me conta rapidinho: que tipo de negócio é o seu?' },
    { id: 'sistema', label: 'Quero um sistema', response: 'Adorei! 💪 Qual parte do seu negócio ainda depende de planilha ou papel?' },
    { id: 'automacao', label: 'Quero automação', response: 'Show! 🤖 O que você mais queria parar de fazer manualmente?' },
    { id: 'humano', label: 'Falar com humano', response: 'Claro, sem problema! 😊 Vou te levar pro WhatsApp e uma pessoa de verdade continua com você por lá.' },
  ],
  leadCapture: {
    askName: 'Que legal! 😄 Antes de continuar, me diz: como você se chama?',
    askContact: 'Prazer, {name}! 🙌 Me passa seu WhatsApp ou e-mail pra gente te responder rapidinho?',
    askNeed: 'Perfeito! Agora me conta em uma frase o que você tá precisando, do seu jeito mesmo.',
    closing: 'Fechou, {name}! 🚀 Já montei um resumo da nossa conversa. É só tocar no botão aqui embaixo que a gente continua no WhatsApp. Até já!',
  },
  faq: [],
  services: [],
};

const PRICE_RX = /(pre[çc]o|valor|quanto custa|custa|or[çc]amento|r\$|barato|caro|investimento)/i;

/* ────────────────────────────────────────────────────────────
   sendToAI(), o único ponto que fala com a IA.

   Chama /api/chat, que usa a base de conhecimento montada a partir dos
   próprios arquivos de conteúdo do site (src/lib/chat-knowledge.ts).

   Retorna null sempre que a IA não puder responder: chave não configurada,
   limite de mensagens, API fora do ar, rede caída. Nesses casos o chatbot
   segue com o fluxo de botões que já existia, então o visitante nunca fica
   olhando para um chat morto.
   ──────────────────────────────────────────────────────────── */
async function sendToAI(message: string, history: Msg[]): Promise<string | null> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        /* Últimas 10 mensagens: contexto suficiente para a conversa fazer
           sentido, sem mandar a sessão inteira a cada pergunta. */
        history: history.slice(-10).map((m) => ({
          role: m.from === 'bot' ? 'assistant' : 'user',
          content: m.text,
        })),
      }),
    });

    if (!res.ok) return null;

    const data = (await res.json()) as { reply?: string };
    return typeof data.reply === 'string' && data.reply.trim() ? data.reply : null;
  } catch {
    return null;
  }
}

type Phase = 'menu' | 'lead-name' | 'lead-contact' | 'lead-need' | 'done';

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [kb, setKb] = useState<Knowledge>(FALLBACK);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [phase, setPhase] = useState<Phase>('menu');
  const [input, setInput] = useState('');
  const [lead, setLead] = useState({ name: '', contact: '', need: '' });
  const [typing, setTyping] = useState(false);

  const idRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const greetedRef = useRef(false);

  const nextId = () => ++idRef.current;

  /* Carrega base de conhecimento */
  useEffect(() => {
    let alive = true;
    fetch('/chatbot-knowledge.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (alive && data) setKb((prev) => ({ ...prev, ...data })); })
      .catch(() => { /* mantém FALLBACK */ });
    return () => { alive = false; };
  }, []);

  /* Mensagem proativa após ~8s */
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => setTeaser(true), 8000);
    return () => clearTimeout(t);
  }, [open]);

  /* Auto-scroll */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const pushBot = useCallback((text: string) => {
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: nextId(), from: 'bot', text }]);
      setTyping(false);
    }, 450);
  }, []);

  const pushUser = (text: string) =>
    setMessages((m) => [...m, { id: nextId(), from: 'user', text }]);

  /* Abre e saúda uma vez */
  const handleOpen = () => {
    setOpen(true);
    setTeaser(false);
    if (!greetedRef.current) {
      greetedRef.current = true;
      pushBot(kb.greeting);
    }
  };

  const buildSummaryLink = (l: { name: string; contact: string; need: string }) => {
    const text =
      `Olá! Vim pelo chat do site da Vraxen.\n` +
      `Nome: ${l.name || '-'}\n` +
      `Contato: ${l.contact || '-'}\n` +
      `Preciso de: ${l.need || '-'}`;
    return waLink(text);
  };

  /* Clique em resposta rápida */
  const handleQuick = (qr: QuickReply) => {
    pushUser(qr.label);
    pushBot(qr.response);
    if (qr.id === 'humano') {
      setTimeout(() => { window.open(waLink('Olá! Quero falar com um humano da Vraxen.'), '_blank', 'noopener'); }, 700);
      return;
    }
    if (qr.id === 'vaga') {
      // Abre a página da vaga numa nova aba e mantém o chat aberto.
      setTimeout(() => { window.open('/vagas', '_blank', 'noopener'); }, 900);
      setTimeout(() => pushBot('Abri a página da vaga pra você numa nova aba. 😉 Se quiser, já me manda seu nome que eu te passo pro time de recrutamento!'), 1400);
      setPhase('lead-name');
      return;
    }
    setLead((l) => ({ ...l, need: qr.label }));
    setPhase('lead-name');
    setTimeout(() => pushBot(kb.leadCapture.askName), 700);
  };

  /* Envio de texto livre */
  const handleSend = async () => {
    const value = input.trim();
    if (!value) return;
    pushUser(value);
    setInput('');

    // 1) Tenta IA (fica desativado até configurar), fallback abaixo
    const ai = await sendToAI(value, messages);
    if (ai) { pushBot(ai); return; }

    // 2) Nunca informar preço
    if (PRICE_RX.test(value)) { pushBot(kb.pricingPolicy); return; }

    // 3) Fluxo de captura de lead
    if (phase === 'lead-name') {
      setLead((l) => ({ ...l, name: value }));
      setPhase('lead-contact');
      pushBot(kb.leadCapture.askContact.replace('{name}', value));
      return;
    }
    if (phase === 'lead-contact') {
      setLead((l) => ({ ...l, contact: value }));
      setPhase('lead-need');
      pushBot(kb.leadCapture.askNeed);
      return;
    }
    if (phase === 'lead-need') {
      const finalLead = { ...lead, need: value };
      setLead(finalLead);
      setPhase('done');
      pushBot(kb.leadCapture.closing.replace('{name}', finalLead.name || ''));
      return;
    }

    // 4) FAQ simples por palavra-chave
    const hit = kb.faq.find((f) =>
      value.toLowerCase().split(/\s+/).some((w) => w.length > 3 && f.q.toLowerCase().includes(w))
    );
    if (hit) { pushBot(hit.a); return; }

    // 5) Fallback padrão
    pushBot('Hmm, acho que entendi! 😅 Pra eu te ajudar melhor: você tá pensando em um site, um sistema ou uma automação? Pode escolher aqui embaixo ou me contar com suas palavras mesmo.');
  };

  return (
    <>
      {/* Botão flutuante */}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
        {/* Teaser proativo */}
        <AnimatePresence>
          {teaser && !open && (
            <motion.button
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              onClick={handleOpen}
              className="hidden sm:block max-w-[240px] text-left bg-ink-2 border border-ghost/[0.10] text-paper-dim text-sm font-sans px-4 py-3 rounded-xl rounded-br-sm shadow-[0_10px_40px_rgb(0_0_0_/_0.5)]"
            >
              {kb.proactiveMessage}
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!open && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleOpen}
              aria-label="Abrir chat da Vraxen"
              className="w-14 h-14 rounded-full bg-red flex items-center justify-center shadow-[0_4px_28px_rgb(239_6_6_/_0.4)]"
            >
              <MessageCircle size={24} className="text-paper" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Janela do chat */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-[60] bg-ink border border-ghost/[0.10] shadow-[0_20px_70px_rgb(0_0_0_/_0.65)] flex flex-col
                       bottom-0 right-0 left-0 h-[85vh] rounded-t-2xl
                       sm:bottom-6 sm:right-6 sm:left-auto sm:h-[560px] sm:w-[380px] sm:rounded-2xl"
            role="dialog"
            aria-label="Chat da Vraxen"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-ghost/[0.08] shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full overflow-hidden border border-ghost/15 bg-white flex items-center justify-center shrink-0">
                  <Image src="/logo.png?v=2" alt="Vraxen" width={36} height={36} className="w-full h-full object-cover" />
                </span>
                <div>
                  <p className="font-sans text-sm text-paper font-medium leading-none">Vraxen</p>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-paper-soft/50 mt-1">
                    Online · Resposta em até 24h
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Fechar chat"
                className="text-paper-soft hover:text-paper transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Mensagens */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[85%] px-4 py-2.5 text-sm font-sans leading-relaxed whitespace-pre-line ${
                    m.from === 'bot'
                      ? 'self-start bg-ink-2 border border-ghost/[0.07] text-paper-dim rounded-2xl rounded-bl-sm'
                      : 'self-end bg-red text-paper rounded-2xl rounded-br-sm'
                  }`}
                >
                  {m.text}
                </div>
              ))}

              {typing && (
                <div className="self-start bg-ink-2 border border-ghost/[0.07] rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-paper-soft/50"
                      style={{ animation: `chat-dot 1.2s ${i * 0.15}s ease-in-out infinite` }}
                    />
                  ))}
                </div>
              )}

              {/* CTA WhatsApp ao finalizar lead */}
              {phase === 'done' && (
                <a
                  href={buildSummaryLink(lead)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start mt-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest bg-[#25D366] text-white px-4 py-3 rounded-xl hover:brightness-95 transition"
                >
                  Continuar no WhatsApp →
                </a>
              )}
            </div>

            {/* Respostas rápidas */}
            {phase === 'menu' && (
              <div className="px-5 pb-2 flex flex-wrap gap-2 shrink-0">
                {kb.quickReplies.map((qr) => (
                  <button
                    key={qr.id}
                    onClick={() => handleQuick(qr)}
                    className="font-mono text-[10px] uppercase tracking-widest border border-ghost/[0.12] text-paper-soft hover:text-paper hover:border-red/50 px-3 py-2 rounded-full transition-colors"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center gap-2 px-4 py-3 border-t border-ghost/[0.08] shrink-0"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escreva sua mensagem…"
                aria-label="Mensagem"
                className="flex-1 bg-ink-2 border border-ghost/[0.08] rounded-full px-4 py-2.5 text-sm text-paper placeholder:text-paper-soft/40 outline-none focus:border-red/50 transition-colors"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-red text-paper flex items-center justify-center disabled:opacity-40 hover:bg-red-deep transition-colors shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
