"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight, Bell, ChevronDown, CircleDollarSign, CreditCard,
  LayoutDashboard, Menu, MessageSquareText, Plus, ReceiptText, Search,
  Settings, ShieldCheck, Sparkles, TrendingDown, TrendingUp, Upload,
  WalletCards, CheckCircle2, FileText, X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const transactions = [
  { merchant: "Whole Foods Market", category: "Groceries", date: "Dec 4", amount: "-$86.42", icon: "🥬", color: "bg-[#fff4b8]" },
  { merchant: "Acme Co. Payroll", category: "Income", date: "Dec 3", amount: "+$4,850.00", icon: "A", color: "bg-[#9cd8c7]" },
  { merchant: "Uber", category: "Transport", date: "Dec 3", amount: "-$24.18", icon: "U", color: "bg-[#102d46] text-white" },
  { merchant: "Netflix", category: "Entertainment", date: "Dec 2", amount: "-$22.99", icon: "N", color: "bg-[#f4a6a6]" },
  { merchant: "Blue Bottle Coffee", category: "Dining", date: "Dec 2", amount: "-$12.75", icon: "B", color: "bg-[#dfeaff]" },
];

const categories = [
  { name: "Housing", amount: "$1,850", color: "#2563eb", pct: 38 },
  { name: "Food & Dining", amount: "$642", color: "#60a5fa", pct: 21 },
  { name: "Transport", amount: "$318", color: "#9cd8c7", pct: 15 },
  { name: "Lifestyle", amount: "$284", color: "#ffd84d", pct: 12 },
];

