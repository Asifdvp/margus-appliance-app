"use client";

import Image from "next/image";
import { Container } from "@/shared/layout/Container";
import ArrowIcon from "@/shared/icons/right-arrow.svg";
import { BookNowButton } from "@/shared/components/book";
import { InfoSection } from "@/shared/ui/InfoSection";
import type { BlogPost } from "@/types";

type Props = { post: BlogPost };

export function BlogDetailContent({ post }: Props) {
  return (
    <section className="bg-white pb-12 lg:pb-20">
      <Container>
        <div className="flex flex-col lg:flex-row lg:gap-12 lg:items-start">
          {/* ── Article body ─────────────────────────────── */}
          <article className="flex-1 min-w-0">
            {post.excerpt && (
              <p className="font-manrope text-xs leading-4.5 md:text-base md:leading-6 text-secondary font-normal mb-3">
                {post.excerpt}
              </p>
            )}

            {post.content?.map((section, i) => (
              <InfoSection key={i} section={section} />
            ))}
          </article>

          {/* ── Sidebar CTA — desktop only, sticky ───────── */}
          <aside className="block lg:w-101 lg:shrink-0">
            <div className="sticky top-28 pt-15">
              <div className="relative overflow-visible bg-amber-400 rounded-3xl pb-6 px-3 flex flex-col items-center">
                {/* Technician image — overflows above card */}
                <div className="relative w-75 h-60 -mt-15">
                  <Image
                    src="/about-man.webp"
                    alt="Margus Appliance technician"
                    fill
                    className="object-cover object-top"
                    sizes="300px"
                  />
                </div>
                {/* A <p>: the CTA banner further down the page already carries
                    this sentence as its heading. */}
                <p className="font-work-sans font-bold text-white text-[18px] leading-6 mb-4 text-center">
                  Reliable Appliance Repair From the First Call to the Final Fix
                </p>
                <BookNowButton className="inline-flex items-center gap-1 bg-white text-dark font-manrope font-semibold text-[18px] leading-7 px-16 py-2.5 rounded-xl hover:bg-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-amber-400">
                  Book Services
                  <ArrowIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
                </BookNowButton>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
