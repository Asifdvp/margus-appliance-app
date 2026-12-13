import Image from "next/image";
import Link from "next/link";
import { brands } from "@/content/brands";
import { Container } from "@/shared/layout/Container";
import type { Brand } from "@/types";

const sectionHeading =
  "font-work-sans font-bold text-dark text-[18px] leading-6 lg:text-[24px] lg:leading-8 mb-3";
const sectionBody =
  "font-manrope text-secondary text-sm lg:text-base leading-6";
const noteLink =
  "font-semibold text-dark underline underline-offset-4 hover:text-brand transition-colors";

// One line per brand page, taken from what each page covers. Ids must match
// brands with an `intro` (the ones that have a page).
const BRAND_NOTES = [
  { id: "lg", label: "LG repair", note: "washers showing OE, UE or PE, dryers that stop heating, and Linear Compressor refrigerators" },
  { id: "samsung", label: "Samsung repair", note: "refrigerator ice makers and warm fresh-food sections, washer drain codes like 5C and nd, and dryers showing hE" },
  { id: "ge", label: "GE repair", note: "washers that won't spin or drain, dishwashers and refrigerators, including the Profile and Café lines" },
  { id: "whirlpool", label: "Whirlpool repair", note: "dishwashers, washers with F5 E3 and other codes, and refrigerators" },
  { id: "bosch", label: "Bosch repair", note: "dishwashers with E24 or E25 drain codes, and dishes that come out wet" },
  { id: "kitchenaid", label: "KitchenAid repair", note: "dishwashers first, then refrigerators, ranges and wall ovens" },
  { id: "maytag", label: "Maytag repair", note: "top-load washers that won't drain and dryers that tumble without heat" },
  { id: "frigidaire", label: "Frigidaire repair", note: "refrigerators that frost over or warm up, and ice makers that stop" },
  { id: "kenmore", label: "Kenmore repair", note: "washers, dryers and refrigerators from every maker that built them, identified by the model number" },
  { id: "sub-zero", label: "Sub-Zero & Wolf repair", note: "built-in refrigerators and freezers, plus Wolf ranges and ovens" },
] as const;

function BrandCard({ brand }: { brand: Brand }) {
  const logo = (
    <div className="relative h-10 w-full">
      <Image
        src={brand.logo}
        alt={`${brand.name} appliance repair`}
        fill
        sizes="(min-width: 1024px) 160px, 33vw"
        className="object-contain"
      />
    </div>
  );

  if (!brand.intro) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-[#F6F6F6] p-6">
        {logo}
        <span className="font-manrope text-sm font-semibold text-dark">
          {brand.name}
        </span>
      </div>
    );
  }

  return (
    <Link
      href={`/brands/${brand.id}`}
      className="group flex flex-col items-center justify-center gap-3 rounded-xl bg-[#F6F6F6] p-6 transition-colors hover:bg-brand/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      {logo}
      <span className="font-manrope text-sm font-semibold text-dark group-hover:text-brand transition-colors">
        {brand.name}
      </span>
    </Link>
  );
}

export function BrandsList() {
  return (
    <section aria-labelledby="brands-list-heading" className="bg-white py-12 lg:py-20">
      <Container>
        <div className="mb-8 lg:mb-10 max-w-3xl">
          <h2
            id="brands-list-heading"
            className="font-work-sans font-bold text-dark text-[22px] leading-7 lg:text-[32px] lg:leading-10 mb-3"
          >
            Appliance Brands We Repair
          </h2>
          <p className="font-manrope text-secondary text-sm lg:text-base leading-6">
            Margus Appliance Repair services all major appliance brands in
            Cleveland, Parma, and the Greater Cleveland area — from everyday
            names to high-end, professional-grade appliances. Same-day
            service, honest upfront pricing, and every repair backed by a
            180-day parts &amp; labor warranty.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>

        <div className="mt-12 lg:mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className={sectionHeading}>What We Fix Most on Each Brand</h2>
            <ul className={`${sectionBody} space-y-2`}>
              {BRAND_NOTES.map(({ id, label, note }) => (
                <li key={id}>
                  <Link href={`/brands/${id}`} className={noteLink}>
                    {label}
                  </Link>
                  : {note}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={sectionHeading}>Who Makes Your Appliance, and Why It Matters</h2>
            <p className={sectionBody}>
              Many appliance brands share a parent company, and machines from the
              same maker often share parts, designs and the faults that come with
              them. A Maytag washer and a Whirlpool washer can need the same pump.
            </p>
            <ul className={`${sectionBody} mt-3 list-disc pl-5 space-y-1`}>
              <li>Whirlpool Corporation: Whirlpool, Maytag, KitchenAid and Amana</li>
              <li>Electrolux: Frigidaire and Electrolux</li>
              <li>GE Appliances: GE, GE Profile and Café</li>
              <li>BSH: Bosch and Thermador</li>
              <li>Sub-Zero Group: Sub-Zero and Wolf</li>
              <li>Kenmore: built for Sears by several makers, including Whirlpool, LG and Frigidaire</li>
            </ul>
            <p className={`${sectionBody} mt-3`}>
              The model number on the appliance&apos;s label settles who built it,
              so have it handy when you call.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
