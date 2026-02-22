"use client";

import { useState } from "react";
import { FadeIn } from "@/shared/components/animations/fade-in";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is Pact?",
    answer:
      "Pact is a decentralized escrow platform that holds funds securely in a smart contract. Funds are only released when both parties agree the agreed-upon conditions or milestones have been met.",
  },
  {
    question: "How does the escrow work?",
    answer:
      "The client deposits funds into a smart contract. The freelancer then begins work. Once the work is submitted and the client approves, the smart contract automatically releases the funds to the freelancer's wallet.",
  },
  {
    question: "Is my money safe?",
    answer:
      "Yes. The funds are locked in an audited smart contract on the blockchain. Neither Pact nor any other intermediary can access or move the funds without the predefined conditions being met.",
  },
  {
    question: "What if there is a disagreement?",
    answer:
      "If the client and freelancer cannot agree on whether the work is completed, either party can initiate a dispute. Our decentralized arbitration system will review the case and distribute the funds fairly.",
  },
  {
    question: "What cryptocurrencies do you support?",
    answer:
      "Currently, Pact supports major stablecoins like USDC and USDT, as well as native tokens like ETH and MATIC, depending on the network you choose for your contract.",
  },
  {
    question: "Are there any hidden fees?",
    answer:
      "No hidden fees. You only pay a small flat fee (usually <1%) for the escrow service, plus the standard blockchain network gas fees associated with your transaction.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-24 sm:py-32" id="faq">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-primary">
              FAQ
            </h2>
            <p className="mt-2 text-3xl font-heading font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Frequently asked questions
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-slate-900 dark:text-white focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-5 pt-0 text-slate-600 dark:text-slate-400">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