export default function PaylenzDashboard() {
  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("This month");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const nav = [
    [LayoutDashboard, "Overview"], [ReceiptText, "Transactions"], [CreditCard, "Accounts"],
    [CircleDollarSign, "Budgets"], [TrendingUp, "Insights"],
  ] as const;

  const chooseFile = (file?: File) => {
    if (!file) return;
    setUploadError("");
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
      setUploadError("Please choose a PDF, JPG, or PNG statement.");
      setSelectedFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("The file is larger than the 10 MB limit.");
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
    setUploaded(false);
  };

  const processFile = () => {
    if (!selectedFile) return;
    setUploading(true);
    window.setTimeout(() => { setUploading(false); setUploaded(true); }, 900);
  };

  const closeUpload = () => {
    setUploadOpen(false);
    setUploading(false);
    setUploaded(false);
    setSelectedFile(null);
    setUploadError("");
  };

  return (
    <main className="min-h-screen bg-[#fffdf7] text-[#102d46]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[236px] flex-col border-r-[3px] border-[#102d46] bg-[#fffdf7] px-4 py-5 md:flex">
        <div className="px-2"><BrandLogo markClassName="h-9 w-9 text-[28px] text-[#2563eb]" wordmarkClassName="text-xl" /></div>

        <nav className="mt-10 space-y-2">
          {nav.map(([Icon, label]) => (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`flex w-full items-center gap-3 rounded-xl border-[2px] px-3 py-3 text-sm font-black transition ${active === label ? "border-[#102d46] bg-[#ffd84d] shadow-[3px_3px_0_#102d46]" : "border-transparent text-[#607887] hover:border-[#cfdadf] hover:bg-white"}`}
            >
              <Icon size={18} strokeWidth={2.2} /> {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <button className="mb-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-[#607887]">
            <MessageSquareText size={18} /> AI Advisor
            <span className="ml-auto rotate-[-3deg] rounded-full border-2 border-[#102d46] bg-[#9cd8c7] px-2 py-0.5 text-[9px] font-black">NEW</span>
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-[#607887]"><Settings size={18} /> Settings</button>
          <div className="mt-4 flex items-center gap-3 border-t-[2px] border-[#102d46]/10 px-2 pt-4">
            <div className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#102d46] bg-[#9cd8c7] text-xs font-black">JL</div>
            <div><p className="text-sm font-black">Jordan Lee</p><p className="text-xs font-bold text-[#7b8f9d]">Personal account</p></div>
            <ChevronDown className="ml-auto" size={15} />
          </div>
        </div>
      </aside>

      {mobileNav && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMobileNav(false)}>
          <div className="absolute inset-0 bg-[#102d46]/25" />
          <aside className="absolute bottom-3 left-3 top-3 w-[280px] rounded-[24px] border-[3px] border-[#102d46] bg-[#fffdf7] p-4 shadow-[8px_8px_0_#102d46]">
            <div className="flex items-center justify-between"><BrandLogo markClassName="h-9 w-9 text-[28px] text-[#2563eb]" wordmarkClassName="text-xl" /><button onClick={() => setMobileNav(false)}><X size={20} /></button></div>
            <nav className="mt-8 space-y-2">
              {nav.map(([Icon, label]) => (
                <button key={label} onClick={() => { setActive(label); setMobileNav(false); }} className={`flex w-full items-center gap-3 rounded-xl border-[2px] px-3 py-3 text-sm font-black ${active === label ? "border-[#102d46] bg-[#ffd84d]" : "border-transparent"}`}><Icon size={18} /> {label}</button>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <section className="min-h-screen md:ml-[236px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center border-b-[3px] border-[#102d46] bg-[#fffdf7]/95 px-4 backdrop-blur md:px-8">
          <button onClick={() => setMobileNav(true)} className="grid h-10 w-10 place-items-center rounded-full border-[2px] border-[#102d46] md:hidden"><Menu size={19} /></button>
          <div className="md:hidden"><BrandLogo markClassName="h-8 w-8 text-[24px] text-[#2563eb]" wordmarkClassName="text-lg" /></div>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden h-10 w-10 place-items-center rounded-full border-[2px] border-[#102d46] bg-white sm:grid"><Search size={17} /></button>
            <button className="relative hidden h-10 w-10 place-items-center rounded-full border-[2px] border-[#102d46] bg-white sm:grid"><Bell size={17} /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border border-[#102d46] bg-[#f4a6a6]" /></button>
            <button onClick={() => setUploadOpen(true)} className="flex h-11 items-center gap-2 rounded-full border-[3px] border-[#102d46] bg-[#2563eb] px-4 text-sm font-black text-white shadow-[4px_4px_0_#102d46] transition hover:-translate-y-0.5"><Upload size={16} /> <span className="hidden sm:inline">Upload statement</span><span className="sm:hidden">Upload</span></button>
          </div>
        </header>

        <div className="mx-auto max-w-[1240px] px-4 py-7 md:px-8 md:py-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#7b8f9d]">Friday, December 4</p>
              <h1 className="mt-2 text-[38px] font-black tracking-[-0.055em] sm:text-[46px]">{active === "Overview" ? "Good morning, Jordan" : active}</h1>
            </div>
            {active === "Overview" && (
              <button onClick={() => setPeriod(period === "This month" ? "Last month" : "This month")} className="flex h-11 w-fit items-center gap-3 rounded-full border-[3px] border-[#102d46] bg-white px-4 text-sm font-black shadow-[3px_3px_0_#102d46]">{period}<ChevronDown size={15} /></button>
            )}
          </div>

          {active === "Overview" && (
            <>
              <section className="mt-7 grid gap-4 lg:grid-cols-[1.55fr_.85fr]">
                <div className="relative overflow-hidden rounded-[28px] border-[3px] border-[#102d46] bg-[#2563eb] p-6 text-white shadow-[7px_7px_0_#102d46]">
                  <div className="absolute -right-16 -top-20 h-48 w-48 rounded-full border-[22px] border-white/10" />
                  <div className="relative flex items-start justify-between">
                    <div><p className="text-sm font-bold text-[#dbeafe]">Total balance</p><p className="mt-2 text-[40px] font-black tracking-[-0.06em] sm:text-[48px]">$24,680.50</p></div>
                    <button className="grid h-11 w-11 place-items-center rounded-full border-[2px] border-white"><ArrowUpRight size={18} /></button>
                  </div>
                  <svg viewBox="0 0 600 150" className="mt-5 h-[150px] w-full" preserveAspectRatio="none"><defs><linearGradient id="cash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".25"/><stop offset="1" stopColor="#ffffff" stopOpacity="0"/></linearGradient></defs><path d="M0 115 C55 100 80 120 120 88 S194 102 230 70 S302 88 342 54 S418 66 452 38 S530 48 600 14 L600 150 L0 150Z" fill="url(#cash)"/><path d="M0 115 C55 100 80 120 120 88 S194 102 230 70 S302 88 342 54 S418 66 452 38 S530 48 600 14" fill="none" stroke="white" strokeWidth="4" /></svg>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[24px] border-[3px] border-[#102d46] bg-[#9cd8c7] p-5 shadow-[5px_5px_0_#102d46]"><div className="flex justify-between"><TrendingUp size={21}/><span className="text-xs font-black">+8.2%</span></div><p className="mt-8 text-xs font-bold">Income</p><p className="mt-1 text-[20px] font-black tracking-[-0.04em]">$5,840</p></div>
                  <div className="rounded-[24px] border-[3px] border-[#102d46] bg-[#fff4b8] p-5 shadow-[5px_5px_0_#102d46]"><div className="flex justify-between"><TrendingDown size={21}/><span className="text-xs font-black">-3.1%</span></div><p className="mt-8 text-xs font-bold">Expenses</p><p className="mt-1 text-[20px] font-black tracking-[-0.04em]">$3,288</p></div>
                  <div className="col-span-2 flex items-center justify-between rounded-[24px] border-[3px] border-[#102d46] bg-white px-5 py-4"><div><p className="text-xs font-bold text-[#7b8f9d]">Net cash flow</p><p className="mt-1 text-2xl font-black text-[#2563eb]">+$2,551.58</p></div><div className="rotate-[-3deg] rounded-full border-2 border-[#102d46] bg-[#f4a6a6] px-3 py-2 text-xs font-black">Healthy</div></div>
                </div>
              </section>

              <section className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_.85fr]">
                <div className="rounded-[24px] border-[3px] border-[#102d46] bg-white shadow-[6px_6px_0_#102d46]">
                  <div className="flex items-center justify-between border-b-[2px] border-[#102d46] px-5 py-4"><h2 className="text-lg font-black">Recent transactions</h2><button onClick={() => setActive("Transactions")} className="flex items-center gap-1 text-sm font-black text-[#2563eb]">View all <ArrowUpRight size={14}/></button></div>
                  {transactions.map((tx) => (
                    <div key={tx.merchant} className="flex items-center border-b-2 border-[#102d46]/10 px-5 py-3 last:border-0">
                      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#102d46] text-sm font-black ${tx.color}`}>{tx.icon}</div>
                      <div className="ml-3"><p className="text-sm font-black">{tx.merchant}</p><p className="text-xs font-bold text-[#7b8f9d]">{tx.category}</p></div>
                      <div className="ml-auto text-right"><p className={`text-sm font-black ${tx.amount.startsWith("+") ? "text-[#2563eb]" : ""}`}>{tx.amount}</p><p className="text-xs font-bold text-[#7b8f9d]">{tx.date}</p></div>
                    </div>
                  ))}
                </div>

                <div className="grid content-start gap-5">
                  <div className="rounded-[24px] border-[3px] border-[#102d46] bg-white p-5">
                    <h2 className="font-black">Spending by category</h2>
                    <div className="mt-5 flex items-center gap-5"><div className="relative h-32 w-32 shrink-0 rounded-full border-[3px] border-[#102d46]" style={{ background: "conic-gradient(#2563eb 0 38%, #60a5fa 38% 59%, #9cd8c7 59% 74%, #ffd84d 74% 86%, #dfeaff 86%)" }}><div className="absolute inset-[20px] grid place-items-center rounded-full border-2 border-[#102d46] bg-white text-center"><div><p className="text-[9px] font-bold text-[#7b8f9d]">Spent</p><p className="text-lg font-black">$3,288</p></div></div></div><div className="min-w-0 flex-1 space-y-2">{categories.map((c) => <div key={c.name} className="flex items-center text-xs"><span className="mr-2 h-2.5 w-2.5 rounded-full border border-[#102d46]" style={{ background: c.color }} /><span className="truncate font-bold text-[#607887]">{c.name}</span><span className="ml-auto font-black">{c.amount}</span></div>)}</div></div>
                  </div>
                  <div className="relative overflow-hidden rounded-[24px] border-[3px] border-[#102d46] bg-[#9cd8c7] p-5"><div className="absolute -right-8 -top-10 h-24 w-24 rounded-full border-[16px] border-white/30" /><div className="relative flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[#102d46] bg-[#fff4b8]"><Sparkles size={18}/></div><div><p className="text-xs font-black uppercase tracking-[0.12em]">Paylenz insight</p><p className="mt-2 text-sm font-black leading-6">You spent $142 less on dining this month. Keep it going!</p></div></div></div>
                </div>
              </section>
            </>
          )}

          {active !== "Overview" && (
            <section className="mt-7 rounded-[24px] border-[3px] border-[#102d46] bg-white p-5 shadow-[6px_6px_0_#102d46]">
              <div className="flex items-center justify-between border-b-[2px] border-[#102d46] pb-4"><h2 className="text-xl font-black">{active}</h2><button onClick={() => setUploadOpen(true)} className="flex h-10 items-center gap-2 rounded-full border-[2px] border-[#102d46] bg-[#ffd84d] px-4 text-sm font-black"><Plus size={16}/> Add data</button></div>
              {active === "Transactions" ? <div className="mt-2">{transactions.map((tx) => <div key={tx.merchant} className="flex items-center border-b-2 border-[#102d46]/10 py-3 last:border-0"><div className={`grid h-11 w-11 place-items-center rounded-full border-2 border-[#102d46] text-sm font-black ${tx.color}`}>{tx.icon}</div><div className="ml-3"><p className="text-sm font-black">{tx.merchant}</p><p className="text-xs font-bold text-[#7b8f9d]">{tx.category}</p></div><div className="ml-auto text-right"><p className="text-sm font-black">{tx.amount}</p><p className="text-xs text-[#7b8f9d]">{tx.date}</p></div></div>)}</div> : active === "Accounts" ? <div className="mt-4 grid gap-3 md:grid-cols-2"><div className="rounded-[20px] border-[2px] border-[#102d46] bg-[#f7faf9] p-5"><WalletCards className="mb-8 text-[#2563eb]"/><p className="font-black">Chase Sapphire Preferred</p><p className="mt-1 text-xs font-bold text-[#7b8f9d]">Available: $12,345.67</p></div><div className="rounded-[20px] border-[2px] border-[#102d46] bg-[#fff4b8] p-5"><WalletCards className="mb-8 text-[#2563eb]"/><p className="font-black">American Express Gold</p><p className="mt-1 text-xs font-bold text-[#7b8f9d]">Available: $8,901.23</p></div></div> : active === "Budgets" ? <div className="mt-4 grid gap-3">{categories.map((c) => <div key={c.name} className="flex items-center rounded-[20px] border-2 border-[#102d46] p-4"><div className="mr-3 h-9 w-9 rounded-full border-2 border-[#102d46]" style={{background:c.color}}/><div><p className="font-black">{c.name}</p><p className="text-xs font-bold text-[#7b8f9d]">Budgeted {c.amount}</p></div><p className="ml-auto text-sm font-black text-[#2563eb]">On track</p></div>)}</div> : <div className="grid gap-3 pt-5 sm:grid-cols-2"><div className="rounded-[20px] border-2 border-[#102d46] bg-[#9cd8c7] p-5"><Sparkles className="mb-5"/><p className="font-black">Dining is trending down</p><p className="mt-2 text-sm font-bold text-[#426155]">You spent 18% less than last month.</p></div><div className="rounded-[20px] border-2 border-[#102d46] bg-[#fff4b8] p-5"><TrendingUp className="mb-5"/><p className="font-black">Savings opportunity found</p><p className="mt-2 text-sm font-bold text-[#426155]">Two recurring subscriptions may be unused.</p></div></div>}
            </section>
          )}
        </div>
      </section>

      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102d46]/35 p-4">
          <div className="w-full max-w-md rounded-[24px] border-[3px] border-[#102d46] bg-[#fffdf7] p-6 shadow-[8px_8px_0_#102d46]">
            <div className="flex items-center justify-between"><h2 className="text-xl font-black">Upload statement</h2><button onClick={closeUpload} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#102d46]"><X size={17}/></button></div>
            <button type="button" onClick={() => fileInputRef.current?.click()} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); chooseFile(event.dataTransfer.files?.[0]); }} className={`mt-5 flex w-full flex-col items-center justify-center rounded-[20px] border-[3px] border-dashed px-6 py-8 text-center ${selectedFile ? "border-[#2563eb] bg-[#edf5ff]" : "border-[#102d46] bg-white"}`}>{selectedFile ? <FileText size={30} className="text-[#2563eb]"/> : <Upload size={30}/>}<span className="mt-3 text-sm font-black">{selectedFile ? selectedFile.name : "Drop a statement here"}</span><span className="mt-1 text-xs font-bold text-[#7b8f9d]">{selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} KB` : "PDF, JPG, or PNG up to 10 MB"}</span></button>
            <input ref={fileInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => chooseFile(event.target.files?.[0])} className="hidden" />
            {uploadError && <p className="mt-3 rounded-xl border-2 border-red-600 bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{uploadError}</p>}
            {uploaded && <div className="mt-4 flex items-center gap-3 rounded-[16px] border-2 border-[#102d46] bg-[#9cd8c7] px-4 py-3"><CheckCircle2 size={18}/><div><p className="text-sm font-black">Statement uploaded</p><p className="text-xs font-bold">Paylenz is ready to review it.</p></div></div>}
            <div className="mt-6 flex justify-end gap-3"><button onClick={closeUpload} className="h-11 rounded-full border-2 border-[#102d46] px-5 text-sm font-black">Cancel</button><button onClick={processFile} disabled={!selectedFile || uploading} className="h-11 rounded-full border-2 border-[#102d46] bg-[#2563eb] px-5 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-50">{uploading ? "Uploading..." : "Upload"}</button></div>
          </div>
        </div>
      )}
    </main>
  );
}
