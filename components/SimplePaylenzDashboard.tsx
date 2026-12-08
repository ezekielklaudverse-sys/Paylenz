"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight, Bell, ChevronDown, CreditCard, LayoutDashboard,
  Menu, Plus, ReceiptText, Search, Settings, Sparkles, TrendingUp,
  Upload, WalletCards, X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const transactions = [
  { name: "Whole Foods Market", detail: "Groceries", date: "Dec 4", amount: "-$86.42", mark: "W", color: "bg-[#e8f0e7]" },
  { name: "Acme Co. Payroll", detail: "Income", date: "Dec 3", amount: "+$4,850.00", mark: "A", color: "bg-[#dff1ea]" },
  { name: "Uber", detail: "Transport", date: "Dec 3", amount: "-$24.18", mark: "U", color: "bg-[#222d32] text-white" },
  { name: "Netflix", detail: "Entertainment", date: "Dec 2", amount: "-$22.99", mark: "N", color: "bg-[#fee1dc]" },
];

const categories = [
  { name: "Housing", amount: "$1,850", color: "#3977b9", width: "38%" },
  { name: "Food & dining", amount: "$642", color: "#77aadb", width: "21%" },
  { name: "Transport", amount: "$318", color: "#9dcab8", width: "15%" },
  { name: "Lifestyle", amount: "$284", color: "#f1c95b", width: "12%" },
];

/**
 * PaylenzDashboard: Simplified, responsive financial dashboard.
 * Manages section navigation, reporting periods, mobile navigation, and statement uploads.
 */
