import { Container } from "@/shared/layout/Container";
import Image from "next/image";


interface FlexItemProps {
  icon: string;
  title: string;
  description: string;
}

function FlexItem({ icon, title, description }: FlexItemProps) {
  return (
    <div className="flex flex-col gap-0.5 flex-1 min-w-0 items-center text-center">
      <div className="relative w-9 h-9 md:w-24.5 md:h-24.5 shrink-0 ">
        <Image
          src={icon}
          alt=""
          fill
          sizes="(min-width: 768px) 98px, 36px"
          className="object-contain"
        />
      </div>
      {/* A <p>, not an <h3>: these four labels sit straight under the h1,
          before the first h2, so as headings they broke the outline. */}
      <p className="font-bold text-[14px] leading-4.5 md:text-[22px] md:leading-7 font-work-sans text-dark">
        {title}
      </p>
      <p className="text-[12.5px] font-manrope leading-4 md:text-[18px] md:leading-7 text-secondary">
        {description}
      </p>
    </div>
  );
}

const ITEMS: FlexItemProps[] = [
  {
    icon: "/same-day.webp",
    title: "Same-Day Service",
    description: "Emergency repairs, 7 days a week.",
  },
  {
    icon: "/one-visit.webp",
    title: "One Visit Repairs",
    description: "Most repairs completed on the first visit.",
  },
  {
    icon: "/honest-pricing.webp",
    title: "Honest Pricing",
    description: "No hidden fees. Upfront, transparent prices.",
  },
  {
    icon: "/licensed.webp",
    title: "Licensed and Insured",
    description: "Professional Service Backed by 180-day Warranty.",
  },
];

const CompanyInfo = () => {
  return (
    <section className="py-2 md:py-8 bg-[#F6F6F6] ">
      <Container>
        <div className="bg-[#F6F6F6] rounded-3xl py-4 px-2 md:py-4 md:pb-5 md:px-10">
          <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 md:gap-x-10 md:gap-y-0">
            {ITEMS.map((item) => (
              <FlexItem key={item.title} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CompanyInfo;
