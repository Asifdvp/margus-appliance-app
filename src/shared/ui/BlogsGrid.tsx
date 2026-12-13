"use client";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import type { BlogPost } from "@/types";
import { BlogCard } from "@/shared/ui/BlogCard";

interface Props {
  posts: BlogPost[];
}

// One list of cards for every screen size. Below lg it is an auto-scrolling
// carousel; from lg up Embla switches itself off and the same first three
// cards sit in a 3-column grid. The carousel still needs copies of the posts
// to loop on wider phones and tablets, but the copies are hidden from screen
// readers and carry their titles as plain text, not headings. Before, the page
// had a desktop grid plus a carousel of three full copies, so each guide title
// shipped as an <h3> four times on most of the site's pages.
export function BlogsGrid({ posts }: Props) {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: "start",
      breakpoints: { "(min-width: 1024px)": { active: false } },
    },
    [
      AutoScroll({
        startDelay: 0,
        speed: 1.2,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  return (
    <div
      ref={emblaRef}
      className="-mx-4 sm:-mx-6 overflow-hidden cursor-grab active:cursor-grabbing lg:mx-0 lg:overflow-visible lg:cursor-auto"
    >
      <div className="flex lg:grid lg:grid-cols-3 lg:gap-6">
        {posts.map((post) => (
          <div key={post.id} className="flex-none w-81.5 mr-5 lg:w-auto lg:mr-0">
            <BlogCard post={post} className="w-81.5 lg:w-auto" />
          </div>
        ))}
        {[...posts, ...posts].map((post, i) => (
          <div
            key={`${post.id}-copy-${i}`}
            className="flex-none w-81.5 mr-5 lg:hidden"
            aria-hidden="true"
            inert
          >
            <BlogCard post={post} className="w-81.5" decorative />
          </div>
        ))}
      </div>
    </div>
  );
}
