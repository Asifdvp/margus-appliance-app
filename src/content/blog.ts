import type { BlogPost } from "@/types";
import { newestFirst } from "@/shared/lib/utils";

// Append new posts at the bottom; blogPosts is exported newest first.
const POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Washing Machine Won't Drain? 7 Fixes to Try Before Calling a Pro",
    slug: "washing-machine-wont-drain",
    date: "01.02.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/washing-machine-wont-drain.webp",
    category: "Washer Repair",
    metaTitle: "Washing Machine Won't Drain? 7 Fixes to Try First",
    metaDescription:
      "Washer full of water? Seven checks in order: filter, hose, drain cycle, error codes, lid lock, pump and house drain, plus how to empty it safely.",
    excerpt:
      "A washing machine that won't drain is usually blocked at the pump filter or the drain hose. Work through these seven checks in order, see what the drain codes mean on Samsung, LG and Whirlpool washers, and learn how to empty a full drum safely.",
    relatedServiceId: "washer-repair",
    content: [
      {
        paragraphs: [
          "A washing machine that refuses to drain is frustrating — especially when you're left with a drum full of soaking-wet clothes. The good news is that many drainage issues are caused by minor problems you can fix yourself in just a few minutes.",
          "Before you schedule a repair call, work through these seven steps. If none of them solve the problem, that's a clear sign it's time to call a certified technician.",
        ],
      },
      {
        heading: "Step 1: Check and Clean the Drain Filter",
        paragraphs: [
          "Most front-load washers have a small access panel at the bottom front of the machine. Behind it sits the drain pump filter — a mesh screen that catches lint, coins, and small debris.",
          "To clean it: place a shallow pan under the panel to catch water, slowly unscrew the filter cap, remove any debris, rinse the filter under warm water, and reinstall it firmly.",
          "A clogged filter is the single most common cause of drainage failure, and cleaning it takes less than five minutes.",
        ],
      },
      {
        heading: "Step 2: Inspect the Drain Hose",
        paragraphs: [
          "Pull your washer away from the wall and locate the corrugated drain hose at the back. Check for visible kinks, bends, or blockages. A hose that's bent at a sharp angle will restrict water flow even if it isn't fully blocked.",
          "Also verify that the hose isn't pushed too far into the standpipe — it should extend no more than 6 inches into the pipe to allow proper air flow and prevent siphoning.",
        ],
      },
      {
        heading: "Step 3: Run a Spin-Only or Drain Cycle",
        paragraphs: [
          "Some washers get confused mid-cycle and pause without completing the drain sequence. Cancel the current cycle, then select a dedicated Spin or Drain & Spin cycle and start it fresh.",
          "This simple reset often clears a temporary control-board glitch that was preventing drainage.",
        ],
      },
      {
        heading: "Step 4: Check for Error Codes",
        paragraphs: [
          "Modern washers display error codes when something goes wrong. Common drain-related codes include E3, F21, or 5E depending on the brand. Look up the code in your owner's manual or search the model number online.",
          "Knowing the exact error code before calling a technician helps them arrive prepared with the right parts, often allowing same-day repair.",
        ],
      },
      {
        heading: "Step 5: Check the Lid Switch or Door Lock",
        paragraphs: [
          "A washer won't drain or spin if it can't confirm the lid or door is locked. On a top-loader, look for a broken plastic tab on the lid that presses the switch; on a front-loader, make sure nothing is caught in the door seal.",
          "Some washers show a code for this. On Whirlpool top-load washers, F5 E3 means the lid lock isn't confirming, and the lid lock assembly usually has to be replaced if the code comes back after a reset.",
        ],
      },
      {
        heading: "Step 6: Listen to the Drain Pump",
        paragraphs: [
          "Start a drain or spin cycle and listen near the bottom of the washer. A steady hum with no water moving usually means something is jammed in the pump, often a sock, a coin or a hair clip that got past the filter. Silence can mean the pump has failed or isn't getting power from the control.",
          "A jammed pump can sometimes be cleared through the filter opening on a front-loader. A pump that has failed needs to be replaced, which means opening the washer.",
        ],
      },
      {
        heading: "Step 7: Rule Out the House Drain",
        paragraphs: [
          "If water backs up out of the standpipe behind the washer, or the floor drain gurgles while the washer pumps out, the clog is in your plumbing rather than the washer. Pour a bucket of water into the standpipe: if it rises instead of disappearing, call a plumber, because no washer repair will fix it.",
        ],
      },
      {
        heading: "Washer Drain Error Codes by Brand",
        paragraphs: [
          "These are the drain codes the manufacturers publish for their washers:",
        ],
        list: [
          "Samsung: nd, 5E, SE and 5C all mean the water isn't draining at the right speed, or at all.",
          "LG: OE means the washer can't drain, usually because of a kinked drain hose or a clogged drain pump filter.",
          "Whirlpool front-load: F21 indicates a drain problem.",
          "GE, Maytag and Kenmore: codes vary by model, so match the code to your owner's manual.",
        ],
        links: [
          { href: "/brands/samsung", label: "Samsung washer repair" },
          { href: "/brands/lg", label: "LG washer repair" },
          { href: "/brands/whirlpool", label: "Whirlpool washer repair" },
          { href: "/brands/maytag", label: "Maytag washer repair" },
        ],
      },
      {
        heading: "How to Empty a Washer That's Full of Water",
        paragraphs: [
          "Unplug the washer first. On a front-loader, lay towels down and put a shallow pan under the filter door; many models have a small emergency drain hose behind that door, so drain through it slowly before you unscrew the filter cap.",
          "On a top-loader, pull the washer out, take the drain hose out of the standpipe and lower it into a bucket on the floor. Water will siphon out as long as the hose end stays below the water level in the tub. If the hose is blocked, bail the tub out with a container instead.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          "If you've worked through all seven steps and the washer still won't drain, the problem is likely a failing drain pump, a faulty lid switch, or a damaged control board — all of which require professional repair.",
          "Our certified technicians at Margus Appliance provide same-day washer repair in Cleveland and Parma. We'll diagnose the exact issue and fix it right the first time, backed by our 180-day parts and labor warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "fills-not-drains",
        question: "Why does my washing machine fill with water but not drain?",
        answer:
          "The most common cause is a clogged drain pump filter or a kinked drain hose. Both are quick to check yourself — if neither is the issue, a failing drain pump or lid switch is the likely cause.",
      },
      {
        id: "spin-without-draining",
        question: "Will a washer spin if it can't drain?",
        answer:
          "Usually not. Most washers won't spin while water is still in the tub, so a drain fault tends to look like a washer that neither drains nor spins. If the water does drain on a drain-only cycle but the drum still won't spin, the fault is on the spin side instead, usually the lid lock or door lock, the drive belt or the motor.",
      },
      {
        id: "partial-drain",
        question: "Why is my washing machine not draining completely?",
        answer:
          "Water left in the drum after a cycle usually means it can still get out, just too slowly: a pump filter that's partly clogged, a drain hose that's kinked or partly blocked, a drain pump that's getting weak, or a slow house drain. Clean the filter first, then check the hose, then run a drain-only cycle and watch how fast the level drops.",
      },
      {
        id: "is-it-urgent",
        question: "Is a washing machine that won't drain an emergency?",
        answer:
          "Not usually, but standing water left in the drum can start to smell or grow mold within a day or two. It's worth working through the checks above promptly rather than leaving it.",
      },
      {
        id: "drain-repair-cost",
        question: "How much does it cost to fix a washer that won't drain?",
        answer:
          "It depends on the cause — a cleaned filter costs nothing, while a drain pump or control board replacement costs more. Our $89 diagnostic fee is waived when you proceed with the repair.",
      },
      {
        id: "house-drain",
        question: "Can a clogged house drain stop a washer from draining?",
        answer:
          "Yes. If the standpipe or the drain line behind it is clogged, the washer pumps water out and it comes straight back up. Water backing up out of the standpipe is the giveaway; that needs a plumber rather than a washer repair.",
      },
      {
        id: "reset",
        question: "How do I reset a washer that won't drain?",
        answer:
          "Unplug it, or switch it off at the breaker, for a few minutes, then run a Drain & Spin cycle on its own. That clears a temporary control fault. If the washer still won't drain, check the filter and hose before calling for repair.",
      },
    ],
  },
  {
    id: "3",
    title: "How to Extend the Life of Your Washing Machine",
    slug: "extend-life-washing-machine",
    date: "10.02.2026",
    coverImage: "/images/blogs/extend-life-washing-machine.webp",
    category: "Maintenance Tips",
    metaTitle: "How to Extend the Life of Your Washing Machine",
    metaDescription:
      "Simple habits that add years to your washer's lifespan — from load size to monthly cleaning. Tips from Cleveland & Parma's repair experts.",
    excerpt:
      "A few simple habits can add years to your washing machine's lifespan. Here's what our technicians recommend to keep your washer running like new.",
    relatedServiceId: "washer-repair",
    updated: "2026-11-27",
    content: [
      {
        paragraphs: [
          "Most washing machines last 10 to 13 years. What decides where a particular machine lands in that range has less to do with how carefully it is loaded than most maintenance advice suggests — and more to do with how long it keeps running after something has already started to go wrong.",
        ],
      },
      {
        heading: "Don't Overload the Drum",
        paragraphs: [
          "Overloading puts excessive strain on the motor, bearings, and suspension springs. As a rule, fill the drum about three-quarters full and leave room for clothes to tumble freely.",
        ],
      },
      {
        heading: "Use the Right Amount of Detergent",
        paragraphs: [
          "Too much detergent — especially in HE machines — causes excess suds that don't rinse clean. Over time, residue builds up inside the drum and hoses, leading to odors, mold, and even pump failure.",
        ],
      },
      {
        heading: "Clean the Drum Monthly",
        paragraphs: [
          "Run a cleaning cycle about once a month, using a washer-cleaner tablet or the cleaning cycle your machine's manual specifies. It clears the detergent residue and mineral scale that otherwise collect in the drum, the dispenser drawer and the pump filter.",
          "One common piece of advice we would steer you away from: monthly white vinegar. Acetic acid degrades the rubber door gasket, the hoses and the seals over time — the parts whose whole job is keeping water inside the machine.",
        ],
      },
      {
        heading: "One Symptom, Two Repairs",
        paragraphs: [
          "A Cleveland Heights washer came to us as a leak. The pressure hose had worked loose from the outer tub and water was running into the base of the machine. Reconnecting it would have stopped the leak that afternoon — but it would not have explained why a hose that had been attached for years came off.",
          "The machine had been moving far more than it should during the spin cycle, and that movement had gradually worked the hose loose. The wear itself was ordinary. The leak was not — it happened because the machine kept running in that state for months.",
          "That is the honest answer to what maintenance buys you. The first fault is usually one part. The second one is bought with the time between noticing the first and fixing it.",
        ],
        links: [
          {
            href: "/jobs/washer-repair-cleveland-heights",
            label: "See the Cleveland Heights washer repair",
          },
          {
            href: "/blog/washing-machine-banging-noise",
            label: "Why a washer shakes during the spin cycle",
          },
        ],
      },
      {
        heading: "When Maintenance Isn't Enough",
        paragraphs: [
          "Even with the best care, washers eventually need a repair. When that happens, Margus Appliance provides same-day washer repair across Cleveland and Parma, OH, with certified technicians who diagnose the real cause instead of guessing.",
          "Our diagnostic fee is $89, waived when you move forward with the repair, and every repair is backed by a 180-day parts and labor warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "how-long-washer-lasts",
        question: "How long does a washing machine last?",
        answer:
          "Ten to thirteen years is the usual range. A machine reaches the top of it by having a worn part replaced when it fails, not by never needing a repair — inlet valves, pumps and water-level sensors have their own service life no matter how carefully the machine is used.",
      },
      {
        id: "overloading-washer",
        question: "What happens if you overload a washing machine?",
        answer:
          "The strain goes into the parts that hold the drum steady, and those wear faster. Once they are worn, the drum moves more than it should on every spin, and that movement is what works hoses and fittings loose. Overloading rarely breaks anything on its own — it shortens the life of the parts that keep everything in place.",
      },
      {
        id: "vinegar-washing-machine",
        question: "Should you use vinegar to clean a washing machine?",
        answer:
          "We would not. Acetic acid degrades the rubber door gasket, the hoses and the seals over time. A washer-cleaner tablet or the cleaning cycle in your manual handles residue and scale without that cost. If the machine already smells, the residue is usually sitting in the dispenser drawer and the pump filter rather than the drum, so clean those two by hand first.",
      },
      {
        id: "cost-of-waiting",
        question: "What does waiting on a washer repair cost?",
        answer:
          "Usually the difference between one part and two. The Cleveland Heights repair above is the ordinary version of it — worn parts that needed replacing anyway, plus a leak that only happened because the machine ran for months in that condition.",
      },
    ],
  },
  {
    id: "4",
    title: "Dryer Not Heating? How to Fix a Dryer That Runs but Stays Cold",
    slug: "dryer-not-heating",
    date: "14.02.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/dryer-not-heating.webp",
    category: "Dryer Repair",
    metaTitle: "Dryer Not Heating? 10 Causes to Check, in Order",
    metaDescription:
      "Dryer tumbling but not getting hot? Check the heat setting, both breakers or the gas valve, and the vent first, then the fuse, element or gas valve coils.",
    excerpt:
      "A dryer that tumbles without heat is rarely beyond repair. Here are the ten causes in the order worth checking them, from the settings, breakers, gas valve and vent you can check yourself to the parts inside, plus what the LG, Samsung and Whirlpool heat codes mean.",
    relatedServiceId: "dryer-repair-service",
    content: [
      {
        paragraphs: [
          "If your dryer tumbles but stays cold, start with the checks that need no tools: make sure a heated cycle is selected, reset both breakers on an electric dryer or check that the gas valve is open on a gas one, clean the lint screen, and feel for warm air at the vent outside. If all of that checks out, a part inside the cabinet has failed, usually the thermal fuse or thermal cutoff, the heating element, or on a gas dryer the igniter or the gas valve coils.",
          "When your dryer runs but doesn't heat, clothes come out damp no matter how long the cycle runs. The issue is almost always mechanical or electrical — and usually fixable without replacing the whole appliance.",
          "The ten causes below are in the order worth checking them, cheapest and quickest first.",
        ],
      },
      {
        heading: "1. A No-Heat Setting Is Selected",
        paragraphs: [
          "Air Only, Air Fluff and No Heat settings tumble the load with room-temperature air on purpose, and on some dryers the temperature is a separate button that's easy to bump. Some dryers also keep tumbling without heat after the cycle ends. Whirlpool's Wrinkle Shield, for example, can tumble the load on and off for up to two hours with no heat, which feels like a broken heater if you open the door partway through.",
          "To test the heat properly, empty the drum, choose a timed cycle on high heat and run it for five minutes. Then open the door and feel inside. If it's warm, the heater works and the problem is airflow or the load. If it's cold, keep going down this list.",
        ],
      },
      {
        heading: "2. Half the Breaker Has Tripped (Electric Dryers)",
        paragraphs: [
          "An electric dryer runs on 240 volts through two 30-amp circuits: one runs the motor, the other the heating element. If only one side trips, the drum still turns and the display still lights up, but the element gets nothing. A double breaker that has tripped on one side can look switched on at a glance.",
          "Turn the dryer's breaker fully off, then back on. In a house with a fuse panel, the dryer runs on two fuses and one can blow without the other, so check both. If the breaker trips again straight away, leave it off and call, because something is drawing more current than it should.",
        ],
      },
      {
        heading: "3. The Gas Is Off (Gas Dryers)",
        paragraphs: [
          "Behind a gas dryer there's a shutoff valve on the supply pipe. When the handle runs in line with the pipe, the gas is on; when it sits across the pipe, the gas is off. Valves get closed when a dryer is pulled out for cleaning, new flooring or vent work, and nobody remembers to open them again. The drum tumbles normally either way.",
          "If you smell gas at any point, don't flip switches or try to light anything. Leave the house and call your gas utility from outside.",
        ],
      },
      {
        heading: "4. A Lint Screen That Looks Clean but Isn't",
        paragraphs: [
          "Clean the lint screen after every load. A packed screen slows the air the dryer needs to carry heat and moisture out of the drum, so loads take longer even when the heater is fine.",
          "Dryer sheets also leave a waxy film on the mesh that's hard to see. Every six months, scrub the screen with a nylon brush, hot water and a little liquid detergent, then let it dry completely before it goes back in.",
        ],
      },
      {
        heading: "5. A Clogged or Crushed Vent Line",
        paragraphs: [
          "A blocked exhaust vent is the number-one cause of thermal fuse failure. If you don't clear the vent after replacing the fuse, the new fuse will blow again. Clean your dryer vent at least once a year.",
          "The quickest check is outside. Run the dryer on a heated cycle for five to ten minutes, then hold your hand under the exhaust hood on the outside wall. You should feel a strong, warm stream of air and see the flap open. Weak air, or none at all, means lint, a bird's nest or a crushed section somewhere along the run. After a heavy snowfall, make sure the hood isn't buried; fire safety groups, including the NFPA, single out snow-covered vent flaps.",
          "Then look behind the dryer. Pushing it back against the wall can flatten the duct, and white plastic or thin foil ducting crushes easily. Whirlpool recommends replacing either with 4-inch rigid or flexible metal duct. Length matters too: the International Residential Code allows 35 feet of duct, minus 5 feet for each 90-degree elbow and 2.5 feet for each 45, and many dryer manuals set a shorter limit, so go by whichever is lower. A run with three 90-degree turns is already down to 20 feet.",
        ],
        links: [
          { href: "/brands/lg", label: "LG dryer flashing d80? What it means" },
        ],
      },
      {
        heading: "6. Too Big a Load, or Clothes That Are Still Soaking",
        paragraphs: [
          "A dryer can heat perfectly and still leave clothes damp. Fill the drum no more than about three-quarters full so the clothes have room to tumble and air can move through them. A wet comforter or a heap of bath towels can need two cycles even in a healthy dryer.",
          "If clothes come out of the washer dripping, the dryer isn't the problem. A washer that doesn't drain or spin properly hands the dryer far more water than it's built to remove. Run a drain-and-spin cycle and feel the clothes: they should be damp, not wet.",
        ],
        links: [
          { href: "/blog/washing-machine-wont-drain", label: "Washer leaving clothes soaking wet? Start here" },
          { href: "/services/washer-repair", label: "Washer repair" },
        ],
      },
      {
        heading: "7. A Blown Thermal Fuse or Thermal Cutoff",
        paragraphs: [
          "The thermal fuse is a one-time safety device that cuts power to the heating element if the dryer overheats. Once it blows, the dryer runs but produces no heat. It's inexpensive to replace but requires locating the correct part for your model.",
          "Thermal fuse failures are common, and a fuse usually blows because something made the dryer run too hot: most often a clogged vent, a packed lint screen or a blower wheel that stopped moving air. A new fuse on a restricted vent can blow again. On a gas dryer, a shorted gas valve coil can take one out too.",
          "Which part cuts the heat depends on the dryer. On many electric dryers built by Whirlpool, including Maytag, Amana and Kenmore models with a 110 model-number prefix, a blown thermal fuse stops the dryer from running at all. When one of those runs but stays cold, the usual culprit is the thermal cutoff on the heater housing. It's sold in a kit with the high-limit thermostat so the two are replaced together.",
          "Testing either part means unplugging the dryer and taking a panel off. A good fuse or cutoff shows continuity on a multimeter; a blown one reads open.",
        ],
        links: [
          { href: "/services/dryer-repair-service", label: "Dryer repair that finds why the fuse blew" },
        ],
      },
      {
        heading: "8. A Failed Heating Element (Electric Dryers)",
        paragraphs: [
          "Electric dryers use a coiled heating element that can burn out over time. A multimeter test will confirm whether the element has continuity — if not, it needs to be replaced.",
          "Heating element failures are common on electric dryers too. Every heating cycle stresses the coil, and a restricted vent makes it run hotter than it should, which shortens its life.",
          "Some elements have two coils. When one breaks, the dryer still gets warm but takes far longer to dry, which is easy to mistake for a vent problem.",
          "On a five-year-old Samsung dryer in Independence, the thermal fuse and the thermostat both tested good, and the element turned out to be the failed part. That dryer ran several heavy loads most days, and every heating cycle wears an element a little more. Testing the fuse and thermostat first is what ruled out the cheaper parts instead of guessing.",
          "An element can also fail the opposite way. If a dryer gives off heat while it's switched off, or while the drum isn't turning, the element may be touching its metal housing. Turn the dryer off at the breaker and leave it off until it's inspected, because with the drum stopped nothing is moving that heat out of the cabinet.",
        ],
        links: [
          { href: "/jobs/dryer-repair-independence", label: "The Independence Samsung dryer repair" },
          { href: "/jobs/kenmore-dryer-heating-without-starting-shaker-heights", label: "A Kenmore dryer that heated without starting" },
        ],
      },
      {
        heading: "9. A Failed Igniter or Gas Valve Coils (Gas Dryers)",
        paragraphs: [
          "Gas dryers use electromagnetic coils to open the gas valve. When one coil fails, the burner ignites briefly then shuts off — leading to long dry times or no heat at all.",
          "Most gas dryers have a small sight hole near the burner. Start a heated cycle and watch what happens there:",
        ],
        list: [
          "The igniter never glows: the igniter is cracked or burned out, the flame sensor has failed, or a fuse or cutoff upstream has blown.",
          "The igniter glows, then goes dark with no flame: the gas valve coils aren't opening the valve, or the gas supply is off.",
          "The flame lights, burns for a few minutes, goes out and won't light again until the dryer cools: this is the classic gas valve coil failure.",
        ],
        note: "Gas valve coils are usually replaced as a set rather than one at a time.",
      },
      {
        heading: "10. A Damaged Blower Wheel",
        paragraphs: [
          "The blower wheel pulls air through the drum and pushes it out the vent. If it cracks or works loose on the motor shaft, airflow drops and the heat keeps cutting out on its safety limits, even with a clear vent. You'll often hear it before you find it: grinding or rattling from inside the cabinet.",
          "That was the cause on a gas dryer in Cleveland Heights that stopped heating and started grinding at the same time. One damaged blower wheel explained both symptoms, and once it was replaced the dryer heated properly and ran quietly again.",
        ],
        links: [
          { href: "/jobs/dryer-repair-cleveland-heights", label: "The Cleveland Heights gas dryer repair" },
        ],
      },
      {
        heading: "Dryer Heat and Airflow Codes by Brand",
        paragraphs: [
          "Newer dryers often report the problem themselves. These are the heat and airflow codes the manufacturers publish:",
        ],
        list: [
          "LG: d75, d80, d90 and d95 mean the exhaust is roughly 75 to 95 percent blocked. On a gas model, d80 can also mean the dryer isn't getting gas.",
          "Samsung: HC, hE, HC4 and 1 HC mean the dryer is running too hot, most often because of a clogged lint screen or vent. On electric models, Samsung says low supply voltage can trigger the same codes.",
          "Whirlpool, Maytag and Amana: AF or a Check Vent light means airflow is restricted. The dryer keeps running, but drying slows down.",
          "GE: a Check Vent alert means the dryer has sensed low airflow out of the vent.",
          "Kenmore: the codes follow whoever built the dryer, and the first three digits of the model number tell you who that was.",
        ],
        links: [
          { href: "/brands/lg", label: "LG dryer repair" },
          { href: "/brands/samsung", label: "Samsung dryer repair" },
          { href: "/brands/whirlpool", label: "Whirlpool dryer repair" },
          { href: "/brands/maytag", label: "Maytag dryer repair" },
          { href: "/brands/ge", label: "GE dryer repair" },
          { href: "/brands/kenmore", label: "Kenmore dryer repair" },
        ],
      },
      {
        heading: "When to Stop and Call a Technician",
        paragraphs: [
          "If your dryer isn't heating and you've checked the vent, it's time to call a technician. Our team diagnoses heating issues quickly and carries most common parts on the truck for same-day repairs.",
          "Stop troubleshooting and call straight away if you smell gas, notice a burning or hot-lint smell, or the dryer heats with the drum stopped. Anything past the lint screen and the vent means unplugging the dryer and opening the cabinet, and on a gas dryer it means working next to the gas line.",
          "A visit starts with an $89 diagnostic, waived if you go ahead with the repair, and you get the price before any work begins.",
        ],
        links: [
          { href: "/services/dryer-repair-service", label: "Dryer repair in Cleveland & Parma" },
        ],
      },
    ],
    faqs: [
      {
        id: "runs-no-heat",
        question: "Why does my dryer run but not produce heat?",
        answer:
          "The most common causes are a blown thermal fuse, a clogged exhaust vent, or a failed heating element. On gas dryers, faulty valve coils are also a frequent cause.",
      },
      {
        id: "clogged-vent-heat",
        question: "Can a clogged dryer vent stop it from heating?",
        answer:
          "Yes. A blocked vent is the number-one cause of thermal fuse failures, which cut power to the heating element as a safety measure. Clearing the vent is essential before replacing the fuse, or the new one will blow too.",
      },
      {
        id: "no-heat-fire-risk",
        question: "Is a dryer that doesn't heat a fire risk?",
        answer:
          "A dryer that isn't heating usually isn't itself a fire risk, but a clogged vent — the most common underlying cause — is. It's worth having the vent cleaned regardless of what caused the heating issue.",
      },
      {
        id: "fix-dryer-no-heat",
        question: "How do I fix a dryer that won't heat?",
        answer:
          "Start with what needs no tools: pick a heated cycle, reset both breakers or open the gas valve, clean the lint screen, and check for strong, warm air at the vent outside. If the dryer still runs cold after that, a part inside has failed, usually the thermal fuse or cutoff, the heating element, or the gas valve coils, and it needs testing with a multimeter.",
      },
      {
        id: "warm-not-hot",
        question: "Why is my dryer warm but not hot enough?",
        answer:
          "Weak heat with long cycles usually comes down to airflow: a packed lint screen, a crushed duct behind the dryer, or lint built up in the vent run. A heating element with one broken coil, an overloaded drum, or clothes that weren't spun out properly in the washer cause the same complaint.",
      },
      {
        id: "gas-dryer-stops-heating",
        question: "Why does my gas dryer heat for a few minutes and then stop?",
        answer:
          "That's the classic sign of failing gas valve coils. The burner lights, the coils fail once they warm up, the flame goes out, and it won't light again until the dryer cools down. The coils are inexpensive and are usually replaced as a set.",
      },
      {
        id: "one-breaker-no-heat",
        question: "Can a tripped breaker stop a dryer heating but not running?",
        answer:
          "Yes, on an electric dryer. It uses two circuits, one for the motor and one for the heating element, so if only one side trips, the drum keeps turning with no heat. Switch the dryer's breaker fully off and back on.",
      },
    ],
  },
  {
    id: "5",
    title: "Dishwasher Not Cleaning Dishes? Try These Fixes First",
    slug: "dishwasher-not-cleaning-dishes",
    date: "18.02.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/dishwasher-not-cleaning-dishes.webp",
    category: "Dishwasher Repair",
    metaTitle: "Dishwasher Not Cleaning Dishes or Rinsing? Try This First",
    metaDescription:
      "Dishes dirty, gritty or filmy? Clean the spray arms and filter, check water temperature and loading, then test film vs etching. When a part has failed.",
    excerpt:
      "A dishwasher that doesn't clean properly is often a maintenance issue, not a mechanical one. Here's what to check, in order, and what it means when a part has failed.",
    relatedServiceId: "dishwasher-repair-service",
    content: [
      {
        paragraphs: [
          "When a dishwasher is not cleaning dishes, the water usually isn't reaching them with enough force or heat: the spray arms are clogged, the filter is dirty, the water is too cool, or the load is blocking the arms. Spots and white film are a separate problem, usually hard water or detergent. If all of that checks out and dishes still come out dirty or soapy, the dishwasher isn't filling, circulating or rinsing the way it should.",
          "If your dishwasher is leaving food residue, white film, or spots on dishes, the problem often isn't a broken component — it's a maintenance issue you can resolve at home.",
        ],
      },
      {
        heading: "Start With What You See",
        paragraphs: [
          "What's left on the dishes points to the cause:",
        ],
        list: [
          "Food stuck on, worst on the top rack: blocked spray arms or a clogged filter",
          "A gritty, sandy layer: a dirty filter sending debris back around",
          "White film or spots: hard water or too much detergent (see the vinegar test below)",
          "Soap left on the dishes or detergent still in the cup: the dispenser didn't open, or the dishwasher isn't rinsing",
          "Clean but wet: rinse aid or the heating side, not the wash",
        ],
        links: [
          { href: "/brands/bosch", label: "Why Bosch dishes come out wet" },
        ],
      },
      {
        heading: "Clean the Spray Arms",
        paragraphs: [
          "Remove the spray arms and hold them under running water. Use a toothpick to clear any blocked holes. Clogged spray arms are one of the most common causes of poor washing performance.",
          "After loading, turn each arm by hand. A pan handle or a tall utensil hanging below the rack can stop it, and an arm that doesn't turn leaves a whole section unwashed. Look for cracks too, because a cracked arm loses pressure.",
        ],
      },
      {
        heading: "Clean or Replace the Filter",
        paragraphs: [
          "Most dishwashers have a removable filter at the bottom of the tub. Remove it, rinse it under warm water, and scrub it gently with a soft brush. A clogged filter circulates dirty water back onto dishes.",
          "On many models the filter sits under the lower spray arm or in a back corner of the tub, and it has to be cleaned by hand. Whirlpool suggests soaking it in warm, soapy water. An inch or more of water standing in the tub after a cycle means the filter or the drain is clogged.",
        ],
        links: [
          { href: "/blog/dishwasher-not-draining", label: "Water left in the bottom? See why a dishwasher won't drain" },
        ],
      },
      {
        heading: "Load So the Water Can Reach",
        paragraphs: [
          "Face the dirtiest surfaces down and toward the center, where the spray is strongest, and leave room between pieces. The corners get the least water, so keep mugs and pots with baked-on food out of them. Don't let anything block the detergent dispenser door.",
          "Scrape plates, but you don't need to rinse them. Maytag notes that a dishwasher with a soil sensor doesn't need pre-rinsed dishes to clean properly; rinsed dishes can even make the sensor run a lighter cycle.",
        ],
      },
      {
        heading: "Check the Water Temperature",
        paragraphs: [
          "Dishwashers need water at 120°F (49°C) to activate detergent effectively. Run your kitchen faucet on hot until the water is steaming before starting a cycle — this ensures hot water enters the machine from the first fill.",
          "GE says the water heater should deliver at least 120°F to the dishwasher. If yours is set lower, that alone can explain greasy dishes.",
        ],
      },
      {
        heading: "Use Rinse Aid",
        paragraphs: [
          "Rinse aid prevents water from forming droplets on dishes, which is the most common cause of spots and film. Keep the rinse aid dispenser full and adjust the dosage setting if needed.",
        ],
      },
      {
        heading: "White Film or Etching? The Vinegar Test",
        paragraphs: [
          "Rub a cloudy glass gently with a little white vinegar. If the haze comes off, it's film from hard water or too much detergent, and it can be fixed with rinse aid, the right detergent dose and, in very hard water, a softener. Whirlpool recommends a softener above 15 grains per gallon. If the haze doesn't come off, the glass is etched, which is permanent. Etching comes from soft water, too much detergent and very hot water working on lightly soiled glasses, so use less detergent from then on.",
        ],
      },
      {
        heading: "Use Fresh Detergent and the Right Cycle",
        paragraphs: [
          "Detergent that has sat open in a humid spot clumps and dissolves poorly. Quick and eco cycles use less water and lower heat, so a heavily soiled load needs Normal or Heavy. If detergent is still in the cup at the end, the dispenser door didn't open: check that nothing blocked it before suspecting the latch.",
          "These checks are the same whether it's a Whirlpool, GE, Bosch or KitchenAid dishwasher. Only the filter's location and how it comes out differ, so keep the owner's manual handy.",
        ],
      },
      {
        heading: "When a Part Has Failed",
        paragraphs: [
          "If you've tried all of the above and dishes are still coming out dirty, the issue may be a failing wash pump or water inlet valve. Our technicians can diagnose and fix it the same day.",
        ],
        list: [
          "Low water in the tub during the wash: the water inlet valve, or a supply valve under the sink that isn't fully open",
          "Water in the tub but weak spray: the circulation pump or its motor",
          "Detergent left in the cup with nothing blocking it: the dispenser latch",
          "Water never gets hot: the heating element or the temperature sensor",
        ],
        links: [
          { href: "/services/dishwasher-repair-service", label: "Dishwasher repair" },
          { href: "/brands/whirlpool", label: "Whirlpool dishwasher repair" },
        ],
      },
      {
        heading: "Same-Day Dishwasher Repair in Cleveland & Parma",
        paragraphs: [
          "Our diagnostic fee is $89, waived when you move forward with the repair. You get the price before any work starts, and every repair is backed by a 180-day parts and labor warranty.",
        ],
        links: [
          { href: "/contact", label: "Book a dishwasher repair visit" },
        ],
      },
    ],
    faqs: [
      {
        id: "still-dirty-after-cycle",
        question: "Why are my dishes still dirty after a full cycle?",
        answer:
          "Clogged spray arm holes or a dirty filter are the most common causes — both restrict water circulation inside the tub. Cleaning both usually solves the problem within minutes.",
      },
      {
        id: "white-film",
        question: "Why does my dishwasher leave a white film on dishes?",
        answer:
          "A white film is usually hard-water mineral buildup or water that isn't rinsing away cleanly. Using a rinse aid and confirming your water heater is set to at least 120°F both help.",
      },
      {
        id: "filter-cleaning-frequency",
        question: "How often should I clean my dishwasher filter?",
        answer:
          "About once a month for most households, or every two weeks if you run the dishwasher daily. A clogged filter recirculates dirty water back onto your dishes.",
      },
      {
        id: "not-rinsing",
        question: "Why is my dishwasher not rinsing?",
        answer:
          "Usually the water isn't circulating well, so dirty wash water and detergent stay on the dishes: blocked spray arms, a clogged filter, or a low fill from the inlet valve or a half-closed supply valve. If detergent is left in the cup, the dispenser isn't opening.",
      },
      {
        id: "top-rack-dirty",
        question: "Why is the top rack not getting clean?",
        answer:
          "The upper spray arm or the tube that feeds it is blocked, or something tall on the bottom rack is stopping the lower arm from reaching up. Clear the arm's holes, check the feed tube and turn each arm by hand after loading.",
      },
      {
        id: "pre-rinse",
        question: "Should I rinse dishes before putting them in the dishwasher?",
        answer:
          "No, just scrape off large food. Dishwashers with a soil sensor are designed for scraped, unrinsed dishes, and fully rinsed loads can make the sensor choose a lighter cycle.",
      },
    ],
  },
  {
    id: "6",
    title: "When to Repair vs. Replace Your Home Appliance",
    slug: "repair-vs-replace-appliance",
    date: "22.02.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/repair-vs-replace-appliance.webp",
    category: "Expert Advice",
    metaTitle: "Appliance Repair vs. Replace: When Fixing It Is Worth It",
    metaDescription:
      "Repair or replace? Weigh the 50% rule, the appliance's age and its repair history. Which repairs are worth it, which aren't, and what replacing really costs.",
    excerpt:
      "The 50% rule is a useful starting point, but age, repair history and the part that failed matter too. Here's how our technicians think through repair vs. replace.",
    content: [
      {
        paragraphs: [
          "Repair an appliance when the fix costs less than half the price of a comparable new one and the machine still has years left. Replace it when the repair costs more than that, when it's near the end of its expected life, or when it keeps breaking. Whether it's better to repair or replace an appliance usually comes down to those three things: cost, age and history.",
          "One of the most common questions our technicians hear is: \"Should I repair this or just buy a new one?\" There's no single answer, but there are a few simple guidelines that help.",
        ],
      },
      {
        heading: "The 50% Rule",
        paragraphs: [
          "If the repair cost is more than 50% of the price of a new comparable appliance, replacement usually makes more financial sense — especially if the appliance is already near the end of its expected lifespan.",
          "Consumer Reports gives the same advice, and the rule cuts both ways. The more an appliance cost to begin with, the more often a repair is the better deal. A built-in Sub-Zero or a Wolf range is usually worth fixing even when the bill is large, while a basic top-freezer refrigerator can tip toward replacement on a mid-cost repair.",
        ],
        links: [
          { href: "/brands/sub-zero", label: "Sub-Zero and Wolf repair" },
        ],
      },
      {
        heading: "Consider the Appliance's Age",
        paragraphs: [
          "The National Association of Home Builders puts average lifespans at about 13 years for refrigerators and dryers, 9 years for dishwashers, 15 years for a gas range and 13 for an electric one. Washers vary the most, roughly 5 to 13 years depending on the design and how hard they're used. If your appliance is within 2–3 years of end-of-life, even a mid-cost repair may not be worth it.",
          "Age is a guide, not a verdict. A 12-year-old refrigerator that only needs a start relay is still worth fixing. The same refrigerator with a failed compressor usually isn't.",
        ],
      },
      {
        heading: "Repairs That Are Almost Always Worth It",
        paragraphs: [
          "These parts wear out on a schedule, cost a fraction of a new machine, and replacing them leaves the rest of the appliance as it was:",
        ],
        list: [
          "A dryer thermal fuse, thermal cutoff or heating element",
          "A washer drain pump, or a pump filter that only needs clearing",
          "A refrigerator start relay, condenser fan or evaporator fan",
          "Door gaskets on refrigerators and dishwashers",
          "A gas oven bake igniter",
          "A dishwasher drain pump or a clogged filter",
        ],
        links: [
          { href: "/blog/dryer-not-heating", label: "Dryer not heating? 10 causes to check" },
          { href: "/blog/refrigerator-not-cooling", label: "Refrigerator not cooling? 10 causes" },
          { href: "/blog/washing-machine-wont-drain", label: "Washing machine won't drain? 7 fixes" },
        ],
      },
      {
        heading: "Repairs That Usually Tip It Toward Replacing",
        paragraphs: [
          "These are the repairs where the bill gets close to the price of a new machine, or where the rest of an older appliance is likely to follow:",
        ],
        list: [
          "A failed compressor or a refrigerant leak on an older standard refrigerator",
          "Worn tub bearings on a front-load washer, which means taking the tub apart",
          "A cracked tub, or rust that has eaten through the cabinet",
          "A main control board on an older machine whose other parts are aging too",
        ],
        note: "None of these is automatic. On a high-end or built-in appliance, a compressor or a control board can still cost less than replacing the unit and refitting the cabinetry around it.",
      },
      {
        heading: "Think About Repair History",
        paragraphs: [
          "An appliance that has needed multiple repairs in the past two years is signaling that other components are also wearing out. One more repair may just delay the next one by a few months.",
        ],
      },
      {
        heading: "Energy Efficiency Matters",
        paragraphs: [
          "Older appliances use more energy than new ENERGY STAR models, refrigerators and washers most of all. ENERGY STAR estimates that an old refrigerator uses about 20% more energy than a certified one, and that replacing it saves about $150 over the new model's 12-year life. For a standard washer more than 10 years old, it puts the running cost at about $185 a year, against less than $80 for a new certified washer.",
          "That's real money, but it rarely pays for a new appliance by itself. Treat it as the tiebreaker when the repair is borderline.",
        ],
      },
      {
        heading: "What Replacing Really Costs",
        paragraphs: [
          "The price on the tag is only part of it. Delivery and installation, hauling the old machine away, a new water line, gas connector or vent, and on built-ins, cabinetry that has to fit the new unit all add up. With a dead refrigerator there's also the food that spoils while you wait for delivery.",
        ],
      },
      {
        heading: "How We Help You Decide",
        paragraphs: [
          "The diagnostic is $89, and it comes off the bill if you go ahead with the repair. The technician tells you what failed, what the repair costs and whether it's worth doing on a machine of that age, all before any work starts. Every repair we complete is covered for 180 days, parts and labor.",
          "When in doubt, our technicians will give you an honest assessment. We'll tell you when repair makes sense — and when it doesn't.",
        ],
        links: [
          { href: "/services", label: "Appliance repair services" },
          { href: "/contact", label: "Book a diagnostic" },
        ],
      },
    ],
    faqs: [
      {
        id: "fifty-percent-rule",
        question: "What is the 50% rule for appliance repair?",
        answer:
          "If the repair cost is more than 50% of the price of a comparable new appliance, replacement usually makes more financial sense — especially if the unit is already near the end of its expected lifespan.",
      },
      {
        id: "worth-repairing",
        question: "How do I know if my appliance is worth repairing?",
        answer:
          "Weigh three things: the repair cost against the 50% rule, the appliance's age relative to its typical lifespan, and how many repairs it's needed recently. Our technician will give you an honest recommendation based on all three.",
      },
      {
        id: "older-appliance-repair",
        question: "Does it make sense to repair an older appliance?",
        answer:
          "Often, yes — a newer unit with a common, low-cost fault is almost always worth repairing. It's when an older appliance needs a major component, or has already needed multiple repairs, that replacement usually makes more sense.",
      },
      {
        id: "which-worth-repairing",
        question: "Which appliances are worth repairing instead of replacing?",
        answer:
          "Ones with years left and a common, inexpensive fault: a dryer that needs a thermal fuse or element, a washer with a bad drain pump, a refrigerator with a failed start relay or fan. High-end and built-in appliances such as Sub-Zero, Wolf and Viking are usually worth repairing even for bigger faults, because replacing them costs so much more.",
      },
      {
        id: "ten-year-old",
        question: "Is it worth fixing a 10-year-old appliance?",
        answer:
          "It depends on the appliance and the part. A 10-year-old dryer or refrigerator still has a few years of expected life, so a small repair makes sense. A 10-year-old dishwasher is already past the typical 9 years, so anything beyond a minor fix is harder to justify.",
      },
      {
        id: "bad-compressor",
        question: "Should I replace a refrigerator with a bad compressor?",
        answer:
          "On an older standard refrigerator, usually yes, because sealed-system work costs close to what a new fridge does. On a built-in or a fairly new refrigerator, replacing the compressor is often still the better deal, so get the diagnosis and the price before deciding.",
      },
    ],
  },
  {
    id: "7",
    title: "How to Clean Your Refrigerator Coils and Why It Matters",
    slug: "clean-refrigerator-coils",
    date: "01.03.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/clean-refrigerator-coils.webp",
    category: "Maintenance Tips",
    metaTitle: "How to Clean Refrigerator Condenser Coils, and How Often",
    metaDescription:
      "Where your refrigerator's condenser coils are, how to clean them in about 15 minutes, and how often to do it according to Whirlpool and Sub-Zero.",
    excerpt:
      "Dirty condenser coils make the compressor work harder. Here's where they are, how to clean them, and how often the manufacturers actually say to do it.",
    relatedServiceId: "refrigerator-repair",
    content: [
      {
        paragraphs: [
          "How often you need to clean refrigerator coils depends on the refrigerator and the house. Whirlpool says most of its refrigerators don't need routine coil cleaning in a normal home, but homes with pets, a lot of dust or heavy kitchen traffic should check and clean them every 3 to 6 months. Sub-Zero recommends cleaning the condenser every 3 to 6 months on its built-ins. When it's needed, the job takes about 15 minutes with a coil brush and a vacuum.",
          "Condenser coils release heat from the refrigerant as it cycles through your fridge. When they're covered in dust and pet hair, heat can't dissipate — and the compressor has to work much harder to keep your food cold.",
        ],
      },
      {
        heading: "Where Are the Coils?",
        paragraphs: [
          "On most modern refrigerators, the coils are behind a grille at the bottom front of the unit. On older models, they're often coiled tubes on the back. Refer to your owner's manual if you're unsure.",
          "Built-in refrigerators such as Sub-Zero usually have the condenser at the top, behind the grille above the doors. On some models the condenser is closed in and meant to be cleaned only by a service technician, which the manual will say.",
        ],
      },
      {
        heading: "How to Clean Them",
        paragraphs: [
          "Unplug the refrigerator. Remove the front grille (it usually snaps off). Use a coil-cleaning brush or a vacuum with a brush attachment to gently remove dust buildup. Plug the fridge back in.",
          "Clean the grille itself and the open area behind it too, not just the face of the coil. The whole process takes about 15 minutes. With pets or a dusty house, look at the coils every few months; otherwise follow what your manual recommends.",
        ],
      },
      {
        heading: "Signs the Coils Need Attention",
        paragraphs: [
          "Dirty coils show up as a refrigerator that runs almost constantly, sides or a floor area that feel unusually warm, a fresh-food section that creeps above 40°F, or a fan at the bottom that sounds louder than it used to. If cleaning doesn't change any of that, the condenser fan may have stopped instead.",
        ],
        links: [
          { href: "/blog/refrigerator-not-cooling", label: "Refrigerator not cooling? Causes 4 and 5" },
        ],
      },
      {
        heading: "What Happens If You Don't",
        paragraphs: [
          "Dirty coils force the compressor to run longer and hotter. Over time this leads to compressor overheating, premature failure, and a repair bill that can run into hundreds of dollars — all preventable with a brush and 15 minutes.",
        ],
      },
      {
        heading: "Need More Than a Cleaning?",
        paragraphs: [
          "If cleaning the coils doesn't solve a cooling problem, the issue is likely something else inside the fridge. Margus Appliance provides same-day refrigerator repair across Cleveland and Parma, OH, with certified technicians who diagnose the real cause.",
          "Our diagnostic fee is $89, waived when you move forward with the repair, and every repair is backed by a 180-day parts and labor warranty.",
        ],
        links: [
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
        ],
      },
    ],
    faqs: [
      {
        id: "coil-cleaning-frequency",
        question: "How often should I clean my refrigerator's condenser coils?",
        answer:
          "It depends on the model and the house. Whirlpool says routine cleaning usually isn't needed in a normal home, but homes with pets, dust or heavy kitchen traffic should clean every 3 to 6 months. Sub-Zero recommends every 3 to 6 months for its built-ins. Your owner's manual has the figure for your model.",
      },
      {
        id: "where-are-coils",
        question: "Where are the condenser coils on a refrigerator?",
        answer:
          "On most modern refrigerators, they're behind a grille at the bottom front of the unit. On some older models, they're coiled tubes mounted on the back instead.",
      },
      {
        id: "dirty-coils-symptoms",
        question: "What happens if I never clean my refrigerator's coils?",
        answer:
          "The compressor has to run longer and hotter to compensate, which leads to higher energy bills and, over time, premature compressor failure — one of the most expensive refrigerator repairs.",
      },
      {
        id: "coils-stop-cooling",
        question: "Can dirty coils make a refrigerator stop cooling?",
        answer:
          "Badly clogged coils can. With heat trapped at the condenser, the compressor runs nonstop and the fresh-food section drifts warm. Clean them first; if the refrigerator is still warm a day later, the condenser fan, a start relay or the sealed system is the next suspect.",
      },
    ],
  },
  {
    id: "8",
    title: "Why Is My Washing Machine Making a Loud Banging Noise?",
    slug: "washing-machine-banging-noise",
    date: "05.03.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/washing-machine-banging-noise.webp",
    category: "Washer Repair",
    metaTitle: "Washing Machine Banging Noise on Spin? 8 Causes to Check",
    metaDescription:
      "Washer banging or knocking on spin? Check the load, the feet and the shipping bolts first, then the shocks, suspension, counterweight and drum support.",
    excerpt:
      "A banging washer is usually off balance. When it isn't, the sound tells you which part has worn or worked loose. Here are the eight causes, in the order worth checking.",
    relatedServiceId: "washer-repair",
    content: [
      {
        paragraphs: [
          "A washing machine that bangs during the spin cycle is usually off balance: a heavy item has bunched on one side of the drum, the machine isn't level, or on a new front-loader the shipping bolts are still in. If it keeps banging with a balanced load and steady feet, something that holds the tub in place has worn or worked loose, such as the shock absorbers, the suspension rods, a counterweight or the drum support.",
          "A washing machine that bangs, thumps, or walks across the floor during the spin cycle is one of the most alarming appliance problems homeowners encounter. In most cases, the fix is straightforward.",
        ],
      },
      {
        heading: "What the Sound Tells You",
        paragraphs: [
          "Listen to when the noise starts and what it sounds like. That narrows it down before you move the machine:",
        ],
        list: [
          "Thumping that builds as the spin speeds up and stops once you rearrange the clothes: an unbalanced load",
          "The whole washer rocking or creeping across the floor: feet that aren't level, or a floor that flexes",
          "Violent shaking from the very first spin of a new front-loader: shipping bolts left in",
          "A metal clank or rattle that comes and goes: something loose between the drum and the tub",
          "Knocking on every spin, even with a small load: worn shocks or suspension, or a loose counterweight",
          "A rumble or roar that gets louder with speed: worn drum bearings",
        ],
      },
      {
        heading: "1. Unbalanced Load",
        paragraphs: [
          "The most common cause by far. A single heavy item — like a bath towel or jeans — can bunch up on one side of the drum and throw the machine off balance. Stop the cycle, redistribute the load evenly, and restart.",
          "Comforters, bath mats and a mix of heavy and light pieces that wind around each other cause most of it. A front-loader tries to sort it out on its own by tumbling the load back and forth before it spins. When that fails, it slows down or stops, and many models show an unbalance code such as UE on an LG or Ub on a Samsung.",
        ],
      },
      {
        heading: "2. Unlevel Machine",
        paragraphs: [
          "If all four feet aren't firmly on the floor, the washer will rock during agitation. Adjust the leveling feet and confirm stability by pressing on each corner — the machine shouldn't rock at all.",
          "Once it's level, tighten the lock nuts on the feet so they can't creep. A washer on a wooden floor shakes more than one on concrete, and so does one on a pedestal or stacking kit that isn't bolted to it properly.",
        ],
      },
      {
        heading: "3. Shipping Bolts Still In (New Front-Loaders)",
        paragraphs: [
          "Front-loaders leave the factory with bolts through the back panel, usually four, that lock the tub so it can't move in transit. If they aren't taken out during installation, the tub can't float on its suspension, and the washer shakes and bangs hard from its first spin. LG warns that running it this way can damage the washer permanently.",
          "Look at the back of the machine for bolt heads with plastic spacers. Remove them with the wrench that came with the washer, cap the holes and keep the bolts for any future move. Top-loaders don't use them.",
        ],
      },
      {
        heading: "4. Something Loose in the Drum",
        paragraphs: [
          "Coins, keys, buttons and bra underwires can slip between the drum and the outer tub, where they clank or rattle with every turn. Check pockets before a wash. On a front-loader, a lot of it ends up in the drain pump filter behind the small panel at the bottom front, so look there first.",
        ],
      },
      {
        heading: "5. Damaged Shock Absorbers or Suspension Rods",
        paragraphs: [
          "Front-load washers use shock absorbers; top-loaders use suspension rods. When these wear out, the drum has too much movement during the spin cycle, causing banging against the cabinet.",
          "The damage doesn't stay with the suspension. On a washer in Cleveland Heights, worn shocks let the tub swing hard enough to pull a hose off the outer tub, and the first sign was a leak, not the noise.",
        ],
        links: [
          { href: "/jobs/washer-repair-cleveland-heights", label: "The Cleveland Heights washer leak" },
          { href: "/services/washer-repair", label: "Washer repair" },
        ],
      },
      {
        heading: "6. A Loose Counterweight",
        paragraphs: [
          "Front-loaders carry heavy concrete weights bolted to the outer tub to steady it at high speed, and some top-loaders have one too. When a bolt works loose, the weight knocks against the tub on every spin. Tightening it is quick once the panel is off; a cracked weight has to be replaced.",
        ],
      },
      {
        heading: "7. A Cracked Drum Support",
        paragraphs: [
          "On a front-loader the drum hangs from an aluminum bracket at the back, usually called the spider arm. Years of water and detergent residue can corrode it until an arm cracks. Then the drum wobbles and slams the tub, and it gets worse quickly. Like bearings, it's a tub-apart repair, so on an older machine weigh it against replacing.",
        ],
        links: [
          { href: "/blog/repair-vs-replace-appliance", label: "When to repair and when to replace" },
        ],
      },
      {
        heading: "8. Worn Drum Bearings",
        paragraphs: [
          "A deep rumbling or grinding noise — especially one that gets worse over time — usually means the drum bearings are worn. This is a more serious repair but very much worth doing if the machine is otherwise in good condition.",
          "On a front-loader the bearings sit at the back of the outer tub, and they often fail after the seal in front of them starts letting water through. On an older machine, this is where replacing often wins.",
        ],
      },
      {
        heading: "When to Stop Using It",
        paragraphs: [
          "Stop the washer if the tub hits the cabinet hard enough to move the machine, if there's water on the floor, or if a loud new knock starts with a small, balanced load. Every spin with a loose tub works on the hoses, the door seal and the electronics.",
          "If the noise persists after balancing the load and leveling the machine, call a technician. Bearing and suspension repairs done early prevent the vibration from causing additional damage.",
        ],
        links: [
          { href: "/contact", label: "Book a washer repair visit" },
        ],
      },
    ],
    faqs: [
      {
        id: "why-bang-spin",
        question: "Why does my washing machine bang during the spin cycle?",
        answer:
          "The most common cause is an unbalanced load — a single heavy item bunched on one side of the drum. If redistributing the load and leveling the machine doesn't help, worn bearings or shock absorbers are the likely cause.",
      },
      {
        id: "washer-walking",
        question: "Why is my washer walking across the floor?",
        answer:
          "This usually means the machine isn't level, or the load is badly unbalanced during spin. Adjust the leveling feet so all four sit firmly on the floor, and redistribute heavy items evenly in the drum.",
      },
      {
        id: "banging-washer-safe",
        question: "Is it safe to keep using a washer that bangs loudly?",
        answer:
          "For a few cycles while you troubleshoot, yes. But ongoing banging accelerates wear on the drum bearings and suspension, so it's worth addressing before it turns into a bigger repair.",
      },
      {
        id: "knocks-only-on-spin",
        question: "Why does my washer knock only when it spins?",
        answer:
          "Spin is when the drum turns fastest, so anything loose shows up then: a counterweight bolt, worn shocks or suspension rods, a cracked drum support, or an object trapped between the drum and the tub. If it knocks on spin even when empty, the cause is mechanical rather than the load.",
      },
      {
        id: "new-washer-shakes",
        question: "Why does my new washer shake so much?",
        answer:
          "On a new front-loader, check the back for shipping bolts first; leaving them in makes the tub shake hard and can damage the machine. After that, check that it's level, that the lock nuts on the feet are tight, and that any pedestal is secured.",
      },
      {
        id: "diy-banging",
        question: "Can I fix a banging washer myself?",
        answer:
          "Often, yes. Rebalancing the load, leveling the feet, removing shipping bolts and clearing out coins are all owner jobs. Shocks and suspension rods are replaceable on many models with basic tools. Drum bearings and a cracked drum support mean taking the tub apart, which is technician work.",
      },
    ],
  },
  {
    id: "9",
    title: "Freezer Frost Buildup: Causes and How to Fix It",
    slug: "freezer-frost-buildup",
    date: "10.03.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/freezer-frost-buildup.webp",
    category: "Freezer Repair",
    metaTitle: "Freezer Frost Buildup: Causes and How to Fix It",
    metaDescription:
      "Thick frost in the freezer? Where it forms tells you why: a door seal, the defrost system or a clogged drain. Plus when to defrost a chest freezer.",
    excerpt:
      "Excessive frost in a frost-free freezer points to the door seal or the defrost system. Here's how to tell which, and what's normal on a chest freezer.",
    relatedServiceId: "freezer-repair",
    content: [
      {
        paragraphs: [
          "Thick frost in a frost-free freezer means one of two things: warm, humid air is getting in, or the defrost system has stopped melting the frost off. Check the door seal and how the door closes first. If the frost is mostly on the back wall, over the vent panel, the defrost heater, its thermostat or the control that runs them is the likely fault. Manual-defrost chest and upright freezers are different: they're meant to build frost, and you clear it yourself.",
          "A thin layer of frost in the freezer is normal. A thick buildup of ice — one you have to chip away every few weeks — is a sign something is wrong with the defrost system.",
        ],
      },
      {
        heading: "Where the Frost Is Tells You Why",
        paragraphs: [
          "Look at where the frost is collecting before you start pulling food out:",
        ],
        list: [
          "Around the door opening and along the front edges: a door seal that isn't sealing, or a door that doesn't close all the way",
          "On the back wall or over the vent cover, often with the refrigerator side warming up: the defrost system",
          "Inside food packages: air trapped in the packaging, or warm food put in before it cooled",
          "A sheet of ice on the freezer floor: a clogged defrost drain",
        ],
        links: [
          { href: "/blog/refrigerator-leak-find-source", label: "Ice on the freezer floor? Tracing the water" },
          { href: "/blog/refrigerator-not-cooling", label: "Refrigerator warm and freezer frosted? Cause 7" },
        ],
      },
      {
        heading: "Why Frost Builds Up",
        paragraphs: [
          "Modern frost-free freezers use a defrost heater that cycles on several times per day to melt any accumulated frost. When the heater, defrost timer, or defrost thermostat fails, frost accumulates uncontrolled.",
        ],
      },
      {
        heading: "Check the Door Seal First",
        paragraphs: [
          "Before assuming the defrost system is faulty, inspect the door gasket for cracks, tears, or areas that don't make full contact. Warm, humid air leaking into the freezer will produce frost quickly — and a new gasket is a simple, inexpensive fix.",
          "A quick test: close the door on a dollar bill, half in and half out, and pull it. If it slides out with no drag, that part of the seal isn't holding. Also check that nothing in the door bins, or an overfilled basket, is stopping the door from closing fully.",
        ],
      },
      {
        heading: "Testing the Defrost Heater",
        paragraphs: [
          "Defrosting the freezer manually (unplugging it for 24–48 hours) will temporarily clear the frost. If it builds back up within a week or two, the defrost heater or thermostat has likely failed and needs to be replaced by a technician.",
        ],
      },
      {
        heading: "Chest and Manual-Defrost Freezers",
        paragraphs: [
          "A chest freezer or a manual-defrost upright has no defrost heater, so frost is expected. GE's guidance for manual-defrost models is to defrost once the frost is a quarter to half an inch thick, and not to let one go more than six months without a full defrost. Thick frost makes the freezer work harder and takes up space.",
          "Move the food into coolers, unplug the freezer, open the drain plug if it has one, and let the frost melt with the lid or door open. Don't chip at it with a knife or anything sharp, because a puncture in the cooling line ends the freezer.",
        ],
      },
      {
        heading: "Same-Day Freezer Repair in Cleveland & Parma",
        paragraphs: [
          "If the frost keeps coming back after checking the door seal and manually defrosting, Margus Appliance can pinpoint the exact cause — from a failed defrost heater to a bad thermostat — and fix it the same day.",
          "Our diagnostic fee is $89, waived when you move forward with the repair, and every repair is backed by a 180-day parts and labor warranty.",
        ],
        links: [
          { href: "/services/freezer-repair", label: "Freezer repair" },
        ],
      },
    ],
    faqs: [
      {
        id: "frost-normal",
        question: "Is some frost in the freezer normal?",
        answer:
          "A thin layer is normal. A thick buildup you have to chip away every few weeks means the defrost system — or the door seal — isn't doing its job and should be checked.",
      },
      {
        id: "freezer-keeps-icing",
        question: "Why does my freezer keep icing up?",
        answer:
          "The most common causes are a failed defrost heater, timer, or thermostat, or a door gasket that's letting in warm, humid air. Checking the door seal first is quick and often solves the problem.",
      },
      {
        id: "door-seal-frost",
        question: "Can a bad door seal cause frost buildup?",
        answer:
          "Yes. A gasket with cracks, tears, or gaps lets humid air into the freezer, which turns to frost quickly. Replacing a worn gasket is inexpensive and often the fix.",
      },
      {
        id: "chest-freezer-defrost",
        question: "How often should I defrost a chest freezer?",
        answer:
          "When the frost reaches about a quarter to half an inch, and at least every six months on a manual-defrost model, following GE's guidance. In a humid basement or with frequent opening, that comes around sooner.",
      },
      {
        id: "frost-back-wall",
        question: "Why is the frost only on the back wall of my freezer?",
        answer:
          "On a frost-free freezer, frost on the back wall or over the vent panel points to the defrost system. The evaporator coil sits behind that panel, and when the defrost heater or its thermostat fails, the frost grows out from there and eventually blocks the airflow.",
      },
    ],
  },
  {
    id: "10",
    title: "Oven Not Heating Evenly? Here's What Our Technicians Look For",
    slug: "oven-not-heating-evenly",
    date: "15.03.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/oven-not-heating-evenly.webp",
    category: "Oven Repair",
    metaTitle: "Oven Not Heating Evenly? Causes and How to Fix It",
    metaDescription:
      "Burnt edges, a raw middle or one side darker? Check preheat, pan spacing and rack position first, then the element, sensor, igniter, door gasket and fan.",
    excerpt:
      "Uneven baking usually starts with how the oven is loaded. When it doesn't, the element, the sensor, a gas igniter, the door gasket or the convection fan is the next place to look.",
    relatedServiceId: "oven-repair",
    content: [
      {
        paragraphs: [
          "An oven that bakes unevenly often isn't broken. The pans are too close together or to the walls, the oven wasn't fully preheated, dark pans are over-browning the bottoms, or foil on the oven floor is blocking the airflow. Once those are ruled out, the cause is in the oven: a bake element that has partly failed, a temperature sensor that has drifted or moved, a weak bake igniter on a gas oven, a worn door gasket, or on convection models a fan that has stopped.",
          "If your baked goods consistently come out with burnt edges and a raw center, or one side of the oven cooks faster than the other, the oven isn't maintaining even temperature distribution.",
        ],
      },
      {
        heading: "Uneven Heat or the Wrong Temperature?",
        paragraphs: [
          "Two different problems look alike. Uneven heat means one part of the oven cooks differently: the back browns first, one side is darker, or the bottoms burn while the tops stay pale. A wrong temperature means everything comes out over- or undercooked by about the same amount.",
          "Some swing is normal. GE notes that an oven cycles roughly 30°F above and below the set temperature, and many models let you adjust the setting by up to 35°F in either direction from the control panel, which your owner's manual explains. An oven thermometer gives a rough check, but read it over several minutes rather than once, because a single reading can catch the oven at the top or bottom of a cycle.",
        ],
      },
      {
        heading: "Check These Before Calling a Technician",
        paragraphs: [
          "Most uneven baking comes from how the oven is loaded and used. Run through these first:",
        ],
        list: [
          "Preheat until the oven signals it's ready. Putting food in early leaves too much heat coming from the top element, which over-browns the tops.",
          "Leave about 2 inches between pans and the oven walls, and don't let pans touch each other.",
          "Bake on the center rack where you can. With two racks, spread them out so air can move between them.",
          "Dark or nonstick pans absorb more heat. Lower the temperature 25°F or switch to a shiny pan.",
          "Keep the door shut and check through the window with the oven light on.",
          "Make sure the range is level. In an oven that isn't level, batter runs to one side and bakes thick there.",
        ],
      },
      {
        heading: "Failing Bake or Broil Element",
        paragraphs: [
          "In electric ovens, a partially failed heating element will heat unevenly. Look for visible damage: blistering, cracks, or dark spots on the element surface. A failed section will look different from the rest.",
          "Many newer ovens hide the bake element under the floor, so you can't see it. A slow decline is a clue: on a Viking oven in Westlake, the element had been taking longer to preheat for weeks before it stopped heating, and it turned out to be burned and cracked.",
        ],
        links: [
          { href: "/jobs/oven-repair-westlake", label: "The Westlake Viking oven repair" },
        ],
      },
      {
        heading: "Faulty Temperature Sensor",
        paragraphs: [
          "The temperature sensor (or thermostat) tells the oven when to cycle the heating elements on and off. A failing sensor can cause the oven to run too hot, too cool, or inconsistently across different zones.",
          "Position matters too. The sensor is the thin probe on the back wall of the oven, and if it's been bent toward the wall or knocked out of place, it reads the wrong temperature. Whirlpool says it should stand at a right angle to the wall; once the oven is cold, you can check it and gently straighten it.",
        ],
      },
      {
        heading: "A Weak Bake Igniter (Gas Ovens)",
        paragraphs: [
          "A gas oven's bake igniter has to get hot enough to open the gas valve. As it ages it still glows, but it takes longer to do it, so the burner lights late, the oven is slow to preheat, and the temperature sags between cycles. Food on the lower rack can come out underdone while the top looks fine.",
        ],
        links: [
          { href: "/jobs/oven-repair-lakewood", label: "A Lakewood gas oven that stopped heating" },
          { href: "/services/oven-repair", label: "Oven repair" },
        ],
      },
      {
        heading: "A Worn Door Gasket or a Crooked Door",
        paragraphs: [
          "If heat leaks around the door, the front of the oven runs cooler than the back. Look for a gasket that's flattened, torn or pulled loose, and for a door that doesn't sit square. GE points out that a removable door can end up out of position after installation, so check that it closes evenly on both sides.",
        ],
      },
      {
        heading: "A Convection Fan That Has Stopped",
        paragraphs: [
          "If baking is even on regular Bake but uneven on a convection setting, the fan at the back of the oven may not be turning. Many ovens also lower the set temperature by 25°F on their own in convection mode, so don't mistake that for a fault.",
        ],
      },
      {
        heading: "Poor Airflow or Blocked Vents",
        paragraphs: [
          "Lining the oven bottom with foil — a common practice — blocks the oven's internal airflow and causes hot and cold spots. Remove any foil and use the oven rack positions recommended in your manual.",
          "If the issue persists after checking airflow, a technician can test the heating elements and temperature sensor with a multimeter and replace whichever component is out of spec.",
        ],
      },
      {
        heading: "Same-Day Oven Repair in Cleveland & Parma",
        paragraphs: [
          "If your oven is still baking unevenly after checking for foil and obvious damage, Margus Appliance can test the heating elements, sensor, and control board to find the exact cause.",
          "Our diagnostic fee is $89, waived when you move forward with the repair, and every repair is backed by a 180-day parts and labor warranty.",
        ],
        links: [
          { href: "/contact", label: "Book an oven repair visit" },
        ],
      },
    ],
    faqs: [
      {
        id: "why-cooks-unevenly",
        question: "Why does my oven cook unevenly?",
        answer:
          "The most common causes are a partially failed bake or broil element, a faulty temperature sensor, or blocked airflow inside the oven cavity. A technician can test each with a multimeter to find the exact fault.",
      },
      {
        id: "foil-uneven-baking",
        question: "Does lining the oven with foil cause uneven baking?",
        answer:
          "Yes. Foil on the oven floor blocks internal airflow and creates hot and cold spots. Use the rack positions recommended in your owner's manual instead.",
      },
      {
        id: "bad-heating-element",
        question: "How do I know if my oven's heating element is bad?",
        answer:
          "Look for visible blistering, cracks, or dark spots on the element's surface — a failed section usually looks noticeably different from the rest. A technician can confirm with a continuity test.",
      },
      {
        id: "raw-middle",
        question: "Why does my oven not cook in the middle?",
        answer:
          "A raw middle with dark edges usually means the heat is reaching the outside too fast: the oven runs hot, the pan is dark, or the pan is smaller and deeper than the recipe expects. Check the temperature over a few cycles, try a shiny pan, and if the oven reads high, adjust it or have the sensor tested.",
      },
      {
        id: "heat-evenly",
        question: "How do I get my oven to heat evenly?",
        answer:
          "Preheat fully, bake on the center rack, leave about 2 inches around each pan, keep foil off the oven floor, and make sure the range is level. If one area still cooks faster, the element, sensor, igniter or door gasket is worth having checked.",
      },
      {
        id: "calibrate-oven",
        question: "Can I recalibrate my oven myself?",
        answer:
          "On many ovens, yes. The temperature can be offset by up to 35°F hotter or cooler from the control panel, and the owner's manual shows the button sequence. If it's off by more than that, or the offset doesn't hold, the sensor or control needs testing.",
      },
    ],
  },
  {
    id: "11",
    title: "Ice Maker Not Working? Check These Things First",
    slug: "ice-maker-not-working",
    date: "20.03.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/ice-maker-not-working.webp",
    category: "Ice Maker Repair",
    metaTitle: "Ice Maker Not Working? A Troubleshooting Guide, in Order",
    metaDescription:
      "Ice maker stopped working? Check the switch, freezer temperature, filter and water line first, then the fill tube, reset and cube count. When a part has failed.",
    excerpt:
      "Most no-ice calls come down to the switch, the freezer temperature, the filter or the water line. Here's the troubleshooting order we use, and what it means when a part has failed.",
    relatedServiceId: "ice-maker-repair-service",
    content: [
      {
        paragraphs: [
          "If your ice maker stopped working, check four things first: that it's switched on, that the freezer is at 0°F, that the water filter isn't clogged, and that the water line behind the refrigerator isn't kinked or shut off. Those four checks are where any refrigerator ice maker troubleshooting should start, and they cover most no-ice calls. If all four are fine, the next question is where the cycle stops: no water reaching the mold, water that freezes but never drops, or ice that drops but never reaches the dispenser.",
          "A refrigerator ice maker that stops producing ice is a surprisingly common repair call. Before scheduling a service visit, run through these checks — they solve the problem more often than you'd expect.",
        ],
      },
      {
        heading: "Just Installed? Give It a Day",
        paragraphs: [
          "A new refrigerator or a newly connected ice maker needs time. Whirlpool says to allow 24 hours for ice production to begin and about three days for full production, and to throw out the first three batches. If the ice maker is less than a day old, nothing is wrong yet.",
        ],
      },
      {
        heading: "Make Sure the Ice Maker Is Turned On",
        paragraphs: [
          "Some ice makers have a wire arm or a power switch that can accidentally get bumped to the off position. Confirm the arm is lowered (or the switch is on) before anything else.",
          "A full or jammed bin stops it too. Cubes that have frozen into a block can hold the arm up or fool the bin sensor into reading full, so empty the bin, break up any clumps and give it a few hours.",
        ],
      },
      {
        heading: "Check the Water Line and Filter",
        paragraphs: [
          "A kinked or frozen water supply line will stop ice production completely. Also check when you last replaced the water filter — a clogged filter restricts flow to the point where the ice maker can't fill its mold.",
          "GE recommends changing the filter every six months. On many Whirlpool models you can test it by removing the filter and dispensing water: if the flow jumps, the filter was the restriction. After fitting a new one, run a few glasses through to flush out air, which otherwise makes small or hollow cubes.",
          "Water pressure matters too. LG specifies 20 to 120 psi for models without a filter and 40 to 120 psi for models with one. The line itself often gets kinked when the refrigerator is pushed back after cleaning, so pull it out and look.",
        ],
      },
      {
        heading: "Freezer Temperature",
        paragraphs: [
          "Set the freezer to 0°F. Whirlpool recommends 0 to 5°F for the best ice production, and GE notes the ice maker has to reach about 16°F before it will start a cycle. Above roughly 10°F, most ice makers slow down or stop entirely. A nearly empty freezer also has a harder time holding temperature, so a few frozen items help.",
          "If the freezer won't get that cold no matter the setting, the problem isn't the ice maker.",
        ],
        links: [
          { href: "/blog/refrigerator-not-cooling", label: "Refrigerator or freezer not cooling? 10 causes" },
        ],
      },
      {
        heading: "A Frozen Fill Tube",
        paragraphs: [
          "If the water dispenser works but the ice maker gets no water, look at the small tube that feeds the mold from the back of the freezer. GE points out that the dispenser keeps working when only the ice maker's fill tube has frozen. A frozen tube can be thawed, but if it refreezes, the inlet valve may be dripping water into it between cycles, or the freezer may be running colder than it should.",
        ],
      },
      {
        heading: "Reset the Ice Maker",
        paragraphs: [
          "Many ice makers have a test or reset button — usually a small button on the side of the unit. Hold it for 3–5 seconds to initiate a test cycle. If the ice maker goes through the cycle but still doesn't produce ice, the inlet valve or ice maker assembly itself may need replacement.",
          "Others reset by switching the ice maker off and back on from the control panel. Your owner's manual shows which applies to your model.",
        ],
      },
      {
        heading: "Making Ice, Just Not Enough?",
        paragraphs: [
          "Whirlpool suggests a cube count: empty the bin, don't take any ice for 24 hours, then count. Its standard ice makers make 56 to 72 cubes a day. If yours lands in that range, it's working; it just can't keep up with how much you use.",
        ],
      },
      {
        heading: "When a Part Has Failed",
        paragraphs: [
          "Once the basics check out, the stage where the cycle stops points to the part:",
        ],
        list: [
          "No water reaches the mold, but the dispenser works: the fill tube or the ice maker's side of the water inlet valve",
          "No water to the ice maker or the dispenser: the inlet valve, the filter or the house supply",
          "Water freezes in the mold but never drops: the ice maker module, its motor or its temperature sensor",
          "Ice drops into the bin but won't come out of the door: the auger motor or a jammed bin",
        ],
        note: "A Whirlpool in Parma Heights dispensed water normally but made no ice. The freezer temperatures and the water supply both checked out, and the ice maker itself had failed, so it was the only part replaced.",
        links: [
          { href: "/jobs/refrigerator-repair-parma-heights", label: "The Parma Heights ice maker repair" },
          { href: "/services/ice-maker-repair-service", label: "Ice maker repair" },
          { href: "/brands/samsung", label: "Samsung ice makers that freeze up" },
        ],
      },
      {
        heading: "Same-Day Ice Maker Repair in Cleveland & Parma",
        paragraphs: [
          "If you've checked the power, water line, and freezer temperature and the ice maker still isn't working, Margus Appliance can diagnose the exact cause — from a failed inlet valve to a bad ice maker assembly — and fix it the same day.",
          "Our diagnostic fee is $89, waived when you move forward with the repair, and every repair is backed by a 180-day parts and labor warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "ice-maker-stopped-suddenly",
        question: "Why did my ice maker suddenly stop making ice?",
        answer:
          "Check first that the wire arm or power switch wasn't accidentally bumped off. After that, a kinked water line, a clogged filter, or a freezer that's too warm are the next most likely causes.",
      },
      {
        id: "freezer-temp-for-ice",
        question: "What temperature does a freezer need to be for the ice maker to work?",
        answer:
          "Set it to 0°F. Whirlpool recommends 0 to 5°F for the best ice production. Above roughly 10°F, most ice makers slow down or stop.",
      },
      {
        id: "reset-ice-maker",
        question: "How do I reset my ice maker?",
        answer:
          "Many units have a small test or reset button on the side — hold it for 3 to 5 seconds to start a test cycle. Others reset by switching the ice maker off and on at the control panel. If it completes a cycle but still doesn't make ice, the inlet valve or ice maker assembly likely needs replacing.",
      },
      {
        id: "new-ice-maker-time",
        question: "How long does a new ice maker take to make ice?",
        answer:
          "Allow 24 hours for the first ice and about three days for full production, according to Whirlpool. Throw out the first few batches, which can carry air and debris from the new water line.",
      },
      {
        id: "small-hollow-cubes",
        question: "Why is my ice maker making small or hollow cubes?",
        answer:
          "Not enough water is reaching the mold. The usual causes are a clogged water filter, low water pressure, a kinked line, or air left in the system after a filter change. Replace or bypass the filter, flush a few glasses through the dispenser and check the line behind the refrigerator.",
      },
      {
        id: "dispenser-works-no-ice",
        question: "Why does my water dispenser work but the ice maker doesn't?",
        answer:
          "The dispenser and the ice maker usually have separate fill paths, so one can work while the other doesn't. A frozen fill tube, an ice maker that's switched off or sees the bin as full, or a failed ice maker are the common causes.",
      },
    ],
  },
  {
    id: "12",
    title: "How to Prepare Your Appliances for Winter in Cleveland",
    slug: "prepare-appliances-for-winter",
    date: "25.03.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/prepare-appliances-for-winter.webp",
    category: "Maintenance Tips",
    metaTitle: "How to Prepare Your Appliances for Winter in Cleveland",
    metaDescription:
      "Cleveland winters are hard on appliances. Clean the dryer vent, protect garage fridges and washers from the cold, test door seals, and time the oven self-clean.",
    excerpt:
      "Cleveland winters put extra stress on home appliances. A little preparation before the cold sets in can prevent breakdowns when you need your appliances most.",
    content: [
      {
        paragraphs: [
          "To prepare your appliances for winter in Cleveland, clean the dryer vent and check the outside flap, keep an eye on any refrigerator or washer in an unheated garage or basement, replace old washer fill hoses, test the refrigerator and freezer door seals, and don't run an oven's self-clean right before a holiday. Each of those heads off a common cold-weather breakdown.",
          "Cleveland winters are hard on everything — including your home appliances. Cold garages and basements, heavier use, and homes closed up for the season all put extra load on them.",
        ],
      },
      {
        heading: "Clean Your Dryer Vent Before Heavy Use Season",
        paragraphs: [
          "Families dry more laundry in winter. A partially clogged vent that was manageable in summer becomes a fire hazard and a heating efficiency problem in winter. Have it cleaned before the season starts.",
          "The U.S. Fire Administration found that home dryer fires rise through fall and winter and peak in January, and that failure to clean was the leading factor behind them. Outside, make sure the vent flap opens and closes freely and isn't buried by snow, and that nothing has nested in it.",
        ],
        links: [
          { href: "/blog/dryer-not-heating", label: "Dryer running but not heating?" },
          { href: "/services/dryer-repair-service", label: "Dryer repair" },
        ],
      },
      {
        heading: "Refrigerators and Freezers in a Cold Garage",
        paragraphs: [
          "Many refrigerators are rated for rooms between about 55°F and 110°F. A garage that drops below that confuses a refrigerator that senses temperature in the fresh-food section: the cold air keeps the compressor from running, and the freezer side warms up. If a garage fridge stops freezing in January, the cold may be the cause, not a failed part.",
        ],
        links: [
          { href: "/blog/refrigerator-not-cooling", label: "A refrigerator in a cold garage (cause 9)" },
        ],
      },
      {
        heading: "Check Your Washer's Water Inlet Hoses",
        paragraphs: [
          "Rubber inlet hoses can crack in cold conditions — especially if the laundry area is in a basement or garage that gets cold. Replace rubber hoses with braided stainless steel hoses, which are far more durable and resistant to temperature changes.",
          "If the laundry area can drop below freezing, water left in the hoses, the inlet valve and the drain pump can freeze and split them. Keep the space above freezing, and shut off the supply valves behind the washer before a winter trip.",
        ],
      },
      {
        heading: "Inspect Refrigerator Door Seals",
        paragraphs: [
          "Gaskets stiffen and flatten with age. Run your finger around the door seal and check for gaps, stiffness, or areas that don't spring back when pressed. Replacing a worn gasket is inexpensive.",
          "Close the door on a dollar bill, half in and half out, and pull it out. If it slides out with no resistance, that part of the seal is letting cold air out and warm air in, which also shows up as frost in the freezer.",
        ],
        links: [
          { href: "/blog/freezer-frost-buildup", label: "Frost building up in the freezer?" },
        ],
      },
      {
        heading: "Before the Holidays: Go Easy on Self-Clean",
        paragraphs: [
          "Self-clean runs far hotter than baking, and that heat stresses the door lock, the wiring near the control and the temperature sensor. If you want a clean oven for Thanksgiving, run the cycle a few weeks ahead, not the night before. On a GE wall oven in Parma, the door stayed locked after self-clean and the lock circuit had to be opened up to release it.",
        ],
        links: [
          { href: "/jobs/oven-door-locked-after-self-clean-parma", label: "The Parma oven locked after self-clean" },
        ],
      },
      {
        heading: "Have a Problem Looked At Before It Gets Cold",
        paragraphs: [
          "The best time to discover a problem with your heating appliances — your dryer, your range — is before you need them most. If a dryer is taking longer to dry or an oven is slow to preheat, have it diagnosed in October or November rather than in the middle of January.",
          "Margus Appliance serves homeowners in Cleveland, Parma and 58 cities across Greater Cleveland. The diagnostic is $89, waived when you go ahead with the repair, and every repair carries a 180-day parts and labor warranty.",
        ],
        links: [
          { href: "/contact", label: "Book a visit before winter" },
        ],
      },
    ],
    faqs: [
      {
        id: "how-to-prepare-winter",
        question: "How do I prepare my appliances for winter?",
        answer:
          "Clean the dryer vent and check the outside flap, test refrigerator and freezer door seals, replace old washer inlet hoses, protect appliances in unheated spaces from freezing, and have a dryer or oven that's already acting up looked at before the cold sets in.",
      },
      {
        id: "cold-weather-washer-damage",
        question: "Can cold weather damage a washing machine?",
        answer:
          "Yes, especially if the laundry area is in an unheated basement or garage. Cold temperatures make rubber inlet hoses brittle and prone to cracking — braided stainless steel hoses hold up much better.",
      },
      {
        id: "clean-vent-before-winter",
        question: "Why should I clean my dryer vent before winter?",
        answer:
          "Families dry more laundry in winter, and a vent that was manageable in summer can become a fire hazard and an efficiency problem under heavier use. It's worth having it cleaned before the season starts.",
      },
      {
        id: "self-clean-before-holiday",
        question: "Is it safe to run oven self-clean before a holiday?",
        answer:
          "It's safer to run it a few weeks ahead. Self-clean runs much hotter than baking, and if a door lock or sensor fails during the cycle, the oven can be out of use until it's repaired.",
      },
      {
        id: "test-door-seal",
        question: "How do I check my refrigerator door seal?",
        answer:
          "Close the door on a dollar bill so half of it sticks out, then pull. If it slides out with no drag, that part of the seal isn't holding. Repeat around the door, and look for tears or flattened sections.",
      },
    ],
  },
  {
    id: "13",
    title: "Why Is My Refrigerator Not Cooling? 10 Causes and What to Do",
    slug: "refrigerator-not-cooling",
    date: "04.08.2026",
    updated: "2026-12-13",
    coverImage: "/images/blogs/refrigerator-not-cooling.webp",
    category: "Refrigerator Repair",
    metaTitle: "Refrigerator Not Cooling? 10 Causes & How to Fix Your Fridge",
    metaDescription:
      "Refrigerator not cooling? Check demo mode, the vents, door seals and coils first, then the fans, the defrost system and the start relay, step by step.",
    excerpt:
      "Most refrigerators that stop cooling have a fixable cause. Note which side is warm, then work through ten causes in order: settings and demo mode, vents, seals and coils you can check yourself, then the fans, defrost system, start relay and compressor.",
    relatedServiceId: "refrigerator-repair",
    content: [
      {
        paragraphs: [
          "When a refrigerator is running but not cooling, check the easy things first: the temperature setting and any demo or cooling-off mode, food blocking the air vents, the door seals, and the condenser coils. If those are fine, the cause is usually a fan that has stopped, frost blocking the airflow because the defrost system failed, or a bad start relay. A failed compressor is possible, but it's the cause to rule out last, after the cheaper parts.",
          "If you've opened the fridge and noticed the milk feels a little warm, or the freezer isn't keeping ice cream solid, it's easy to panic. The good news: a refrigerator that's stopped cooling doesn't always mean it's dead — often it's a smaller issue you can spot, and sometimes fix, with a quick check.",
          "Below are the ten most common reasons refrigerators lose their cooling power, plus how to tell whether you're looking at a simple fix or something that needs a professional set of hands.",
        ],
      },
      {
        heading: "Start With Which Side Is Warm",
        paragraphs: [
          "Put an appliance thermometer on a middle shelf and another in the freezer, and read them after a few hours. USDA's targets are 40°F or below in the refrigerator and 0°F or below in the freezer. Then match what you find:",
        ],
        list: [
          "Both sides warm, and you can't hear the compressor: check the settings and demo mode, then the start relay (causes 1 and 8).",
          "Both sides warm, with the compressor running: the heat isn't leaving the cabinet. Look at the coils and the condenser fan first, a sealed-system problem last (causes 4, 5 and 10).",
          "Freezer cold, refrigerator warm: almost always an airflow problem, meaning the evaporator fan or an iced-over evaporator coil (causes 6 and 7).",
          "Refrigerator cold, freezer warm: usually frost, a door that isn't closing, or a cold garage. On a Sub-Zero with separate compressors, the freezer side can fail on its own (causes 3, 9 and 10).",
          "Refrigerator cooling, but not enough to stay at 40°F: coils, door seals, overpacked shelves or a hot or cold room (causes 2 to 4 and 9).",
        ],
        links: [
          { href: "/blog/refrigerator-not-cooling-freezer-works", label: "Freezer cold, fridge warm? The detailed guide" },
        ],
      },
      {
        heading: "1. Thermostat or Temperature Control Set Incorrectly",
        paragraphs: [
          "Sometimes the refrigerator itself is working fine, but the temperature control has been bumped or set incorrectly — especially in households with kids, or after the unit was recently cleaned.",
          "Read the display too. A Samsung in Cooling Off mode shows OF OF or O FF, and an LG in display mode shows O F F. The lights and controls work normally, but nothing cools. The mode exists for store floors, so a refrigerator bought off the floor can arrive with it still on, and because the same button combination turns it on and off, it can also get switched on at home. Getting out of it is a button combination that varies by model; on many LG models it's Refrigerator and Ice Plus held together for about five seconds with the door open. Samsung notes that no service call is needed.",
          "A refrigerator that was just installed or unplugged can also take up to 24 hours to reach temperature, so judge it after a full day.",
        ],
        list: [
          "Confirm the fridge compartment is set between 35–38°F",
          "Confirm the freezer is set to 0°F",
          "Wait 24 hours after any adjustment before checking again — temperature changes aren't instant",
          "Make sure the control hasn't been accidentally switched to a vacation or off setting",
          "Check the display for OF OF, O FF or O F F, the demo-mode codes",
        ],
        links: [
          { href: "/brands/samsung", label: "Samsung refrigerator repair" },
          { href: "/brands/lg", label: "LG refrigerator repair" },
        ],
      },
      {
        heading: "2. Blocked Air Vents Inside the Refrigerator",
        paragraphs: [
          "Refrigerators circulate cold air between the freezer and fridge compartments through internal vents. If those vents get blocked by food containers pushed too close to the wall, cooling suffers throughout the entire unit — not just near the blockage.",
        ],
        list: [
          "Move food containers away from the back interior wall",
          "Avoid overpacking shelves, which restricts airflow",
          "Check both the fridge and freezer compartments for blocked vents",
        ],
      },
      {
        heading: "3. A Door That Isn't Sealing Properly",
        paragraphs: [
          "Even a small gap in the door gasket lets cold air escape and warm air creep in. Over time, this forces the compressor to run constantly without ever bringing the internal temperature down.",
          "Also make sure the door actually closes. A crisper drawer that's off its track, a tall bottle in the door shelf or a missed piece of packaging can hold it open a fraction of an inch. You won't always see the gap, but you'll often find frost or condensation near it.",
        ],
        list: [
          "Close the door on a dollar bill or a sheet of paper",
          "Pull gently — if it slides out with little resistance, the seal has failed",
          "Check the full perimeter of the door, not just one corner",
          "Look for cracks, stiffness, or gaps in the rubber gasket",
        ],
      },
      {
        heading: "4. Dirty or Blocked Condenser Coils",
        paragraphs: [
          "The condenser coils, usually located behind or underneath the fridge, release heat as part of the cooling cycle. When they get coated in dust, pet hair, or kitchen grease, the refrigerator has to work much harder to stay cold — and eventually can't keep up.",
          "Give the refrigerator room to breathe as well. The coils push heat into the air around the cabinet, so a fridge squeezed into a tight alcove, or standing next to an oven or a radiator, struggles to get rid of that heat. Whirlpool specifically warns against installing a refrigerator near a heat source.",
        ],
        list: [
          "Unplug the fridge and pull it away from the wall",
          "Locate the coils behind or underneath the unit",
          "Look for a visible layer of dust, hair, or grease",
          "Vacuum or brush them clean if buildup is heavy",
        ],
        note: "This is the single most common cause of poor cooling — and the easiest to rule out yourself.",
        links: [
          { href: "/blog/clean-refrigerator-coils", label: "How to clean refrigerator coils" },
        ],
      },
      {
        heading: "5. A Condenser Fan That Has Stopped",
        paragraphs: [
          "On refrigerators with the coils underneath, a small fan at the back bottom pulls air across the coils and the compressor. If it stops, the heat stays where it is, the compressor runs hot and cooling falls off.",
          "Unplug the refrigerator, take off the rear access panel and turn the fan blade by hand. It should spin freely. If it's stiff or packed with lint, or it spins freely but doesn't run when the compressor does, the fan motor is the likely part. LG refrigerators report this fault on their own as a CF code.",
        ],
      },
      {
        heading: "6. A Stopped Evaporator Fan",
        paragraphs: [
          "The evaporator fan sits in the freezer, behind the back panel, and pushes cold air into both compartments. When it stops, the freezer can stay fairly cold because it sits right next to the cooling coil, while the fresh-food side slowly warms up.",
          "While the compressor is running, you should normally hear the fan behind the freezer's back panel or feel air coming out of the freezer vents. Silence, or a whirring or grinding sound from the back wall, points at the fan or at ice around the blade.",
        ],
        links: [
          { href: "/blog/refrigerator-making-loud-noise", label: "What each refrigerator noise means" },
        ],
      },
      {
        heading: "7. Frost Building Up on the Evaporator",
        paragraphs: [
          "Behind a back panel, usually in the freezer, is the evaporator coil, and a frost-free refrigerator melts the frost off it every so often with a defrost heater. Some models, including Samsung's Twin Cooling refrigerators, have a second coil just for the fresh-food section. If the heater, its sensor or the control that runs it fails, frost keeps building until it blocks the air. The signs are frost on the freezer's back wall, or ice around the vents in the fresh-food section.",
          "That was the problem with a Samsung French-door refrigerator in Cleveland: the freezer was cold, the fridge was warm, and ice had built up on the rear wall of the fresh-food section and around its vents. The evaporator fan worked, but it was buried in ice. The defrost sensors tested good and the defrost heater had failed. Melting the ice without replacing the heater would only have brought the problem back.",
          "As a stopgap, you can unplug the refrigerator and leave both doors open with towels underneath until the ice melts; LG's own instructions call for at least eight hours. It buys you time, but it doesn't fix the part that failed.",
        ],
        links: [
          { href: "/jobs/refrigerator-repair-cleveland", label: "The Cleveland Samsung defrost repair" },
          { href: "/blog/freezer-frost-buildup", label: "Freezer frost buildup: causes and fixes" },
        ],
      },
      {
        heading: "8. A Failed Start Relay",
        paragraphs: [
          "The start relay plugs onto the side of the compressor and gives it the extra current it needs to start. When the relay fails, the compressor tries, can't start, and its overload cuts the power. You hear a click, sometimes a short hum, then silence, repeating every few minutes. The light and fans keep working the whole time, which is how a refrigerator can have its light on and still not cool at all.",
          "A relay costs far less than a compressor, and it's the part to test first whenever the compressor won't start. On many models you can unplug the fridge, pull the relay off the compressor and shake it: a rattle inside means it has failed.",
        ],
        links: [
          { href: "/blog/refrigerator-making-loud-noise", label: "Refrigerator clicking? What it means" },
        ],
      },
      {
        heading: "9. A Refrigerator in a Cold Garage",
        paragraphs: [
          "A second refrigerator in an unheated garage runs into a specific problem every Northeast Ohio winter. Many refrigerators decide when to cool based on a thermostat in the fresh-food section. When the garage is colder than that section wants to be, the thermostat never asks for cooling, the compressor barely runs, and the freezer drifts up toward the temperature of the garage.",
          "AHAM, the appliance manufacturers' association, says food may not stay fresh in a refrigerator kept in a room below 60°F, and that below about 38°F the compressor may not run at all. Many standard models, including LG and Whirlpool refrigerators, are rated for rooms between 55°F and 110°F. Garage-ready models are built for colder spaces; if yours isn't one, a cold garage can look exactly like a broken refrigerator.",
        ],
        links: [
          { href: "/services/freezer-repair", label: "Garage freezer acting up in winter?" },
        ],
      },
      {
        heading: "10. A Failing Compressor or Sealed System Issue",
        paragraphs: [
          "If the coils are clean, the door seals properly, and the thermostat is set right — but the fridge is still warm — the issue is likely inside the sealed refrigeration system itself: a failing compressor, a refrigerant leak, or a faulty start relay.",
          "Sub-Zero built-ins use separate compressors for the refrigerator and the freezer, so one side can fail while the other stays cold. That's what we found in Brecksville: a fresh-food section holding temperature, a freezer that had stopped cooling, and a failed freezer compressor. On a high-end built-in, replacing the compressor is often still worth it.",
        ],
        note: "This is where DIY troubleshooting reaches its limit. Sealed-system repairs involve refrigerant handling, EPA certification, and specialized diagnostic tools — not something to attempt without training. A wrong guess can turn a repairable fridge into a total loss.",
        links: [
          { href: "/jobs/refrigerator-repair-brecksville", label: "The Brecksville Sub-Zero compressor repair" },
          { href: "/brands/sub-zero", label: "Sub-Zero refrigerator repair" },
        ],
      },
      {
        heading: "Keep the Food Safe While You Troubleshoot",
        paragraphs: [
          "Keep both doors shut as much as you can. A closed refrigerator keeps food safe for about four hours. A full freezer holds its temperature for about 48 hours, a half-full one for about 24. After four hours above 40°F, USDA says to throw out perishables such as meat, fish, eggs, milk and leftovers, so move them to a cooler with ice before then.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          "If you've checked the coils, the door seal, and the thermostat and the fridge still isn't cooling, it's time to bring in a technician. A proper diagnostic pinpoints whether it's the compressor, a refrigerant issue, an electrical component, or something else — and gives you an honest answer on whether repair or replacement makes more sense.",
        ],
        links: [
          { href: "/brands/whirlpool", label: "Whirlpool refrigerator repair" },
          { href: "/brands/ge", label: "GE refrigerator repair" },
          { href: "/brands/frigidaire", label: "Frigidaire refrigerator repair" },
        ],
      },
      {
        heading: "Same-Day Refrigerator Repair in Cleveland & Parma",
        paragraphs: [
          "At Margus Appliance Repair, we've been diagnosing and fixing refrigerators in Cleveland and Parma, OH for 8 years. We'll always tell you straight whether a repair is worth it before we start any work.",
          "Same-day service is available, our diagnostic fee is $89 — and it's waived when you move forward with the repair. Every repair we complete is backed by a 180-day parts and labor warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "not-cooling-freezer-fine",
        question: "Why is my refrigerator not cooling but the freezer still works?",
        answer:
          "This usually points to a problem specific to the fresh-food section — a blocked air vent, a failing evaporator fan, or frost buildup restricting airflow from the freezer. It's rarely the compressor, since the freezer relies on the same cooling source and would fail too.",
      },
      {
        id: "how-long-before-food-spoils",
        question: "How long can a refrigerator sit without cooling before food spoils?",
        answer:
          "Perishable food is generally safe for about 4 hours in a fridge that's stopped cooling, as long as the door stays closed. After 4 hours above 40°F, it's safest to discard perishable items like meat, dairy, and leftovers.",
      },
      {
        id: "repair-or-replace",
        question: "Should I repair or replace a refrigerator that won't cool?",
        answer:
          "If the fridge is under 8 years old and the repair costs less than half the price of a new unit, repair is usually the smarter choice. A very old unit with a failing compressor may cost more to fix than it's worth — our technician will give you an honest recommendation on-site.",
      },
      {
        id: "cost-to-fix",
        question: "How much does it cost to fix a refrigerator that's not cooling?",
        answer:
          "It depends on the cause — a cleaned coil or replaced gasket costs far less than a compressor or sealed-system repair. Our $89 diagnostic fee is waived when you proceed with the repair, so you'll always get an upfront price before any work starts.",
      },
      {
        id: "diy-fix",
        question: "Can I fix a refrigerator that's not cooling myself?",
        answer:
          "Cleaning the coils, checking the door seal, adjusting the thermostat, and clearing blocked vents are all safe DIY checks. Compressor and refrigerant issues require EPA certification and specialized tools, so those repairs are best left to a professional.",
      },
      {
        id: "light-on-not-cooling",
        question: "Why is my fridge not cooling when the light is on?",
        answer:
          "A working light only proves that power is reaching the refrigerator. The usual causes are demo or cooling-off mode, a failed start relay (listen for a click every few minutes from the back), a stopped condenser or evaporator fan, or a control that isn't calling for cooling.",
      },
      {
        id: "both-sides-warm",
        question: "Why are both my refrigerator and freezer not cooling?",
        answer:
          "When both sides warm up together, start with what they share: the settings and demo mode, the condenser coils and fan, and the compressor with its start relay. If the compressor never hums, test the start relay before anything else. A failed compressor or a refrigerant leak is possible but less common.",
      },
      {
        id: "time-to-get-cold",
        question: "How long does it take a refrigerator to get cold?",
        answer:
          "A newly installed or restarted refrigerator can take up to 24 hours to reach its set temperature, so wait before loading it with food. Whirlpool also recommends waiting 24 hours between temperature adjustments before judging the result.",
      },
      {
        id: "garage-winter",
        question: "Can a refrigerator stop cooling in a cold garage?",
        answer:
          "Yes. Many refrigerators take their cue from a thermostat in the fresh-food section, so in a cold garage the compressor barely runs and the freezer warms up. AHAM says the compressor may not run at all below about 38°F, and many standard models are rated only for rooms of 55°F to 110°F.",
      },
    ],
  },
  {
    id: "14",
    title: "Refrigerator Making a Loud Noise? Here's What Each Sound Means",
    slug: "refrigerator-making-loud-noise",
    date: "07.08.2026",
    coverImage: "/images/blogs/refrigerator-making-loud-noise.webp",
    category: "Refrigerator Repair",
    metaTitle: "Refrigerator Making Noise? What Each Sound Means",
    metaDescription:
      "Humming, clicking, rattling, or grinding — not all refrigerator noises mean trouble. Learn what each sound means and when to call a pro. Cleveland & Parma.",
    excerpt:
      "Not every refrigerator noise is a problem. A steady hum or occasional click is usually normal operation, while loud buzzing, rapid clicking, grinding, or repeated banging point to a specific cause — from dirty coils to a worn fan motor. Here's how to tell them apart.",
    relatedServiceId: "refrigerator-repair",
    content: [
      {
        paragraphs: [
          "A refrigerator hums quietly in the background of most kitchens — so when it suddenly starts buzzing, clicking, or rattling loud enough to notice from the next room, it's normal to wonder if something's seriously wrong.",
          "The truth is, not all noises are bad news. Some are just part of normal operation. Others are early warning signs worth paying attention to before they turn into a bigger repair. Here's how to tell the difference.",
        ],
      },
      {
        heading: "Humming or Buzzing",
        paragraphs: [
          "A steady hum is usually just the compressor or condenser fan doing its job — this is normal. But if the humming becomes noticeably louder than usual, or takes on a buzzing edge, it can mean the compressor is working harder than it should, often because dirty condenser coils are restricting airflow.",
        ],
      },
      {
        heading: "Clicking or Ticking",
        paragraphs: [
          "Occasional clicking, especially when the fridge starts or stops a cooling cycle, is typically normal — that's the compressor's start relay engaging. Rapid, repeated clicking that never settles into the fridge actually running usually means the compressor is struggling to start, which is worth having checked before it fails completely.",
        ],
      },
      {
        heading: "Rattling or Vibrating",
        paragraphs: [
          "Rattling is often mechanical rather than electrical — usually loose items on top of the fridge, bottles or containers vibrating against each other inside, or the fridge itself not sitting level on the floor.",
        ],
        list: [
          "Check that the fridge is level — most models have adjustable feet",
          "Look for loose items on top of the unit",
          "Check for bottles or containers vibrating against each other inside",
        ],
      },
      {
        heading: "Loud Whirring or Grinding",
        paragraphs: [
          "A whirring or grinding sound often points to the evaporator fan or condenser fan motor. These fans keep air moving through the fridge and freezer compartments, and when the motor bearings wear out, they get noticeably loud — sometimes worse when the freezer door is open, since that's when you can hear the evaporator fan directly.",
        ],
      },
      {
        heading: "Banging or Knocking",
        paragraphs: [
          "A single bang when the fridge starts or stops can be part of normal operation as parts expand and contract. Repeated banging or knocking usually means something is loose, out of place, or hitting against another part inside the unit — worth having a technician take a look at rather than ignoring.",
        ],
      },
      {
        heading: "When It's Time to Call a Professional",
        paragraphs: [
          "If the noise is new, getting louder over time, or paired with other issues — like the fridge not cooling as well as it used to — it's a good idea to get it checked before a minor issue turns into a costly one. A trained technician can pinpoint exactly which component is causing the noise and tell you honestly whether it's a quick fix or something bigger.",
        ],
      },
      {
        heading: "Same-Day Refrigerator Repair in Cleveland & Parma",
        paragraphs: [
          "Margus Appliance Repair has been helping homeowners in Cleveland and Parma, OH figure out what's really going on with their appliances for 8 years. We diagnose the actual cause — not just guess — and walk you through your options before any work begins.",
          "Same-day appointments are available. Our diagnostic fee is $89, waived when you move forward with the repair, and every job is backed by a 180-day warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "is-noise-normal",
        question: "Is it normal for a refrigerator to make noise?",
        answer:
          "Yes. A steady low hum and the occasional click as the compressor cycles on and off are both normal. Noise becomes a concern when it's new, gets louder over time, or turns into buzzing, grinding, or repeated banging.",
      },
      {
        id: "clicking-not-starting",
        question: "Why does my refrigerator keep clicking but won't start cooling?",
        answer:
          "Rapid, repeated clicking that never settles into the compressor running usually means the start relay or compressor is struggling to start. This is a common failure pattern worth having diagnosed before the compressor fails completely.",
      },
      {
        id: "loud-humming",
        question: "Why is my refrigerator humming loudly?",
        answer:
          "Loud or buzzing-edged humming is often caused by dirty condenser coils forcing the compressor to work harder than normal, or by a compressor that's starting to wear out. Cleaning the coils is the first thing to check.",
      },
      {
        id: "grinding-noise",
        question: "Why is my refrigerator making a grinding noise?",
        answer:
          "Grinding or whirring usually points to worn bearings in the evaporator or condenser fan motor. It's often most noticeable when the freezer door is open, since that's when the evaporator fan is closest to you.",
      },
      {
        id: "noise-serious",
        question: "How do I know if a refrigerator noise is serious?",
        answer:
          "A steady hum or occasional click is normal. A noise is worth having checked if it's new, getting louder, happening more often, or paired with the fridge not cooling as well as it used to.",
      },
    ],
  },
  {
    id: "15",
    title: "Refrigerator Leaking Water? Here's Why (and What to Do)",
    slug: "refrigerator-leaking-water",
    date: "11.08.2026",
    coverImage: "/images/blogs/refrigerator-leaking-water.webp",
    category: "Refrigerator Repair",
    metaTitle: "Refrigerator Leaking Water? 5 Common Causes & Fixes",
    metaDescription:
      "Water pooling under or inside your fridge? Learn the 5 most common causes — from a clogged drain to a bad door seal — and when to call a pro. Cleveland & Parma.",
    excerpt:
      "A leaking refrigerator usually traces back to one of five causes: a clogged defrost drain, a cracked drain pan, a faulty water line, a bad door seal, or a loose water filter. Here's how to check each one — and when it's time to call a professional.",
    relatedServiceId: "refrigerator-repair",
    content: [
      {
        paragraphs: [
          "Finding a puddle under or inside your refrigerator is never fun — but before you assume the worst, know that a leaking fridge is one of the more common appliance issues, and often traces back to just a handful of causes.",
          "Here's what typically causes it, and how to tell whether it's something you can check yourself or something that needs a professional.",
        ],
      },
      {
        heading: "1. A Clogged or Frozen Defrost Drain",
        paragraphs: [
          "Most refrigerators have a small drain that channels water — created during the automatic defrost cycle — down into a pan underneath the unit. When that drain gets clogged with food debris or ice buildup, the water has nowhere to go, so it backs up and leaks into the fridge or onto the floor instead.",
        ],
        list: [
          "Look for a small drain hole at the back of the fridge compartment, usually near the bottom",
          "Check whether it's blocked with ice or debris",
        ],
        note: "This is the single most common cause of a refrigerator leak.",
      },
      {
        heading: "2. A Cracked or Overflowing Drain Pan",
        paragraphs: [
          "The drain pan underneath the fridge collects water from the defrost cycle and lets it evaporate naturally. If the pan has cracked, shifted out of place, or is simply too full, water ends up on the kitchen floor instead of staying contained.",
        ],
        list: [
          "Locate the pan — usually accessible from the front or back of the unit, depending on the model",
          "Check that it's seated correctly and isn't cracked or damaged",
        ],
      },
      {
        heading: "3. A Blocked or Frozen Water Line",
        paragraphs: [
          "If the fridge has a water dispenser or ice maker, a water line runs from the home's supply into the unit. A loose connection, a small crack, or a section that's frozen can all cause leaking — sometimes inside the fridge, sometimes underneath it.",
        ],
        list: [
          "Inspect the water line connection where it meets the wall",
          "Inspect the connection where it meets the back of the fridge",
          "Look for visible moisture, drips, or looseness at either point",
        ],
      },
      {
        heading: "4. A Door That Isn't Sealing Properly",
        paragraphs: [
          "A poor door seal doesn't just hurt cooling efficiency — it also lets in extra warm, humid air, which leads to excess condensation and frost buildup inside the fridge. That buildup eventually melts and can look like a leak, even though the root cause is the door seal.",
        ],
        list: [
          "Close the door on a piece of paper and pull gently",
          "If it slides out with little resistance, the seal likely needs replacing",
        ],
      },
      {
        heading: "5. An Issue With the Water Filter Housing",
        paragraphs: [
          "If the fridge filters water for the dispenser or ice maker, a filter that isn't seated correctly — or is overdue for replacement — can cause small leaks around the filter housing.",
        ],
        note: "Make sure the filter is pushed in fully and locked into place per the manufacturer's instructions.",
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          "If you've checked the drain, the pan, and the door seal and water is still showing up where it shouldn't, it's worth having a technician take a closer look. Water issues can sometimes point to something less obvious — like a failing component inside the sealed system — and catching it early can prevent water damage to your floors and cabinets.",
        ],
      },
      {
        heading: "Same-Day Refrigerator Repair in Cleveland & Parma",
        paragraphs: [
          "Margus Appliance Repair has spent 8 years helping homeowners across Cleveland and Parma, OH track down exactly where a leak is coming from and fix it right the first time.",
          "Same-day service is available, our diagnostic fee is $89, and it's waived once you move forward with the repair. Every repair comes backed by a 180-day warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "why-fridge-leaking-floor",
        question: "Why is my refrigerator leaking water onto the floor?",
        answer:
          "The most common cause is a clogged or frozen defrost drain, which forces water to back up and overflow instead of draining into the pan underneath the unit. A cracked or overflowing drain pan is the next most likely cause.",
      },
      {
        id: "leaking-inside-fridge",
        question: "Why is there water pooling inside my refrigerator?",
        answer:
          "Water inside the fridge compartment usually means the defrost drain is blocked, or the door isn't sealing properly and letting in humid air that condenses and later melts. Both are quick checks before assuming a bigger problem.",
      },
      {
        id: "ice-maker-model-leak",
        question: "Why is my refrigerator with an ice maker leaking?",
        answer:
          "On models with a water dispenser or ice maker, a loose, cracked, or partially frozen water line is a common cause. Check the connection points at the wall and at the back of the fridge for moisture or looseness.",
      },
      {
        id: "fix-leak-myself",
        question: "Can I fix a leaking refrigerator myself?",
        answer:
          "Clearing a blocked defrost drain, reseating a drain pan, checking the door seal, and reseating a water filter are all safe DIY checks. A leak tied to the sealed system or an internal component should be diagnosed by a technician.",
      },
      {
        id: "leak-repair-cost",
        question: "How much does it cost to fix a leaking refrigerator?",
        answer:
          "It depends on the cause — clearing a drain or replacing a gasket costs far less than a sealed-system repair. Our $89 diagnostic fee is waived when you proceed with the repair, so you'll get an upfront price before any work starts.",
      },
    ],
  },
  {
    id: "16",
    title: "Refrigerator Leaking Water? How to Find Where It's Coming From",
    slug: "refrigerator-leak-find-source",
    date: "18.09.2026",
    coverImage: "/images/blogs/refrigerator-leak-find-source.webp",
    category: "Refrigerator Repair",
    metaTitle: "Refrigerator Leaking? How to Trace the Water Source",
    metaDescription:
      "Water around your fridge doesn't always start where you see it. Here's how to trace a refrigerator leak back to its real source, location by location.",
    excerpt:
      "Water around your refrigerator doesn't necessarily mean the leak started where the puddle appeared. Here's how to trace it back to the real source — freezer, fridge compartment, water line, filter, or ice maker — before assuming a part has failed.",
    relatedServiceId: "refrigerator-repair",
    updated: "2026-12-13",
    content: [
      {
        paragraphs: [
          "Finding water around your refrigerator doesn't necessarily mean the leak started where the puddle appeared. Water can travel along panels, tubing, or the bottom of a compartment before becoming visible.",
          "That's why one of the most important steps in diagnosing a refrigerator leak is identifying where the water first appears and tracing its path back toward the source.",
          "Most of the water in a refrigerator comes from one of three places. Defrost water melts off the evaporator coil a few times a day and runs through a drain to a pan underneath, where it evaporates. On models with an ice maker or dispenser, a supply line brings water in from the house. And humid air that gets in when the door opens condenses on cold surfaces. Every leak traces back to one of those three, which is why the location of the water matters so much.",
          "Before assuming a part has failed, look at the location of the water. Is it in the freezer, inside the refrigerator compartment, under the crisper drawers, around the water filter, behind the refrigerator, or on the floor? The location can help narrow down which system needs to be inspected.",
        ],
      },
      {
        heading: "Water or Ice in the Freezer Compartment",
        paragraphs: [
          "Water or a sheet of ice on the freezer floor can be a sign of a restricted defrost drain. During the defrost cycle, water needs a clear path to drain out of the compartment. If that path becomes blocked, water can collect and freeze on the freezer floor and may eventually leak outside the refrigerator.",
          "When a clogged drain is found, the complete drainage path should be checked. Clearing the opening inside the freezer doesn't necessarily mean the drain tube farther downstream is completely clear.",
        ],
      },
      {
        heading: "Water Inside the Refrigerator or Under the Crisper Drawers",
        paragraphs: [
          "Water inside the fresh-food compartment should be treated as a separate symptom. Check whether the moisture is appearing along the back of the compartment, on a shelf, around the filter area, or underneath the crisper drawers.",
          "Depending on the refrigerator design, the inspection may lead toward the drainage system, water filter area, internal water tubing, or nearby water connections. The puddle is a clue — not necessarily the source. Follow the moisture back toward its earliest visible point before deciding which component is responsible.",
        ],
      },
      {
        heading: "Water Behind or Under the Refrigerator",
        paragraphs: [
          "If water is appearing behind or underneath the refrigerator, inspect the water supply system. Check the water supply line, fittings, and connection points for visible moisture or damage. The shutoff valve and the refrigerator's water inlet valve area should also be inspected.",
          "Remember that a small leak can travel along tubing or another surface before reaching the floor.",
        ],
      },
      {
        heading: "Water Around the Water Filter",
        paragraphs: [
          "If moisture appears around the water filter, check whether the filter is properly installed and inspect the surrounding area for signs of leakage. A filter that isn't seated correctly can leak — the filter itself, the sealing area, or the filter housing may require inspection.",
          "If the leak started shortly after a filter replacement, the filter installation is an important place to begin.",
        ],
      },
      {
        heading: "Ice Maker and Water Connections",
        paragraphs: [
          "Water around the freezer or ice maker area can also involve the ice maker's water supply. The fill tube and water connections should be inspected for signs of leakage. Don't assume that ice on the freezer floor automatically means the defrost drain is the only possible source.",
          "Tracing where the water actually begins is more reliable than diagnosing the refrigerator from the final location of the puddle.",
        ],
      },
      {
        heading: "If the Leak Involves the Water Supply, Shut the Water Off",
        paragraphs: [
          "If you find an active leak involving the refrigerator's pressurized water system, shut off the refrigerator's water supply as soon as it can be done safely. This includes leaks involving the supply line, water inlet valve, water filter area, ice maker water connection, or water tubing.",
          "Stopping the water supply can prevent additional water from entering the leaking system while the source is being identified and repaired. Having an accessible shutoff valve near the refrigerator can also make it much easier to isolate the water supply quickly when a leak occurs.",
        ],
      },
      {
        heading: "Don't Stop at the First Problem",
        paragraphs: [
          "Finding one problem doesn't always mean you've found the only problem. A proper refrigerator leak diagnosis means identifying where the water is appearing, tracing its path, determining whether the issue involves the drainage system or the pressurized water supply, and inspecting the related components.",
          "If a clogged drain is found, check the complete drain path. If there are signs of leakage around the water supply system, inspect those components separately. Most importantly, don't replace a part simply because it's close to the puddle — find the actual source and verify that the leak has stopped after the repair.",
          "If locating the source requires removing internal panels or accessing components that aren't safely accessible, professional diagnosis is the better option.",
        ],
      },
      {
        heading: "Same-Day Refrigerator Repair in Cleveland & Parma",
        paragraphs: [
          "Margus Appliance Repair has spent 8 years helping homeowners across Cleveland and Parma, OH trace refrigerator leaks to their real source and fix them right the first time — not just replace whatever part happens to be closest.",
          "Same-day service is available, our diagnostic fee is $89, and it's waived once you move forward with the repair. Every repair comes backed by a 180-day warranty.",
        ],
      },
    ],
    faqs: [
      {
        id: "location-tells-cause",
        question: "Does the location of a refrigerator leak tell you what's wrong?",
        answer:
          "It's a strong starting clue, not a final answer. Water in the freezer usually points toward the defrost drain, while water behind or under the fridge points toward the water supply — but the puddle is where water ends up, not always where it started.",
      },
      {
        id: "ice-on-freezer-floor",
        question: "What does ice on the freezer floor usually mean?",
        answer:
          "Most often a restricted or clogged defrost drain. But clearing the opening inside the freezer doesn't guarantee the drain tube further downstream is clear too — the full path should be checked.",
      },
      {
        id: "when-shut-off-water",
        question: "When should I shut off my refrigerator's water supply?",
        answer:
          "As soon as you find an active leak involving the supply line, water inlet valve, filter area, or ice maker connection. Shutting it off safely prevents more water from entering the system while the source is identified.",
      },
      {
        id: "replace-closest-part",
        question: "Should I replace a part just because it's near the leak?",
        answer:
          "No. The closest part isn't always the source — replacing it without confirming the actual cause often means the leak comes back. Trace the water to where it truly begins before repairing anything.",
      },
      {
        id: "when-call-professional",
        question: "When should I call a professional for a refrigerator leak?",
        answer:
          "If finding the source requires removing internal panels or reaching components that aren't easily accessible, or if you've checked the obvious points and the leak continues, professional diagnosis is the safer, more reliable option.",
      },
    ],
  },
  {
    id: "17",
    title: "Dishwasher Not Draining? 8 Causes and How to Fix Each",
    slug: "dishwasher-not-draining",
    date: "13.12.2026",
    // Temporary: same photo as the not-cleaning guide until a job photo is supplied.
    coverImage: "/images/blogs/dishwasher-not-draining.webp",
    category: "Dishwasher Repair",
    metaTitle: "Dishwasher Not Draining? 8 Causes and How to Fix Each",
    metaDescription:
      "Standing water in your dishwasher? Work through the 8 common causes in order, from the filter and disposal to the drain pump, plus brand drain codes.",
    excerpt:
      "Water sitting in the bottom of the dishwasher is almost always a blockage between the filter and the sink drain. Here are the eight causes, in the order to check them, plus the drain codes Bosch and Samsung use.",
    relatedServiceId: "dishwasher-repair-service",
    content: [
      {
        paragraphs: [
          "When a dishwasher won't drain, the water is almost always stuck somewhere between the filter in the bottom of the tub and the drain under your sink. Work from the inside out: clean the filter, run the garbage disposal, check the drain hose and the air gap, then look at the drain pump. The first four checks need no tools.",
          "Before you start, turn the dishwasher off, and switch it off at the breaker if you're going to reach into the sump or pull the unit out. Scoop the standing water out with a cup and soak up the rest with a towel so you can see the filter.",
        ],
      },
      {
        heading: "1. A Clogged Filter",
        paragraphs: [
          "The filter is the most common reason a dishwasher stops draining. It sits in the bottom of the tub under the lower rack, either in a back corner or around the base of the lower spray arm. Food, labels and broken glass collect there until water can't get through to the pump.",
          "On most current Whirlpool, KitchenAid and Maytag dishwashers, the upper filter comes out with a quarter turn, and the lower filter lifts slightly and slides forward. Rinse both under warm running water and scrub with a soft brush; a wire brush or scouring pad can tear the mesh. Lock both parts back in place before you run the dishwasher, because running it with a loose filter can damage it.",
          "How often to clean it: about once a month for most homes, and every two weeks if you run eight or more loads a week. Some models have self-cleaning filters instead; on those, check the sump opening for anything that has fallen in.",
        ],
        links: [
          { href: "/blog/dishwasher-not-cleaning-dishes", label: "Dishwasher not cleaning dishes? The filter matters there too" },
        ],
      },
      {
        heading: "2. The Garbage Disposal",
        paragraphs: [
          "Most dishwashers drain through the garbage disposal. If the disposal is full of food, the dishwasher has nowhere to send its water, so run the disposal with cold water for a few seconds and try a drain cycle again.",
          "If the disposal was just installed and the dishwasher has never drained properly since, the knockout plug inside the disposal's dishwasher inlet was probably never removed. It's a small plastic disc that has to be knocked out once during installation.",
        ],
      },
      {
        heading: "3. A Kinked or Pinched Drain Hose",
        paragraphs: [
          "The drain hose runs from the back of the dishwasher to the sink drain or disposal. Look under the sink for kinks, and if the dishwasher was recently installed or pushed back into its opening, it may be sitting on its own drain hose and pinching it shut.",
          "The hose should also rise in a high loop under the counter before it drops to the drain. Without that loop, dirty sink water can run back into the dishwasher.",
        ],
      },
      {
        heading: "4. A Blocked Air Gap",
        paragraphs: [
          "Some installations have an air gap: a small chrome or plastic cap on the sink or countertop next to the faucet. If water spits out of it when the dishwasher drains, the air gap or the hose after it is blocked. Pull the cap off, clean out the debris, and run the drain again.",
        ],
      },
      {
        heading: "5. A Slow Sink Drain",
        paragraphs: [
          "If the sink the dishwasher drains into is slow too, the clog is in your plumbing, not in the dishwasher. Run water in that sink for about 30 seconds. If it backs up, clear the sink drain first; the dishwasher will usually drain on its own afterward.",
        ],
      },
      {
        heading: "6. A Jammed or Failed Drain Pump",
        paragraphs: [
          "If you can hear the dishwasher hum at the end of the cycle but no water leaves, the drain pump is running but can't move water. A piece of glass, a fruit pit or a bone fragment can jam the impeller; on some models the pump cover under the filter can be lifted to check for it. If the pump is silent or still hums with nothing blocking it, the pump motor has likely failed and needs to be replaced.",
        ],
      },
      {
        heading: "7. A Stuck Check Valve",
        paragraphs: [
          "The check valve lets water leave the dishwasher but stops it from flowing back in. When it sticks shut, the pump runs but the water stays put, and when it sticks open, dirty water drifts back into the tub between cycles. The valve sits at the pump outlet or in the drain line, depending on the model.",
        ],
      },
      {
        heading: "8. A Control or Sensor Fault",
        paragraphs: [
          "If the dishwasher stops partway through a cycle, shows an error, or never starts the drain at all, the problem may be electrical: a door switch, a sensor, or the control board. Unplug the dishwasher or switch the breaker off for a few minutes to reset it. If the code comes back, the dishwasher needs a technician to test the circuit behind it.",
        ],
      },
      {
        heading: "Dishwasher Drain Codes by Brand",
        paragraphs: [
          "Many dishwashers show a code when they can't drain. These are the ones the manufacturers publish:",
        ],
        list: [
          "Bosch dishwasher not draining: E24 usually means a blocked filter or a kinked or clogged drain hose. E25 means the drain pump is blocked or its cover is loose.",
          "Samsung dishwasher not draining: 5C, SC, 5E and SE are drain errors; OC and OE point to an overflow.",
          "Whirlpool, KitchenAid and Maytag dishwasher not draining: these share the same filter design, so start with the two-part filter described above.",
          "GE, Frigidaire and LG dishwasher not draining: the eight causes above apply, and drain codes vary by model, so match the code to your owner's manual.",
        ],
        links: [
          { href: "/brands/bosch", label: "Bosch" },
          { href: "/brands/samsung", label: "Samsung" },
          { href: "/brands/whirlpool", label: "Whirlpool" },
          { href: "/brands/kitchenaid", label: "KitchenAid" },
          { href: "/brands/maytag", label: "Maytag" },
          { href: "/brands/ge", label: "GE" },
          { href: "/brands/frigidaire", label: "Frigidaire" },
          { href: "/brands/lg", label: "LG" },
        ],
      },
      {
        heading: "When to Call a Technician",
        paragraphs: [
          "Call for repair if the filter, disposal, hose and air gap are all clear and water still sits in the tub; if the pump hums but nothing drains; or if you see water on the floor or smell something burning. Those point to the pump, the check valve or the controls, which mean taking the dishwasher apart.",
          "We repair dishwashers across Cleveland and Parma, usually the same day. The $89 diagnostic is waived when you go ahead with the repair, and every repair is covered for 180 days, parts and labor.",
        ],
        links: [
          { href: "/services/dishwasher-repair-service", label: "Dishwasher repair in Cleveland & Parma" },
        ],
      },
    ],
    faqs: [
      {
        id: "standing-water",
        question: "Why is there standing water in the bottom of my dishwasher?",
        answer:
          "Usually because the filter is clogged, the garbage disposal is full, or the drain hose is kinked. Clean the filter first, run the disposal, and check the hose under the sink. If the water is still there, the drain pump or check valve is the next suspect.",
      },
      {
        id: "some-water-normal",
        question: "Is a little water in the bottom of a dishwasher normal?",
        answer:
          "A small amount of clean water in the sump below the filter is normal on many models. Water sitting above the filter, dirty water, or water that smells is not, and points to a drain problem.",
      },
      {
        id: "drain-standing-water",
        question: "How do I drain a dishwasher that's full of water?",
        answer:
          "Turn it off, then scoop the water out with a cup and soak up the rest with towels. Once the filter is visible, remove and clean it, then run a short cycle or a drain cycle to see whether it drains.",
      },
      {
        id: "drain-cleaner",
        question: "Can I pour drain cleaner into my dishwasher?",
        answer:
          "No. Chemical drain cleaners can damage the pump, seals and hoses. Clear the filter, disposal and hose by hand instead, and if that doesn't work, have the pump checked.",
      },
      {
        id: "cost",
        question: "How much does it cost to fix a dishwasher that won't drain?",
        answer:
          "Cleaning the filter or clearing the hose costs nothing. A drain pump, check valve or control replacement is a repair job. In Cleveland and Parma, our $89 diagnostic is waived when you go ahead with the repair, and you get the price before any work starts.",
      },
    ],
  },
  {
    id: "18",
    title: "Refrigerator Not Cooling but Freezer Works? 7 Causes to Check",
    slug: "refrigerator-not-cooling-freezer-works",
    date: "13.12.2026",
    // Temporary: same photo as the main not-cooling guide until a job photo is supplied.
    coverImage: "/images/blogs/refrigerator-not-cooling-freezer-works.webp",
    category: "Refrigerator Repair",
    metaTitle: "Refrigerator Not Cooling but Freezer Works? 7 Causes",
    metaDescription:
      "Freezer cold, fridge warm? The cold air isn't reaching the fresh-food side. Check the settings and vents, then the evaporator fan, defrost system and damper.",
    excerpt:
      "When the freezer stays cold and the fridge warms up, the cold air isn't getting through. Here are the seven causes, in the order to check them, and how to tell which one you have.",
    relatedServiceId: "refrigerator-repair",
    content: [
      {
        paragraphs: [
          "When the freezer stays cold but the refrigerator section warms up, the cooling system itself is usually fine. The cold air made in the freezer just isn't reaching the fresh-food side. Most refrigerators cool both compartments from one evaporator coil behind the freezer's back panel, and a fan pushes part of that air through a damper and a set of vents into the fridge. So the causes are almost all about airflow: a control set wrong, vents blocked by food, an evaporator fan that has stopped, a coil iced over because the defrost system failed, or a damper stuck shut.",
          "It can look as if the refrigerator is not running while the freezer is, but on most models there's only one compressor, and it's still running. That's why a refrigerator that has stopped cooling while the freezer works is rarely a compressor problem: if the compressor or the refrigerant were failing, the freezer would warm up too.",
        ],
      },
      {
        heading: "First, Confirm It's Only the Fridge Side",
        paragraphs: [
          "Put an appliance thermometer in a glass of water on a middle shelf and another in the freezer, and read them after a few hours. USDA's targets are 40°F or below for the refrigerator and 0°F for the freezer. If the freezer is near 0°F and the refrigerator is well above 40°F, you have a fridge that's not cold while the freezer works, and the causes below apply. If both are warming, the cause is different.",
          "Perishable food that has been above 40°F for more than 4 hours should be thrown out, so move milk, meat and leftovers into the freezer or a cooler while you troubleshoot.",
        ],
        links: [
          { href: "/blog/refrigerator-not-cooling", label: "Both sides warm? The full not-cooling guide" },
        ],
      },
      {
        heading: "1. A Control Set Too Warm or an Airflow Knob Moved",
        paragraphs: [
          "Start with the settings, because they're often bumped during cleaning. GE explains that the freezer supplies cold air to both compartments through a damper, and the fresh-food control decides how much of that air goes into the refrigerator. On top-freezer models and older side-by-sides, the control that sets the split is often in the freezer.",
          "Many Whirlpool top-freezer refrigerators have a separate airflow control on the freezer's back wall. Set it back to the recommended position, return the temperature controls to the middle setting, and give the refrigerator a full 24 hours before changing anything again.",
        ],
      },
      {
        heading: "2. Vents Blocked Between the Compartments",
        paragraphs: [
          "Cold air comes into the refrigerator through a vent, usually high on the back wall or in the ceiling of the fresh-food section, and returns to the freezer through another. Whirlpool notes that if the return vents are blocked by bulky items, the airflow loop breaks and the refrigerator compartment warms up.",
          "Look on both sides. A packed freezer can block the outlet, and a box or a bag pushed against the fridge's back wall can block the inlet. Leave a little space around the vents and between items so air can move around the shelves.",
        ],
      },
      {
        heading: "3. An Evaporator Fan That Has Stopped",
        paragraphs: [
          "The evaporator fan sits behind the freezer's back panel. If it stops, the freezer stays fairly cold because it sits right against the coil, while the fresh-food side gets little or no cold air.",
          "On many models the fan shuts off whenever a door is open, so it can seem dead when it isn't. With the freezer door open, press and hold the door switch (often the button that turns the light off) and listen for the fan, or feel for air at the freezer vents. Silence while the compressor is running points to the fan motor. A ticking or scraping sound means the blade is hitting ice, which leads to the next cause. Samsung reports a stopped fan as 22 E, and LG as Er FF.",
        ],
        links: [
          { href: "/blog/refrigerator-making-loud-noise", label: "What each refrigerator noise means" },
        ],
      },
      {
        heading: "4. Ice on the Evaporator: a Failed Defrost System",
        paragraphs: [
          "A frost-free refrigerator melts the frost off its evaporator coil several times a day with a defrost heater. If the heater, the defrost thermostat or the control that runs them fails, frost keeps building until it blocks the air passing through the coil. The freezer may still feel cold, but almost no air reaches the refrigerator.",
          "Signs to look for: frost or ice on the freezer's back panel, a fan that ticks against ice, and a refrigerator that cools normally for a few days after being unplugged and then slowly warms again. That last pattern is the clearest clue, because unplugging melts the ice without fixing whatever stopped the defrost cycle.",
          "A Samsung in Cleveland came in exactly like this: freezer cold, fresh-food section warm. Ice had packed around the evaporator fan, the fan itself still worked, and the defrost heater tested open. Replacing the heater fixed it; just melting the ice would have brought the problem back within days.",
        ],
        links: [
          { href: "/jobs/refrigerator-repair-cleveland", label: "The Cleveland Samsung repair" },
          { href: "/blog/freezer-frost-buildup", label: "Frost building up in the freezer?" },
        ],
      },
      {
        heading: "5. A Damper Stuck Closed",
        paragraphs: [
          "The damper is a small door between the freezer and the refrigerator air passage. Older and top-freezer models often use a manual baffle tied to the control knob; newer ones use a motorized damper that the control board opens and closes based on the fresh-food temperature. If it sticks shut, breaks, or freezes closed, the fan can run normally while the refrigerator gets almost no air.",
          "With the fan running and the doors held shut by the switch, feel for air coming out of the vent in the refrigerator compartment. Strong airflow in the freezer but none in the fridge points to the damper or a blocked duct between them.",
        ],
      },
      {
        heading: "6. A Faulty Fresh-Food Sensor or Control",
        paragraphs: [
          "On electronic models, a temperature sensor (thermistor) in the refrigerator compartment tells the control board how warm it is. If the sensor reads colder than the real temperature, the board keeps the damper closed or doesn't run the fan for the fridge side. A technician checks the sensor's resistance against the manufacturer's chart before suspecting the board, since the sensor fails far more often.",
        ],
      },
      {
        heading: "7. A Fridge Door That Isn't Sealing",
        paragraphs: [
          "A leaking door seal on the refrigerator side lets warm, humid air in, and the freezer is unaffected. Condensation or water droplets inside the fresh-food compartment are a common sign. Close the door on a sheet of paper at several points around the gasket; where it slides out without resistance, the seal isn't holding. Also check that the door isn't held open by a drawer or an overfilled door bin.",
        ],
      },
      {
        heading: "Dual-Evaporator and Built-In Refrigerators Work Differently",
        paragraphs: [
          "Some refrigerators don't share one coil. Samsung's Twin Cooling models have a separate evaporator and fan for the fresh-food section, so a warm fridge there points to frost or a fan on the refrigerator side, and there's no damper to check. Many built-ins, including Sub-Zero, go further and use separate compressors for the two compartments, which means the refrigerator side can have its own sealed-system failure while the freezer keeps working.",
        ],
        links: [
          { href: "/brands/samsung", label: "Samsung refrigerator repair" },
          { href: "/brands/sub-zero", label: "Sub-Zero refrigerator repair" },
        ],
      },
      {
        heading: "What You Can Do Before Calling",
        paragraphs: [
          "Work through these in order. The first three cost nothing; the fourth is a temporary fix that also tells you a lot:",
        ],
        list: [
          "Reset the controls to the middle or recommended setting and wait 24 hours",
          "Clear the vents in both compartments and leave space for air around them",
          "Hold the door switch and listen for the evaporator fan",
          "If there's frost on the freezer's back panel, unplug the refrigerator with the doors open for about a day to melt it (move the food first and lay towels down). If cooling returns and then fades again, the defrost system needs repair.",
        ],
      },
      {
        heading: "Refrigerator Repair in Cleveland & Parma",
        paragraphs: [
          "If the fan is silent, the frost keeps coming back, or there's no air at the fridge vent, the part needs testing and replacing. Margus Appliance diagnoses refrigerators on site for $89, waived when you go ahead with the repair, with a 180-day parts and labor warranty on the work.",
        ],
        links: [
          { href: "/services/refrigerator-repair", label: "Refrigerator repair" },
          { href: "/contact", label: "Book a refrigerator repair visit" },
        ],
      },
    ],
    faqs: [
      {
        id: "compressor-or-airflow",
        question: "Is it the compressor if only the refrigerator side is warm?",
        answer:
          "Rarely, on a standard refrigerator. One compressor and one coil cool both compartments, so a compressor problem warms the freezer too. A cold freezer with a warm fridge points to airflow: the evaporator fan, frost on the coil, a stuck damper or blocked vents. Built-ins with separate compressors, such as Sub-Zero, are the exception.",
      },
      {
        id: "evaporator-fan-bad",
        question: "How do I know if my evaporator fan is bad?",
        answer:
          "Open the freezer, hold the door switch in so the refrigerator thinks the door is closed, and listen while the compressor is running. No sound and no air from the freezer vents points to the fan motor. A ticking or scraping sound usually means ice has built up around the blade.",
      },
      {
        id: "damper-stuck",
        question: "How can I tell if the damper is stuck closed?",
        answer:
          "With the evaporator fan running, feel for air at the vent in the refrigerator compartment. If air is moving in the freezer but nothing comes into the fridge, the damper or the duct between the compartments is the likely problem.",
      },
      {
        id: "unplug-fix",
        question: "Will unplugging the refrigerator fix it?",
        answer:
          "It can bring the cooling back for a few days by melting ice off the evaporator, but if the defrost system has failed, the ice comes back. Treat it as a test: cooling that returns and then fades again points to the defrost heater, its thermostat or the control.",
      },
      {
        id: "side-by-side-warm",
        question: "Why is my side-by-side refrigerator not cooling but the freezer is fine?",
        answer:
          "On a side-by-side, cold air crosses from the freezer to the refrigerator through vents near the top, so ice in that passage, a stopped evaporator fan or a closed damper cuts off the fridge side. Check the vents first, then listen for the fan with the door switch held in.",
      },
      {
        id: "move-food",
        question: "Should I move food to the freezer while I wait for a repair?",
        answer:
          "Yes for perishables. USDA advises throwing out perishable food that has been above 40°F for more than 4 hours, so move meat, dairy and leftovers into the freezer or a cooler with ice until the refrigerator holds 40°F again.",
      },
    ],
  },
];

export const blogPosts: BlogPost[] = newestFirst(POSTS);

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);
