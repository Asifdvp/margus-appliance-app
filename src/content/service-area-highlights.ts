import type { BlogSection, FaqItem } from "@/types";

export type ServiceAreaHighlight = {
  name: string;
  /**
   * ISO date this city page's own copy last changed (intro, sections, FAQs,
   * links in the body). Feeds the sitemap's lastmod. Never bump it for
   * template-wide changes; leave it unset when the date isn't known.
   */
  updated?: string;
  /** URL slug for /service-areas/{slug}. */
  slug: string;
  text: string;
  /**
   * Questions unique to this city, rendered above the two shared ones. Every
   * question has to match a real query this city already receives impressions
   * for — a city with nothing to say gets none rather than a filler entry.
   */
  faqs?: FaqItem[];
  /** Links the blurb to a real completed job in that city, when we have one. */
  jobSlug?: string;
  jobLabel?: string;
  /**
   * Overrides the generic "Appliance Repair in {City}, OH | Same-Day Service"
   * title and its description. Set these only for a city whose own GSC data
   * shows appliance-qualified demand, and name only the appliances that
   * demand covers — a city page ranking 5-10 for "cooktop repair westlake"
   * earns no clicks when the snippet never says "cooktop". Cities with no
   * measured appliance+city demand keep the generic pair rather than being
   * given a list the data does not support.
   */
  metaTitle?: string;
  metaDescription?: string;
  /**
   * City-specific sections under the intro. Built only from this city's own
   * Search Console demand, real jobs on this site and checked public data, so
   * the page says something no other city page says. Leave empty rather than
   * fill it with copy that would fit any city.
   */
  details?: BlogSection[];
  /**
   * Service id whose guides lead the "Tips & Expert Guides" row on this page,
   * picked from the appliance this city searches for most.
   */
  serviceFocus?: string;
};

