import Link from "next/link";
import { BrandLogo } from "../components/BrandLogo";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Menu,
  ShieldCheck,
  Sparkles,
  Upload,
  WalletCards,
  Zap,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Add your statements",
    copy: "Upload a PDF or photo securely. We organise the transactions without spreadsheets.",
    icon: Upload,
    color: "#ffd84d",
  },
  {
    number: "02",
    title: "Understand your money",
    copy: "See spending by category, recurring payments, income and cash flow in one place.",
    icon: BarChart3,
    color: "#9cd8c7",
  },
  {
    number: "03",
    title: "Make a smarter move",
    copy: "Get clear, practical insights that help you spend with more intention.",
    icon: Sparkles,
    color: "#f4a6a6",
  },
];

const faqs = [
  ["Is Paylenz free to use?", "You can start for free and explore the essential dashboard. Premium insights and advanced reports are available with a paid plan."],
  ["How do I add a statement?", "Upload a PDF, JPG or PNG statement from your bank. Your information is processed into a clean, readable transaction view."],
  ["Is my financial data secure?", "Paylenz is designed with privacy in mind. We use secure connections and only process the data you choose to upload."],
  ["Can I connect a bank account?", "Bank connections are coming soon. For now, statement uploads let you get a complete view in just a few seconds."],
];

