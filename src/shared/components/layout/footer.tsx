import { Button } from "@/shared/components/ui/button";
import { FadeIn } from "@/shared/components/animations/fade-in";
import { LogoSecureLink } from "../logo";

export function Footer() {
  return (
    <>
      {/* FINAL CTA & FOOTER */}
      <section className="w-full pt-24 pb-12 text-center border-t border-slate-100 dark:border-slate-800">
        <FadeIn>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-2xl mx-auto text-balance dark:text-white">
            Stop hoping you&apos;ll get paid. Guarantee it.
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto text-balance dark:text-slate-300">
            Join hundreds of freelancers and agencies who use Pact to secure
            their payments, build trust with clients, and automate their escrow
            on the blockchain.
          </p>
          <Button
            size="lg"
            className="h-14 px-10 text-lg rounded-standard shadow-soft hover:shadow-md transition-all duration-200 mb-24 dark:text-white"
          >
            Create a Pact Now
          </Button>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-slate-100 text-sm text-slate-500 max-w-7xl mx-auto px-6 lg:px-24 dark:border-slate-800 dark:text-slate-400">
            <div className="flex items-center space-x-2 font-heading font-bold text-slate-900 mb-4 sm:mb-0 dark:text-white">
              <LogoSecureLink />
            </div>
            <div className="flex space-x-6">
              <a
                href="#"
                className="hover:text-primary transition-colors dark:hover:text-primary"
              >
                App
              </a>
              <a
                href="#"
                className="hover:text-primary transition-colors dark:hover:text-primary"
              >
                GitHub
              </a>
              <a
                href="#"
                className="hover:text-primary transition-colors dark:hover:text-primary"
              >
                Smart Contract
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
