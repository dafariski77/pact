import { FadeIn } from "@/shared/components/animations/fade-in";

export function Features() {
  return (
    <>
      {/* PROBLEM AGITATION */}
      <section
        id="features"
        className="w-full py-24 border-y border-slate-100 my-12 dark:border-slate-800"
      >
        <FadeIn delay={0.2} className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-semibold tracking-tight text-slate-800 dark:text-white leading-snug text-balance">
            Freelancers lose{" "}
            <span className="text-rose-500 font-bold">$50B</span> yearly to
            unpaid invoices. Clients lose just as much to ghosting contractors.{" "}
            <br className="hidden sm:block" />
            <span className="text-primary italic mt-2 block">
              Let code fix the human error.
            </span>
          </h2>
        </FadeIn>
      </section>

      {/* FEATURE SHOWCASE (BENTO GRID) */}
      <section className="w-full py-24">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Built for Trustless Collaboration
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)] max-w-5xl mx-auto px-6">
          {/* Card 1: Escrow (Large) */}
          <FadeIn delay={0.1} className="md:col-span-2 md:row-span-2">
            <div className="h-full rounded-3xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-soft p-8 sm:p-12 flex flex-col justify-between group hover:shadow-md transition-all duration-300">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 text-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mb-3">
                  Code-Guaranteed Escrow.
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-md">
                  Funds are locked on the blockchain the moment the project
                  starts. Nobody touches the money until the work is verified.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Stablecoin (Medium) */}
          <FadeIn delay={0.2} className="md:col-span-1 md:row-span-1">
            <div className="h-full rounded-3xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-soft p-8 flex flex-col justify-between group hover:shadow-md transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center mb-6 text-orange-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
                  <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
                  <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white mb-2">
                  Stablecoin Ready.
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Get paid in USDC or USDT. Escape crypto volatility.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Card 3: IPFS (Medium) */}
          <FadeIn delay={0.3} className="md:col-span-1 md:row-span-1">
            <div className="h-full rounded-3xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-soft p-8 flex flex-col justify-between group hover:shadow-md transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center mb-6 text-purple-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                  <path d="M12 12v9" />
                  <path d="m8 17 4 4 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white mb-2">
                  Uncensorable Proof.
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Deliverables are hashed and stored on IPFS.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Card 4: Dispute (Wide) */}
          <FadeIn delay={0.4} className="md:col-span-3">
            <div className="rounded-3xl bg-slate-900 border dark:border-slate-800 text-white p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 shadow-soft">
              <div className="flex-1">
                <div className="h-12 w-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 text-white border border-slate-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                    <path d="M7 21h10" />
                    <path d="M12 3v18" />
                    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold font-heading mb-3">
                  Fair Dispute Resolution.
                </h3>
                <p className="text-slate-300 text-lg max-w-2xl text-balance">
                  Disagreements happen. Our built-in arbitration protocol
                  ensures a neutral third party can resolve conflicts without
                  holding your funds hostage.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