export default function SimplePaylenzDashboard() {
  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("This month");
  const [mobileNav, setMobileNav] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const nav = [
    [LayoutDashboard, "Overview"],
    [ReceiptText, "Transactions"],
    [CreditCard, "Accounts"],
    [TrendingUp, "Insights"],
  ] as const;

  /** Simulates statement processing and marks the selected upload complete. */
  const processFile = () => {
    if (!selectedFile) return;
    setUploading(true);
    window.setTimeout(() => {
      setUploading(false);
      setUploaded(true);
    }, 800);
  };

  /** Resets all statement upload state and closes the upload modal. */
  const closeUpload = () => {
    setUploadOpen(false);
    setSelectedFile(null);
    setUploading(false);
    setUploaded(false);
  };

  /** Changes the active dashboard section and closes the mobile navigation. */
  const selectSection = (name: string) => {
    setActive(name);
    setMobileNav(false);
  };

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#1d3038]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[220px] flex-col border-r border-[#dfe5df] bg-[#fbfcf8] px-4 py-5 md:flex">
        <BrandLogo markClassName="h-9 w-9 text-[27px] text-[#3977b9]" wordmarkClassName="text-xl" />

        <nav className="mt-10 space-y-1">
          {nav.map(([Icon, label]) => (
            <button
              key={label}
              onClick={() => selectSection(label)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${active === label ? "bg-[#e5eee9] text-[#2d6653]" : "text-[#7d8d8e] hover:bg-[#f1f4ef]"}`}
            >
              <Icon size={18} strokeWidth={1.9} /> {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-[#e3e8e3] pt-4">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-[#7d8d8e]"><Settings size={18} /> Settings</button>
          <div className="mt-2 flex items-center gap-3 px-3 py-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dce9df] text-xs font-bold text-[#4d735f]">JL</div>
            <div><p className="text-sm font-bold">Jordan Lee</p><p className="text-xs text-[#98a4a3]">Personal account</p></div>
            <ChevronDown className="ml-auto text-[#98a4a3]" size={15} />
          </div>
        </div>
      </aside>

      {mobileNav && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button aria-label="Close menu" onClick={() => setMobileNav(false)} className="absolute inset-0 bg-[#1d3038]/20" />
          <aside className="absolute bottom-3 left-3 top-3 w-[280px] rounded-2xl bg-[#fbfcf8] p-4 shadow-xl">
            <div className="flex items-center justify-between"><BrandLogo markClassName="h-9 w-9 text-[27px] text-[#3977b9]" wordmarkClassName="text-xl" /><button onClick={() => setMobileNav(false)} className="grid h-9 w-9 place-items-center rounded-full bg-[#edf1ec]"><X size={18} /></button></div>
            <nav className="mt-8 space-y-1">
              {nav.map(([Icon, label]) => <button key={label} onClick={() => selectSection(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${active === label ? "bg-[#e5eee9] text-[#2d6653]" : "text-[#7d8d8e]"}`}><Icon size={18} /> {label}</button>)}
            </nav>
          </aside>
        </div>
      )}

      <section className="min-h-screen md:ml-[220px]">
        <header className="flex h-[72px] items-center border-b border-[#dfe5df] bg-[#fbfcf8] px-4 md:px-8">
          <button onClick={() => setMobileNav(true)} className="grid h-10 w-10 place-items-center rounded-full border border-[#dfe5df] md:hidden"><Menu size={19} /></button>
          <div className="md:hidden"><BrandLogo markClassName="h-8 w-8 text-[24px] text-[#3977b9]" wordmarkClassName="text-lg" /></div>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden h-10 w-10 place-items-center rounded-full border border-[#dfe5df] bg-white sm:grid"><Search size={17} /></button>
            <button className="relative hidden h-10 w-10 place-items-center rounded-full border border-[#dfe5df] bg-white sm:grid"><Bell size={17} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#d86d5d]" /></button>
            <button onClick={() => setUploadOpen(true)} className="flex h-10 items-center gap-2 rounded-full bg-[#3977b9] px-4 text-sm font-bold text-white"><Upload size={16} /> <span className="hidden sm:inline">Upload statement</span><span className="sm:hidden">Upload</span></button>
          </div>
        </header>

        <div className="mx-auto max-w-[1180px] px-4 py-7 md:px-8 md:py-9">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-bold text-[#98a4a3]">Friday, December 4</p><h1 className="mt-1 text-[32px] font-bold tracking-[-0.04em] sm:text-[38px]">{active === "Overview" ? "Good morning, Jordan" : active}</h1></div>
            {active === "Overview" && <button onClick={() => setPeriod(period === "This month" ? "Last month" : "This month")} className="flex h-10 w-fit items-center gap-3 rounded-full border border-[#dfe5df] bg-white px-4 text-sm font-bold">{period}<ChevronDown size={14} /></button>}
          </div>

          {active === "Overview" && (
            <>
              <section className="mt-7 grid gap-4 lg:grid-cols-[1.45fr_.75fr]">
                <div className="rounded-2xl bg-[#3977b9] p-6 text-white">
                  <div className="flex items-start justify-between"><div><p className="text-sm font-medium text-[#dbe9f5]">Total balance</p><p className="mt-2 text-[38px] font-bold tracking-[-0.05em] sm:text-[44px]">$24,680.50</p></div><button className="grid h-10 w-10 place-items-center rounded-full bg-white/12"><ArrowUpRight size={18} /></button></div>
                  <svg viewBox="0 0 600 150" className="mt-5 h-[145px] w-full" preserveAspectRatio="none"><path d="M0 118 C55 105 82 121 122 91 S196 107 232 72 S302 91 343 58 S418 68 454 42 S530 52 600 18" fill="none" stroke="white" strokeWidth="3"/><path d="M0 118 C55 105 82 121 122 91 S196 107 232 72 S302 91 343 58 S418 68 454 42 S530 52 600 18 L600 150 L0 150Z" fill="white" fillOpacity=".08"/></svg>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#e9f1eb] p-5"><div className="flex items-center justify-between"><TrendingUp size={19} className="text-[#56856d]"/><span className="text-xs font-bold text-[#56856d]">+8.2%</span></div><p className="mt-8 text-xs font-bold text-[#83928d]">Income</p><p className="mt-1 text-xl font-bold">$5,840</p></div>
                  <div className="rounded-2xl bg-[#fff4d8] p-5"><div className="flex items-center justify-between"><WalletCards size={19} className="text-[#ad8051]"/><span className="text-xs font-bold text-[#ad8051]">-3.1%</span></div><p className="mt-8 text-xs font-bold text-[#9a927f]">Expenses</p><p className="mt-1 text-xl font-bold">$3,288</p></div>
                  <div className="col-span-2 flex items-center justify-between rounded-2xl border border-[#dfe5df] bg-white px-5 py-4"><div><p className="text-xs font-bold text-[#98a4a3]">Net cash flow</p><p className="mt-1 text-xl font-bold text-[#3977b9]">+$2,551.58</p></div><div className="rounded-full bg-[#eef4ef] px-3 py-1.5 text-xs font-bold text-[#56856d]">Healthy</div></div>
                </div>
              </section>

              <section className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_.85fr]">
                <div className="overflow-hidden rounded-2xl border border-[#dfe5df] bg-white">
                  <div className="flex items-center justify-between border-b border-[#edf1ed] px-5 py-4"><h2 className="font-bold">Recent transactions</h2><button onClick={() => setActive("Transactions")} className="flex items-center gap-1 text-sm font-bold text-[#3977b9]">View all <ArrowUpRight size={14} /></button></div>
                  {transactions.map((tx) => <div key={tx.name} className="flex items-center border-b border-[#edf1ed] px-5 py-3 last:border-0"><div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${tx.color}`}>{tx.mark}</div><div className="ml-3"><p className="text-sm font-bold">{tx.name}</p><p className="text-xs text-[#98a4a3]">{tx.detail}</p></div><div className="ml-auto text-right"><p className={`text-sm font-bold ${tx.amount.startsWith("+") ? "text-[#3977b9]" : ""}`}>{tx.amount}</p><p className="mt-0.5 text-xs text-[#98a4a3]">{tx.date}</p></div></div>)}
                </div>

                <div className="grid content-start gap-4">
                  <div className="rounded-2xl border border-[#dfe5df] bg-white p-5"><h2 className="font-bold">Spending by category</h2><div className="mt-5 space-y-3">{categories.map((c) => <div key={c.name}><div className="mb-1.5 flex justify-between text-xs"><span className="font-bold text-[#7d8d8e]">{c.name}</span><span className="font-bold">{c.amount}</span></div><div className="h-2 overflow-hidden rounded-full bg-[#eef1ed]"><div className="h-full rounded-full" style={{ width: c.width, background: c.color }} /></div></div>)}</div></div>
                  <div className="rounded-2xl bg-[#edf5ef] p-5"><div className="flex items-start gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d8e9de] text-[#56856d]"><Sparkles size={17} /></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#56856d]">Paylenz insight</p><p className="mt-2 text-sm font-bold leading-6">You spent $142 less on dining this month.</p></div></div></div>
                </div>
              </section>
            </>
          )}

          {active === "Transactions" && <section className="mt-7 overflow-hidden rounded-2xl border border-[#dfe5df] bg-white"><div className="flex items-center justify-between border-b border-[#edf1ed] px-5 py-4"><h2 className="font-bold">Transactions</h2><button onClick={() => setUploadOpen(true)} className="flex h-9 items-center gap-2 rounded-full border border-[#dfe5df] px-3 text-sm font-bold text-[#3977b9]"><Plus size={15}/> Add data</button></div>{transactions.map((tx) => <div key={tx.name} className="flex items-center border-b border-[#edf1ed] px-5 py-4 last:border-0"><div className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold ${tx.color}`}>{tx.mark}</div><div className="ml-3"><p className="text-sm font-bold">{tx.name}</p><p className="text-xs text-[#98a4a3]">{tx.detail}</p></div><div className="ml-auto text-right"><p className="text-sm font-bold">{tx.amount}</p><p className="text-xs text-[#98a4a3]">{tx.date}</p></div></div>)}</section>}

          {active === "Accounts" && <section className="mt-7 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-[#dfe5df] bg-white p-5"><WalletCards className="mb-10 text-[#3977b9]"/><p className="font-bold">Chase Sapphire Preferred</p><p className="mt-2 text-sm text-[#98a4a3]">Available balance · $12,345.67</p></div><div className="rounded-2xl bg-[#eef4ef] p-5"><WalletCards className="mb-10 text-[#56856d]"/><p className="font-bold">American Express Gold</p><p className="mt-2 text-sm text-[#98a4a3]">Available balance · $8,901.23</p></div></section>}

          {active === "Insights" && <section className="mt-7 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-[#edf5ef] p-6"><Sparkles className="mb-8 text-[#56856d]"/><p className="font-bold">Dining is trending down</p><p className="mt-2 text-sm leading-6 text-[#7d8d8e]">You spent 18% less than last month.</p></div><div className="rounded-2xl bg-[#fff4d8] p-6"><TrendingUp className="mb-8 text-[#ad8051]"/><p className="font-bold">Savings opportunity found</p><p className="mt-2 text-sm leading-6 text-[#7d8d8e]">Two recurring subscriptions may be unused.</p></div></section>}
        </div>
      </section>

      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1d3038]/25 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"><div className="flex items-center justify-between"><h2 className="text-lg font-bold">Upload statement</h2><button onClick={closeUpload} className="grid h-9 w-9 place-items-center rounded-full bg-[#f1f4ef]"><X size={17}/></button></div>
            <button type="button" onClick={() => fileInputRef.current?.click()} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); setSelectedFile(event.dataTransfer.files?.[0] ?? null); }} className={`mt-5 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center ${selectedFile ? "border-[#3977b9] bg-[#f5f8fa]" : "border-[#dfe5df] bg-[#fbfcf8]"}`}><Upload size={28} className="text-[#3977b9]"/><span className="mt-3 text-sm font-bold">{selectedFile ? selectedFile.name : "Drop a statement here"}</span><span className="mt-1 text-xs text-[#98a4a3]">PDF, JPG, or PNG up to 10 MB</span></button>
            <input ref={fileInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)} className="hidden" />
            {uploaded && <p className="mt-4 rounded-xl bg-[#edf5ef] px-4 py-3 text-sm font-bold text-[#56856d]">Statement uploaded successfully.</p>}
            <div className="mt-6 flex justify-end gap-3"><button onClick={closeUpload} className="h-10 rounded-full px-4 text-sm font-bold text-[#7d8d8e]">Cancel</button><button onClick={processFile} disabled={!selectedFile || uploading} className="h-10 rounded-full bg-[#3977b9] px-5 text-sm font-bold text-white disabled:opacity-40">{uploading ? "Uploading..." : "Upload"}</button></div>
          </div>
        </div>
      )}
    </main>
  );
}
