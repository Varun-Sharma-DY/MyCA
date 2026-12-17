import { TierBadge } from '../common/TierBadge';
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Drawer } from '../common/Drawer';
import { 
  Sparkles, 
  Send, 
  BookOpen, 
  HelpCircle, 
  ShieldCheck, 
  AlertTriangle, 
  ExternalLink,
  Building,
  UserCheck
} from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { aiService } from '../../services';
import { AIChatMessage, AISuggestionPrompt } from '../../types';
import { Collapse } from '../ui/Collapse';

interface MyCAAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tab: any) => void;
}

export const MyCAAssistantDrawer: React.FC<MyCAAssistantDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateToTab
}) => {
  const { activeBusiness } = useBusiness();
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: `Hello! I am your MyCA Statutory Compliance Advisor, grounded in verified Indian Acts (Companies Act 2013, CGST Act 2017, Income Tax Act 1961) and customized for **${activeBusiness?.legalName || 'your business'}**.\n\nAsk me any procedure question, due date clarification, or penalty calculation.`,
      timestamp: new Date().toISOString()
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const streamEndRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Keep the newest message in view as the conversation grows.
  useEffect(() => {
    streamEndRef.current?.scrollIntoView({ block: 'end', behavior: reduce ? 'auto' : 'smooth' });
  }, [messages.length, isLoading, reduce]);

  const suggestedPrompts: AISuggestionPrompt[] = [
    {
      id: 'p1',
      title: 'Do I need to file GSTR-1 this month?',
      prompt: 'Do I need to file GSTR-1 this month, and what is the deadline?'
    },
    {
      id: 'p2',
      title: 'What is the penalty for late TDS filing?',
      prompt: 'What is the statutory penalty and late fee for delaying Form 26Q quarterly TDS return?'
    },
    {
      id: 'p3',
      title: 'Does my business need a statutory audit?',
      prompt: 'Does my business require a statutory tax audit under Section 44AB or Companies Act 2013?'
    },
    {
      id: 'p4',
      title: 'What documents do I need for advance tax?',
      prompt: 'What documents and schedules are needed to compute Q1 Advance Tax?'
    }
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: AIChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await aiService.askAssistant({
        businessId: activeBusiness?.id || 'demo-b1',
        query: textToSend.trim(),
        context: {
          currentTurnoverRange: activeBusiness?.financialProfile.turnoverRange,
          entityType: activeBusiness?.entityType,
          employeeCount: activeBusiness?.financialProfile.employeeCount,
          gstin: activeBusiness?.registrations.gstin
        }
      });

      const assistantMessage: AIChatMessage = {
        id: response.id,
        sender: 'assistant',
        text: response.answer,
        citations: response.citations,
        missingDataPrompt: response.missingDataPrompt,
        requiresProfessionalVerification: response.requiresProfessionalVerification,
        timestamp: response.timestamp
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch {
      const errorMessage: AIChatMessage = {
        id: 'err-' + Date.now(),
        sender: 'assistant',
        text: 'I could not answer that just now. Please ask again in a moment, or open the obligation in Compliance to follow its step-by-step procedure.',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Ask MyCA"
      subtitle={`Answers for ${activeBusiness?.legalName || 'your business'} · ${activeBusiness?.entityType?.replace(/_/g, ' ').toLowerCase() || 'business'}`}
      width="lg"
      id="myca-assistant-drawer"
      icon={
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
          <Sparkles size={18} aria-hidden="true" />
        </span>
      }
    >
      <div className="flex h-full flex-col">
        {/* Scope */}
        <div className="flex items-start gap-2 border-b border-slate-900/[0.06] bg-indigo-50/60 px-4 py-3 text-xs text-indigo-950">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
          <p>
            <span className="font-bold">Scope: </span>
            answers stay within Indian corporate, tax and labour law, with the sections they rely on. It is not an open chatbot and not professional advice.
          </p>
        </div>

        {/* Conversation */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4" role="log" aria-live="polite" aria-label="Conversation with MyCA">
          <AnimatePresence initial={false} mode="popLayout">
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 34 } }}
              style={{ transformOrigin: msg.sender === 'user' ? 'bottom right' : 'bottom left' }}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl p-3.5 text-[13px] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'rounded-br-md bg-indigo-600 text-white shadow-[0_6px_16px_-8px_oklch(0.49_0.16_262/0.7)]'
                    : 'glass rounded-bl-md text-slate-800'
                }`}
              >
                {/* Formatted text: **bold** spans from answers are rendered, never raw asterisks */}
                <div className="whitespace-pre-line">
                  {msg.text.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i} className="font-bold">{part}</strong> : <React.Fragment key={i}>{part}</React.Fragment>))}
                </div>

                {msg.sender !== 'user' && (
                  <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                    <TierBadge tier="AI_INTERPRETATION" />
                    <span className="text-[10px] text-slate-400">General explanation, not advice. Check the cited sources.</span>
                  </div>
                )}

                {/* Missing Data Warning Prompt */}
                {msg.missingDataPrompt && (
                  <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-start justify-between gap-2">
                    <div>
                      <span className="font-bold block text-[11px]">Notice: Missing Business Profile Data</span>
                      <p className="text-[11px] mt-0.5">{msg.missingDataPrompt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigateToTab('business');
                      }}
                      className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10px] whitespace-nowrap shrink-0"
                    >
                      Complete profile
                    </button>
                  </div>
                )}

                {/* Statutory Citations */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">
                      Statutory Citations:
                    </span>
                    {msg.citations.map((c, cidx) => (
                      <div key={cidx} className="flex items-center gap-1.5 text-[11px] text-slate-600 font-mono bg-slate-50 p-1.5 rounded border border-slate-200">
                        <BookOpen size={11} className="text-indigo-600 shrink-0" />
                        <span>{c.actName} — <strong>{c.section}</strong></span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Professional CA Verification Banner */}
                {msg.requiresProfessionalVerification && (
                  <div className="mt-2.5 p-2 rounded bg-purple-50 border border-purple-100 text-purple-900 text-[10px] flex items-center gap-1.5">
                    <UserCheck size={12} className="text-purple-600 shrink-0" />
                    <span>CA/CS professional sign-off is mandatory for official filing of this item.</span>
                  </div>
                )}
              </div>

              <time dateTime={msg.timestamp} className="mt-1 px-1 text-[10.5px] text-slate-400">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </time>
            </motion.div>
          ))}
          {/* The "checking" bubble enters like a message and hands over to the answer */}
          {isLoading && (
            <motion.div
              key="typing"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 34 } }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, transition: { duration: 0.12, ease: [0.55, 0, 1, 0.45] } }}
              style={{ transformOrigin: 'bottom left' }}
              className="glass flex w-fit items-center gap-2.5 rounded-2xl rounded-bl-md px-4 py-3 text-xs text-slate-600"
              role="status"
            >
              <span className="flex gap-1" aria-hidden="true">
                {[0, 1, 2].map(i => (
                  <span key={i} className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
                ))}
              </span>
              <span>Checking the rules against your business profile…</span>
            </motion.div>
          )}
          </AnimatePresence>
          <div ref={streamEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <Collapse open={messages.length <= 3}>
          <div className="border-t border-slate-900/[0.06] px-4 py-3">
            <p className="mb-2 text-xs font-semibold text-slate-500">
              Try asking
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedPrompts.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSend(p.prompt)}
                  disabled={isLoading}
                  className="rounded-xl bg-white/80 px-3 py-1.5 text-left text-xs text-slate-700 ring-1 ring-slate-900/[0.08] transition-colors hover:bg-indigo-50 hover:text-indigo-800 hover:ring-indigo-200 disabled:opacity-50"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </Collapse>

        {/* Input Bar */}
        <div className="border-t border-slate-900/[0.06] bg-white/70 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="myca-question" className="sr-only">Your question</label>
            <input
              id="myca-question"
              data-autofocus=""
              type="text"
              placeholder="e.g. When is GSTR-3B due this month?"
              value={inputQuery}
              onChange={e => setInputQuery(e.target.value)}
              disabled={isLoading}
              autoComplete="off"
              className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-[13px] placeholder:text-slate-400 disabled:bg-slate-50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-[background-color,transform] hover:bg-indigo-700 active:scale-95 disabled:bg-slate-300"
              aria-label="Send question"
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-slate-500">
            General explanations grounded in Indian corporate and tax law — confirm with a professional before you file.
          </p>
        </div>
      </div>
    </Drawer>
  );
};
