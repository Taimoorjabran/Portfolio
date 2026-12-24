'use client';

import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faRobot, faUser, faBookOpen, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import Backdrop from '@/components/ui/Backdrop';
import { ASSISTANT_KNOWLEDGE, SUGGESTED_QUESTIONS, KnowledgeEntry } from '@/app/constants/consulting';

interface Message {
  role: 'user' | 'bot';
  text: string;
  sources?: string[];
  handoff?: boolean;
}

function retrieve(question: string): KnowledgeEntry | null {
  const q = question.toLowerCase();
  const words = new Set(q.split(/[^a-z0-9#.+]+/).map((w) => w.replace(/[.?!]+$/, '')).filter(Boolean));
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;
  for (const entry of ASSISTANT_KNOWLEDGE) {
    let score = 0;
    for (const k of entry.keywords) {
      const phrase = /[^a-z0-9]/.test(k);
      if (phrase ? q.includes(k) : words.has(k) || words.has(`${k}s`)) score += phrase ? 2 : 1;
    }
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return bestScore > 0 ? best : null;
}

const DemoSection: React.FC<{ scrollToSection: (id: string) => void }> = ({ scrollToSection }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: "Hi! I'm a demo support assistant. Ask me about Taimoor's experience, skills, AI work or availability.",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  function ask(question: string) {
    const text = question.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    const hit = retrieve(text);
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        hit
          ? { role: 'bot', text: hit.answer, sources: hit.sources }
          : {
              role: 'bot',
              text: "I don't have that in my knowledge base yet. A production assistant would hand this to a human here, so please send it through the contact form and Taimoor will reply.",
              handoff: true,
            },
      ]);
      setTyping(false);
    }, 700);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <section id="demo" className="py-24 relative isolate overflow-hidden">
      <Backdrop variant="aurora" />
      <div className="container mx-auto px-6 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
            Live demo
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            Try an <span className="text-gradient">AI support assistant</span>
          </h2>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            This is the pattern behind the support bots I build: find the right answer in a knowledge base, reply with its sources,
            and hand over to a human when the answer isn&apos;t there.
          </p>
          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faBookOpen} className="mt-1 h-4 w-4 text-blue-600" />
              Answers come from a knowledge base, with sources shown under each reply.
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faUser} className="mt-1 h-4 w-4 text-blue-600" />
              Unknown questions are handed to a human instead of guessed.
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faCircleInfo} className="mt-1 h-4 w-4 text-blue-600" />
              Runs entirely in your browser: keyword retrieval, no AI service called and nothing stored.
            </li>
          </ul>
          <a
            href="https://github.com/Taimoorjabran/replydesk"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
          >
            See the full version in ReplyDesk on GitHub →
          </a>
        </div>

        <div className="mx-auto w-full max-w-md rounded-3xl border border-white/70 bg-white/80 shadow-2xl shadow-blue-900/10 backdrop-blur-xl overflow-hidden">
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-4 text-white">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-white/20">
              <FontAwesomeIcon icon={faRobot} />
            </div>
            <div>
              <p className="font-semibold leading-tight">Portfolio assistant</p>
              <p className="text-xs text-blue-100">Demo · answers from a knowledge base</p>
            </div>
          </div>

          <div ref={listRef} className="h-80 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-md'
                      : 'bg-gray-100 text-gray-800 rounded-bl-md'
                  }`}
                >
                  {m.text}
                  {m.sources && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {m.sources.map((s) => (
                        <span key={s} className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-blue-700 ring-1 ring-blue-100">
                          Source: {s}
                        </span>
                      ))}
                    </div>
                  )}
                  {m.handoff && (
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="mt-2 block text-xs font-semibold text-blue-700 underline"
                    >
                      Go to the contact form
                    </button>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-gray-100 px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: `${d * 150}ms` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => ask(q)}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-gray-100 p-3">
            <label htmlFor="demo-question" className="sr-only">Ask a question</label>
            <input
              id="demo-question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              maxLength={200}
              className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send"
              className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <FontAwesomeIcon icon={faPaperPlane} className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
