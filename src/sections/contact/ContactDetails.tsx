import Link from "next/link";
import { Container } from "@/shared/layout/Container";
import { ADDRESS, CONTACT_INFO } from "@/constants";

const heading =
  "font-work-sans font-bold text-dark text-[18px] leading-6 lg:text-[24px] lg:leading-8 mb-2";
const body = "font-manrope text-secondary text-xs lg:text-base leading-4.5 lg:leading-6";
const link = "font-semibold text-dark underline underline-offset-4 hover:text-brand transition-colors";

// Hours mirror the LocalBusiness schema in app/layout.tsx (Mon–Sat 08:00–18:00)
// and the confirmed "Emergency repairs, 7 days a week" line on the home page.
export function ContactDetails() {
  return (
    <section aria-label="Contact details and what to expect" className="bg-white pb-12 lg:pb-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          <div>
            <h2 className={heading}>Phone, Email and Hours</h2>
            <ul className={`${body} space-y-1.5`}>
              <li>
                Phone:{" "}
                <a href={CONTACT_INFO.phoneHref} className={link}>
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={CONTACT_INFO.emailHref} className={link}>
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>Hours: Monday to Saturday, 8am to 6pm, with emergency repairs 7 days a week</li>
              <li>
                Office:{" "}
                <a href={ADDRESS.mapsHref} target="_blank" rel="noopener noreferrer" className={link}>
                  {ADDRESS.full}
                </a>
              </li>
            </ul>
            <p className={`${body} mt-3`}>
              The Parma address on Broadview Road is our office, and every
              appliance repair is done in your home, so there&apos;s nothing to
              haul in.
            </p>
          </div>

          <div>
            <h2 className={heading}>Have These Ready When You Call</h2>
            <p className={body}>
              Tell us what the appliance is doing and when it started, plus any
              code on the display. Then the brand and model number, which is on
              a label inside the machine:
            </p>
            <ul className={`${body} mt-2 list-disc pl-5 space-y-1`}>
              <li>Refrigerator: a side wall of the fresh-food section, or under the crisper drawers</li>
              <li>Washer: under a top-loader&apos;s lid, or around a front-loader&apos;s door opening</li>
              <li>Dryer: inside the door frame</li>
              <li>Dishwasher: along the edge of the door or the tub</li>
              <li>Range or oven: behind the storage drawer, or around the oven door frame</li>
            </ul>
            <p className={`${body} mt-2`}>
              A photo of the label sent to{" "}
              <a href={CONTACT_INFO.emailHref} className={link}>
                {CONTACT_INFO.email}
              </a>{" "}
              works just as well. With the model number, parts can be looked up
              before the visit.
            </p>
          </div>

          <div>
            <h2 className={heading}>What Happens Next</h2>
            <p className={body}>
              Once you call or send the form, we set a time for the visit,
              same-day or next-day when the schedule allows. The technician
              diagnoses the appliance on site for $89, and that fee comes off the
              bill if you go ahead with the repair.
            </p>
            <p className={`${body} mt-2`}>
              You get the price before any work starts, and the finished repair
              is covered for 180 days, parts and labor. We work in Parma,
              Cleveland and{" "}
              <Link href="/service-areas" className={link}>
                58 cities across Greater Cleveland
              </Link>
              . Not sure a repair makes sense on an older machine? Read{" "}
              <Link href="/blog/repair-vs-replace-appliance" className={link}>
                when to repair and when to replace
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
