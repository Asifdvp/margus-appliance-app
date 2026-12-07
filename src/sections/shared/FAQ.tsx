"use client";

import { useState } from "react";
import { faqs } from "@/content/faq";
import { Container } from "@/shared/layout/Container";
import { cn } from "@/shared/lib/utils";
import type { FaqItem } from "@/types";
import FaqPlusIcon from "@/shared/icons/faq-plus.svg";
import FaqMinusIcon from "@/shared/icons/faq-minus.svg";

function FaqRow({
  faq,
  isOpen,
  onToggle,
}: {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={cn("bg-[#F6F6F6] transition-colors mt-4 p-3 rounded-xl ")}>
      {/*
        The question is a real heading, not a styled span. These questions are
        the only place on a city page where an appliance and the city appear
        together in a phrase a searcher would type ("Who repairs dryers in
        Westlake?") — as spans they contributed nothing to the document
        outline. The <h3> wraps the button rather than sitting inside it:
        interactive content inside a heading is fine, a heading inside a
        button is not, and this is the ARIA accordion pattern.
        h3 because every FAQ section is introduced by its own h2.
      */}
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${faq.id}`}
          className="flex w-full items-center justify-between gap-2 md:gap-4  text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <span
            className={cn(
              "font-bold text-[15px] leading-5.5 font-work-sans transition-all lg:text-[24px] lg:leading-7.5",
              isOpen ? "text-dark" : "text-grey",
            )}
          >
            {faq.question}
          </span>

          <span aria-hidden className="shrink-0 cursor-pointer">
            {isOpen ? <FaqMinusIcon /> : <FaqPlusIcon />}
          </span>
        </button>
      </h3>

      {/* smooth height via grid trick — no JS height calc needed */}
      <div
        id={`faq-answer-${faq.id}`}
        role="region"
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="mt-4 text-[14px] md:text-base leading-5.5 md:leading-6 text-grey font-manrope">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

type Props = {
  items?: FaqItem[];
  heading?: string;
};

export function FAQ({
  items = faqs,
  heading = "Frequently Asked Questions About Appliance Repair",
}: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section className="py-14 bg-white lg:py-24" aria-labelledby="faq-heading">
      <Container>
        <div className="max-w-85.75 lg:max-w-211.5 mx-auto">
          <h2
            id="faq-heading"
            className="font-work-sans font-bold text-dark text-[22px] leading-7 text-center  lg:text-[48px] lg:leading-14 "
          >
            {heading}
          </h2>

          <div className="mt-4 lg:mt-14">
            {items.map((faq) => (
              <FaqRow
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
