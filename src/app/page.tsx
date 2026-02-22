import { Navbar } from "@/shared/components/layout/navbar";
import { Footer } from "@/shared/components/layout/footer";
import { Hero } from "@/features/landing/components/hero";
import { Features } from "@/features/landing/components/features";
import { TrustDemo } from "@/features/landing/components/trust-demo";
import { Testimonials } from "@/features/landing/components/testimonials";
import { Pricing } from "@/features/landing/components/pricing";
import { FAQ } from "@/features/landing/components/faq";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background text-foreground overflow-x-hidden selection:bg-primary/20 dark:selection:bg-primary/20">
      <Navbar />

      <div className="absolute top-[-20%] left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <main className="flex w-full flex-col items-center pt-20 px-6 md:px-12 lg:px-24 max-w-7xl">
        <Hero />
        <Features />
        <TrustDemo />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
