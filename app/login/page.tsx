import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { BrandLogo } from "../../components/BrandLogo";

/** LoginPage: Renders the Paylenz login form and authentication layout. */
export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-[#f4f7fb] lg:grid-cols-[1fr_440px]">
      <section className="hidden flex-col justify-between bg-[#1d4ed8] p-12 text-white lg:flex">
        <Link href="/" aria-label="Paylenz home"><BrandLogo markClassName="h-11 w-11 text-[34px] text-white" slashClassName="bg-[#ffd84d]" /></Link>
        <div className="max-w-lg"><p className="text-sm font-bold uppercase tracking-[0.16em] text-[#bdd4fa]">Welcome back</p><h1 className="mt-4 text-5xl font-bold leading-tight tracking-[-0.05em]">Your finances, all in focus.</h1></div>
        <p className="text-sm text-[#bdd4fa]">© 2026 Paylenz</p>
      </section>
      <section className="flex items-center justify-center px-6">
        <div className="w-full max-w-[360px]">
          <div className="mb-8 lg:hidden"><Link href="/" aria-label="Paylenz home"><BrandLogo markClassName="h-11 w-11 text-[34px] text-[#2563eb]" /></Link></div>
          <div className="mb-7"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf2ff] text-[#2563eb]"><LockKeyhole size={20} /></div><h1 className="mt-5 text-3xl font-bold tracking-[-0.04em]">Log in to Paylenz</h1><p className="mt-2 text-sm text-[#7890a8]">Enter your details to access your dashboard.</p></div>
          <form action="/dashboard" className="space-y-4">
            <div><label htmlFor="email" className="mb-2 block text-sm font-bold">Email address</label><input id="email" name="email" type="email" required placeholder="you@example.com" className="h-12 w-full rounded-lg border border-[#dce7f3] bg-white px-4 text-sm outline-none focus:border-[#2563eb]" /></div>
            <div><div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="text-sm font-bold">Password</label><button type="button" className="text-xs font-bold text-[#2563eb]">Forgot password?</button></div><input id="password" name="password" type="password" required placeholder="Enter your password" className="h-12 w-full rounded-lg border border-[#dce7f3] bg-white px-4 text-sm outline-none focus:border-[#2563eb]" /></div>
            <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] text-sm font-bold text-white">Log in <ArrowRight size={17} /></button>
          </form>
          <p className="mt-6 text-center text-sm text-[#7890a8]">New to Paylenz? <Link href="/signup" className="font-bold text-[#2563eb]">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
