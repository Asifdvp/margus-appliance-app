import Link from "next/link";
import { cn } from "@/shared/lib/utils";
import Image from "next/image";

type ServiceCardProps = {
  icon: string;
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  className?: string;
};

export function ServiceCard({
  icon,
  title,
  description,
  href,
  ctaLabel = "Let's Repair ↗",
  className,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col rounded-xl bg-[#F6F6F6] p-3 lg:p-6 lg:h-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      {/* One <h3> for both layouts. On mobile the grid puts the icon and the
          title side by side; on desktop the card is a column with a spacer
          pushing the title down. Before, the title was rendered twice (a
          mobile and a desktop copy), so every card on the home page, the
          services hub and the brand pages shipped its heading twice. */}
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 lg:flex lg:flex-1 lg:flex-col lg:items-stretch">
        <div className="relative shrink-0 w-12 h-12 lg:w-auto lg:h-32.5">
          <Image
            src={icon}
            alt=""
            fill
            sizes="(min-width: 1024px) 130px, 48px"
            className="object-contain object-left"
          />
        </div>
        <div className="hidden lg:block flex-1 grow" />
        <h3 className="font-work-sans text-[15px] font-bold leading-5 text-dark lg:mb-3 lg:text-[24px] lg:leading-7.5">
          {title}
        </h3>
      </div>

      <p className="mt-2 font-manrope text-[13px] leading-4.5 text-secondary lg:mt-3 lg:text-[16px] lg:leading-6">
        {description}
      </p>

      {/* CTA — desktop hover */}
      <div className="hidden lg:grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 lg:group-hover:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <span className="pt-3.5 inline-flex w-fit items-center font-manrope text-[13px] leading-5.5 font-semibold text-brand underline-offset-2 lg:text-[18px] lg:leading-7">
            {ctaLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}
