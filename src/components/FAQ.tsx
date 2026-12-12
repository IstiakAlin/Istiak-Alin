import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 lg:py-28 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display font-bold text-[#080808] text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] tracking-[-0.03em]">
              FAQ
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#858585] leading-[1.65] max-w-xs">
              Answers to common questions from recruiters, engineering teams, and research collaborators.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#E6E6E6]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#E6E6E6]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315EFF]"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-[#080808] group-hover:text-[#315EFF] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 w-8 h-8 flex items-center justify-center text-[#080808]">
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-10 text-sm sm:text-[15px] text-[#222222] leading-[1.7] max-w-[65ch]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
