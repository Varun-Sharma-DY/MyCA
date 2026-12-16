import { TierBadge } from '../common/TierBadge';
import React, { useState } from 'react';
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
        text: 'I encountered an issue verifying the statutory database. Please try asking again or refer directly to the Compliance procedures.',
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
      title="Ask MyCA — Grounded Compliance Advisor"
      subtitle={`Context: ${activeBusiness?.legalName || 'Active Entity'} (${activeBusiness?.entityType?.replace('_', ' ') || 'Corporate'})`}
      width="lg"
      id="myca-assistant-drawer"
    >
      <div className="flex flex-col h-full bg-slate-50/50">
        {/* Compliance Guardrails Header */}
        <div className="p-3 bg-indigo-50/70 border-b border-indigo-100 text-[11px] text-indigo-900 flex items-start gap-2">
          <ShieldCheck size={15} className="text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Verified Domain Guardrails: </span>
            Answers are restricted to statutory Indian corporate, tax, and labor legislation. Not an open chatbot.
          </div>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-xl p-3.5 text-xs shadow-2xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-2xs'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-2xs'
                }`}
              >
                {/* Formatted Text */}
                <div className="whitespace-pre-line">{msg.text}</div>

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

              <span className="text-[9px] text-slate-400 mt-1 px-1">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200 w-fit">
              <Sparkles size={14} className="text-indigo-600 animate-spin" />
              <span>Analyzing statutory rules and active business profile...</span>
            </div>
          )}
        </div>

        {/* Suggested Quick Prompts */}
        {messages.length <= 3 && (
          <div className="px-4 py-2 border-t border-slate-200 bg-white">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
              Suggested Statutory Inquiries:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedPrompts.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSend(p.prompt)}
                  className="text-left text-[11px] bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 border border-slate-200 hover:border-indigo-200 px-2.5 py-1 rounded-lg transition-colors"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about compliance rules, tax due dates, penalties..."
              value={inputQuery}
              onChange={e => setInputQuery(e.target.value)}
              disabled={isLoading}
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white disabled:bg-slate-50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Send query"
            >
              <Send size={15} />
            </button>
          </form>
          <p className="text-[10px] text-slate-400 text-center mt-1.5">
            Grounded in Indian Corporate & Tax Law • Not legal advice without CA sign-off
          </p>
        </div>
      </div>
    </Drawer>
  );
};
