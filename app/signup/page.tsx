import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { BrandLogo } from "../../components/BrandLogo";

/** SignupPage: Renders the Paylenz account creation form and promotional panel. */
export default function SignupPage() {
  return (
    <main className="grid min-h-screen bg-[#f4f7fb] lg:grid-cols-[1fr_440px]">
      <section className="hidden flex-col justify-between bg-[#1d4ed8] p-12 text-white lg:flex">
        <Link href="/" aria-label="Paylenz home"><BrandLogo markClassName="h-11 w-11 text-[34px] text-white" /></Link>
        <div className="max-w-lg"><div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><Sparkles size={20} /></div><h1 className="mt-5 text-5xl font-bold leading-tight tracking-[-0.05em]">Build a clearer financial future.</h1><p className="mt-5 max-w-md text-lg leading-8 text-[#dbeafe]">Join thousands of people turning transaction data into confident decisions.</p></div>
        <p className="text-sm text-[#bdd4fa]">Free plan · No credit card required</p>
      </section>
      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-[360px]">
          <div className="mb-7 lg:hidden"><Link href="/" aria-label="Paylenz home"><BrandLogo markClassName="h-11 w-11 text-[34px] text-[#2563eb]" /></Link></div>
          <div className="mb-7"><h1 className="text-3xl font-bold tracking-[-0.04em]">Create your account</h1><p className="mt-2 text-sm text-[#7890a8]">Start seeing your money more clearly.</p></div>
          <form action="/dashboard" className="space-y-4">
            <div className="grid grid-cols-2 gap-3"><div><label htmlFor="firstName" className="mb-2 block text-sm font-bold">First name</label><input id="firstName" name="firstName" required placeholder="Jordan" className="h-12 w-full rounded-lg border border-[#dce7f3] bg-white px-4 text-sm outline-none focus:border-[#2563eb]" /></div><div><label htmlFor="lastName" className="mb-2 block text-sm font-bold">Last name</label><input id="lastName" name="lastName" required placeholder="Lee" className="h-12 w-full rounded-lg border border-[#dce7f3] bg-white px-4 text-sm outline-none focus:border-[#2563eb]" /></div></div>
            <div><label htmlFor="email" className="mb-2 block text-sm font-bold">Email address</label><input id="email" name="email" type="email" required placeholder="you@example.com" className="h-12 w-full rounded-lg border border-[#dce7f3] bg-white px-4 text-sm outline-none focus:border-[#2563eb]" /></div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-bold">Password</label><input id="password" name="password" type="password" required minLength={8} placeholder="At least 8 characters" className="h-12 w-full rounded-lg border border-[#dce7f3] bg-white px-4 text-sm outline-none focus:border-[#2563eb]" /></div>
            <label className="flex items-start gap-2 text-xs leading-5 text-[#7890a8]"><input type="checkbox" required className="mt-1 accent-[#2563eb]" /><span>I agree to the Terms of Service and Privacy Policy.</span></label>
            <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] text-sm font-bold text-white">Create account <ArrowRight size={17} /></button>
          </form>
          <p className="mt-6 text-center text-sm text-[#7890a8]">Already have an account? <Link href="/login" className="font-bold text-[#2563eb]">Log in</Link></p>
        </div>
      </section>
    </main>
  );
}
