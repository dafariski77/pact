"use client";

import { FadeIn } from "@/shared/components/animations/fade-in";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Alex",
    role: "Freelance Designer",
    content:
      "Pact completely changed how I work. I no longer worry about clients ghosting me after I deliver the work. The smart contract holds the funds securely.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    role: "Agency Owner",
    content:
      "We handle larger projects now with ease, knowing that milestone payments are automated and guaranteed once the client approves the deliverables.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Independent Developer",
    content:
      "The dispute resolution feature gave me the peace of mind to take on a risky project. Setting up the escrow took literally two minutes.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="w-full py-24 sm:py-32 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">
              Testimonials
            </h2>
            <p className="mt-2 text-3xl font-heading font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Trusted by freelancers and agencies worldwide
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 grid-rows-1 gap-8 text-sm leading-6 text-slate-900 dark:text-slate-300 sm:mt-20 sm:grid-cols-2 xl:mx-0 xl:max-w-none xl:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white dark:bg-slate-950 p-6 shadow-sm ring-1 ring-slate-900/5 dark:ring-slate-800 transition-all hover:shadow-md hover:-translate-y-1"
              >
                <div className="flex gap-x-1 text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-x-4">
                  <div className="h-10 w-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-slate-500 dark:text-slate-400">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