export const SERVICE_AREA_HIGHLIGHTS: ServiceAreaHighlight[] = [
  {
    name: "Parma",
    slug: "parma",
    updated: "2026-12-13",
    serviceFocus: "washer-repair",
    details: [
      {
        heading: "Three Recent Repairs Close to the Shop",
        paragraphs: [
          "Parma has more completed jobs on this site than any other city, which is what you'd expect with the shop on Broadview Road. Three of them show how differently a simple-sounding complaint can turn out.",
          "A gas oven that wouldn't heat had a bake igniter that no longer reached its working resistance, so it never opened the gas valve and the burner never lit. A top-load LG washer flashing PE had a failed water-level sensor and a sensor hose that had worked loose. A built-in GE oven stayed locked after its Self-Clean cycle, which meant working above the oven cavity to release the door, then testing the lock motor, the latch switch and the wiring between them.",
        ],
        links: [
          { href: "/jobs/oven-repair-parma", label: "The Parma gas oven repair" },
          { href: "/jobs/lg-washer-pe-error-parma", label: "The Parma LG washer with a PE code" },
          { href: "/jobs/oven-door-locked-after-self-clean-parma", label: "The GE oven locked after Self-Clean" },
        ],
      },
      {
        heading: "Washer Repair in Parma",
        paragraphs: [
          "When a washer is the problem, two details save the most time on the call: the point in the cycle where it stops (filling, draining or spinning) and any code on the display. Together they narrow the fault before the technician leaves the shop.",
        ],
        links: [
          { href: "/services/washer-repair", label: "Washer repair" },
        ],
      },
    ],
    text: "Parma is home base — our shop is on Broadview Road, so Parma and the streets right around it usually get the fastest response time of anywhere we cover. We recently fixed an oven that wouldn't heat for a homeowner a few minutes from the shop.",
    jobSlug: "oven-repair-parma",
    jobLabel: "See the Parma oven repair",
    faqs: [
      {
        id: "who-parma",
        question: "Who repairs appliances in Parma, Ohio?",
        answer:
          "The shop is on Broadview Road in Parma, Ohio, in Cuyahoga County, so Parma addresses are usually the quickest to reach. Licensed technicians cover refrigerators, washers, dryers, ovens and dishwashers here, and most repairs finish in one visit — a recent Parma oven was holding temperature again after a new bake igniter.",
      },
      {
        id: "subzero-parma",
        question: "Do you repair Sub-Zero refrigerators in Parma?",
        answer:
          "Yes — Sub-Zero built-ins are serviced across Parma, Ohio alongside Samsung, LG, Whirlpool, GE and Frigidaire. Premium units normally fail at one component rather than everywhere at once, so a diagnosis usually points to a specific repair, which is what makes a built-in worth keeping.",
      },
      {
        id: "dryers-parma",
        question: "Who repairs dryers in Parma?",
        answer:
          "Gas and electric dryers are both covered in Parma, from no-heat faults to drums that will not turn. Our technicians test the whole heating circuit — element, thermostat and thermal fuse — before changing anything, so the part that actually failed is the part replaced.",
      },
    ],
  },
  {
    name: "Cleveland",
    slug: "cleveland",
    updated: "2026-12-15",
    serviceFocus: "refrigerator-repair",
    details: [
      {
        heading: "Refrigerator, Ice Maker, Dishwasher and Stove Repair in Cleveland",
        paragraphs: [
          "Refrigerators, dishwashers, ice makers, washers, stoves, dryers and ovens are all covered at Cleveland addresses, and each has its own page explaining how it's diagnosed.",
          "On an ice maker, the useful question is where the cycle stopped. It runs a short sequence (fill, freeze, release, eject) and stops at one stage when something fails, so finding the stage it stopped at comes before choosing a part.",
        ],
        links: [
          { href: "/services/washer-repair", label: "Washer repair in Cleveland" },
          { href: "/services/refrigerator-repair", label: "Refrigerator repair in Cleveland" },
          { href: "/services/dishwasher-repair", label: "Dishwasher repair in Cleveland" },
          { href: "/services/dryer-repair", label: "Dryer repair in Cleveland" },
          { href: "/services/oven-repair", label: "Oven repair in Cleveland" },
          { href: "/services/ice-maker-repair", label: "Ice maker repair in Cleveland" },
          { href: "/services/stove-repair", label: "Stove & cooktop repair in Cleveland" },
        ],
      },
    ],
    // GSC, 90 days to Dec 15: the [appliance] + cleveland queries rank 8-12
    // site-wide but 20-40 for this page, so Google answers them with the
    // service pages. These links point each one at its service page, in the
    // order of Cleveland demand (washer 530, fridge 368, dishwasher 254,
    // dryer 189, oven 168, ice maker 115, stove 80 impressions).
    // Dishwasher is the market's highest-CPC term.
    metaTitle: "Cleveland Appliance Repair | Washer, Fridge & Dishwasher",
    metaDescription:
      "Washer, refrigerator, dishwasher and oven repair across Cleveland, OH. Same-day visits from our Parma shop. $89 diagnostic, waived with the repair.",
    text: "Cleveland is our busiest area outside Parma. From older two-family homes on the East Side to newer builds near Ohio City, we cover refrigerator, washer, dryer, and oven repair across the whole city, usually with same-day availability.",
    jobSlug: "refrigerator-repair-cleveland",
    jobLabel: "See the Cleveland refrigerator repair",
    faqs: [
      {
        id: "who-fridge-cleveland",
        question: "Who repairs refrigerators in Cleveland?",
        answer:
          "Licensed technicians cover refrigerator repair city-wide from a Parma shop just south of the city line. One recent Cleveland call had a cold freezer but a warm fresh-food section: the defrost heater had failed, and replacing it cleared the iced-up evaporator for good.",
      },
      {
        id: "neighborhoods-cleveland",
        question: "Which Cleveland neighborhoods do you cover?",
        answer:
          "Coverage runs across the whole city, including West Park, Ohio City and the East Side. Much of the housing here is older two-family homes, so mentioning the access and the appliance's location when you call lets the technician arrive loaded for the job.",
      },
      {
        id: "dishwashers-cleveland",
        question: "Who repairs dishwashers in Cleveland?",
        answer:
          "Dishwasher repair runs across Cleveland, from built-in units in older kitchens to newer quiet models with digital controls. Standing water in the bottom, dishes that come out dirty and water on the floor are the three faults that come up most, and each points at a different part.",
      },
    ],
  },
  {
    name: "Cleveland Heights",
    slug: "cleveland-heights",
    updated: "2026-12-13",
    serviceFocus: "dryer-repair",
    details: [
      {
        heading: "Washer and Dryer Repair in Cleveland Heights",
        paragraphs: [
          "Both recent Cleveland Heights repairs were laundry calls, and in both the part that was obviously wrong had a cause behind it. The washer's leak came from a pressure hose that worn shock absorbers had shaken off the tub. The gas dryer that stopped heating and started grinding had a broken blower wheel: the wheel made the noise, and the airflow it lost is what cut the heat. One failed part, two symptoms.",
        ],
        links: [
          { href: "/jobs/washer-repair-cleveland-heights", label: "The Cleveland Heights washer leak" },
          { href: "/jobs/dryer-repair-cleveland-heights", label: "The Cleveland Heights gas dryer repair" },
          { href: "/services/dryer-repair", label: "Dryer repair" },
          { href: "/services/washer-repair", label: "Washer repair" },
        ],
      },
    ],
    text: "We've made several recent trips to Cleveland Heights — a washer leaking mid-cycle and a dryer that had stopped heating and started grinding loudly were both fixed same-day for homeowners here.",
    jobSlug: "washer-repair-cleveland-heights",
    jobLabel: "See the Cleveland Heights washer repair",
    faqs: [
      {
        id: "who-cleveland-heights",
        question: "Who repairs appliances in Cleveland Heights?",
        answer:
          "Margus Appliance Repair covers Cleveland Heights for washers, dryers, refrigerators, ovens and dishwashers, with washers and dryers the two most frequent calls. Licensed technicians work out of Parma, most repairs are completed on the first visit, and every finished job carries a 180-day parts and labor warranty.",
      },
      {
        id: "washer-leak-cleveland-heights",
        question: "Who repairs washers that leak in Cleveland Heights?",
        answer:
          "Worn shock absorbers are the usual cause when a washer leaks in Cleveland Heights, not the hose itself. One recent call looked exactly like a loose hose, but the tub had been shaking hard enough to work it free, so both were replaced together.",
      },
    ],
  },
  {
    name: "Lakewood",
    slug: "lakewood",
    updated: "2026-12-13",
    serviceFocus: "oven-repair",
    details: [
      {
        heading: "Washer and Dryer Repair in Lakewood's Older Homes",
        paragraphs: [
          "About six in ten Lakewood homes were built before 1940, according to the Census Bureau's American Community Survey, which makes the city's housing some of the oldest in the region. In a house that age, the dryer vent run and the drain the washer empties into have often been extended or rerouted over the years, so they're worth checking alongside the machine itself.",
          "A dryer that takes two cycles is more often a long or crushed vent than a bad part, and a washer that backs up at the standpipe is often the house drain rather than the pump. Both get looked at before anything is replaced.",
        ],
        links: [
          { href: "/blog/dryer-not-heating", label: "Dryer not heating? Check the vent first" },
          { href: "/blog/washing-machine-wont-drain", label: "Washer won't drain? Start here" },
          { href: "/jobs/oven-repair-lakewood", label: "The Lakewood gas range repair" },
        ],
      },
    ],
    text: "Lakewood's older housing stock means a lot of the washers and dryers we service there are stacked units in tight laundry closets — our technicians know to ask about the setup before they arrive so they bring the right tools.",
    jobSlug: "oven-repair-lakewood",
    jobLabel: "See the Lakewood oven & range repair",
    faqs: [
      {
        id: "who-lakewood",
        question: "Who repairs appliances in Lakewood, Ohio?",
        answer:
          "Margus Appliance Repair covers Lakewood for washers, dryers, refrigerators, ovens and dishwashers, working out of Parma. Lakewood's older housing stock puts a lot of the laundry in tight closets, so telling the dispatcher about the setup lets the technician bring the right tools and dolly the first time.",
      },
      {
        id: "ovens-lakewood",
        question: "Who repairs ovens and ranges in Lakewood?",
        answer:
          "Ovens, ranges and cooktops are all covered in Lakewood. One Lakewood range had an oven that would not heat and a burner that would not ignite — similar symptoms, two different fixes: the contaminated burner was cleaned, and the weak oven igniter was replaced.",
      },
    ],
  },
  {
    name: "Westlake",
    slug: "westlake",
    updated: "2026-12-15",
    serviceFocus: "oven-repair",
    details: [
      {
        heading: "Oven, Range and Cooktop Repair in Westlake",
        paragraphs: [
          "On the Westlake Viking, the power supply was checked before any part. An electric oven runs on 240 volts split across two legs, and losing one can leave the display lit and the controls working while the oven can't heat properly. The supply tested fine, the heating element turned out to be damaged, and the oven went through several preheat and bake cycles after the new one was in.",
          "For ranges and cooktops, a burner that clicks without lighting, an element that stays cold and a cracked glass top each have their own causes, and the stove and cooktop page explains how each one is tested.",
        ],
        links: [
          { href: "/jobs/oven-repair-westlake", label: "The Westlake Viking oven repair" },
          { href: "/services/oven-repair", label: "Oven repair" },
          { href: "/services/stove-repair", label: "Stove & cooktop repair" },
        ],
      },
      {
        heading: "Dryer, Washer and Refrigerator Repair in Westlake",
        paragraphs: [
          "For dryers, the dryer page walks through how a no-heat call is tested, from the vent to the element. On the washer side, the Maytag washer we fixed in Westlake had stopped filling altogether: the water supply checked out, the inlet valve had failed, and the new valve ran through several cycles before the job was closed. Refrigerators and standalone freezers in Westlake get the same test-first approach. On a refrigerator it starts with which compartment is warm, since a warm fridge and a thawing freezer are often different faults.",
        ],
        links: [
          { href: "/services/dryer-repair", label: "Dryer repair" },
          { href: "/jobs/washer-repair-westlake", label: "The Westlake Maytag washer repair" },
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
          { href: "/services/freezer-repair", label: "Freezer repair" },
        ],
      },
    ],
    // Oven 54, stove 28, cooktop 26, dryer 22. Westlake is a cooking-appliance
    // city; washers are its weakest family despite the blurb leading with one.
    metaTitle: "Westlake Appliance Repair | Oven, Cooktop, Stove & Dryer",
    metaDescription:
      "Oven, cooktop, stove and dryer repair in Westlake, OH. Most faults fixed in one visit. $89 diagnostic, waived with the repair. 180-day warranty.",
    text: "Two recent Westlake repairs: a Viking oven that had been preheating more slowly for weeks before it stopped heating, and a Maytag washer that stopped filling.",
    jobSlug: "washer-repair-westlake",
    jobLabel: "See the Westlake washer repair",
    faqs: [
      {
        id: "who-dryers-westlake",
        question: "Who repairs dryers in Westlake?",
        answer:
          "Dryer repair covers Westlake and the neighboring west-side suburbs. A dryer that tumbles without heating points to the heating circuit, while long cycles and mid-cycle shutoffs usually mean restricted airflow — two different diagnoses that look identical from the laundry room.",
      },
      {
        id: "cooktops-westlake",
        question: "Do you repair cooktops and ranges in Westlake?",
        answer:
          "Yes — cooktops, ranges and stoves are all serviced in Westlake, gas and electric. Burners that click without lighting, one burner cold while the others work, and touch controls that stop responding are the symptoms seen most often, and each points to a different component.",
      },
      {
        id: "shop-westlake",
        question: "Is there an appliance repair shop in Westlake, or do you come to the house?",
        answer:
          "We come to you. Margus Appliance Repair is a family-owned company with its shop in Parma, and on a Westlake call the technician diagnoses and repairs the appliance right where it's installed. That's far easier with a built-in wall oven or a stacked washer and dryer than finding a repair shop that will take one in. The $89 diagnostic is waived when you go ahead with the repair.",
      },
      {
        id: "ovens-westlake",
        question: "Who repairs ovens in Westlake?",
        answer:
          "Oven repair in Westlake covers freestanding ranges and built-in wall ovens. One Westlake Viking had been preheating slower for weeks before it quit entirely; the 240-volt supply was verified first, then the burned and cracked heating element was found and replaced.",
      },
    ],
  },
  {
    name: "Avon Lake",
    slug: "avon-lake",
    updated: "2026-12-15",
    serviceFocus: "dryer-repair",
    details: [
      {
        heading: "Dryer Repair in Avon and Avon Lake",
        paragraphs: [
          "Avon doesn't have a page of its own, so this one covers it along with Avon Lake. Both are on our city list, roughly 17 to 18 miles from the shop.",
          "When a dryer tumbles but won't heat, the cause on an electric model is usually the thermal fuse, a thermostat or the element; on a gas model it's the igniter or the valve coils. A restricted vent is behind more of those failures than any single part, so the vent gets checked on every no-heat call.",
        ],
        links: [
          { href: "/services/dryer-repair", label: "Dryer repair" },
          { href: "/blog/dryer-not-heating", label: "Dryer not heating? 10 causes to check" },
        ],
      },
      {
        heading: "Oven, Range, Refrigerator and Freezer Repair in Avon Lake",
        paragraphs: [
          "Ovens, ranges, cooktops, refrigerators, freezers and washers are covered in Avon Lake and Avon the same way dryers are: test first, then name the part. A gas oven that won't heat usually comes down to a bake igniter too weak to open the gas valve, and an electric one to a failed element or a lost leg of its 240-volt supply. On a refrigerator, which compartment is warm decides where testing starts; on a standalone freezer, the start relay and the cold control come first.",
        ],
        links: [
          { href: "/services/oven-repair", label: "Oven repair" },
          { href: "/services/stove-repair", label: "Stove & cooktop repair" },
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
          { href: "/services/freezer-repair", label: "Freezer repair" },
        ],
      },
    ],
    // Avon is a separate city with no page of its own, and this page already
    // absorbs its demand: "dryer repair avon" alone is 121 impressions at
    // position 10.85. Naming Avon in the title is cheaper than a new page.
    metaTitle: "Avon Lake & Avon Appliance Repair | Dryer, Oven & Fridge",
    metaDescription:
      "Dryer, oven and refrigerator repair in Avon Lake and Avon, OH. Same-day visits, $89 diagnostic waived with the repair, 180-day warranty.",
    text: "In Avon Lake, one of our more recent calls was a dishwasher that ran a full cycle but wouldn't drain afterward. The drain pump had failed, and a new pump had it draining normally again.",
    jobSlug: "dishwasher-repair-avon-lake",
    jobLabel: "See the Avon Lake dishwasher repair",
    faqs: [
      {
        id: "who-dryers-avon",
        question: "Who repairs dryers in Avon Lake and Avon?",
        answer:
          "Margus Appliance Repair, a family-owned appliance repair company based in Parma, covers dryer repair in both Avon Lake and Avon, gas and electric. Clothes still damp after a full cycle usually trace to a heating element, a blown thermal fuse or restricted airflow, and our technicians check all three rather than replacing the first suspect part.",
      },
      {
        id: "ovens-stoves-avon-lake",
        question: "Who repairs ovens and stoves in Avon Lake?",
        answer:
          "Ovens, ranges and cooktops are all covered in Avon Lake, gas and electric. The usual faults are a weak bake igniter, a burned-out element or a temperature sensor reading wrong — each a specific part, which is why a repair normally beats replacing a whole range.",
      },
      {
        id: "dishwasher-drain-avon",
        question: "Who repairs a dishwasher that leaks or won't drain in Avon?",
        answer:
          "Margus Appliance Repair handles dishwasher leaks and drain faults in Avon and Avon Lake, the two most common dishwasher calls here. A recent Avon Lake machine ran a full cycle but never drained — a failed drain pump, replaced and then tested through a complete cycle before the technician left.",
      },
    ],
  },
  {
    name: "Strongsville",
    slug: "strongsville",
    updated: "2026-12-13",
    serviceFocus: "refrigerator-repair",
    details: [
      {
        heading: "Refrigerator and Sub-Zero Repair in Strongsville",
        paragraphs: [
          "On any refrigerator, Sub-Zero built-ins included, which compartment is warm is the quickest clue: both warm points toward the sealed system, the condenser fan or the start relay, while a cold freezer with a warm fridge is usually an airflow or defrost problem.",
          "Sub-Zero built-ins run separate compressors for the refrigerator and the freezer, so one side can fail while the other keeps working. That's what we found on a Sub-Zero in nearby Brecksville, where the freezer compressor had failed and was replaced.",
        ],
        links: [
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
          { href: "/blog/refrigerator-not-cooling", label: "Refrigerator not cooling? Start with which side is warm" },
          { href: "/brands/sub-zero", label: "Sub-Zero repair" },
          { href: "/jobs/refrigerator-repair-brecksville", label: "The Brecksville Sub-Zero repair" },
        ],
      },
    ],
    text: "Strongsville has grown fast over the past couple of decades, and most of the appliances we repair there are still well within their expected lifespan — which usually means a straightforward, lower-cost fix rather than a full replacement.",
    faqs: [
      {
        id: "who-strongsville",
        question: "Who repairs appliances in Strongsville, Ohio?",
        answer:
          "Margus Appliance Repair covers Strongsville for refrigerators, washers, dryers, dishwashers and ovens, and the shop is close enough that same-day appointments are the norm. Most of the city's housing stock is recent enough that appliances are still inside their expected lifespan, which usually means a straightforward part replacement.",
      },
      {
        id: "subzero-strongsville",
        question: "Can you service a Sub-Zero refrigerator in Strongsville?",
        answer:
          "Yes — Sub-Zero and other built-in refrigerators are covered in Strongsville. Built-ins need the fault isolated before anything is opened up, since a blocked condenser, a failed defrost heater and a worn door gasket can each leave the cabinet warmer than the setting.",
      },
    ],
  },
  {
    name: "Brecksville",
    slug: "brecksville",
    updated: "2026-12-13",
    serviceFocus: "refrigerator-repair",
    details: [
      {
        heading: "Sub-Zero Freezer Repair in Brecksville",
        paragraphs: [
          "The Brecksville Sub-Zero had an unusual split: the fresh-food side held its temperature while the freezer had stopped cooling. Because a Sub-Zero cools each side with its own compressor, that pattern pointed at the freezer's sealed system, and the freezer compressor had failed. After the replacement the sealed system was tested and the temperatures were watched before the job was closed.",
        ],
        links: [
          { href: "/jobs/refrigerator-repair-brecksville", label: "The Brecksville Sub-Zero repair" },
          { href: "/brands/sub-zero", label: "Sub-Zero & Wolf repair" },
        ],
      },
    ],
    text: "Brecksville tends to have higher-end kitchens, and it shows in the calls we get — including a Sub-Zero refrigerator whose freezer section had stopped cooling while the fridge side stayed cold. Premium brands like that are worth repairing, not replacing, when the fix is this specific.",
    jobSlug: "refrigerator-repair-brecksville",
    jobLabel: "See the Brecksville refrigerator repair",
    faqs: [
      {
        id: "who-brecksville",
        question: "Who repairs appliances in Brecksville?",
        answer:
          "Margus Appliance Repair covers Brecksville for refrigerators, freezers, ovens, cooktops and dishwashers, and the kitchens here tend toward higher-end built-in equipment. With premium built-ins the difference between a repair and a replacement is usually which single component has gone, not how old the unit is.",
      },
      {
        id: "subzero-brecksville",
        question: "Do you repair Sub-Zero refrigerators in Brecksville?",
        answer:
          "Yes — a Brecksville Sub-Zero had a freezer section that stopped cooling while the fridge side stayed cold. The compressor had failed, so it was replaced, the sealed system tested, and temperatures monitored across both compartments before the technician left.",
      },
    ],
  },
  {
    name: "North Olmsted",
    slug: "north-olmsted",
    updated: "2026-12-13",
    serviceFocus: "refrigerator-repair",
    details: [
      {
        heading: "Refrigerator and Dishwasher Repair in North Olmsted",
        paragraphs: [
          "Whether it's a refrigerator or a dishwasher, one question narrows the fault fastest. For a refrigerator it's which compartment is warm. For a dishwasher it's where the water is: standing in the tub, on the floor, or still on the dishes. Each answer points at a different part, so it's worth having when you call.",
        ],
        links: [
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
          { href: "/services/dishwasher-repair", label: "Dishwasher repair" },
          { href: "/blog/dishwasher-not-draining", label: "Dishwasher not draining? 8 causes" },
        ],
      },
    ],
    text: "North Olmsted sits close enough to our Parma shop that same-day appointments are the norm rather than the exception, especially for refrigerator and dishwasher calls.",
    faqs: [
      {
        id: "who-north-olmsted",
        question: "Who repairs appliances in North Olmsted?",
        answer:
          "Margus Appliance Repair covers North Olmsted for refrigerators, dishwashers, washers, dryers and ovens. It's about 10.6 miles from the shop, and refrigerator and dishwasher calls — both diagnosed on site before any part is ordered — make up most of the work here.",
      },
      {
        id: "north-ridgeville",
        question: "Do you cover North Ridgeville?",
        answer:
          "Yes, we do appliance repair in North Ridgeville. It's on our city list, about 15 miles from the Parma shop and roughly 5 miles southwest of North Olmsted. It doesn't have a page of its own yet, so this one covers it, with the same $89 diagnostic, waived when you go ahead with the repair, and the same 180-day parts and labor warranty.",
      },
    ],
  },
  {
    name: "Euclid",
    slug: "euclid",
    updated: "2026-12-13",
    // Washing machine 53 impressions at 6.4, dryer 28, fridge 30 + 16 / 90 days.
    metaTitle: "Euclid Appliance Repair | Washer, Dryer & Refrigerator",
    metaDescription:
      "Washer, dryer and refrigerator repair in Euclid and South Euclid, OH. $89 diagnostic, waived with the repair. 180-day parts & labor warranty.",
    serviceFocus: "washer-repair",
    details: [
      {
        heading: "Washer, Dryer and Refrigerator Repair in Euclid",
        paragraphs: [
          "With the range of machine ages in Euclid, the first step on a washing machine call is knowing which design it is. A top-loader fails around the lid lock, the drive and the suspension; a front-loader around the door boot, the drain pump filter and, on older machines, the drum bearings.",
        ],
        links: [
          { href: "/services/washer-repair", label: "Washer repair" },
          { href: "/services/dryer-repair", label: "Dryer repair" },
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
        ],
      },
    ],
    text: "Euclid's mix of older single-family homes and multi-unit buildings means we see a wide range of ages and brands on service calls there — from decades-old top-load washers to newer smart appliances.",
    faqs: [
      {
        id: "who-euclid",
        question: "Who repairs appliances in Euclid, Ohio?",
        answer:
          "Euclid is covered for laundry, refrigeration and cooking appliances alike. The city's mix of older single-family homes and multi-unit buildings means a wide range of ages and brands on any given week — from decades-old top-load washers to newer units with digital controls.",
      },
      {
        id: "subzero-euclid",
        question: "Do you repair Sub-Zero refrigerators in Euclid?",
        answer:
          "Yes — Sub-Zero refrigerators are serviced in Euclid along with the other premium built-in brands. A built-in is almost always worth repairing rather than replacing, because the failure is usually one part — a compressor, a condenser fan motor or a door gasket — not the whole cabinet.",
      },
      {
        id: "south-euclid",
        question: "Do you cover South Euclid as well as Euclid?",
        answer:
          "Yes — South Euclid, Richmond Heights and Lyndhurst are all inside the service area. Scheduling for all of them is handled from the Parma shop, and same-day or next-day appointments on the east side are common when the calendar allows.",
      },
    ],
  },
  {
    name: "Akron",
    slug: "akron",
    updated: "2026-12-13",
    serviceFocus: "refrigerator-repair",
    details: [
      {
        heading: "Refrigerator Repair in Akron",
        paragraphs: [
          "A refrigerator is the repair where time matters most. Before you call, check which compartment is warm, whether you can hear the compressor running, and whether there's frost on the freezer's back wall. Those three answers narrow the fault to the sealed system, a fan or the defrost system before anyone makes the drive. If it's the ice maker that stopped, check that the freezer is cold enough first; an ice maker won't cycle in a warm freezer.",
          "Until the technician arrives, keep both doors shut. USDA says a closed refrigerator keeps food safe for about four hours, and a full freezer for about two days.",
        ],
        links: [
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
          { href: "/blog/refrigerator-not-cooling", label: "Refrigerator not cooling? 10 causes" },
        ],
      },
    ],
    // Refrigerator is the only appliance family Akron measures (75
    // impressions). At position 22.8 the title alone will not fix this page,
    // but naming what people actually search for costs nothing.
    metaTitle: "Akron Appliance Repair | Refrigerator, Washer & Dryer",
    metaDescription:
      "Refrigerator, washer and dryer repair in Akron, OH. Same-day and next-day visits, $89 diagnostic waived with the repair, 180-day warranty.",
    text: "Akron is on the far edge of our coverage area, so we schedule appointments there a little further out than closer suburbs, but the same certified technicians, upfront pricing, and 180-day warranty apply.",
    faqs: [
      {
        id: "who-fridge-akron",
        question: "Who repairs refrigerators in Akron?",
        answer:
          "Refrigerator repair reaches Akron and nearby Cuyahoga Falls and Stow. Not cooling at all, cooling unevenly between compartments, and water pooling underneath are the faults that come up most on Akron calls, and each traces to a different part of the sealed or defrost system.",
      },
      {
        id: "akron-same-service",
        question: "Do you service Akron the same as closer suburbs?",
        answer:
          "Yes — Akron gets the same service as the closer suburbs, with appointments scheduled a little further out because it sits at the edge of the coverage area. The certified technicians, the pricing and the 180-day parts and labor warranty are identical; the drive affects when the van arrives, not what happens once it does.",
      },
    ],
  },
  {
    name: "Solon",
    slug: "solon",
    serviceFocus: "ice-maker-repair",
    text: "Solon calls skew toward newer-construction homes, and the appliance issues we see most often there are ice maker and water-dispenser problems rather than mechanical breakdowns.",
    faqs: [
      {
        id: "who-solon",
        question: "Who repairs appliances in Solon, Ohio?",
        answer:
          "Margus Appliance Repair covers Solon for ice makers, refrigerators, dishwashers, washers and ovens, and homes here skew toward newer construction. That changes what the calls look like: ice maker and water dispenser faults come up far more often than the worn-out mechanical failures typical of older housing.",
      },
      {
        id: "subzero-solon",
        question: "Is Sub-Zero refrigerator repair available in Solon?",
        answer:
          "Yes — Sub-Zero built-ins are serviced in Solon and the surrounding east-side suburbs. Diagnosing the specific failed component first is what keeps a premium refrigerator repairable, since a sealed-system fault and a failed fan motor can produce the same warm compartment.",
      },
    ],
  },
  {
    name: "Independence",
    slug: "independence",
    updated: "2026-12-13",
    serviceFocus: "dryer-repair",
    details: [
      {
        heading: "Dryer and Ice Maker Repair in Independence",
        paragraphs: [
          "On the Independence Samsung, ruling out the thermal fuse and the thermostat first is what pointed to the heating element, and the owner's note that the dryer worked hard every day explained why it had worn out early.",
          "For ice makers, the freezer temperature and the water supply feeding it get checked before the ice maker itself is condemned, since either one can stop ice production on a unit that's otherwise fine.",
        ],
        links: [
          { href: "/jobs/dryer-repair-independence", label: "The Independence Samsung dryer repair" },
          { href: "/services/dryer-repair", label: "Dryer repair" },
          { href: "/services/ice-maker-repair", label: "Ice maker repair" },
        ],
      },
    ],
    text: "Independence sits just southeast of Parma, and one of our more recent calls there was a five-year-old Samsung dryer that still tumbled normally but had stopped heating.",
    jobSlug: "dryer-repair-independence",
    jobLabel: "See the Independence dryer repair",
    faqs: [
      {
        id: "who-independence",
        question: "Who repairs appliances in Independence, Ohio?",
        answer:
          "Margus Appliance Repair covers Independence for refrigerators, freezers, washers, dryers and ovens, working from Parma just northwest of the city. The drive is short enough that same-day appointments are frequently available, and technicians carry the parts that fail most often so most repairs finish on the first visit.",
      },
      {
        id: "dryer-no-heat-independence",
        question: "Who repairs a dryer that tumbles but won't heat in Independence?",
        answer:
          "Margus Appliance Repair handles no-heat dryer faults in Independence, gas and electric. A five-year-old Samsung there had been quietly losing heating power for weeks before it stopped altogether; the full heating circuit was tested first, which confirmed the heating element rather than the thermostat or thermal fuse.",
      },
    ],
  },
  {
    name: "Shaker Heights",
    slug: "shaker-heights",
    updated: "2026-12-13",
    serviceFocus: "refrigerator-repair",
    details: [
      {
        heading: "Refrigerator and Dryer Repair in Shaker Heights",
        paragraphs: [
          "The second recent Shaker Heights call was the opposite of the usual dryer complaint: a Kenmore that gave off heat without starting. A heating element shorted against its metal housing can do that, and it's a reason to switch the dryer off at the breaker and leave it off until someone has looked at it.",
        ],
        links: [
          { href: "/jobs/kenmore-dryer-heating-without-starting-shaker-heights", label: "The Shaker Heights Kenmore dryer" },
          { href: "/jobs/refrigerator-repair-shaker-heights", label: "The Shaker Heights refrigerator leak" },
          { href: "/services/dryer-repair", label: "Dryer repair" },
        ],
      },
    ],
    text: "In Shaker Heights, a homeowner noticed water collecting near their Whirlpool refrigerator's freezer section. Rather than stopping at the first clogged drain we found, we traced the problem through the full system and caught a second, unrelated leak at the water inlet valve.",
    jobSlug: "refrigerator-repair-shaker-heights",
    jobLabel: "See the Shaker Heights refrigerator repair",
    faqs: [
      {
        id: "who-shaker-heights",
        question: "Who repairs appliances in Shaker Heights, Ohio?",
        answer:
          "Shaker Heights is covered for refrigerators, ovens, dryers and the rest of the appliance list, by licensed technicians working out of Parma. Most calls here are finished in one visit, and every completed repair carries a 180-day parts and labor warranty.",
      },
      {
        id: "water-near-freezer-shaker-heights",
        question: "Why is water collecting near my refrigerator's freezer?",
        answer:
          "Water near the freezer section usually means a clogged defrost drain, a leaking water inlet valve, or both at once. A Shaker Heights Whirlpool had both: the drain was cleared, the seeping inlet valve replaced, the copper line swapped for braided stainless steel, and a shutoff valve added behind the unit.",
      },
    ],
  },
  {
    name: "Parma Heights",
    slug: "parma-heights",
    serviceFocus: "ice-maker-repair",
    text: "Parma Heights borders our home base in Parma, so it's one of the fastest areas for us to reach. A recent call there was a Whirlpool refrigerator that had stopped making ice — we worked through freezer temperature and water supply before replacing the ice maker itself, rather than guessing at the part.",
    jobSlug: "refrigerator-repair-parma-heights",
    jobLabel: "See the Parma Heights refrigerator repair",
    faqs: [
      {
        id: "who-parma-heights",
        question: "Who repairs appliances in Parma Heights?",
        answer:
          "Margus Appliance Repair covers Parma Heights for refrigerators, washers, dryers, dishwashers and ovens, and the city borders the Broadview Road shop. That makes it one of the fastest areas to reach, so same-day appointments are usually available and most repairs finish in a single visit.",
      },
      {
        id: "ice-maker-parma-heights",
        question: "Who repairs a refrigerator that stopped making ice in Parma Heights?",
        answer:
          "A Parma Heights Whirlpool had stopped producing ice entirely, which can come from the freezer, the water supply or the ice maker itself. Freezer temperature and water supply were ruled out first, which left the ice maker — one part replaced instead of a guess at three.",
      },
    ],
  },
];
