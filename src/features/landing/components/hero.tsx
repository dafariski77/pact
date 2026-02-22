import { Button } from "@/shared/components/ui/button";
import { FadeIn } from "@/shared/components/animations/fade-in";
import { Sparkles, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center text-center max-w-4xl w-full pt-32 pb-24 space-y-8">
      {/* Background Glow Accents */}
      <div className="absolute top-10 left-[-15%] -z-10 h-[300px] w-[300px] rounded-full bg-primary/20 blur-[100px] dark:bg-primary/10" />
      <div className="absolute bottom-20 right-[-15%] -z-10 h-[250px] w-[250px] rounded-full bg-purple-500/20 blur-[100px] dark:bg-purple-500/10" />
      <FadeIn delay={0.1}>
        <div className="inline-flex items-center space-x-2 rounded-full bg-slate-100 dark:bg-slate-800/50 px-4 py-1.5 text-sm font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
          <Sparkles className="size-4 text-primary" />
          <span>The New Standard for Freelance Agreements</span>
        </div>
      </FadeIn>

      <FadeIn delay={0.2} className="w-full">
        <h1 className="font-heading text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl lg:text-8xl">
          Never Chase an <br className="hidden sm:block" />
          <span className="text-primary tracking-tight">Invoice Again.</span>
        </h1>
      </FadeIn>

      <FadeIn delay={0.3}>
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-500 dark:text-slate-400 leading-relaxed text-balance">
          PACT uses immutable smart contracts to lock funds and guarantee
          payments. Clients get the work they paid for. Freelancers get paid the
          second they deliver. Zero trust required.
        </p>
      </FadeIn>

      <FadeIn delay={0.4} className="pt-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="h-14 px-8 text-lg rounded-standard shadow-soft hover:shadow-md transition-all duration-200 dark:text-white"
          >
            Start a Pact <ArrowRight className="ml-2 size-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 px-8 text-lg rounded-standard border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 dark:text-slate-200"
          >
            How it Works
          </Button>
        </div>
      </FadeIn>
    </section>
  );
}
