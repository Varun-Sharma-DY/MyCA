import React, { useEffect, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import {
  BookOpen,
  LogIn,
  Compass,
  LayoutDashboard,
  ShieldCheck,
  Calendar,
  FileText,
  Scale,
  Gavel,
  Layers,
  Building2,
  Sparkles,
  Users,
  Settings as SettingsIcon,
  Globe,
  Info
} from 'lucide-react';

interface GuideSection {
  id: string;
  title: string;
  where: string;
  icon: React.ElementType;
  steps: Step[];
}

type Step = string | { text: string; important: true };

/** Marks a step the reader should not skip. */
const key = (text: string): Step => ({ text, important: true });

const GOOD_TO_KNOW: string[] = [
  'MyCA never files a return, pays a tax or contacts any authority. It helps you prepare; you file on the official portal yourself and then record what you did in MyCA.',
  'This version runs in demonstration mode. The business, documents and figures are fictional, and due dates are calculated from a fixed reference date of 9 May 2025.',
  'What you can see and do depends on your role. If a menu item is missing or a page says you do not have access, ask the business owner.',
  'Explanations and assistant answers are general guidance, not legal or tax advice. Use "Get Professional Assistance" when a decision needs a professional.'
];

const SECTIONS: GuideSection[] = [
  {
    id: 'start',
    title: 'Sign in and set up your business',
    where: 'Sign-in page and onboarding wizard',
    icon: LogIn,
    steps: [
      key('To try the app, click one of the demo accounts under the sign-in form and then click Log In: Rajesh Sharma (a private limited company with setup complete), Amit Patel (setup half-finished) or Priya Nair (a salaried individual).'),
      'To create your own account, choose Sign Up and enter your name, e-mail address and a password of at least 8 characters.',
      'Accept the Terms of Use and Privacy Policy when asked. The app opens only after the current version has been accepted.',
      'In the onboarding wizard, first choose what you are using MyCA for (ten types, such as Salaried Individual, Sole Proprietorship, Private Limited Company or LLP). A business then completes business information, identifiers, tax and financial scale, accounting systems and a final review; a salaried individual has four steps.',
      'Click Save & Exit at any time. Your draft is kept, and you continue from the same step when you sign in again.'
    ]
  },
  {
    id: 'navigate',
    title: 'Find your way around',
    where: 'Sidebar, top bar and mobile bar',
    icon: Compass,
    steps: [
      'The sidebar on the left (the bar at the bottom on a phone) holds the main pages: Home, Compliance, Notices, Calendar, Business Records, Accounting Software, Business Profile, Settings, More and this guide.',
      'The business name at the top of the sidebar is the business switcher. Click it to move between your businesses or to add another one.',
      'In the top bar, the magnifier searches obligations, notices, documents, records and profile details (press Ctrl K, or ⌘K on a Mac, to search from anywhere); Quick Action opens common tasks; Ask MyCA opens the assistant; the bell shows notifications; your initial opens the account menu, where you can sign out.'
    ]
  },
  {
    id: 'home',
    title: 'Read your Home dashboard',
    where: 'Home',
    icon: LayoutDashboard,
    steps: [
      'Compliance Health tells you in plain sentences what is overdue, what is due soon and what is waiting for information. Next Deadline shows the nearest due date.',
      'Business Profile Health lists the details that would improve your recommendations. Click Complete Profile to add them.',
      'The records card shows how complete this period\'s records are. Use Upload Record to add one or View Business Records to see them all.',
      key('Action Needed Now, Waiting on Information and Upcoming Deadlines list your obligations in order of urgency. Use the button on a card to start working on it.')
    ]
  },
  {
    id: 'compliance',
    title: 'Prepare an obligation step by step',
    where: 'Compliance',
    icon: ShieldCheck,
    steps: [
      'Open Compliance. Narrow the list with the status filters (Due Soon, Overdue, Upcoming, Completed, Needs Information) and the category filters (GST, Income Tax, MCA, Payroll, Other), or search by code or name.',
      'Each card explains why the obligation applies to you, when it is due, what information is required and which law it comes from.',
      'Click View Procedure to open the ten-stage guided workflow and use Continue to move through it. The first stages explain the obligation, why it applies, the information and documents needed, what MyCA already holds and where each value came from, and what is missing or in conflict.',
      key('Resolve every item marked Blocking, and confirm any value MyCA has inferred. If a professional\'s view is suggested, use Get Professional Assistance to prepare a hand-off package.'),
      key('When everything is ready, file on the official portal that the workflow links to, then return and record the acknowledgement or reference number. MyCA stores the completion with its evidence and adds an entry to the activity history.'),
      'A card marked Needs Info cannot be prepared yet. It shows what is missing; click Provide Information to add it.'
    ]
  },
  {
    id: 'calendar',
    title: 'Plan with the Calendar',
    where: 'Calendar',
    icon: Calendar,
    steps: [
      'The calendar lists every deadline in date order. Switch between This Week, This Month and All Upcoming.',
      'The counts at the top show how many items are overdue or due soon. Click Open Procedure on any deadline to start its workflow.'
    ]
  },
  {
    id: 'records',
    title: 'Keep your business records',
    where: 'Business Records',
    icon: FileText,
    steps: [
      'Click Upload Record and follow the five steps: record type, period, source, file and review. MyCA saves a digital fingerprint of the file so that any later change to it can be detected, and a newer version replaces the older one.',
      key('Values that MyCA reads from a document show how confident it is. Confirm, correct or reject every value marked for confirmation; an obligation cannot be marked ready while a value still needs confirming, and a rejected value is never used.'),
      'Use the tabs to switch views: Records Repository, Transaction Ledger (lines read from your records, which you can reclassify), Reconciliation & Cross-Checks, Collection Schedule (how often you collect records and your reminder preferences) and Statutory Audit Trail.'
    ]
  },
  {
    id: 'reconciliation',
    title: 'Resolve differences between sources',
    where: 'Business Records → Reconciliation & Cross-Checks',
    icon: Scale,
    steps: [
      'Each item shows the values that disagree side by side, where each value came from, which filings it affects and a suggested next action.',
      'MyCA ranks sources by trust (official documents first, then accounting software, uploaded records, values you typed and finally values read automatically), but it never picks a value for you.',
      key('Click Record my decision, choose one of the five options (accepted one source, corrected in the source system, explained, handed to a professional or deferred) and write a note. The note is required, and the original values stay visible.'),
      key('A difference that is still open and affects an obligation stops that obligation from being marked ready.')
    ]
  },
  {
    id: 'notices',
    title: 'Track notices from authorities',
    where: 'Notices',
    icon: Gavel,
    steps: [
      key('Click Record a notice to enter a notice you have received, with its details and response deadline.'),
      'Use the filters (Open, All, New, Under review, Action required, Responded, Closed) to find a notice, then click it to open it.',
      'Change its status with the buttons shown, such as Move to Responded. Recording a response needs the response details and a note; closing or reopening a notice needs a reason.',
      'Add files with Add document and record what happened under Notes and actions taken. Explain this notice gives a general explanation, and Get Professional Assistance prepares a hand-off. MyCA never replies to the authority for you.'
    ]
  },
  {
    id: 'accounting',
    title: 'Connect your accounting software',
    where: 'Accounting Software',
    icon: Layers,
    steps: [
      'TallyPrime and Zoho Books can be connected; QuickBooks, Busy and Marg are listed as coming soon. Each card states what MyCA will and will not access, and MyCA only reads your data.',
      'After connecting, choose how often to sync (manual, daily, weekly or monthly) and review the sync history and field mapping. If no connector suits you, import a CSV or spreadsheet file instead.',
      'In demonstration mode, connections and syncs use sample data and are labelled as such.'
    ]
  },
  {
    id: 'profile',
    title: 'Check your Business Profile',
    where: 'Business Profile',
    icon: Building2,
    steps: [
      'The profile shows your legal identity, operations, tax registrations and financial details, which decide the obligations that apply to you.',
      'Only the owner can edit it. Identifiers such as PAN and GSTIN are shown only partly to roles that should not see them in full.'
    ]
  },
  {
    id: 'assistant',
    title: 'Ask MyCA',
    where: 'Ask MyCA button in the top bar or sidebar',
    icon: Sparkles,
    steps: [
      'Type a question, for example why an obligation applies to you or which documents you need.',
      'The assistant covers GSTR-1, GSTR-3B, the TDS challan, the EPFO ECR and AOC-4. Each answer cites the procedures and legal sections it used, and it recommends a professional where judgement is needed.'
    ]
  },
  {
    id: 'users',
    title: 'Manage users and access',
    where: 'Settings → Users & Access',
    icon: Users,
    steps: [
      key('The owner invites people by name and e-mail and gives each a role: Owner / Admin, Accountant / Finance, Employee or External CA / Professional. An external professional must be given an access end date.'),
      'A member\'s role can be changed, or the member suspended or removed, at any time. Members are never deleted, and the last active owner cannot be removed or demoted.',
      'Each role sees only what it is allowed to. For example, an employee can view obligations and upload records but cannot open Accounting Software.'
    ]
  },
  {
    id: 'settings',
    title: 'Settings, data export and activity history',
    where: 'Settings',
    icon: SettingsIcon,
    steps: [
      'Settings has sections for your account, the business, users and access, data sources, accounting integrations, record and compliance preferences, privacy and security, data export, sessions, activity history, and the terms and privacy policy.',
      'In Data Export, tick the data sets you want and click Download JSON. File contents are not included, identifiers are masked unless your role may see them, and every export is recorded.',
      'Activity History lists every change with who made it, when, and the old and new values. Filter by category, person, text or date, and click Verify integrity to check that no entry has been altered or removed.'
    ]
  },
  {
    id: 'more',
    title: 'Official portals',
    where: 'More',
    icon: Globe,
    steps: [
      'More links to the official government portals (GST, MCA, income-tax e-filing, TRACES, EPFO and ESIC). This is where the actual filing and payment take place.'
    ]
  }
];

export const GuidePage: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0]?.id ?? '');

  const scrollTo = (id: string) => {
    document.getElementById(`guide-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
  };

  // Scroll-spy: highlight the section currently being read.
  useEffect(() => {
    const root = document.getElementById('main-content');
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id.replace(/^guide-/, ''));
      },
      { root, rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    SECTIONS.forEach(s => {
      const el = document.getElementById(`guide-${s.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        eyebrow="Guide"
        eyebrowIcon={<BookOpen size={13} />}
        title="How to use MyCA"
        description="A step-by-step guide to every part of the app. If you are new, read the sections in order once; afterwards, jump straight to the one you need."
      >
        <p className="mt-3 text-sm text-slate-600">
          Steps marked <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 font-bold text-indigo-800 ring-1 ring-indigo-200">Important</span> are the ones not to skip.
        </p>
      </PageHeader>

      <div className="rounded-2xl bg-slate-900/[0.03] ring-1 ring-slate-900/[0.07] p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg text-slate-900">
          <Info size={18} className="text-slate-400" aria-hidden="true" />
          Good to know before you start
        </h2>
        <ul className="mt-3 space-y-2">
          {GOOD_TO_KNOW.map(item => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6 xl:grid-cols-[17rem_1fr] xl:items-start">
        {/* Contents: a grid on smaller screens, a sticky rail with scroll-spy on wide ones */}
        <nav aria-label="Guide sections" data-spatial-group="guide-sections" className="glass rounded-2xl p-5 xl:sticky xl:top-0 xl:max-h-[calc(100dvh-9rem)] xl:overflow-y-auto">
          <h2 className="text-base text-slate-900">On this page</h2>
          <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-0.5 sm:grid-cols-2 xl:grid-cols-1">
            {SECTIONS.map((s, i) => {
              const current = s.id === activeId;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(s.id)}
                    aria-current={current ? 'location' : undefined}
                    className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors ${
                      current ? 'bg-indigo-50 font-semibold text-indigo-900' : 'text-slate-700 hover:bg-slate-900/[0.04] hover:text-indigo-800'
                    }`}
                  >
                    <span className={`w-5 shrink-0 font-bold tabular-nums ${current ? 'text-indigo-700' : 'text-slate-400'}`}>{i + 1}.</span>
                    <span>{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="space-y-4" data-reveal-children="">
          {SECTIONS.map((s, i) => {
            const Icon = s.icon;
            return (
              <section
                key={s.id}
                id={`guide-${s.id}`}
                aria-labelledby={`guide-${s.id}-title`}
                className="glass scroll-mt-4 rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70">
                    <Icon size={19} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 id={`guide-${s.id}-title`} className="font-display text-xl font-semibold leading-snug text-slate-900">
                      <span className="mr-1.5 text-indigo-700">{i + 1}.</span>
                      {s.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">Where: {s.where}</p>
                  </div>
                </div>
                <ol className="mt-4 space-y-3">
                  {s.steps.map((step, k) => {
                    const important = typeof step !== 'string';
                    const text = typeof step === 'string' ? step : step.text;
                    return (
                      <li
                        key={k}
                        className={`flex gap-3 ${important ? '-mx-3 rounded-xl border-l-4 border-indigo-600 bg-indigo-50/90 px-3 py-3' : ''}`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                            important ? 'bg-indigo-700 text-white' : 'bg-slate-900/[0.06] text-slate-700'
                          }`}
                        >
                          {k + 1}
                        </span>
                        <p className={`max-w-[75ch] text-sm leading-relaxed ${important ? 'font-medium text-slate-900' : 'text-slate-700'}`}>
                          {important && (
                            <span className="mb-0.5 block text-xs font-bold uppercase tracking-wide text-indigo-800">Important</span>
                          )}
                          {text}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GuidePage;