/** HomePage: Public Paylenz landing page with navigation, feature steps, and FAQs. */
export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf7] text-[#102d46]">
      <header className="relative z-30 mx-auto flex h-[82px] max-w-[1240px] items-center px-5 lg:px-8">
        <Link href="/" aria-label="Paylenz home"><BrandLogo markClassName="h-9 w-9 text-[28px] text-[#2563eb]" wordmarkClassName="text-base" /></Link>

        <nav className="ml-auto hidden items-center gap-7 md:flex">
          <Link href="#how-it-works" className="text-sm font-bold text-[#456174]">How it works</Link>
          <Link href="#features" className="text-sm font-bold text-[#456174]">Features</Link>
          <Link href="#faq" className="text-sm font-bold text-[#456174]">FAQs</Link>
          <Link href="/login" className="text-sm font-black">Log in</Link>
          <Link href="/signup" className="flex h-12 items-center rounded-full border-[3px] border-[#102d46] bg-[#ffd84d] px-5 text-sm font-black shadow-[4px_4px_0_#102d46] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#102d46]">
            Get started <ArrowRight className="ml-2" size={17} />
          </Link>
        </nav>

        <details className="ml-auto md:hidden">
          <summary className="grid h-11 w-11 list-none place-items-center rounded-full border-[3px] border-[#102d46] bg-white"><Menu size={20} /></summary>
          <div className="absolute left-4 right-4 top-[70px] rounded-2xl border-[3px] border-[#102d46] bg-white p-3 shadow-[6px_6px_0_#102d46]">
            <Link href="#how-it-works" className="block rounded-lg px-3 py-3 text-sm font-bold">How it works</Link>
            <Link href="#features" className="block rounded-lg px-3 py-3 text-sm font-bold">Features</Link>
            <Link href="/login" className="block rounded-lg px-3 py-3 text-sm font-bold">Log in</Link>
            <Link href="/signup" className="mt-2 block rounded-full bg-[#ffd84d] px-4 py-3 text-center text-sm font-black">Get started</Link>
          </div>
        </details>
      </header>

      <section className="relative mx-auto max-w-[1240px] px-5 pb-20 pt-10 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="absolute left-[47%] top-16 h-36 w-36 rounded-full bg-[#ffd84d]/45 blur-3xl" />
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <div className="inline-flex -rotate-1 items-center gap-2 rounded-full border-[2px] border-[#102d46] bg-[#fff4b8] px-4 py-2 text-xs font-black uppercase tracking-[0.12em]">
              <Sparkles size={15} /> Money clarity, made simple
            </div>
            <h1 className="mt-7 max-w-[690px] text-[52px] font-black leading-[0.93] tracking-[-0.065em] sm:text-[68px] lg:text-[82px]">
              Know where every <span className="relative inline-block text-[#2563eb]">naira<span className="absolute -bottom-2 left-0 h-2 w-full rotate-1 rounded-full bg-[#ffd84d]" /></span> goes.
            </h1>
            <p className="mt-7 max-w-[590px] text-lg font-semibold leading-8 text-[#5d7484] sm:text-xl">
              Upload statements, spot spending patterns and build better habits — all in one calm, clear dashboard.
            </p>

            <form action="/dashboard" className="mt-8 flex max-w-[580px] flex-col gap-3 rounded-[28px] border-[3px] border-[#102d46] bg-white p-2 shadow-[8px_8px_0_#102d46] sm:flex-row">
              <div className="flex min-h-12 flex-1 items-center gap-3 px-3">
                <Upload size={20} className="shrink-0 text-[#2563eb]" />
                <span className="truncate text-sm font-bold text-[#7b8f9d]">Your money story starts here</span>
              </div>
              <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 text-sm font-black text-white">
                View demo <ArrowRight size={17} />
              </button>
            </form>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-[#607887]">
              <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-[#2563eb]" /> Private & secure</span>
              <span className="flex items-center gap-2"><Check size={17} className="text-[#2563eb]" /> No credit card</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -left-8 -top-7 rotate-[-8deg] rounded-2xl border-[3px] border-[#102d46] bg-[#9cd8c7] px-4 py-3 text-sm font-black shadow-[5px_5px_0_#102d46] max-sm:hidden">+12% saved</div>
            <div className="relative rotate-[1.5deg] rounded-[30px] border-[3px] border-[#102d46] bg-white p-5 shadow-[12px_12px_0_#102d46] sm:p-7">
              <div className="flex items-start justify-between">
                <div><p className="text-xs font-black uppercase tracking-[0.12em] text-[#7b8f9d]">Total balance</p><p className="mt-2 text-[38px] font-black tracking-[-0.06em] sm:text-[44px]">₦2,468,050</p></div>
                <div className="grid h-12 w-12 place-items-center rounded-full border-[2px] border-[#102d46] bg-[#dfeaff] text-[#2563eb]"><BarChart3 size={22} /></div>
              </div>
              <div className="mt-6 rounded-[22px] border-[2px] border-[#102d46] bg-[#1d4ed8] p-5 text-white">
                <div className="flex justify-between"><span className="text-xs font-bold text-[#dbeafe]">Cash flow</span><span className="text-xs font-black">December</span></div>
                <svg viewBox="0 0 400 150" className="mt-4 h-[150px] w-full" preserveAspectRatio="none">
                  <path d="M0 126 C50 116 70 132 112 95 S175 112 215 70 S278 92 320 48 S365 56 400 18 L400 150 L0 150Z" fill="#ffffff" fillOpacity=".12" />
                  <path d="M0 126 C50 116 70 132 112 95 S175 112 215 70 S278 92 320 48 S365 56 400 18" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f3f7fa] p-4"><p className="text-xs font-bold text-[#7b8f9d]">Income</p><p className="mt-1 text-lg font-black">₦584,000</p></div>
                <div className="rounded-2xl bg-[#fff4b8] p-4"><p className="text-xs font-bold text-[#7b8f9d]">Expenses</p><p className="mt-1 text-lg font-black">₦328,842</p></div>
              </div>
            </div>
            <div className="absolute -bottom-9 -right-3 rotate-[5deg] rounded-2xl border-[3px] border-[#102d46] bg-[#f4a6a6] px-4 py-3 text-sm font-black shadow-[5px_5px_0_#102d46] max-sm:hidden">₦142k to save</div>
          </div>
        </div>
      </section>

      <section className="border-y-[3px] border-[#102d46] bg-[#ffd84d] py-4">
        <div className="ticker flex w-max items-center gap-10 whitespace-nowrap text-sm font-black uppercase tracking-[0.14em]">
          {["Import statements", "Track every expense", "Spot subscriptions", "Build better habits", "Private by design", "Import statements", "Track every expense", "Spot subscriptions"].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-10"><Zap size={18} fill="#102d46" /> {item}</span>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-28">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-[#2563eb]">Get started in 3 steps</p>
            <h2 className="mt-3 max-w-[680px] text-4xl font-black tracking-[-0.055em] sm:text-6xl">A clearer money life, without the stress.</h2>
          </div>
          <Link href="/signup" className="hidden shrink-0 items-center gap-2 rounded-full border-[3px] border-[#102d46] px-5 py-3 text-sm font-black sm:flex">Start now <ArrowRight size={16} /></Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number} className="group rounded-[28px] border-[3px] border-[#102d46] p-5 shadow-[7px_7px_0_#102d46] transition hover:-translate-y-1" style={{ background: step.color }}>
                <div className="flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-full border-[3px] border-[#102d46] bg-white"><Icon size={24} /></div>
                  <span className="text-5xl font-black opacity-30">{step.number}</span>
                </div>
                <h3 className="mt-16 text-2xl font-black tracking-[-0.035em]">{step.title}</h3>
                <p className="mt-3 text-sm font-bold leading-6 text-[#405766]">{step.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="features" className="border-y-[3px] border-[#102d46] bg-[#9cd8c7]">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex rotate-[-2deg] rounded-full border-[3px] border-[#102d46] bg-white px-4 py-2 text-sm font-black">Everything in one view</div>
            <h2 className="mt-7 text-4xl font-black tracking-[-0.055em] sm:text-6xl">Paylenz has you covered.</h2>
            <p className="mt-5 max-w-[520px] text-lg font-semibold leading-8 text-[#426155]">From the first statement to your next smart decision, Paylenz turns financial noise into useful direction.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Clear spending categories", "Know exactly what is taking most of your money."],
              ["Subscription detection", "Find recurring charges hiding in plain sight."],
              ["Smart cash-flow insights", "Understand what comes in and what goes out."],
              ["Private statement upload", "Add a statement without linking your bank."],
            ].map(([title, copy], index) => (
              <article key={title} className="rounded-[22px] border-[3px] border-[#102d46] bg-white p-5">
                <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#102d46] text-sm font-black">{index + 1}</span><h3 className="font-black">{title}</h3></div>
                <p className="mt-3 pl-12 text-sm font-semibold leading-6 text-[#607887]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.55fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-[#2563eb]">Common questions</p>
            <h2 className="mt-3 text-5xl font-black tracking-[-0.06em] sm:text-6xl">FAQs.</h2>
          </div>
          <div className="divide-y-[2px] divide-[#102d46] border-y-[2px] border-[#102d46]">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-black">
                  {question}<ChevronDown size={20} className="shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="max-w-[680px] pb-6 pr-10 text-sm font-semibold leading-7 text-[#607887]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 lg:px-8">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] border-[3px] border-[#102d46] bg-[#2563eb] px-6 py-14 text-white shadow-[10px_10px_0_#102d46] sm:px-12 lg:px-16 lg:py-16">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-[28px] border-white/10" />
          <div className="relative max-w-[700px]">
            <div className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-[#dbeafe]"><WalletCards size={17} /> Start seeing clearly</div>
            <h2 className="mt-5 text-4xl font-black leading-[1] tracking-[-0.06em] sm:text-6xl">Your next money move starts here.</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="flex h-13 items-center gap-2 rounded-full border-[3px] border-[#102d46] bg-[#ffd84d] px-6 text-sm font-black text-[#102d46] shadow-[5px_5px_0_#102d46]">Create free account <ArrowRight size={17} /></Link>
              <Link href="/dashboard" className="flex h-13 items-center rounded-full border-[3px] border-white px-6 text-sm font-black">View demo</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <Link href="/" aria-label="Paylenz home"><BrandLogo markClassName="h-9 w-9 text-[28px] text-[#2563eb]" wordmarkClassName="text-base" /></Link>
        <p className="text-xs font-bold text-[#7b8f9d]">© 2026 Paylenz. Money clarity for everyone.</p>
      </footer>
    </main>
  );
}
