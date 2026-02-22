import { FadeIn } from "@/shared/components/animations/fade-in";
import { Button } from "@/shared/components/ui/button";

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-24 mb-12">
      <FadeIn>
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Transparent Pricing
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg">
            No hidden fees. Pay only when you create a pact.
          </p>
        </div>
      </FadeIn>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 lg:px-8">
        {/* Basic Tier */}
        <FadeIn delay={0.1}>
          <div className="rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-soft p-8 text-center hover:shadow-md transition-all duration-300 h-full flex flex-col">
            <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mb-2">
              Basic
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              For casual freelancers
            </p>
            <div className="flex justify-center items-baseline mb-8">
              <span className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                2.5%
              </span>
              <span className="text-slate-500 dark:text-slate-400 ml-2">
                / transaction
              </span>
            </div>

            <ul className="space-y-4 text-left mb-8 grow">
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                Up to 5 Active Contracts
              </li>
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                Stablecoin Support (USDC/USDT)
              </li>
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                Standard Support
              </li>
            </ul>

            <Button
              variant="outline"
              className="w-full h-12 rounded-standard shadow-sm"
            >
              Get Started
            </Button>
          </div>
        </FadeIn>

        {/* Standard Tier */}
        <FadeIn delay={0.2}>
          <div className="rounded-3xl bg-slate-900 dark:bg-slate-900 border border-slate-800 dark:border-slate-700 shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300 relative h-full flex flex-col transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-bold font-heading text-white mb-2">
              Pro Pact
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              For professional independents
            </p>
            <div className="flex justify-center items-baseline mb-8">
              <span className="text-5xl font-extrabold tracking-tight text-white">
                1%
              </span>
              <span className="text-slate-400 ml-2">/ transaction</span>
            </div>

            <ul className="space-y-4 text-left mb-8 grow">
              <li className="flex items-center text-slate-300">
                <CheckIcon className="text-primary" />
                Unlimited Escrow Contracts
              </li>
              <li className="flex items-center text-slate-300">
                <CheckIcon className="text-primary" />
                Multi-Currency Support Including ETH
              </li>
              <li className="flex items-center text-slate-300">
                <CheckIcon className="text-primary" />
                Priority Arbitration
              </li>
              <li className="flex items-center text-slate-300">
                <CheckIcon className="text-primary" />
                IPFS File Delivery
              </li>
            </ul>

            <Button className="w-full h-12 rounded-standard shadow-sm bg-primary hover:bg-primary/90 text-white">
              Start Free Trial
            </Button>
          </div>
        </FadeIn>

        {/* Enterprise Tier */}
        <FadeIn delay={0.3}>
          <div className="rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-soft p-8 text-center hover:shadow-md transition-all duration-300 h-full flex flex-col">
            <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mb-2">
              Agency
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              For studios & large teams
            </p>
            <div className="flex justify-center items-baseline mb-8">
              <span className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                0.5%
              </span>
              <span className="text-slate-500 dark:text-slate-400 ml-2">
                / transaction
              </span>
            </div>

            <ul className="space-y-4 text-left mb-8 grow">
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                Everything in Pro
              </li>
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                Custom Smart Contracts
              </li>
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                Dedicated Account Manager
              </li>
              <li className="flex items-center text-slate-600 dark:text-slate-300">
                <CheckIcon />
                API Access
              </li>
            </ul>

            <Button
              variant="outline"
              className="w-full h-12 rounded-standard shadow-sm"
            >
              Contact Sales
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function CheckIcon({ className = "text-primary" }: { className?: string }) {
  return (
    <svg
      className={`w-5 h-5 mr-3 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 13l4 4L19 7"
      ></path>
    </svg>
  );
}
