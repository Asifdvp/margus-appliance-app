import type { RecentJob } from "@/types";
import { newestFirst } from "@/shared/lib/utils";

// Append new jobs at the bottom; RECENT_JOBS is exported newest first.
const JOBS: RecentJob[] = [
  {
    id: "job-1",
    slug: "washer-repair-cleveland-heights",
    image: "/images/recent-jobs/job-1/cover.webp",
    alt: "Washer repair in Cleveland Heights",
    service: "Washer Repair",
    location: "Cleveland Heights",
    date: "08.07.2026",
    problem: "Water leaking during the wash cycle",
    heroTitle: "Washer Repair in Cleveland Heights — Water Leaking During the Wash Cycle",
    badges: [
      "Diagnosed the real cause",
      "Worn shock absorbers & loose pressure hose",
      "Fixed same-day",
    ],
    metaTitle: "Washer Repair in Cleveland Heights | Leak Fixed Same-Day",
    metaDescription:
      "Washer leaking during the wash cycle in Cleveland Heights? We found the real cause — worn shock absorbers — and fixed it same-day. Call (216) 304-0665.",
    intro: [
      "We recently completed a washer repair in Cleveland Heights after the homeowner noticed water leaking during the wash cycle. At first it looked like a straightforward leak — but our inspection quickly showed there was more to the story.",
    ],
    diagnosis:
      "We found that the pressure hose had come loose from the outer tub, letting water leak into the bottom of the washer. Rather than simply reconnecting the hose and calling it done, we wanted to know why it came loose in the first place. During the spin cycle, the washer was shaking far more than normal — a closer look revealed worn shock absorbers that could no longer keep the tub stable. That excessive movement had gradually worked the pressure hose loose, which caused the leak.",
    repairAction:
      "We replaced the worn shock absorbers, properly secured the pressure hose, and ran several complete test cycles.",
    result:
      "The washer now spins smoothly without excessive vibration, and the leak is fully resolved — a lasting fix, not a temporary patch.",
    learnMoreIntro:
      "This is the difference a thorough diagnosis makes: fixing the root cause instead of just the symptom.",
    commonProblems: [
      "Washer not draining or not spinning",
      "Water leaking during a cycle",
      "Loud noises or excessive shaking",
      "Washer won't start",
      "Door or lid lock problems",
      "Error codes and electrical issues",
      "Slow filling or water-supply problems",
    ],
    whyChooseHeading: "Why Cleveland Heights Homeowners Choose Margus",
    whyChoosePoints: [
      "Experienced, certified technicians who find the root cause, not just the symptom",
      "Same-day repair — because a leaking washer can't wait",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced with quality replacement parts",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Cleveland Heights, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Fast & Reliable Washer Repair",
    closingText: [
      "A working washing machine keeps your household running — so we focus on fast response times and long-lasting repairs that prevent the problem from coming back. Our goal is simple: get your washer running smoothly again with minimal stress and downtime.",
    ],
  },
  {
    id: "job-2",
    slug: "dryer-repair-cleveland-heights",
    image: "/images/recent-jobs/job-2/cover.webp",
    alt: "Dryer repair in Cleveland Heights",
    service: "Dryer Repair",
    location: "Cleveland Heights",
    date: "19.06.2026",
    problem: "No heat and loud grinding noise",
    heroTitle: "Gas Dryer Repair in Cleveland Heights — No Heat & Loud Grinding Noise",
    badges: [
      "Diagnosed a damaged blower wheel",
      "Airflow restored",
      "Fixed same-day",
    ],
    metaTitle: "Gas Dryer Repair in Cleveland Heights | No Heat Fixed",
    metaDescription:
      "Gas dryer not heating and making a grinding noise in Cleveland Heights? We replaced the blower wheel and fixed it same-day. Call (216) 304-0665.",
    intro: [
      "A homeowner in Cleveland Heights contacted us because their gas dryer had stopped heating and started making a loud grinding noise. Two symptoms, one hidden cause — exactly the kind of problem a careful diagnosis solves.",
    ],
    diagnosis:
      "We found that the blower wheel was badly damaged, restricting airflow through the dryer. That poor airflow was the reason the dryer wasn't heating properly — and the damaged wheel was also causing the grinding noise. One failed part, two symptoms.",
    repairAction:
      "We replaced the damaged blower wheel, restored proper airflow, and tested the dryer through multiple cycles.",
    result:
      "The dryer is now heating properly, running quietly, and ready to use again. Restoring airflow also matters for safety — restricted airflow makes a dryer work harder and run hotter than it should.",
    learnMoreIntro: "",
    commonProblems: [
      "Dryer not heating or taking too long to dry",
      "Loud grinding, squealing, or thumping noises",
      "Dryer won't start",
      "Drum not turning",
      "Overheating or shutting off mid-cycle",
      "Error codes and electrical problems",
    ],
    whyChooseHeading: "Why Cleveland Heights Homeowners Choose Margus",
    whyChoosePoints: [
      "Same-day dryer repair — gas and electric",
      "Certified technicians who diagnose the real cause, not just the symptom",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Genuine manufacturer-approved parts",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Cleveland Heights, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Get Your Dryer Running Again",
    closingText: [
      "Don't let a broken dryer disrupt your household — and don't ignore a dryer that runs hot or won't heat, since airflow problems are worth fixing promptly. Our experienced team provides fast, reliable dryer repair across Cleveland, Parma, and Greater Cleveland.",
    ],
  },
  {
    id: "job-3",
    slug: "refrigerator-repair-brecksville",
    updated: "2026-12-13",
    image: "/images/recent-jobs/job-3/cover.webp",
    alt: "Refrigerator repair in Brecksville",
    service: "Refrigerator Repair",
    location: "Brecksville",
    date: "02.07.2026",
    problem: "Freezer section not cooling",
    brand: "sub-zero",
    heroTitle: "Sub-Zero Refrigerator Repair in Brecksville — Freezer Not Cooling",
    badges: [
      "Same-day diagnosis",
      "Compressor replaced",
      "Back to cooling the same visit",
    ],
    metaTitle: "Sub-Zero Refrigerator Repair in Brecksville",
    metaDescription:
      "Sub-Zero freezer not cooling in Brecksville? We diagnosed a failed compressor and fixed it same-day. Call (216) 304-0665.",
    intro: [
      "When a Brecksville homeowner called us, their Sub-Zero refrigerator had an unusual problem: the fridge section was staying cold, but the freezer had stopped cooling completely. With a premium brand like Sub-Zero, a fast, accurate diagnosis matters — these are high-value appliances worth repairing rather than replacing.",
    ],
    diagnosis:
      "After a thorough inspection, our technician found that the freezer compressor had failed.",
    repairAction:
      "We replaced the faulty compressor, tested the sealed system, and monitored the temperatures to confirm everything was operating correctly.",
    result:
      "With the new compressor in place, the freezer was cooling properly again — and the homeowner's Sub-Zero was ready to run reliably for years to come.",
    commonProblems: [
      "Refrigerator not cooling or freezer not freezing",
      "Ice maker not working",
      "Water leaking inside or under the fridge",
      "Loud compressor or fan noises",
      "Temperature fluctuations",
      "Worn door seals and gaskets",
    ],
    whyChooseHeading: "Why Brecksville Homeowners Choose Margus",
    whyChoosePoints: [
      "Same-day refrigerator repair — because a warm freezer can't wait",
      "All major brands — from everyday models to high-end Sub-Zero, Wolf, and Viking",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Brecksville, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Keep Your Food Fresh",
    closingText: [
      "A refrigerator or freezer breakdown is urgent — every hour risks your food. Our team responds fast to get your unit back to the right temperature.",
    ],
  },
  {
    id: "job-4",
    slug: "oven-repair-parma",
    image: "/images/recent-jobs/job-4/cover.webp",
    alt: "Oven repair in Parma",
    service: "Oven Repair",
    location: "Parma",
    date: "14.07.2026",
    problem: "Oven not heating",
    heroTitle: "Gas Oven Repair in Parma — Oven Not Heating",
    badges: [
      "Diagnosed a failing bake igniter",
      "Ignition restored",
      "Fixed same-day",
    ],
    metaTitle: "Gas Oven Repair in Parma | Oven Not Heating Fixed",
    metaDescription:
      "Gas oven not heating in Parma? We replaced a failed bake igniter and fixed it same-day. Local oven repair in Parma & Greater Cleveland. Call (216) 304-0665.",
    intro: [
      "A customer in Parma contacted us because their gas oven was taking much longer than usual to preheat — and eventually stopped heating altogether. A slow preheat that turns into no heat is a classic sign of one specific part failing.",
    ],
    diagnosis:
      "We found that the bake igniter was no longer reaching the proper resistance. Because it couldn't draw enough current, it never opened the gas valve — so the gas never ignited, and the oven couldn't produce heat.",
    repairAction:
      "We replaced the faulty bake igniter, tested the ignition system, and confirmed the oven was preheating and heating normally again.",
    result:
      "The oven is back to reaching temperature reliably — dinner is back on schedule.",
    learnMoreIntro:
      "A weak igniter is one of the most common reasons a gas oven stops heating, and it's usually a straightforward, affordable fix when diagnosed correctly.",
    commonProblems: [
      "Oven not heating or not reaching temperature",
      "Gas oven won't ignite",
      "Uneven baking or hot and cold spots",
      "Oven door not closing or sealing",
      "Control panel errors",
      "Self-clean cycle problems",
      "Heating element or igniter failure",
    ],
    whyChooseHeading: "Why Parma Homeowners Choose Margus",
    whyChoosePoints: [
      "Gas and electric oven specialists",
      "Same-day appointments — because a broken oven puts meals on hold",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Certified and insured technicians who diagnose the real cause",
      "180-day parts & labor warranty on every repair",
      "Locally based in Parma — serving Parma, Cleveland, and Greater Cleveland",
    ],
    closingHeading: "Get Your Oven Back in Action",
    closingText: [
      "Don't let a broken oven disrupt your meals. As a Parma-based team, we provide fast, professional oven repair right here in the neighborhood, plus Cleveland and the surrounding area.",
    ],
  },
  {
    id: "job-5",
    slug: "washer-repair-westlake",
    image: "/images/recent-jobs/job-5/cover.webp",
    alt: "Washer repair in Westlake",
    service: "Washer Repair",
    location: "Westlake",
    date: "25.06.2026",
    problem: "Not filling with water",
    heroTitle: "Maytag Washer Repair in Westlake — Not Filling With Water",
    badges: [
      "Diagnosed a failed water inlet valve",
      "Water flow restored",
      "Fixed same-day",
    ],
    metaTitle: "Maytag Washer Repair in Westlake | Fixed Same-Day",
    metaDescription:
      "Maytag washer not filling with water in Westlake? We diagnosed a failed inlet valve and fixed it same-day. Call (216) 304-0665.",
    intro: [
      "A Maytag washer in Westlake stopped filling with water, which prevented the wash cycle from starting altogether. When a washer won't fill, the cause is usually somewhere in the water-supply path — so that's where we started.",
    ],
    diagnosis:
      "After checking the water supply and testing the machine, we found that the water inlet valve had failed and was no longer letting water into the washer.",
    repairAction:
      "We replaced the faulty inlet valve and ran several test cycles to confirm the washer was filling properly and operating as it should.",
    result:
      "Normal water flow was restored, and the Maytag was ready to use again — laundry day back on track.",
    learnMoreIntro:
      "A failed water inlet valve is a common cause of a washer that won't fill, and it's usually a quick, affordable repair once diagnosed.",
    learnMoreSuffixText: "our other washer brands we service",
    commonProblems: [
      "Washer not filling with water or slow to fill",
      "Washer not draining or not spinning",
      "Water leaking during a cycle",
      "Loud or unusual noises",
      "Washer won't start",
      "Door or lid lock problems",
      "Error codes and electrical issues",
    ],
    whyChooseHeading: "Why Westlake Homeowners Choose Margus",
    whyChoosePoints: [
      "Experienced, certified technicians who diagnose the real cause",
      "Same-day and emergency washer repair",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands — Maytag, Whirlpool, Samsung, LG, GE, and more",
      "Quality replacement parts and a 180-day parts & labor warranty",
      "Locally trusted across Westlake, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Fast & Reliable Washer Repair",
    closingText: [
      "A working washing machine keeps your household running, so we focus on fast response times and long-lasting repairs. Our goal is simple: get your washer running smoothly again with minimal stress and downtime.",
    ],
  },
  {
    id: "job-6",
    slug: "dishwasher-repair-avon-lake",
    image: "/images/recent-jobs/job-6/cover.webp",
    alt: "Dishwasher repair in Avon Lake",
    service: "Dishwasher Repair",
    location: "Avon Lake",
    date: "21.07.2026",
    problem: "Not draining after cycle",
    heroTitle: "Dishwasher Repair in Avon Lake — Not Draining After the Cycle",
    badges: [
      "Diagnosed a failed drain pump",
      "Drainage restored",
      "Fixed same-day",
    ],
    metaTitle: "Dishwasher Repair in Avon Lake | Not Draining Fixed",
    metaDescription:
      "Dishwasher not draining in Avon Lake? We replaced a failed drain pump and fixed it same-day. Dishwasher repair across Greater Cleveland. Call (216) 304-0665.",
    intro: [
      "A customer in Avon Lake reported that their dishwasher wasn't draining properly, leaving standing water in the bottom after every cycle. Left unaddressed, a dishwasher that won't drain can lead to odors and even leaks — so it's worth fixing promptly.",
    ],
    diagnosis:
      "After inspecting the unit, we found that the drain pump had failed and was no longer clearing water from the dishwasher.",
    repairAction:
      "We replaced the faulty drain pump, then tested the dishwasher through a full cycle to confirm it was draining correctly.",
    result:
      "The dishwasher is draining and operating normally again — no more standing water.",
    learnMoreIntro:
      "A failed drain pump is one of the most common reasons a dishwasher won't drain.",
    commonProblems: [
      "Dishwasher not draining or standing water after a cycle",
      "Dishes not getting clean",
      "Dishwasher won't start",
      "Door latch problems",
      "Unusual noises during operation",
      "Water leaking onto the floor",
      "Error codes on the control panel",
    ],
    whyChooseHeading: "Why Avon Lake Homeowners Choose Margus",
    whyChoosePoints: [
      "Same-day dishwasher repair",
      "Certified technicians for all major brands",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Genuine replacement parts",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Avon Lake, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Fast Dishwasher Repair You Can Trust",
    closingText: [
      "Our team provides reliable dishwasher repair across Avon Lake, Cleveland, Parma, and Greater Cleveland — with minimal disruption to your daily routine.",
    ],
  },
  {
    id: "job-7",
    slug: "refrigerator-repair-shaker-heights",
    image: "/images/recent-jobs/job-7/cover.webp",
    alt: "Refrigerator repair in Shaker Heights",
    service: "Refrigerator Repair",
    location: "Shaker Heights",
    date: "15.09.2026",
    problem: "Leaking water near the freezer",
    brand: "whirlpool",
    heroTitle: "Whirlpool Refrigerator Repair in Shaker Heights — Leaking Near the Freezer",
    badges: [
      "Traced the water trail to its full source",
      "Clogged drain & a seeping inlet valve",
      "Fixed same-day",
    ],
    metaTitle: "Refrigerator Leak Repair in Shaker Heights | Whirlpool",
    metaDescription:
      "Whirlpool refrigerator leaking in Shaker Heights? We found and fixed two causes — a clogged drain and a seeping valve — same-day. Call (216) 304-0665.",
    intro: [
      "We recently completed a refrigerator repair in Shaker Heights after the homeowner noticed water periodically collecting near the right front corner of their Whirlpool refrigerator, by the freezer section. Water on the floor doesn't always show exactly where a leak started — one of the most important parts of diagnosing a leak is following the water trail back to its true source, instead of stopping at the first thing you find.",
    ],
    diagnosis:
      "Inside the freezer, we found a layer of frozen water covering the bottom. We first checked the ice maker and its water supply tube, but both checked out fine. After removing the evaporator cover, we found a clogged defrost drain — the likely cause of the ice buildup. Rather than stopping there, we opened the rear machine compartment and inspected the complete drain path, where buildup inside the drain tube was also restricting water flow — clearing a blockage inside the freezer doesn't necessarily mean the entire drain path is clear. While we were back there, we found a second, unrelated issue: the water inlet valve was seeping.",
    repairAction:
      "We cleared the clogged defrost drain and cleaned the drain tube in the machine compartment, restoring proper flow through the entire drain path. We then replaced the seeping water inlet valve and swapped the old copper water supply line for a braided stainless-steel line, and installed a shutoff valve behind the refrigerator so the homeowner has direct access to shut off the water supply if it's ever needed again.",
    result:
      "What initially looked like one refrigerator leak turned out to involve two separate problems — a restricted drain system and a leaking water inlet valve. By following the water trail and continuing the inspection after finding the first issue, we were able to address both instead of stopping at the first visible cause.",
    learnMoreIntro:
      "This is the difference a thorough diagnosis makes: following the problem to its full source instead of stopping at the first fix.",
    commonProblems: [
      "Refrigerator not cooling or freezer not freezing",
      "Water leaking inside or under the fridge",
      "Ice maker not working",
      "Frost or ice buildup inside the freezer",
      "Loud compressor or fan noises",
      "Worn door seals and gaskets",
    ],
    whyChooseHeading: "Why Shaker Heights Homeowners Choose Margus",
    whyChoosePoints: [
      "Technicians who trace a problem to its full source, not just the first visible cause",
      "Same-day refrigerator repair — because a leak can't wait",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands, including Whirlpool, serviced with quality replacement parts",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Shaker Heights, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Thorough Diagnosis, Lasting Repairs",
    closingText: [
      "A refrigerator leak is rarely just about the water you can see — it's about finding every cause behind it. Our team takes the time to trace problems to their full source, so you get a lasting fix instead of a repeat visit.",
    ],
  },
  {
    id: "job-8",
    slug: "refrigerator-repair-cleveland",
    image: "/images/recent-jobs/job-8/cover.webp",
    alt: "Samsung French-door refrigerator repair in Cleveland",
    service: "Refrigerator Repair",
    location: "Cleveland",
    date: "22.09.2026",
    problem: "Freezer cold but fresh-food section warm",
    brand: "samsung",
    heroTitle: "Samsung Refrigerator Repair in Cleveland — Freezer Cold, Fresh-Food Section Warm",
    badges: [
      "Diagnosed a failed defrost heater",
      "Ice buildup cleared from the evaporator",
      "Cooling restored to the fresh-food section",
    ],
    metaTitle: "Samsung Fridge Repair Cleveland | Freezer Cold, Fridge Warm",
    metaDescription:
      "Samsung French-door fridge warm while the freezer stays cold in Cleveland? We found a failed defrost heater behind the ice and replaced it. (216) 304-0665.",
    intro: [
      "A Cleveland homeowner called us about their Samsung French-door refrigerator: the freezer was cold and working fine, but the fresh-food section had started getting warm. A closer look revealed an important clue — ice had built up on the rear wall and around the air vents inside the refrigerator compartment.",
    ],
    diagnosis:
      "We removed the accumulated ice, fully defrosted the affected area, and pulled the evaporator cover to see the extent of the buildup. The evaporator fan motor itself was operational — it just couldn't move air properly because it was physically blocked by the ice. That pointed us toward the defrost system. We tested the bi-metal sensor and thermistor, and both checked good, but the defrost heater showed no resistance during testing, confirming it had failed. Without the heater periodically clearing frost from the evaporator, ice kept accumulating until it blocked airflow into the fresh-food compartment — which is why the freezer stayed cold while the fridge section warmed up.",
    repairAction:
      "We replaced the failed defrost heater, confirmed the bi-metal sensor and thermistor were both working correctly, and verified normal airflow through the evaporator before closing everything back up.",
    result:
      "With the defrost cycle working again, the evaporator stays clear of ice and the fresh-food section is cooling normally. Addressing the defrost heater fixed the actual cause — simply defrosting the ice would only have brought the problem back.",
    learnMoreIntro:
      "A cold freezer paired with a warm fridge section doesn't always point to the same part — it can involve the evaporator fan, airflow damper, or defrost system, and ice buildup alone can block an otherwise healthy fan.",
    commonProblems: [
      "Refrigerator not cooling or freezer not freezing",
      "Fridge section warm while the freezer stays cold",
      "Ice buildup inside the freezer or fresh-food compartment",
      "Ice maker not working",
      "Water leaking inside or under the fridge",
      "Loud compressor or fan noises",
      "Temperature fluctuations",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Choose Margus",
    whyChoosePoints: [
      "Certified technicians who test the full defrost and airflow system, not just the visible symptom",
      "Same-day refrigerator repair — because a warm fridge can't wait",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Genuine manufacturer-approved parts for Samsung and all major brands",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Cleveland, Cleveland Heights, Parma, and Greater Cleveland",
    ],
    closingHeading: "Keep Your Food Fresh",
    closingText: [
      "A refrigerator that's only cooling part-way is still a problem worth fixing fast — every hour risks your food. Our team responds quickly and diagnoses the real cause so the issue doesn't come back.",
    ],
  },
  {
    id: "job-9",
    slug: "oven-repair-westlake",
    image: "/images/recent-jobs/job-9/cover.webp",
    alt: "Viking oven repair in Westlake, Ohio",
    service: "Oven Repair",
    location: "Westlake",
    date: "24.09.2026",
    problem: "Oven not heating after weeks of slower preheating",
    brand: "viking",
    heroTitle: "Viking Oven Repair in Westlake, Ohio — Oven Not Heating",
    badges: [
      "Verified the 240V power supply first",
      "Diagnosed a burned, cracked heating element",
      "Heating restored",
    ],
    metaTitle: "Viking Oven Repair in Westlake, OH | Oven Not Heating Fixed",
    metaDescription:
      "Viking oven not heating in Westlake, Ohio? We verified the power supply, found a burned and cracked heating element, and restored heating. Call (216) 304-0665.",
    intro: [
      "A customer in Westlake, Ohio told us her Viking oven had stopped heating. Just as useful as that complaint was what she remembered from the weeks before: the oven had gradually been taking longer to preheat, and food was taking longer to cook — a detail that turned out to matter.",
    ],
    diagnosis:
      "Before touching any heating component, we verified the oven's power supply. Many residential electric ovens run on 240 volts, split across two 120-volt legs, and the heating circuit needs proper voltage across both. Losing one leg can leave an oven looking powered — display lit, controls responding — while it can't heat normally. On this Viking, the incoming power checked out fine, so we kept looking. Opening the oven revealed the real failure: the heating element was visibly burned and cracked. The gradual slowdown the customer described was the element failing over time, not a sudden, unrelated issue.",
    repairAction:
      "We replaced the damaged heating element and tested the oven through multiple preheat and bake cycles to confirm it was heating properly and holding temperature.",
    result:
      "The oven is back to preheating and cooking normally. Checking the power supply first, rather than assuming the heating element, is what confirmed where the problem actually was.",
    learnMoreIntro:
      "\"Oven not heating\" is a symptom, not a diagnosis — verifying the electrical supply first can prevent replacing a part when the real problem is elsewhere.",
    commonProblems: [
      "Oven not heating or not reaching temperature",
      "Oven taking noticeably longer to preheat or cook",
      "Uneven baking or hot and cold spots",
      "Oven door not closing or sealing",
      "Control panel errors",
      "Heating element or igniter failure",
    ],
    whyChooseHeading: "Why Westlake Homeowners Choose Margus",
    whyChoosePoints: [
      "Certified technicians who verify the power supply before replacing parts",
      "Experience with high-end brands — Viking, Sub-Zero, Wolf, and more",
      "Same-day appointments — because a broken oven puts meals on hold",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Westlake, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Get Your Oven Back in Action",
    closingText: [
      "Noticed your oven taking longer to preheat before it stopped heating altogether? That detail matters — mention it when you call. Our team provides fast, professional oven repair across Westlake, Cleveland, and Greater Cleveland.",
    ],
  },
  {
    id: "job-10",
    slug: "oven-repair-lakewood",
    image: "/images/recent-jobs/job-10/cover.webp",
    alt: "Gas oven and burner repair in Lakewood, Ohio",
    service: "Oven Repair",
    location: "Lakewood",
    date: "25.09.2026",
    problem: "Oven not heating and a burner not igniting",
    heroTitle: "Gas Oven & Burner Repair in Lakewood, Ohio — Oven Not Heating, Burner Not Igniting",
    badges: [
      "Cleaned a contaminated burner ignition area",
      "Diagnosed a weak oven igniter",
      "Fixed same-day",
    ],
    metaTitle: "Gas Oven Repair in Lakewood, OH | Igniter & Burner Fixed",
    metaDescription:
      "Gas oven not heating and a burner not lighting in Lakewood, OH? We cleaned the burner and replaced a weak oven igniter, same-day. Call (216) 304-0665.",
    intro: [
      "A customer in Lakewood, Ohio had two complaints about the same gas range: the oven wasn't heating, and one of the surface burners wouldn't ignite. Two symptoms on one appliance don't always share a cause, so we diagnosed each separately.",
    ],
    diagnosis:
      "We started with the burner and found no failed part underneath the cooktop — cooking residue from an earlier spill had contaminated the ignition area. Cleaning the igniter and the affected burner area solved that problem without replacing anything. The oven needed a different diagnosis. Its igniter was glowing, which can be misleading — a glowing igniter doesn't always mean it's drawing enough current. We checked the thermostat and the power supply to the igniter, and both were fine. The igniter itself, though, was glowing only dimly — too weak to draw enough current to open the gas safety valve, so no gas reached the burner and the oven couldn't heat.",
    repairAction:
      "We cleaned the contaminated burner and ignition area, replaced the weak oven igniter, and tested both the burner and the oven through multiple cycles to confirm reliable ignition and heating.",
    result:
      "The burner ignites properly and the oven is heating normally again. Similar symptoms — ignition trouble on the range — turned out to need two different fixes: one cleaned, one replaced.",
    learnMoreIntro:
      "Similar symptoms don't always call for similar repairs — proper diagnosis is what tells you whether a part needs cleaning or replacing.",
    commonProblems: [
      "Oven not heating or not reaching temperature",
      "Burner won't ignite or is slow to light",
      "Gas oven won't ignite",
      "Uneven baking or hot and cold spots",
      "Control panel errors",
      "Heating element or igniter failure",
    ],
    whyChooseHeading: "Why Lakewood Homeowners Choose Margus",
    whyChoosePoints: [
      "Certified technicians who diagnose each symptom instead of guessing at one fix",
      "Gas and electric oven and range specialists",
      "Same-day appointments — because a broken oven puts meals on hold",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Lakewood, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Get Your Oven Back in Action",
    closingText: [
      "Don't let a broken oven or a stubborn burner disrupt your meals. Our team provides fast, professional gas range repair across Lakewood, Cleveland, and Greater Cleveland.",
    ],
  },
  {
    id: "job-11",
    slug: "refrigerator-repair-parma-heights",
    image: "/images/recent-jobs/job-11/cover.webp",
    alt: "Whirlpool refrigerator ice maker repair in Parma Heights",
    service: "Refrigerator Repair",
    location: "Parma Heights",
    date: "20.09.2026",
    problem: "Not making ice",
    brand: "whirlpool",
    heroTitle: "Whirlpool Refrigerator Repair in Parma Heights — Not Making Ice",
    badges: [
      "Freezer temperature & water supply checked first",
      "Diagnosed a failed ice maker",
      "Fixed same-day",
    ],
    metaTitle: "Whirlpool Refrigerator Repair, Parma Heights | Ice Maker",
    metaDescription:
      "Whirlpool fridge not making ice in Parma Heights? We ruled out freezer temperature and water supply, then replaced the failed ice maker. Call (216) 304-0665.",
    intro: [
      "A Whirlpool refrigerator in Parma Heights, Ohio had completely stopped producing ice. There were several possible causes, so instead of assuming the ice maker itself had failed, we worked through the system in order — temperature, water supply, then the ice maker.",
    ],
    diagnosis:
      "An ice maker needs sufficiently cold freezer conditions to cycle at all, so we checked temperatures in both the freezer and fresh-food compartments first — both were where they needed to be. Next we checked the water supply. A refrigerator can dispense water normally at the door and still have a supply problem feeding the ice maker, since the dispenser and ice-maker fill circuits can be controlled separately. We checked the water supply and valve operation to the ice-making system specifically, and both were functioning properly. With freezer temperature and water supply both ruled out, we moved to the ice maker itself — testing confirmed it had failed.",
    repairAction:
      "We replaced the defective ice maker and ran the system through several cycles to confirm consistent ice production.",
    result:
      "The refrigerator is making ice normally again. Ruling out temperature and water-supply problems first meant we replaced the one part that had actually failed — nothing more.",
    learnMoreIntro:
      "\"Refrigerator not making ice\" describes the symptom, not the failed part — checking freezer temperature and water delivery first avoids replacing an ice maker unnecessarily.",
    commonProblems: [
      "Ice maker not making ice or making too little",
      "Refrigerator not cooling or freezer not freezing",
      "Water leaking inside or under the fridge",
      "Loud compressor or fan noises",
      "Temperature fluctuations",
      "Worn door seals and gaskets",
    ],
    whyChooseHeading: "Why Parma Heights Homeowners Choose Margus",
    whyChoosePoints: [
      "Certified technicians who work through the whole system, not just the obvious part",
      "Same-day refrigerator repair",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Genuine manufacturer-approved parts for Whirlpool and all major brands",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Parma Heights, Parma, Cleveland, and Greater Cleveland",
    ],
    closingHeading: "Keep Your Ice Maker Running",
    closingText: [
      "An ice maker that's stopped working is worth a proper diagnosis rather than an immediate replacement — the real cause isn't always the ice maker itself. Our team provides fast, reliable refrigerator repair across Parma Heights, Cleveland, and Greater Cleveland.",
    ],
  },
  {
    id: "job-12",
    slug: "dryer-repair-independence",
    image: "/images/recent-jobs/job-12/cover.webp",
    alt: "Samsung dryer repair in Independence, Ohio",
    service: "Dryer Repair",
    location: "Independence",
    date: "18.09.2026",
    problem: "No heat despite normal tumbling",
    brand: "samsung",
    heroTitle: "Samsung Dryer Repair in Independence, Ohio — No Heat Despite Normal Tumbling",
    badges: [
      "Thermostat & thermal fuse tested good",
      "Diagnosed a failed heating element",
      "Fixed same-day",
    ],
    metaTitle: "Samsung Dryer Repair in Independence, OH | No Heat Fixed",
    metaDescription:
      "Samsung dryer not heating in Independence, OH? We tested the thermostat and thermal fuse, then replaced the failed heating element same-day. (216) 304-0665.",
    intro: [
      "A customer in Independence, Ohio called us about a five-year-old Samsung dryer that had stopped heating. The dryer was still running normally — tumbling and cycling as expected — but the clothes weren't getting the heat they needed. Since a no-heat complaint can have several causes, we didn't assume the heating element was the problem right away.",
    ],
    diagnosis:
      "We started by checking the thermostat and thermal fuse — both were functioning properly, which ruled out two of the most common causes. Further testing isolated the problem to the heating element itself, which had failed. The customer mentioned this dryer gets frequent, heavy use, and repeated heating cycles are an important factor when a heating component fails earlier than expected. We also checked airflow, since restricted airflow can cause excessive heat inside the machine — but in this case the diagnostic checks were clear: only the heating element had failed.",
    repairAction:
      "We replaced the failed heating element, confirmed the thermostat and thermal fuse were both in good working order, and ran the dryer through multiple complete cycles to verify strong, consistent heat.",
    result:
      "The dryer is heating normally again. Testing the full heating circuit first — instead of replacing parts based on the symptom alone — is what confirmed the heating element as the actual cause.",
    learnMoreIntro:
      "A dryer that tumbles normally but produces little or no heat doesn't automatically need a new heating element — testing the circuit first is what tells you which part actually failed.",
    commonProblems: [
      "Dryer not heating or taking too long to dry",
      "Loud grinding, squealing, or thumping noises",
      "Dryer won't start",
      "Drum not turning",
      "Overheating or shutting off mid-cycle",
      "Error codes and electrical problems",
    ],
    whyChooseHeading: "Why Independence Homeowners Choose Margus",
    whyChoosePoints: [
      "Certified technicians who test the full heating circuit, not just the obvious part",
      "Same-day dryer repair — gas and electric",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Genuine manufacturer-approved parts for Samsung and all major brands",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Independence, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "Get Your Dryer Running Again",
    closingText: [
      "A dryer that won't heat puts laundry day on hold — and it's worth a proper diagnosis rather than a guess based on the appliance's age. Our experienced team provides fast, reliable dryer repair across Independence, Cleveland, Parma, and Greater Cleveland.",
    ],
  },
  {
    id: "job-13",
    slug: "lg-washer-pe-error-parma",
    image: "/images/recent-jobs/job-13/cover.webp",
    alt: "LG top-load washer showing a PE error during a repair in Parma, Ohio",
    service: "Washer Repair",
    location: "Parma",
    date: "06.10.2026",
    problem: "PE error — incorrect water-level reading",
    brand: "lg",
    heroTitle: "LG Washer Repair in Parma — PE Error, and Why It Isn't Always the Sensor",
    badges: [
      "Traced the PE error past the obvious part",
      "Failed water-level pressure sensor",
      "Fixed same-day",
    ],
    metaTitle: "LG Washer PE Error Repair in Parma, OH",
    metaDescription:
      "LG washer showing a PE error in Parma? We replaced a failed water-level pressure sensor same-day — but the sensor isn't the only cause. Call (216) 304-0665.",
    intro: [
      "A PE error on an LG washer points toward a problem in the machine's water-level pressure sensing system — the circuit that tells the washer how much water is actually in the tub. When that signal is wrong or missing, the washer can't confirm the fill level and stops with the error.",
      "On this recent LG top-load washer repair in Parma, our diagnosis led us to the pressure sensor, and replacing the sensor corrected the problem. But a PE error does not automatically mean the pressure sensor itself has failed — the same code can come from several different points in that circuit, which is why the diagnosis matters more than the code.",
    ],
    diagnosis:
      "We started at the pressure sensor, but checked the full water-level circuit before condemning any part. The pressure sensor hose is a common culprit on its own: if it becomes damaged, kinked, disconnected, or works loose from heavy vibration, the washer receives incorrect water-level information even though the sensor is perfectly good. On a top-load LG like this one, worn suspension rods allow excessive tub movement and banging, and that extra movement is often what shakes the hose loose in the first place — on a front-load machine, the same symptom would point toward the shock absorbers instead. We also inspected the wiring and connections in the pressure-sensing circuit, and kept the main control board on the list: if the sensor and hose both test correctly but the washer still isn't processing the water-level signal, the board needs to be evaluated. In this repair, the pressure sensor itself tested faulty.",
    repairAction:
      "We replaced the failed water-level pressure sensor, reseated and secured the pressure hose on the tub, and ran the washer through a full fill, wash, and drain cycle to confirm the water level was being read and reported correctly with no return of the error.",
    result:
      "The washer is filling, sensing, and cycling normally again with no PE error. Worth noting: another LG washer showing this exact same code may have a completely different underlying cause — which is why accurate diagnosis comes before parts, instead of ordering a sensor the moment a PE code appears.",
    learnMoreIntro:
      "A PE error is one of the most commonly misdiagnosed LG washer faults — the code names a system, not a part.",
    commonProblems: [
      "PE, OE, IE, or UE error codes on the display",
      "Washer won't fill, or overfills",
      "Washer won't drain or spin",
      "Excessive banging, shaking, or walking during the spin cycle",
      "Washer stops partway through a cycle",
      "Water leaking from under the machine",
      "Lid lock or door lock problems",
    ],
    whyChooseHeading: "Why Parma Homeowners Choose Margus",
    whyChoosePoints: [
      "Error codes diagnosed properly — we test the whole circuit instead of replacing the first likely part",
      "Same-day washer repair across Parma and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands, including LG Direct Drive and Inverter models, serviced with quality replacement parts",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based right here in Parma",
    ],
    closingHeading: "Washer Diagnostics Done Right",
    closingText: [
      "An error code tells you which system the washer is unhappy with — not which part failed. Our technicians test the circuit behind the code, so the part that actually failed is the part that gets replaced, and the fault doesn't come back a month later.",
      "We proudly serve Parma and the Greater Cleveland area with professional washer diagnostics and repair. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-14",
    slug: "kenmore-dryer-heating-without-starting-shaker-heights",
    image: "/images/recent-jobs/job-14/cover.webp",
    alt: "Kenmore electric dryer with the door open during a repair in Shaker Heights, Ohio",
    service: "Dryer Repair",
    location: "Shaker Heights",
    date: "06.10.2026",
    problem: "Producing heat with the drum stopped",
    brand: "kenmore",
    heroTitle: "Kenmore Dryer Repair in Shaker Heights — Heating Without Starting",
    badges: [
      "Heating element shorted to ground",
      "Element replaced, safe operation restored",
      "Fixed same-day",
    ],
    metaTitle: "Kenmore Dryer Heats Without Starting — Shaker Heights",
    metaDescription:
      "Kenmore dryer heating without starting in Shaker Heights? We found a heating element shorted to ground and replaced it same-day. Call (216) 304-0665.",
    intro: [
      "A Kenmore electric dryer in Shaker Heights had an unusual problem: it was producing heat even though the Start button had not been pressed and the drum was not running. That combination is what makes this fault stand out — when the drum isn't turning, the blower isn't moving air through the cabinet either, so any heat being produced has nowhere to go.",
      "For that reason, a dryer that heats while it should be sitting idle is one of the few appliance faults worth treating as urgent. Disconnecting power at the breaker until it can be inspected is the safer approach.",
    ],
    diagnosis:
      "During diagnosis, we found that the heating element was touching the metal heater housing and had shorted to ground. A dryer heating element is designed to stay electrically isolated from the metal cabinet around it. Once part of the coil makes contact with that housing, it creates an unintended electrical path — and on a 240-volt electric dryer, that path can energize the element even when the controls are off and the motor isn't running. That is why this dryer was producing heat without ever being started.",
    repairAction:
      "We replaced the heating element, restoring proper isolation between the coil and the heater housing, then tested the dryer to confirm it produced heat only while a cycle was actually running — and that the heat stopped when the cycle ended.",
    result:
      "The dryer heats on demand and stays cold when idle, the way it should. The underlying fault was electrical rather than mechanical, which is exactly why it produced such an unusual symptom — and why diagnosing it correctly mattered more than the part itself.",
    learnMoreIntro:
      "An electrical fault like this one produces symptoms that look nothing like a typical dryer problem.",
    learnMoreSuffixText: "the other dryer brands we service",
    commonProblems: [
      "Dryer heating when it shouldn't, or heating with the drum stopped",
      "No heat at all, or clothes still damp after a full cycle",
      "Drum won't turn",
      "Dryer takes two or three cycles to dry a single load",
      "Loud thumping, squealing, or grinding during operation",
      "Dryer shuts off partway through a cycle",
      "Burning or overheated smell while running",
    ],
    whyChooseHeading: "Why Shaker Heights Homeowners Choose Margus",
    whyChoosePoints: [
      "Electrical faults diagnosed properly — we find the cause before replacing parts",
      "Same-day dryer repair, with priority when a fault is a safety concern",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands, including Kenmore, Whirlpool, and Maytag, serviced with quality replacement parts",
      "180-day parts & labor warranty on every repair",
      "Locally trusted across Shaker Heights, Cleveland, Parma, and Greater Cleveland",
    ],
    closingHeading: "This Isn't Only a Kenmore Problem",
    closingText: [
      "A grounded heating element isn't limited to Kenmore dryers. The same type of failure can occur on many electric dryers, including Whirlpool, Maytag, and other brands that use a traditional resistance heating element.",
      "Abnormal heating can also come from a stuck heater relay, a control board or timer fault, or a wiring problem, which is why proper diagnosis matters before any part is replaced. If a dryer starts heating while the drum is not running, heats before Start is pressed, or keeps producing heat when it should be idle, disconnect the power and have it inspected.",
      "Margus Appliance Repair provides professional dryer diagnostics and repair in Shaker Heights, Parma, and throughout the Greater Cleveland area. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-15",
    slug: "oven-door-locked-after-self-clean-parma",
    image: "/images/recent-jobs/job-15/cover.webp",
    alt: "Built-in GE Profile wall oven and microwave combination unit in a Parma, Ohio kitchen",
    service: "Oven Repair",
    location: "Parma",
    date: "06.10.2026",
    problem: "Door stayed locked after the Self-Clean cycle",
    brand: "ge",
    heroTitle: "GE Oven Repair in Parma — Door Locked After Self-Clean",
    badges: [
      "Door-lock system accessed and released",
      "Lock motor, latch switch & wiring inspected",
      "Built-in wall oven",
    ],
    metaTitle: "Oven Door Locked After Self-Clean in Parma, OH",
    metaDescription:
      "Oven door still locked after Self-Clean in Parma? What to try first, why you shouldn't force it, and when the lock motor or latch needs service. (216) 304-0665.",
    intro: [
      "A recent service call involved a built-in GE Profile wall oven in Parma that stayed locked after the Self-Clean cycle. During Self-Clean, the oven reaches extremely high temperatures and the door locks automatically for safety — and even after the cycle ends, it can remain locked until the oven has cooled sufficiently.",
      "So the first thing worth confirming is simply whether the oven is genuinely cool. If it has already cooled and the door still will not open, a few things can be tried before service is required: depending on the model, pressing Cancel/Off, resetting power at the circuit breaker, or briefly restarting and then cancelling Self-Clean may allow the lock system to reset.",
      "If none of that works, do not force the door open. A self-clean latch is built to hold against extreme heat, and forcing it is far more likely to damage the door or the latch assembly than to release it.",
    ],
    diagnosis:
      "Once the lock will not release on its own, the oven needs to be accessed so the door-lock system can be released and inspected directly. On a built-in unit like this one, that means working above the oven cavity, where the lock motor, latch switch, and their wiring sit behind the control area. The fault can be anywhere along that chain — the door-lock mechanism or its motor, the latch switch, the wiring between them, or the electronic control that drives the lock. One additional clue is worth watching for: if the display continues to show HOT after the oven has completely cooled, the oven temperature sensor and its circuit belong in the diagnosis too, because the control may still believe the oven is too hot to unlock.",
    repairAction:
      "We accessed the lock assembly, released the door, and inspected the mechanism, lock motor, latch switch, and associated wiring — so the actual cause could be identified rather than assuming the lock itself was the only problem.",
    result:
      "The door was released and the lock circuit inspected, returning the oven to normal use with the real cause identified instead of guessed at.",
    learnMoreIntro:
      "A door that stays locked after Self-Clean is one of the most common post-cycle oven faults — and one of the easiest to misdiagnose.",
    commonProblems: [
      "Oven door locked or stuck after a Self-Clean cycle",
      "Display stuck showing HOT, LOC, or a lock indicator",
      "Control panel unresponsive after Self-Clean",
      "Oven not heating, or heating to the wrong temperature",
      "Oven takes far too long to preheat",
      "F-series error codes on the control panel",
      "Bake or broil element not working",
    ],
    whyChooseHeading: "Why Parma Homeowners Call Margus for Oven Repair",
    whyChoosePoints: [
      "Built-in and wall-oven experience, including units that have to be pulled to be serviced",
      "Same-day oven repair across Parma and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands, including GE and GE Profile, serviced with quality replacement parts",
      "180-day parts & labor warranty on every repair",
      "Locally owned, based in Parma, and serving Greater Cleveland for 8 years",
    ],
    closingHeading: "Why a Post-Self-Clean Lock Deserves a Real Diagnosis",
    closingText: [
      "Self-Clean operates at temperatures far above normal baking temperatures, which is why a door-lock problem that appears after the cycle deserves a proper inspection. The same heat that cleans the oven also stresses the latch assembly, the wiring near the control, and the temperature-sensing circuit.",
      "Assuming the lock itself is the only problem is the most common mistake here. The lock mechanism or motor, the latch switch, the wiring, the electronic control, and the temperature-sensing circuit can all produce the identical symptom — a door that simply will not open.",
      "Margus Appliance Repair proudly serves Parma and the Greater Cleveland area with professional oven diagnostics and repair. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-16",
    updated: "2026-12-13",
    slug: "samsung-dryer-roller-replacement-parma",
    image: "/images/recent-jobs/job-16/cover.webp",
    alt: "Samsung dryer stacked on a Samsung washer in a Parma laundry room, front panel and drum removed to reach the rollers",
    service: "Dryer Repair",
    location: "Parma",
    date: "14.10.2026",
    problem: "Squeaking and grinding noise while the drum turned",
    brand: "samsung",
    heroTitle: "Samsung Dryer Squeaking in Parma — Drum Roller Replacement",
    badges: [
      "Drum roller kit replaced",
      "Stacked unit taken apart in place",
      "Squeak and grind traced to the drum supports",
    ],
    metaTitle: "Samsung Dryer Squeaking & Grinding | Roller Kit, Parma",
    metaDescription:
      "Samsung dryer squeaking or making a grinding noise? On this Parma dryer the drum rollers were the source, and a roller kit replacement fixed it. (216) 304-0665.",
    intro: [
      "A Samsung dryer in Parma was making a squeaking noise that had turned into a grinding noise every time it ran. The dryer sat stacked on top of a Samsung washer in a small laundry room, so the repair had to be done with the dryer in place: front panel off, drum out, and the support parts behind it exposed.",
      "A dryer squeaking and then grinding is one of the most common dryer complaints. On most models, Samsung included, it points to the parts the drum turns on rather than the motor or the heating side, which is worth knowing before booking Samsung dryer repair.",
    ],
    diagnosis:
      "A dryer drum rides on rollers at the back and is guided by glides at the front, and it carries the full weight of wet laundry every cycle. As the dryer drum rollers wear, their rubber flattens and their bearings dry out, so the drum stops turning smoothly. That is why the first sign is usually a dryer making squeaking noises, and a dryer making grinding noises comes later as the wear gets worse. On this Samsung, the noise came from the drum supports, which is why the fix was a full roller kit rather than a single part.",
    repairAction:
      "We removed the front panel and the drum and did a Samsung dryer roller replacement with a full drum roller kit, so the drum turns on new rollers again.",
    result:
      "With the new rollers in, the drum is supported the way it was designed to be, and the squeak and grind that came from the worn ones are gone.",
    learnMoreIntro:
      "Worn rollers are the usual source of a squeaking or grinding dryer, and catching them early keeps the wear from spreading to the drum and belt.",
    commonProblems: [
      "Dryer squeaking, thumping or grinding while it runs",
      "Dryer not heating, or taking two cycles to dry",
      "Drum not turning even though the motor hums",
      "Dryer stops mid-cycle or won't start",
      "Burning smell or very hot cabinet",
      "Error codes on the display",
    ],
    whyChooseHeading: "Why Parma Homeowners Call Margus for Dryer Repair",
    whyChoosePoints: [
      "Stacked and tight laundry spaces handled without moving the whole set out",
      "Dryer repair across Parma and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "Samsung and all major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "Don't Ignore a Squeaking Dryer",
    closingText: [
      "A squeaking dryer still dries clothes, which is why the noise often gets ignored for months. The trouble is that a worn roller keeps wearing, and a drum that drags puts extra load on the belt and the motor. A dryer roller replacement while it is still only noise is a simpler repair than waiting until something else gives.",
      "Margus Appliance Repair serves Parma and the Greater Cleveland area with dryer diagnostics and repair. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-17",
    updated: "2026-12-13",
    slug: "lg-washer-oe-error-drain-pump-seven-hills",
    image: "/images/recent-jobs/job-17/cover.webp",
    alt: "LG front-load washer on its pedestal in Seven Hills, Ohio, with the top and front panels removed during a drain pump replacement",
    service: "Washer Repair",
    location: "Seven Hills",
    date: "23.10.2026",
    problem: "Not draining, OE error on the display",
    brand: "lg",
    heroTitle: "LG Washer OE Code in Seven Hills — Not Draining, Drain Pump Replaced",
    badges: [
      "OE code: washer not draining",
      "Drain pump replaced",
      "Front-load washer on a pedestal",
    ],
    metaTitle: "LG Washer OE Code & Not Draining | Seven Hills, OH",
    metaDescription:
      "LG washer showing the OE code and not draining in Seven Hills? We replaced the drain pump. What OE means and what to check first. (216) 304-0665.",
    intro: [
      "This call in Seven Hills was an LG washer not draining, with the OE code on its display. It is a front-loader on an LG pedestal.",
      "The LG washer OE code is a drain error: the control expected the water to drain away within a set time and it didn't. Like any washer not draining, the code tells you where the problem is, not which part caused it.",
    ],
    diagnosis:
      "On an LG front-loader, OE can come from anything that stops water leaving the machine: a clogged LG washer drain filter behind the small door at the bottom front, a kinked or blocked drain hose, a house drain that backs up, or an LG washer drain pump that no longer moves water. The filter and the hose are worth checking first, because they are the easy fixes. On this washer, the drain pump itself was the cause.",
    repairAction:
      "We opened up the washer and did an LG washer drain pump replacement.",
    result:
      "With a new drain pump, the washer drains again and can finish its cycles without stopping on OE.",
    learnMoreIntro:
      "OE is one of the most common LG washer codes. On many machines a cleaned filter is all it takes; when it isn't, the pump is next in line, and that is where LG washer repair comes in.",
    commonProblems: [
      "OE, UE, LE or PE codes on an LG washer",
      "Washer not draining or not spinning",
      "Water left in the drum after the cycle",
      "Loud noise or heavy shaking on spin",
      "Water leaking under the washer",
      "Door won't unlock at the end of the cycle",
    ],
    whyChooseHeading: "Why Seven Hills Homeowners Choose Margus",
    whyChoosePoints: [
      "LG front-load washers and pedestal units serviced",
      "Washer repair across Seven Hills, Parma and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma, next door to Seven Hills",
    ],
    closingHeading: "What to Try Before You Call About an LG OE Error",
    closingText: [
      "Before booking a repair, it is worth opening the small access door at the bottom front of the washer and cleaning the drain pump filter. Keep a shallow pan and towels ready, because the water still in the drum comes out there. Then make sure the drain hose isn't kinked behind the machine.",
      "If the filter is clean, the hose is clear and the washer still shows OE, the pump or its wiring is the likely cause, and that is when a technician is the faster route. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-18",
    updated: "2026-12-13",
    slug: "ge-monogram-refrigerator-warm-moreland-hills",
    image: "/images/recent-jobs/job-18/cover.webp",
    alt: "Built-in GE Monogram side-by-side refrigerator in Moreland Hills, Ohio, with both doors open during an evaporator fan repair",
    service: "Refrigerator Repair",
    location: "Moreland Hills",
    date: "04.11.2026",
    problem: "Freezer cold, fresh-food side warm",
    brand: "ge",
    heroTitle: "GE Monogram Refrigerator Repair in Moreland Hills — Freezer Cold, Fridge Warm",
    badges: [
      "Evaporator fan motor replaced",
      "Built-in side-by-side",
      "Cold air flowing to the fresh-food side again",
    ],
    metaTitle: "GE Monogram Refrigerator Repair | Fridge Warm, Freezer Cold",
    metaDescription:
      "GE Monogram refrigerator not cooling but the freezer is cold? In Moreland Hills the evaporator fan motor had failed, and we replaced it. (216) 304-0665.",
    intro: [
      "A built-in GE Monogram side-by-side refrigerator in Moreland Hills had a split problem: freezer cold, fridge warm. The freezer was still holding temperature, but the fresh-food side had gone warm.",
      "That pattern is a useful clue. A refrigerator not cooling but freezer is still cold usually means the cooling system is still making cold air, and the problem is getting that air to the fresh-food side.",
    ],
    diagnosis:
      "In a side-by-side like this one, the cold is made at the evaporator coil in the freezer. The refrigerator evaporator fan blows air across the coil and pushes some of it through to the fresh-food side. If the evaporator fan motor stops, the freezer can stay cold from the coil alone while the fridge side slowly warms up. That is why a side by side refrigerator not cooling on one side so often comes down to airflow. Frost blocking the coil or a damper that won't open can cause the same symptom, which is why the diagnosis matters before ordering parts. On this Monogram, the evaporator fan motor had failed.",
    repairAction:
      "We replaced the evaporator fan motor.",
    result:
      "With the new fan motor running, cold air moves from the freezer to the fresh-food side again.",
    learnMoreIntro:
      "A cold freezer with a warm fridge is one of the most common refrigerator calls, on a GE refrigerator not cooling as much as on any other brand, and it is usually an airflow fault rather than a failing compressor.",
    commonProblems: [
      "Freezer cold but fresh-food section warm",
      "Refrigerator not cooling at all",
      "Frost building up in the freezer",
      "Ice maker not making ice",
      "Water leaking inside or under the fridge",
      "Loud buzzing, clicking or fan noise",
    ],
    whyChooseHeading: "Why Moreland Hills Homeowners Call Margus",
    whyChoosePoints: [
      "Built-in and high-end refrigerators, including GE Monogram",
      "Refrigerator repair across Moreland Hills and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "What to Do While the Fridge Side Is Warm",
    closingText: [
      "Move the food that spoils fastest, such as milk, meat and leftovers, into the freezer or a cooler, and keep the doors closed as much as you can. If you can open the freezer and hear no fan running, or the back wall of the freezer is covered in frost, mention it when you call: both point the technician in the right direction.",
      "Margus Appliance Repair serves Moreland Hills and the Greater Cleveland area with refrigerator diagnostics and repair. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-20",
    updated: "2026-12-21",
    slug: "speed-queen-washer-wont-start-lid-switch-cleveland",
    image: "/images/recent-jobs/job-20/cover.webp",
    alt: "Speed Queen Commercial Heavy Duty top-load washer in a Cleveland, Ohio laundry room, with the lid switch parts on the lid during the repair",
    service: "Washer Repair",
    location: "Cleveland",
    date: "12.11.2026",
    problem: "Clicking but not starting",
    heroTitle: "Speed Queen Washer Won't Start in Cleveland",
    badges: [
      "Top-load Speed Queen, Commercial Heavy Duty",
      "Clicked but never started a cycle",
      "Lid switch replaced",
    ],
    metaTitle: "Speed Queen Washer Repair in Cleveland, OH | Won't Start",
    metaDescription:
      "Speed Queen washer repair in Cleveland, OH. This top-loader clicked but wouldn't start, and a new lid switch fixed it. What to check first. (216) 304-0665.",
    intro: [
      "This Speed Queen top-loader in Cleveland clicked when the owner pressed Start, and that was as far as it got.",
      "It's the Commercial Heavy Duty model, the kind people buy so they don't have to think about a washer for a long time. When one of these won't start, the whole machine is rarely worn out. Usually one small part has stopped doing its job.",
    ],
    diagnosis:
      "A Speed Queen top-loader won't run until the control knows the lid is shut. You can see it on this console: there's a Lid Lock light right under Wash, Rinse and Spin. The lid switch is what sends that signal. When it fails, the washer acts as if the lid is still open. It clicks as it tries to begin, then sits there waiting for a signal that never comes. A control board or a motor can also keep a washer from starting, which is why it pays to test before buying parts. On this washer it was the lid switch.",
    repairAction:
      "We opened up the washer and replaced the lid switch.",
    result:
      "With the new switch in, the washer sees the lid closed again and starts its cycles normally.",
    learnMoreIntro:
      "A washer that clicks but won't start is a common call, and on a top-loader the lid switch is one of the first things to look at.",
    learnMoreSuffixText: "every brand we repair",
    commonProblems: [
      "Washer clicks but won't start",
      "Lid lock problems on top-load washers",
      "Washer not draining or not spinning",
      "Not filling, or filling very slowly",
      "Water leaking under the washer",
      "Loud banging or shaking on spin",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Call Margus",
    whyChoosePoints: [
      "Speed Queen washer repair service, top-load and front-load",
      "Washer repair across Cleveland, Parma and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "What to Check Before You Call About a Speed Queen That Won't Start",
    closingText: [
      "First, close the lid firmly and make sure nothing is caught under it, like a sock or the corner of a towel hanging over the tub. Then unplug the washer for a minute and plug it back in. That resets the control, and once in a while it's all it takes.",
      "If it still just clicks, don't assume the motor is shot. On a washer built like this one, a lid switch costs far less than a new machine. For Speed Queen washer repair in Cleveland, call (216) 304-0665 or book online, and we'll set up a visit, same day or next day when the schedule allows. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-21",
    updated: "2026-12-21",
    slug: "bertazzoni-oven-turns-on-by-itself-cleveland",
    image: "/images/recent-jobs/job-21/cover.webp",
    alt: "Bertazzoni range with six gas burners, a griddle and two ovens in a Cleveland, Ohio kitchen, with the lower panel open during an oven repair",
    service: "Oven Repair",
    location: "Cleveland",
    date: "20.11.2026",
    problem: "Oven turning on by itself",
    heroTitle: "Bertazzoni Oven Turns On by Itself in Cleveland",
    badges: [
      "Oven heating with nobody using it",
      "Temperature sensor replaced",
      "Six burners, a griddle and two ovens",
    ],
    metaTitle: "Bertazzoni Oven Repair in Cleveland, OH | Turns On by Itself",
    metaDescription:
      "Bertazzoni repair in Cleveland, OH. This oven kept turning on by itself until we replaced the temperature sensor. What to do right away. (216) 304-0665.",
    intro: [
      "It sounds unlikely, but it happens. The owner of this Bertazzoni range in Cleveland found the oven heating up when nobody had touched it.",
      "It's a big range, with six gas burners, a griddle and two ovens. An oven that switches itself on isn't something to live with for a few days and see if it goes away, so calling right away was the right move.",
    ],
    diagnosis:
      "When an oven heats on its own, the cause is somewhere in the parts that tell it when to heat: the temperature sensor, the control board and its relays, or the switches. Each one can do it, so the oven has to be tested before anything gets ordered. On this Bertazzoni it was the temperature sensor.",
    repairAction:
      "We replaced the oven temperature sensor.",
    result:
      "With the new sensor in, the oven stays off until someone turns it on, and heats normally when they do.",
    learnMoreIntro:
      "Plenty of repair companies turn down Italian ranges like this one. We work on them, along with Viking and other high-end brands.",
    learnMoreSuffixText: "every brand we repair",
    commonProblems: [
      "Oven turning on by itself",
      "Oven not heating, or heating unevenly",
      "Temperature way off from the setting",
      "Bake or broil not working",
      "Burners not lighting, or igniters clicking nonstop",
      "Control panel not responding",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Call Margus",
    whyChoosePoints: [
      "Bertazzoni, Viking and other high-end ranges repaired",
      "Oven repair across Cleveland and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "If Your Oven Turns On by Itself",
    closingText: [
      "Flip the range's breaker off and keep it off until the oven has been checked. Pressing Off on the control isn't enough when the control is the thing acting up. Clear out any pans or baking sheets stored inside, too.",
      "Then call (216) 304-0665 or book online, and we'll find out what's switching it on. We repair Bertazzoni ovens and ranges across Cleveland and the suburbs, with same-day and next-day visits when the schedule allows. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-22",
    updated: "2026-12-21",
    slug: "whirlpool-dryer-wont-start-broken-belt-cleveland",
    image: "/images/recent-jobs/job-22/cover.webp",
    alt: "Older white Whirlpool Ultimate Care gas dryer in a basement laundry room in Cleveland, Ohio, before a drum belt replacement",
    service: "Dryer Repair",
    location: "Cleveland",
    date: "02.12.2026",
    problem: "Won't start at all",
    brand: "whirlpool",
    heroTitle: "Whirlpool Dryer Won't Start in Cleveland",
    badges: [
      "Older Whirlpool Ultimate Care gas dryer",
      "Wouldn't start at all",
      "New drum belt",
    ],
    metaTitle: "Whirlpool Dryer Repair, Cleveland OH | Dryer Won't Start",
    metaDescription:
      "Whirlpool dryer repair in Cleveland, OH: a gas dryer that wouldn't turn on, fixed with a new drum belt. Why a bad belt looks like a dead dryer. (216) 304-0665.",
    intro: [
      "This one was an older Whirlpool Ultimate Care gas dryer in a basement laundry room in Cleveland. It wouldn't turn on at all: you pushed Start and nothing happened.",
      "When a dryer goes completely quiet like that, most people figure the motor or the electronics are done and start shopping for a new one. This time the fix was a lot simpler.",
    ],
    diagnosis:
      "The drum belt wraps around the outside of the drum and turns it. Some dryers have a small switch that rides on that belt. If the belt breaks, the switch cuts power to the motor so it can't run with nothing to drive, and pushing Start does nothing at all. It looks exactly like a dead dryer. Other dryers will hum or run while the drum stands still. On this Whirlpool, the problem was the drum belt.",
    repairAction:
      "We replaced the drum belt.",
    result:
      "With the new belt on, the dryer starts and the drum turns again.",
    learnMoreIntro:
      "A dryer that won't start isn't always a big repair, and an older Whirlpool like this one is usually worth fixing.",
    commonProblems: [
      "Dryer won't start",
      "Drum not turning",
      "No heat, or not enough heat",
      "Clothes take too long to dry",
      "Squeaking, thumping or grinding",
      "Shuts off in the middle of a cycle",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Call Margus",
    whyChoosePoints: [
      "Gas and electric dryers repaired, old and new",
      "Dryer repair across Cleveland, Parma and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "Before You Replace a Dryer That Won't Start",
    closingText: [
      "Check the simple stuff first: the breaker, the plug, and whether the door shuts all the way, since a worn door switch will also keep a dryer from starting. Then open the door and turn the drum by hand. If it spins freely with almost no resistance, the belt is a good suspect.",
      "If none of that helps, call (216) 304-0665 or book online before you buy a new one. We do Whirlpool dryer repair, gas and electric, all over Cleveland, and can often be there the same day or the next. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-23",
    updated: "2026-12-21",
    slug: "heartland-stove-igniters-keep-clicking-cleveland",
    image: "/images/recent-jobs/job-23/cover.webp",
    alt: "Heartland classic gas range with a vintage wood-cookstove look, six burners and a warming shelf, in a Cleveland, Ohio kitchen during a spark module repair",
    service: "Stove & Cooktop Repair",
    location: "Cleveland",
    date: "09.12.2026",
    problem: "Burner igniters clicking nonstop",
    heroTitle: "Heartland Stove Igniters Keep Clicking in Cleveland",
    badges: [
      "Classic Heartland range, six gas burners",
      "Igniters wouldn't stop clicking",
      "Spark module replaced",
    ],
    metaTitle: "Heartland Stove Repair in Cleveland, OH | Igniters Clicking",
    metaDescription:
      "Heartland stove repair in Cleveland, OH. The gas burner igniters on this classic range wouldn't stop clicking, so we replaced the spark module. (216) 304-0665.",
    intro: [
      "Most people have never seen a stove like this outside an old farmhouse. It's a Heartland range, built new but styled after a wood-burning cookstove, with polished trim, a warming shelf on top and six gas burners.",
      "The problem was a modern one, though. The burner igniters kept clicking and wouldn't stop.",
    ],
    diagnosis:
      "On a gas stove, every burner knob has a small switch behind it. Turn a knob to Light and the switch tells the spark module to fire, and that's the clicking you hear. When a switch or an electrode gets wet or dirty, a switch wears out, or the module itself fails, the clicking can keep going on its own. On this Heartland, the spark module was the part that had failed.",
    repairAction:
      "We replaced the spark module.",
    result:
      "The igniters spark when a burner is being lit and stay quiet the rest of the time.",
    learnMoreIntro:
      "Older and less common ranges are a big part of what we do. If other companies won't touch your stove, ask us.",
    learnMoreSuffixText: "every brand we repair",
    commonProblems: [
      "Igniters clicking and won't stop",
      "Burner won't light, or lights only with a match",
      "Weak, yellow or uneven flame",
      "Oven not heating",
      "Knobs or burner switches not working",
      "Electric or glass cooktop elements not heating",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Call Margus",
    whyChoosePoints: [
      "Classic and hard-to-find ranges, including Heartland",
      "Stove and cooktop repair across Cleveland and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "Why Your Gas Stove Keeps Clicking",
    closingText: [
      "If your gas stove igniter keeps clicking, ask yourself what happened right before it started. A fresh cleaning or a pot that boiled over is the usual story. Moisture around a burner cap or a knob switch makes the spark fire, and once everything dries the clicking tends to quit on its own. Pull the knobs off, leave it a day, and check again.",
      "If it's still going after a full day, a switch or the spark module is the likely culprit, and that's a job for a technician. For gas stove repair in Cleveland, Heartland or any other brand, call (216) 304-0665 or book online. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-24",
    updated: "2026-12-21",
    slug: "ge-freezer-frost-buildup-defrost-heater-cleveland",
    image: "/images/recent-jobs/job-24/cover.webp",
    alt: "GE side-by-side freezer in Cleveland, Ohio with the back panel removed and the evaporator coils packed with frost from a failed defrost heater",
    service: "Refrigerator Repair",
    location: "Cleveland",
    date: "16.12.2026",
    problem: "Frost buildup on the freezer coils",
    brand: "ge",
    heroTitle: "GE Freezer Full of Frost in Cleveland",
    badges: [
      "Side-by-side GE refrigerator",
      "Evaporator coils packed with frost",
      "Defrost heater assembly replaced",
    ],
    metaTitle: "GE Refrigerator Repair in Cleveland, OH | Freezer Frosting Up",
    metaDescription:
      "GE refrigerator repair in Cleveland, OH: frost packed this side-by-side's freezer coils, and a new defrost heater fixed it. Signs to watch for. (216) 304-0665.",
    intro: [
      "Take a look at the first photo. That's the inside of this GE side-by-side freezer in Cleveland with the rear panel taken off, and the second photo shows the same spot after the repair.",
      "What you're seeing are the evaporator coils, the part that actually makes the cold. Normally there's open space between the fins so air can pass through. Here they were buried in frost.",
    ],
    diagnosis:
      "Every freezer builds a little frost on its coils. A few times a day the defrost system switches on a heater under the coils, melts that frost and drains the water away. If the heater stops working, the frost never gets melted and keeps building until air can't get through. The freezer starts to warm up, and in a side-by-side the fridge side warms up too, since its cold air comes from the freezer. A bad defrost thermostat or control can cause the same thing. On this GE, the defrost heater had quit.",
    repairAction:
      "We replaced the defrost heater assembly.",
    result:
      "With a working heater, the coils defrost the way they're supposed to, and cold air moves through the freezer and over to the fridge side again.",
    learnMoreIntro:
      "Frost on the freezer coils is one of the most common problems we see on side-by-side refrigerators, GE and every other brand.",
    commonProblems: [
      "Frost or ice forming behind the freezer's rear panel",
      "Freezer not cold enough",
      "Freezer still cold but the fresh-food side warming up",
      "Ice maker not making ice",
      "Water pooling inside the fridge or on the floor",
      "Fan scraping, buzzing or other loud noise",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Call Margus",
    whyChoosePoints: [
      "GE side-by-side, French door and top-freezer models repaired",
      "Refrigerator repair across Cleveland and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "What to Look For at Home",
    closingText: [
      "If your GE freezer keeps frosting up, check the rear wall inside the freezer. A layer of frost there is the clearest sign. Another one is a fresh-food side that runs a bit warmer each day even though the freezer seems fine. Some people also hear the fan blade scraping on ice.",
      "Whatever you do, don't try to chip the ice off with a knife or a screwdriver. Puncture one of those coils and the refrigerator is usually done for. If this sounds familiar, call (216) 304-0665 or book online before the food starts to spoil. We handle GE refrigerator repair across Cleveland, with same-day and next-day appointments when the schedule allows. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-25",
    updated: "2026-12-25",
    slug: "samsung-ice-maker-not-making-ice-cleveland",
    image: "/images/recent-jobs/job-25/cover.webp",
    alt: "Samsung refrigerator in Cleveland, Ohio with the ice bucket out, showing ice frozen to the underside of the ice maker",
    service: "Ice Maker Repair",
    location: "Cleveland",
    date: "23.12.2026",
    problem: "Ice maker stopped making ice",
    brand: "samsung",
    heroTitle: "Samsung Ice Maker Not Making Ice in Cleveland",
    badges: [
      "Samsung refrigerator",
      "Reset didn't bring it back",
      "Ice maker replaced",
    ],
    metaTitle: "Samsung Ice Maker Repair, Cleveland OH | Not Making Ice",
    metaDescription:
      "Samsung ice maker repair in Cleveland, OH. This one quit making ice and a reset didn't help, so we replaced the ice maker. What to try first. (216) 304-0665.",
    intro: [
      "The ice maker in this Samsung refrigerator in Cleveland had stopped completely. No small cubes, no half-full bucket, just no ice.",
      "The owner had already done what most people do first and reset it. Nothing changed, so they called us. In the photo the ice bucket is out, and you can see where ice has frozen onto the bottom of the ice maker.",
    ],
    diagnosis:
      "A reset is worth trying once. If the ice maker only lost its place in the cycle, that can get it going again. It won't fix a part that has failed. Before blaming the ice maker, though, you have to rule out the water supply, because a blocked or frozen line looks exactly the same from the kitchen: an empty bucket. On this Samsung, the ice maker itself had gone bad.",
    repairAction:
      "We put in a new genuine Samsung ice maker, made sure the water line was clear, and ran it through a full test cycle.",
    result:
      "The new ice maker went through its cycle the way it should, with no leaks and no jams, and the refrigerator is making ice again.",
    learnMoreIntro:
      "A Samsung ice maker not working is a regular call for us, and the fix isn't always a new one.",
    commonProblems: [
      "Ice maker not making any ice",
      "Ice maker freezing up, or the bucket stuck in place",
      "Small, hollow or cloudy cubes",
      "Ice maker leaking or overfilling",
      "Ice in the bucket but nothing at the door",
      "Ice maker still dead after a reset",
    ],
    whyChooseHeading: "Why Cleveland Homeowners Call Margus",
    whyChoosePoints: [
      "Samsung ice maker repair and replacement",
      "Ice maker repair service across Cleveland and Greater Cleveland",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "All major brands serviced",
      "180-day parts & labor warranty on every repair",
      "Locally owned and based in Parma",
    ],
    closingHeading: "Samsung Ice Maker Not Working? Try This First",
    closingText: [
      "Check that ice making is turned on at the display, since it's easy to switch off by accident. Then see if the water dispenser still runs. If it's slow or dry too, the problem is probably the water supply or the filter. If water comes out fine, reset the ice maker once and give it a full day.",
      "Still an empty bucket? Don't keep resetting it. For Samsung ice maker repair in Cleveland, call (216) 304-0665 or book online, and we'll find out whether it needs a new ice maker or something smaller. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-26",
    updated: "2026-12-25",
    slug: "ge-refrigerator-ice-maker-replacement-westlake",
    image: "/images/recent-jobs/job-26/cover.webp",
    alt: "GE refrigerator ice maker in Westlake, Ohio with the ice bucket removed and the auger motor visible behind it",
    service: "Ice Maker Repair",
    location: "Westlake",
    date: "25.12.2026",
    problem: "Ice maker not working",
    brand: "ge",
    heroTitle: "GE Ice Maker Not Working in Westlake",
    badges: [
      "GE refrigerator",
      "Genuine GE ice maker",
      "Done in one visit",
    ],
    metaTitle: "GE Ice Maker Repair in Westlake, OH | Ice Maker Replaced",
    metaDescription:
      "GE ice maker not working in Westlake, OH? We replaced this one with a genuine GE part in a single visit. See how to tell which part quit. (216) 304-0665.",
    intro: [
      "Our customer in Westlake was back to using ice cube trays. The ice maker in their GE refrigerator had died, and they were tired of warm drinks.",
      "We came out the same day. The photo was taken with the ice bucket pulled out. The ice maker is the white unit at the top, and the round metal piece below it belongs to the motor that pushes ice out to the door.",
    ],
    diagnosis:
      "Those two parts get mixed up all the time. The ice maker freezes the cubes and drops them in the bucket. The auger motor turns the spiral inside the bucket, and that's what moves ice to the front. If the bucket is full and nothing reaches your glass, look at the auger side. If the bucket stays empty, look at the ice maker and the water going into it. Here it was the ice maker that had quit.",
    repairAction:
      "We had the genuine GE ice maker on the truck, so we swapped it on that first visit. There was no waiting on a part and no second appointment.",
    result:
      "The old ice maker is out, the new one is in, and the ice cube trays can go back in the cabinet.",
    learnMoreIntro:
      "Not every GE ice maker repair ends with a new ice maker. Sometimes it's the water valve or a frozen fill line.",
    commonProblems: [
      "GE ice maker not making ice",
      "Full bucket, but no ice at the dispenser",
      "Dispenser hums and nothing drops",
      "Cubes clumped together in the bucket",
      "Water dripping into the freezer",
      "Ice that tastes or smells off",
    ],
    whyChooseHeading: "Why Westlake Homeowners Call Margus",
    whyChoosePoints: [
      "GE refrigerator and ice maker repair",
      "Common ice maker parts carried on the truck",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Appliance repair in Westlake and the west side suburbs",
    ],
    closingHeading: "GE Ice Maker Not Working? Look in the Bucket First",
    closingText: [
      "Pull the bucket and see what's in it. A solid clump can jam the dispenser, and breaking it up or dumping it may be all you need. If the bucket is empty, find the on/off switch or the arm on the ice maker and make sure nobody bumped it to off. A water filter that's long overdue can also slow the ice down.",
      "If it's on, the freezer is cold and you still have no ice, call (216) 304-0665 or book online for ice maker repair in Westlake. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-27",
    updated: "2026-12-25",
    slug: "thermador-oven-not-heating-igniter-avon",
    image: "/images/recent-jobs/job-27/cover.webp",
    alt: "Stainless steel Thermador gas range with six burners in an Avon, Ohio kitchen after an oven igniter replacement",
    service: "Oven Repair",
    location: "Avon",
    date: "22.12.2026",
    problem: "Oven not heating at all",
    heroTitle: "Thermador Oven Not Heating in Avon",
    badges: [
      "Thermador gas range",
      "Oven igniter replaced",
      "OEM part",
    ],
    metaTitle: "Thermador Oven Repair in Avon, OH | Oven Not Heating",
    metaDescription:
      "Thermador oven not heating in Avon, OH? The igniter was too far gone to light the gas, so we put in a new OEM one. Signs to watch for. (216) 304-0665.",
    intro: [
      "This Thermador range in Avon has six burners on top and one big oven underneath, and the oven wouldn't heat at all.",
      "On a range like this, that's usually a repair and not a reason to go shopping. One part had failed.",
    ],
    diagnosis:
      "It was the oven igniter. In a gas oven the igniter does two jobs: it gets hot enough to light the gas, and it has to pull enough current for the gas valve to open. When it gets weak the valve stays shut, no gas comes through, and the oven sits there cold. That's also why you can see an igniter glowing orange and still have an oven that won't heat.",
    repairAction:
      "We took out the bad igniter, installed a new OEM one, and ran the oven to make sure it lit and heated evenly.",
    result:
      "The oven lights and comes up to temperature again, ready for baking.",
    learnMoreIntro:
      "Oven igniter replacement is one of the more common jobs on Thermador ranges. The rest of the oven is usually fine.",
    learnMoreSuffixText: "the other brands we work on",
    commonProblems: [
      "Thermador oven not heating up",
      "Preheat that drags on longer every month",
      "Burners clicking after they are lit",
      "Oven running hotter or cooler than the setting",
      "Broiler works but bake doesn't",
      "Oven door that won't close all the way",
    ],
    whyChooseHeading: "Why Avon Homeowners Call Margus",
    whyChoosePoints: [
      "Thermador, Viking, Wolf and other pro-style ranges",
      "OEM igniters and oven parts",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Oven repair in Avon and across Lorain and Cuyahoga counties",
    ],
    closingHeading: "Signs an Oven Igniter Is Going Bad",
    closingText: [
      "It rarely dies overnight. Usually preheat gets slower for a few weeks first, or you catch a short whiff of gas before the oven lights. If the smell is strong or it hangs around, don't try to light the oven again and don't flip any switches. Get everyone out and call the gas company from outside.",
      "For Thermador oven repair in Avon, call (216) 304-0665 or book online. Tell us if the top burners still work, because that helps us bring the right part. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-28",
    updated: "2026-12-25",
    slug: "whirlpool-refrigerator-defrost-thermostat-rocky-river",
    image: "/images/recent-jobs/job-28/cover.webp",
    alt: "Frost on the evaporator coil of a Whirlpool refrigerator in Rocky River, Ohio with the freezer back panel removed",
    service: "Refrigerator Repair",
    location: "Rocky River",
    date: "20.12.2026",
    problem: "Fridge warm, freezer still working",
    brand: "whirlpool",
    heroTitle: "Whirlpool Refrigerator Not Cooling in Rocky River",
    badges: [
      "Freezer still working",
      "Frost on the coil",
      "Defrost thermostat replaced",
    ],
    metaTitle: "Whirlpool Refrigerator Repair, Rocky River OH | Fridge Warm",
    metaDescription:
      "Whirlpool refrigerator not cooling but the freezer is fine? In Rocky River it was a bad defrost thermostat. See the frosted coil and the fix. (216) 304-0665.",
    intro: [
      "The freezer on this Whirlpool refrigerator in Rocky River was working, but the fridge side was warm. If your milk is going bad while the ice cream stays hard, you've got the same problem.",
      "We took the back panel off inside the freezer, and the photo shows what was behind it: frost and ice down the fins of the evaporator coil.",
    ],
    diagnosis:
      "A little frost on that coil is normal. A few times a day the refrigerator is supposed to melt it off with a small heater. The defrost thermostat is clipped to the coil and lets that heater run only when the coil is cold enough to need it. This one had failed, so the frost kept building until air couldn't get through to the fridge side.",
    repairAction:
      "We replaced the defrost thermostat with a new OEM part, cleared the frost off the coil, and watched the refrigerator through several cooling cycles.",
    result:
      "Both sides are holding temperature again.",
    learnMoreIntro:
      "If you only melt the ice, the fridge will seem fixed for a while and then warm up again. The bad part has to come out.",
    commonProblems: [
      "Whirlpool refrigerator not cooling but freezer works",
      "Frost or snow on the freezer back panel",
      "Water under the crisper drawers",
      "Fridge that runs all day long",
      "Bad defrost heater, thermostat or control",
      "Food freezing on the top shelf",
    ],
    whyChooseHeading: "Why Rocky River Homeowners Call Margus",
    whyChoosePoints: [
      "Whirlpool refrigerator repair, all styles",
      "We find the failed defrost part before ordering anything",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Serving Rocky River, Lakewood, Westlake and Bay Village",
    ],
    closingHeading: "Can You Just Unplug It and Let It Thaw?",
    closingText: [
      "You can, and it will probably cool again for a bit. Put towels down, leave the doors open, and never chip at the ice with a knife, since the coil behind the panel is easy to puncture. If the fridge side warms up again afterward, the defrost system isn't doing its job.",
      "That's the time to call (216) 304-0665 or book online for refrigerator repair in Rocky River. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-29",
    updated: "2026-12-25",
    slug: "ge-refrigerator-not-cooling-fan-motor-brook-park",
    image: "/images/recent-jobs/job-29/cover.webp",
    alt: "Empty fresh-food section of a GE refrigerator in Brook Park, Ohio during a fan motor replacement",
    service: "Refrigerator Repair",
    location: "Brook Park",
    date: "18.12.2026",
    problem: "Refrigerator stopped cooling",
    brand: "ge",
    heroTitle: "GE Refrigerator Not Cooling in Brook Park",
    badges: [
      "GE refrigerator",
      "Fan motor replaced",
      "Airflow and cooling checked",
    ],
    metaTitle: "GE Refrigerator Repair in Brook Park, OH | Not Cooling",
    metaDescription:
      "GE refrigerator not cooling in Brook Park, OH? The fan motor had quit, so cold air had no way to move. What we replaced and what to check. (216) 304-0665.",
    intro: [
      "This GE refrigerator in Brook Park had stopped cooling. By the time one looks like it does in the photo, with bare shelves, the food has already gone into a cooler or the trash.",
      "A lot of people hear \"not cooling\" and figure the compressor is done. It wasn't the compressor this time.",
    ],
    diagnosis:
      "The fan motor had failed. A refrigerator doesn't make cold on every shelf. It makes it in one spot, and a fan blows it around. With the fan stopped, the cold stays put and the food warms up, even though you can still hear the machine running.",
    repairAction:
      "We installed a new OEM fan motor. Then we checked for strong airflow at the vents and gave the refrigerator time to show it was really cooling.",
    result:
      "Air is moving, the temperature came back down, and the shelves can be filled again.",
    learnMoreIntro:
      "GE refrigerator fan motor replacement costs a lot less than a new refrigerator, so get it checked before you haul it to the curb.",
    commonProblems: [
      "GE refrigerator not cooling but the lights work",
      "Fan noise, chirping or grinding",
      "Fan not running at all",
      "Warm shelves next to cold ones",
      "Clicking from the back every few minutes",
      "Refrigerator not cooling after a power outage",
    ],
    whyChooseHeading: "Why Brook Park Homeowners Call Margus",
    whyChoosePoints: [
      "GE refrigerator repair, from basic models to Profile",
      "New OEM fan motors",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Based in Parma, a short drive from Brook Park",
    ],
    closingHeading: "What to Check Before You Call",
    closingText: [
      "Look at the temperature setting first, since a bumped control is a free fix. Make sure food isn't packed against the vents. Then put your hand by a vent inside: with the refrigerator running, you should feel or hear some air. Many models stop the fan when the door opens, so hold the door switch in while you check.",
      "No air at all usually means a bad fan or a coil blocked with frost. Call (216) 304-0665 or book online for GE refrigerator repair in Brook Park. Margus Appliance Repair — where reputation matters.",
    ],
  },
  {
    id: "job-30",
    updated: "2026-12-25",
    slug: "maytag-dryer-not-heating-thermostat-north-royalton",
    image: "/images/recent-jobs/job-30/cover.webp",
    alt: "Back of a Maytag electric dryer in North Royalton, Ohio with the panel off, showing the heater housing and thermostat wiring",
    service: "Dryer Repair",
    location: "North Royalton",
    date: "15.12.2026",
    problem: "Runs but doesn't heat",
    brand: "maytag",
    heroTitle: "Maytag Dryer Not Heating in North Royalton",
    badges: [
      "Clothes still damp",
      "Thermostat kit replaced",
      "Heater, wiring and airflow checked",
    ],
    metaTitle: "Maytag Dryer Repair in North Royalton, OH | Not Heating",
    metaDescription:
      "Maytag dryer not heating in North Royalton, OH? The thermostat was bad, not the heating element. See what we checked and replaced. (216) 304-0665.",
    intro: [
      "Long cycle, clothes still damp, run it again, still damp. This Maytag dryer in North Royalton was turning fine but had stopped making heat.",
      "In the photo the back panel is off. The tall metal housing on the right is where the heating element sits, and the thermostats are wired right around it.",
    ],
    diagnosis:
      "People tend to order a heating element as soon as a dryer goes cold. On this one that would have been money wasted, because the element was good. Testing led us to the thermostat. Those small round parts cut the heat when the dryer gets too hot, and once one fails open, the heater gets no power at all.",
    repairAction:
      "We put in a new OEM thermostat kit. While the back was open we also looked over the heating element, the wiring and the airflow, since poor airflow is often what wears these parts out.",
    result:
      "The dryer heats the way it should, and clothes dry in a normal cycle again.",
    learnMoreIntro:
      "A Maytag dryer that runs but won't heat can be one of several parts, so we test before we replace anything.",
    commonProblems: [
      "Maytag dryer not heating but runs",
      "Clothes damp after a full cycle",
      "Dryer too hot to touch",
      "Dryer shuts off before the load is done",
      "Blown thermal fuse",
      "Squeaking or thumping drum",
    ],
    whyChooseHeading: "Why North Royalton Homeowners Call Margus",
    whyChoosePoints: [
      "Maytag dryer repair, gas and electric",
      "Thermostats, fuses and heating elements tested, not guessed at",
      "Honest, upfront pricing — an $89 diagnostic fee, waived when you proceed with the repair",
      "180-day parts & labor warranty on every repair",
      "Serving North Royalton, Strongsville, Broadview Heights and Parma",
    ],
    closingHeading: "Dryer Runs but No Heat? Try These Two Things",
    closingText: [
      "If it's electric, go to the breaker panel and switch the dryer breaker all the way off and back on. A dryer can lose half its power and still turn without heating. Next, clean the lint screen and check the vent flap outside while the dryer is running. You should feel a good push of air.",
      "If neither one helps, call (216) 304-0665 or book online for dryer repair in North Royalton. Margus Appliance Repair — where reputation matters.",
    ],
  },
];

export const RECENT_JOBS: RecentJob[] = newestFirst(JOBS);
