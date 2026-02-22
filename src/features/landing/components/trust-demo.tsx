import { FadeIn } from "@/shared/components/animations/fade-in";

export function TrustDemo() {
  return (
    <section id="how-it-works" className="w-full py-24 mb-12">
      <FadeIn>
        <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-8 sm:p-16 text-center max-w-4xl mx-auto shadow-soft">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            How PACT Works
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-12 max-w-xl mx-auto text-balance">
            Watch how funds move securely from client to freelancer without
            anyone holding the bag.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            {/* Client */}
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center mb-3">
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
                  className="text-slate-600 dark:text-slate-300"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Client
              </span>
              <span className="text-sm text-slate-400 dark:text-slate-500">
                Funds Ready
              </span>
            </div>

            {/* Arrow 1 */}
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
              className="text-slate-300 dark:text-slate-700 hidden sm:block"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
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
              className="text-slate-300 dark:text-slate-700 sm:hidden rotate-90 my-2"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>

            {/* Smart Contract Vault */}
            <div className="flex flex-col items-center relative z-10">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl animate-pulse" />
              <div className="h-20 w-20 rounded-2xl bg-white dark:bg-slate-950 border border-primary/30 flex items-center justify-center mb-3 relative z-20 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <span className="font-bold text-primary">Smart Contract</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Funds Locked
              </span>
            </div>

            {/* Arrow 2 */}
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
              className="text-slate-300 dark:text-slate-700 hidden sm:block"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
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
              className="text-slate-300 dark:text-slate-700 sm:hidden rotate-90 my-2"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>

            {/* Freelancer */}
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mb-3 text-emerald-600 dark:text-emerald-500">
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </div>
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                Freelancer
              </span>
              <span className="text-sm text-emerald-600 dark:text-emerald-500">
                Paid on Delivery
              </span>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
