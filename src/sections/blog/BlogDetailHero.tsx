import Image from "next/image";
import { Container } from "@/shared/layout/Container";
import type { BlogPost } from "@/types";
import { formatDateUS, formatISODayUS, toISODay } from "@/shared/lib/utils";

type Props = { post: BlogPost };

export function BlogDetailHero({ post }: Props) {
  const coverSrc = post.coverImage ?? "/images/blogs/blog.webp";
  // Structured dateModified without a visible counterpart is a mismatch
  // Google discounts, so the "Updated" line renders whenever `updated` is set.
  const updatedDisplay = post.updated ? formatISODayUS(post.updated) : undefined;
  // `date` is stored DD.MM.YYYY; the datetime attribute has to be ISO or it
  // is not a valid machine-readable date, and the visible date uses US style.
  const publishedISO = toISODay(post.date);

  return (
    <section
      aria-labelledby="blog-detail-title"
      className="bg-white pt-3 pb-3 md:pt-12 md:pb-12 lg:pb-24"
    >
      <Container>
        <div className="flex flex-col gap-0 lg:flex-row lg:justify-between lg:gap-12">
          {/* Text */}
          <div className="order-2 md:order-1 mt-3 md:mt-0 md:max-w-[45%] flex flex-col-reverse lg:flex-col lg:justify-between">
            <h1
              id="blog-detail-title"
              className="font-work-sans font-bold text-dark text-[30px] leading-8.75 md:text-[48px] md:leading-14"
            >
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <time
                dateTime={publishedISO}
                className="font-manrope text-[12px] leading-4.5 md:text-[18px] md:leading-6 text-grey"
              >
                {formatDateUS(post.date)}
              </time>
              {post.updated && (
                <time
                  dateTime={post.updated}
                  className="font-manrope text-[12px] leading-4.5 md:text-[18px] md:leading-6 text-grey"
                >
                  · Updated {updatedDisplay}
                </time>
              )}
            </div>
          </div>

          {/* Cover image */}
          <div className="order-1 lg:order-2 w-full lg:flex-1">
            <div className="relative w-full h-60 lg:h-90 rounded-3xl overflow-hidden">
              <Image
                src={coverSrc}
                alt={post.title}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
