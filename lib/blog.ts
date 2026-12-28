export interface BlogSection {
  heading?: string;
  subheading?: string;
  body?: string;
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  callout?: { type: "info" | "tip" | "warning"; text: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  content: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "electric-car-vs-petrol-true-cost-comparison",
    "title": "Electric car vs petrol: what does ownership really cost?",
    "excerpt": "Beyond the sticker price, EVs and petrol cars differ dramatically in fuel, maintenance, and insurance costs. Here is what the numbers say.",
    "date": "April 14, 2025",
    "readTime": "6 min read",
    "category": "Comparison",
    "tags": [
      "electric car",
      "petrol",
      "cost comparison"
    ],
    "content": [
      {
        "heading": "The sticker price is just the beginning"
      },
      {
        "body": "When shoppers compare an electric vehicle to a petrol alternative, the upfront price is usually the first thing they notice. EVs often cost more to buy outright, but that gap narrows significantly once you account for what you spend over the years you actually own the car. Total cost of ownership is the only metric that tells the full story."
      },
      {
        "heading": "Fuel costs: where EVs pull ahead fast"
      },
      {
        "body": "Electricity is considerably cheaper per kilometer than petrol in most countries. A typical petrol car consuming 8 liters per 100 km at $1.80 per liter spends around $1,440 per year on fuel for 10,000 km of driving. An equivalent EV using 18 kWh per 100 km at $0.25 per kWh spends roughly $450 for the same distance. That is a saving of nearly $990 every year, just on energy."
      },
      {
        "list": [
          "Home charging overnight is the cheapest option for most EV drivers",
          "Time-of-use electricity tariffs can cut charging costs by up to 40 percent",
          "Public fast chargers are more expensive but still usually cheaper than petrol",
          "Solar panels combined with home charging can reduce energy costs to near zero"
        ]
      },
      {
        "heading": "Maintenance: fewer moving parts, fewer bills"
      },
      {
        "body": "A petrol engine has hundreds of moving parts, many of which wear out and need replacement. EVs have far fewer components in the drivetrain, which means lower servicing costs over time. Studies suggest EV owners spend around 30 to 40 percent less on maintenance annually compared to petrol car owners."
      },
      {
        "callout": {
          "type": "info",
          "text": "EV owners typically skip oil changes, timing belt replacements, and exhaust repairs entirely. Brake wear is also reduced thanks to regenerative braking systems."
        }
      },
      {
        "heading": "Depreciation and resale value"
      },
      {
        "body": "Historically, EVs depreciated faster than petrol cars, partly due to concerns about battery longevity. That trend is shifting as battery technology matures and consumer confidence grows. Some popular EV models now hold their value comparably to petrol equivalents, especially in markets with strong used EV demand."
      },
      {
        "heading": "Insurance differences"
      },
      {
        "body": "EV insurance premiums tend to be slightly higher than petrol equivalents because the vehicles cost more to repair after accidents, and specialist parts can take longer to source. However, the gap varies considerably by insurer and region. Shopping around is especially important for EV owners."
      },
      {
        "heading": "The bottom line over five years"
      },
      {
        "body": "For many drivers who cover average distances, an EV becomes cheaper than a comparable petrol car within three to five years when total costs are added up. The break-even point depends on your local electricity price, petrol price, annual mileage, and the size of any government incentives available to you. Use a calculator to model your specific situation rather than relying on averages."
      },
      {
        "callout": {
          "type": "info",
          "text": "Our free calculator above lets you enter your own fuel prices, electricity rates, and annual mileage to find your personal break-even point in minutes."
        }
      }
    ]
  },
  {
    "slug": "how-to-calculate-ev-break-even-point",
    "title": "How to calculate your EV break-even point step by step",
    "excerpt": "Finding out when an electric car pays for itself compared to petrol is simpler than it sounds. This guide walks you through every variable you need.",
    "date": "April 14, 2025",
    "readTime": "5 min read",
    "category": "How-to",
    "tags": [
      "break-even",
      "calculator guide",
      "EV savings"
    ],
    "content": [
      {
        "heading": "What is a break-even point and why does it matter?"
      },
      {
        "body": "The break-even point is the moment when the total money you have spent on your EV equals what you would have spent owning a comparable petrol car over the same period. Before that point, the petrol car was technically cheaper. After it, the EV is saving you money every day. Knowing this number helps you decide whether switching makes financial sense for your situation."
      },
      {
        "heading": "Step one: gather your numbers"
      },
      {
        "body": "Before you can calculate anything, you need a set of inputs. Do not guess these if you can avoid it. Accurate numbers give you a meaningful result. Vague estimates give you a vague answer."
      },
      {
        "list": [
          "Purchase price of the EV you are considering",
          "Purchase price of the petrol alternative you are comparing it to",
          "Your average annual driving distance in kilometers or miles",
          "Your local petrol price per liter or gallon",
          "Your electricity rate per kWh, including any off-peak tariffs you plan to use",
          "The fuel consumption of the petrol car in liters per 100 km",
          "The energy consumption of the EV in kWh per 100 km",
          "Estimated annual maintenance costs for each vehicle",
          "Any government grants or tax incentives that reduce the EV purchase price"
        ]
      },
      {
        "heading": "Step two: calculate annual running costs for each vehicle"
      },
      {
        "body": "Multiply your annual distance by the per-kilometer fuel cost of each vehicle. For the petrol car, divide your liters per 100 km by 100, then multiply by kilometers driven and by the price per liter. For the EV, do the same using kWh per 100 km and your electricity rate. Add estimated maintenance costs for each. The difference between those two annual totals is your yearly saving."
      },
      {
        "callout": {
          "type": "info",
          "text": "A driver covering 15,000 km per year with a saving of $1,200 annually will recover a $6,000 price premium in exactly five years, assuming costs stay constant."
        }
      },
      {
        "heading": "Step three: account for the price premium"
      },
      {
        "body": "Subtract any incentives, grants, or rebates from the EV purchase price before comparing it to the petrol car. In some markets, these incentives are substantial enough to eliminate the price premium entirely, which means the EV starts saving money from day one."
      },
      {
        "heading": "Step four: divide the premium by the annual saving"
      },
      {
        "body": "Take the remaining price difference between the two vehicles and divide it by your calculated annual saving. The result is your break-even period in years. If that number is less than how long you intend to keep the car, the EV makes financial sense. If it is longer, you may not recoup the extra cost before you sell or trade in."
      },
      {
        "heading": "Using a calculator instead of doing it manually"
      },
      {
        "body": "Manual calculations work, but they require careful attention to get right. A dedicated calculator handles the arithmetic for you and lets you adjust variables instantly to see how sensitive your break-even point is to changes in petrol prices or electricity rates. Our tool at the top of this page is built specifically for this comparison and takes only a couple of minutes to fill in."
      },
      {
        "callout": {
          "type": "info",
          "text": "Try adjusting the electricity rate in the calculator to see how much difference a cheaper overnight tariff makes to your break-even timeline. The impact is often larger than people expect."
        }
      }
    ]
  },
  {
    "slug": "tips-to-maximize-electric-car-savings",
    "title": "Tips to maximize your savings when switching to an electric car",
    "excerpt": "Switching to an EV is only the start. These practical tips help you cut running costs further and reach your break-even point sooner.",
    "date": "April 14, 2025",
    "readTime": "5 min read",
    "category": "Tips",
    "tags": [
      "EV savings",
      "charging tips",
      "reduce costs"
    ],
    "content": [
      {
        "heading": "Savings do not happen automatically"
      },
      {
        "body": "Buying an electric car does not guarantee you will spend less money than a petrol driver. Your savings depend on how and where you charge, how you drive, and how well you manage the ownership costs over time. The good news is that small adjustments can make a significant difference to your overall numbers."
      },
      {
        "heading": "Charge at home whenever possible"
      },
      {
        "body": "Home charging is almost always the cheapest way to keep your battery topped up. Public fast chargers are convenient but typically charge a premium for the speed and convenience. If you have off-street parking, installing a home wallbox charger is one of the best investments you can make alongside the EV itself."
      },
      {
        "callout": {
          "type": "info",
          "text": "A home wallbox typically costs between $500 and $1,500 to install, but the per-kWh savings over public charging can recover that cost within 12 to 18 months for average drivers."
        }
      },
      {
        "heading": "Switch to a time-of-use electricity tariff"
      },
      {
        "body": "Many electricity providers offer tariffs where power is cheaper overnight, typically between 11pm and 7am. If you can schedule your EV to charge during these hours, your effective per-kWh rate can drop by 30 to 50 percent compared to peak daytime rates. Check with your provider and set your car or wallbox to charge on a schedule."
      },
      {
        "heading": "Drive smoothly to extend your range"
      },
      {
        "body": "Aggressive acceleration and heavy braking waste energy in any vehicle, but the effect on an EV is directly visible as faster battery drain. Smooth, anticipatory driving can improve your real-world range by 15 to 25 percent compared to aggressive driving styles. Regenerative braking also recovers energy when you lift off the accelerator, so leaving more space ahead of you pays double."
      },
      {
        "list": [
          "Accelerate gently from stops rather than flooring it immediately",
          "Use regenerative braking by lifting off early rather than braking hard",
          "Keep your speed steady on motorways, since aerodynamic drag increases sharply above 100 km/h",
          "Pre-condition the cabin while still plugged in to avoid draining the battery on heating or cooling",
          "Check tyre pressure monthly since underinflated tyres increase energy consumption noticeably"
        ]
      },
      {
        "heading": "Take advantage of incentives and grants"
      },
      {
        "body": "Governments in many countries offer purchase incentives, tax credits, reduced registration fees, and subsidized home charger installation for EV buyers. These incentives can substantially reduce the effective purchase price and shorten your break-even timeline. Research what is available in your country or state before you buy, as schemes change frequently and some have purchase price caps."
      },
      {
        "heading": "Plan long trips around charging networks"
      },
      {
        "body": "Unplanned stops at premium rapid chargers on long journeys are the fastest way to erode your fuel cost savings. Apps like PlugShare, ABRP, and manufacturer navigation systems can route you through faster or cheaper charging stops. A little planning before a road trip can save you both time and money."
      },
      {
        "callout": {
          "type": "info",
          "text": "Some EV charging networks offer subscription plans with reduced per-kWh rates. If you use public charging frequently, a monthly membership can pay for itself quickly."
        }
      },
      {
        "heading": "Review your insurance annually"
      },
      {
        "body": "EV insurance is evolving rapidly as insurers gather more claims data and competition increases. Do not simply renew your policy each year without comparing quotes. Switching insurers can save hundreds of dollars annually, and some providers now offer specific EV policies that include battery coverage and charging equipment protection as standard."
      }
    ]
  },
  {
    slug: "ev-home-charging-guide",
    title: "Home EV charging explained: wallbox, costs, and installation",
    excerpt: "Home charging is the biggest factor in EV running costs. This guide covers everything from wallbox options to installation costs and off-peak tariffs.",
    date: "April 18, 2026",
    readTime: "6 min read",
    category: "Charging",
    tags: ["home charging", "wallbox", "EV costs", "electricity tariff"],
    content: [
      { heading: "Why home charging changes everything" },
      { body: "The single biggest variable in your EV running cost is where you charge. Home charging overnight typically costs between one third and one half of what public fast chargers charge per kWh. For most drivers, the ability to charge at home is what makes an EV genuinely cheaper to run than petrol." },
      { heading: "Three-pin vs dedicated wallbox" },
      { body: "You can charge an EV from a standard three-pin household socket, but it is slow — typically adding 8 to 15 km of range per hour depending on the car. A dedicated 7 kW wallbox charger adds around 35 to 50 km per hour, meaning most cars can top up overnight from nearly empty. For regular home charging, a wallbox is the right choice." },
      { list: [
        "Standard three-pin: ~2.3 kW, 8–15 km/hr of range — suitable for top-ups only",
        "7 kW single-phase wallbox: 35–50 km/hr — fits most home electrical supplies",
        "22 kW three-phase wallbox: 80–120 km/hr — requires a three-phase supply (uncommon in residential properties)",
      ]},
      { heading: "Wallbox installation cost" },
      { body: "A 7 kW wallbox unit typically costs $300 to $700. Professional installation adds $400 to $1,200 depending on the distance from your consumer unit, whether the cable run is simple or complex, and your electrician's rates. Total installed cost is usually $700 to $1,800. Some governments subsidise home charger installation — check what is available in your country before getting quotes." },
      { heading: "Off-peak electricity tariffs" },
      { body: "Many energy providers offer time-of-use tariffs where power is cheaper overnight, often between 11 pm and 7 am. Overnight rates can be 30 to 50 percent cheaper than daytime peak rates. Setting your car or wallbox to charge on a schedule during these hours is one of the most effective ways to reduce your EV running costs." },
      { callout: { type: "tip", text: "A wallbox installation typically pays for itself within 18 to 24 months through savings on public charging costs, even before accounting for off-peak tariff benefits." } },
      { heading: "Solar and home charging" },
      { body: "If your home has solar panels, charging your EV during daylight hours when your panels are generating excess power can reduce your effective charging cost to near zero. Smart chargers can be configured to prioritise solar export for EV charging, maximising self-consumption and minimising grid draw." },
    ],
  },
  {
    slug: "government-ev-incentives-2026",
    title: "Government EV incentives and rebates: what's available in 2026",
    excerpt: "Grants, tax credits, and rebates can significantly reduce the cost of buying an EV. Here is what is available in major markets as of 2026.",
    date: "April 20, 2026",
    readTime: "5 min read",
    category: "Buying",
    tags: ["EV incentives", "rebates", "government grants", "tax credit"],
    content: [
      { heading: "Why incentives matter for your break-even calculation" },
      { body: "Government incentives directly reduce the effective purchase price of an EV, which shortens your break-even timeline. A $5,000 rebate on an EV that costs $8,000 more than a petrol equivalent turns a potential 6-year payback into a 2.5-year one, assuming $1,200 in annual fuel savings. Always check current incentives before comparing sticker prices." },
      { heading: "United States" },
      { body: "The US federal Clean Vehicle Credit provides up to $7,500 for new EV purchases and $4,000 for used EVs, subject to income limits and vehicle price caps. As of 2026, the new EV credit applies to vehicles with a purchase price under $80,000 (SUVs, vans, trucks) or $55,000 (sedans). The credit is applied at point of sale at participating dealers. Additional state-level incentives exist in California, Colorado, New York, and others." },
      { heading: "United Kingdom" },
      { body: "The UK government removed the Plug-in Car Grant in 2022, but the EV Homecharge Scheme (OZEV grant) provides up to £350 toward home charger installation for eligible drivers. The benefit-in-kind tax rate for EVs remains significantly lower than petrol vehicles for company car drivers. Scotland offers interest-free loans of up to £30,000 for EV purchases through the Energy Saving Trust." },
      { heading: "Australia" },
      { body: "The Australian federal FBT exemption applies to EVs used as novated leases or company cars priced under the luxury car tax threshold ($91,387 in 2025-26). Several states offer stamp duty exemptions — Victoria, NSW, and the ACT have all introduced or maintained registration and stamp duty concessions for EVs. The Clean Car Discount was discontinued in 2023 but state-level measures remain." },
      { heading: "European Union" },
      { body: "EU member states vary widely. France offers a 'bonus écologique' of up to €7,000 for low-income buyers. Germany had a federal premium (Umweltbonus) that ended in late 2023, though some state programs continue. The Netherlands, Norway, and Sweden all have favourable EV tax treatment. Check the relevant national authority for current figures as schemes update frequently." },
      { callout: { type: "warning", text: "Incentive schemes change frequently. Always verify current eligibility criteria, income limits, and vehicle price caps directly with the relevant government authority before making a purchase decision." } },
    ],
  },
  {
    slug: "ev-battery-degradation-explained",
    title: "EV battery degradation: how much capacity do you lose over time?",
    excerpt: "Battery degradation is one of the most common concerns about EV ownership. Here is what the data actually shows and what it means for your running costs.",
    date: "April 21, 2026",
    readTime: "5 min read",
    category: "Technology",
    tags: ["battery degradation", "EV range", "battery health", "long-term costs"],
    content: [
      { heading: "What is battery degradation?" },
      { body: "Every lithium-ion battery loses a small amount of its maximum capacity with each charge cycle. This is normal and expected. The practical effect is that after several years of use, your EV may have a slightly shorter range than when new. The question is how much capacity is lost, and how quickly." },
      { heading: "What the data shows" },
      { body: "Real-world data from tens of thousands of EVs suggests that most modern batteries degrade to around 90 to 92 percent of their original capacity after the first 100,000 km. The degradation rate slows significantly after the first year. A car that loses 8 percent capacity in year one might lose only 1 to 2 percent per year thereafter." },
      { table: {
        headers: ["Odometer", "Typical remaining capacity", "Range impact (200 km car)"],
        rows: [
          ["New", "100%", "200 km"],
          ["50,000 km", "96–98%", "192–196 km"],
          ["100,000 km", "90–93%", "180–186 km"],
          ["200,000 km", "82–88%", "164–176 km"],
        ],
      }},
      { heading: "Factors that accelerate degradation" },
      { list: [
        "Frequent DC fast charging (occasional use is fine; daily reliance accelerates wear)",
        "Regularly charging to 100% or discharging to near 0%",
        "Leaving the battery at high charge state in hot climates for extended periods",
        "Extreme temperature exposure (very hot or very cold)",
      ]},
      { heading: "Manufacturer warranties" },
      { body: "Most major EV manufacturers warrant the battery to retain at least 70 to 80 percent capacity for 8 years or 160,000 km, whichever comes first. Tesla, Hyundai, Kia, and BMW all offer 8-year/160,000 km battery warranties. If degradation drops below the warranty threshold, the manufacturer is obligated to repair or replace the battery." },
      { heading: "Impact on running costs" },
      { body: "Moderate degradation rarely affects running costs meaningfully. Losing 10 percent capacity does not mean using 10 percent more electricity — it means you have less range before needing to charge. Your per-kilometre energy consumption (kWh/100km) remains largely unchanged. The practical impact is slightly more frequent charging stops on long trips." },
      { callout: { type: "info", text: "To minimise degradation, set your car to charge to 80% for daily driving and only charge to 100% before a long trip. Most EVs allow you to set a charge limit in the car's settings or companion app." } },
    ],
  },
  {
    slug: "petrol-vs-ev-for-high-mileage-drivers",
    title: "Petrol vs EV for high-mileage drivers: who saves the most?",
    excerpt: "The more you drive, the faster an EV pays for itself. Here is what high-mileage drivers need to know about fuel savings, charging strategy, and break-even timelines.",
    date: "April 22, 2026",
    readTime: "5 min read",
    category: "Comparison",
    tags: ["high mileage", "EV savings", "fleet drivers", "break-even"],
    content: [
      { heading: "Mileage is the biggest lever in EV savings" },
      { body: "The break-even calculation for an EV is straightforward: divide the extra upfront cost by the annual fuel saving. The more you drive, the larger the annual saving, and the faster you recoup the price premium. A driver covering 30,000 km per year will break even twice as fast as one covering 15,000 km on the same vehicles." },
      { heading: "The numbers for a typical high-mileage driver" },
      { body: "Consider a driver covering 30,000 km per year switching from a petrol car using 9 L/100km at $1.80/litre to an EV using 18 kWh/100km at $0.25/kWh. Annual petrol cost: $4,860. Annual EV charging cost: $1,350. Annual saving: $3,510. With a $10,000 EV price premium, the break-even point is under 3 years." },
      { callout: { type: "info", text: "Use the calculator above to model your own distance. Change the annual distance preset to 'Very high' to see how savings scale at 25,000–30,000 km per year." } },
      { heading: "Charging strategy for high-mileage drivers" },
      { body: "High-mileage drivers need to charge more frequently and should plan their charging strategy carefully. Home charging overnight is critical — relying on public DC fast chargers for the majority of charging will erode savings significantly. If home charging is not available, a workplace charging scheme or reliable en-route DC network is the next best option." },
      { heading: "Fleet and business use" },
      { body: "For businesses running high-mileage vehicles, the fuel saving case for EVs is often compelling. Additionally, many countries offer favourable tax treatment for electric fleet vehicles — lower benefit-in-kind rates, enhanced capital allowances, and reduced stamp duty. The combination of fuel savings and tax benefits can produce a very short payback period for fleet operators." },
      { heading: "Considerations specific to high-mileage EV use" },
      { list: [
        "Battery degradation is proportional to cycles, so high-mileage drivers will see more degradation — but manufacturer warranties typically cover 160,000 km",
        "Tyre replacement is slightly more frequent on heavier EVs",
        "Plan long routes using apps like ABRP or the car's built-in navigation to route through fast charging stops",
        "Consider time-of-use electricity tariffs to maximise home charging savings",
      ]},
    ],
  },
  {
    slug: "ev-range-anxiety-how-real-is-it",
    title: "EV range anxiety: how real is it, and how do you get past it?",
    excerpt: "Range anxiety is the number one reason people hesitate to buy an EV. Here is what the data says about real-world range and how to plan around it.",
    date: "April 23, 2026",
    readTime: "5 min read",
    category: "Buying",
    tags: ["range anxiety", "EV range", "charging network", "EV buying guide"],
    content: [
      { heading: "What range anxiety actually is" },
      { body: "Range anxiety is the fear of running out of charge before reaching your destination or a charger. It is the single most cited reason why potential EV buyers hesitate. But the data suggests that for most people and most journeys, range anxiety is more psychological than practical." },
      { heading: "How far do people actually drive?" },
      { body: "Studies consistently show that the average car trip is under 40 km. Most drivers in developed countries drive fewer than 50 km on any given day. A modern EV with 300 to 500 km of real-world range can handle several days of typical driving before needing to charge. For most people, an EV parked at home overnight will start every day with a full battery." },
      { heading: "Where range anxiety is a legitimate concern" },
      { list: [
        "Drivers who regularly make long-distance trips (more than 250 km in a single journey)",
        "People without home charging who depend entirely on public infrastructure",
        "Rural areas with sparse fast-charging coverage",
        "Very cold climates where battery range drops by 20 to 40 percent in extreme temperatures",
      ]},
      { heading: "How charging infrastructure has changed" },
      { body: "The public charging network has expanded dramatically since 2020. In most of Europe, the UK, North America, and Australia, major motorway routes now have DC fast chargers every 60 to 100 km. Tesla's Supercharger network, and networks like Ionity, Electrify America, and Chargefox, can add 150 to 250 km of range in 15 to 30 minutes." },
      { heading: "Practical tips to reduce range anxiety" },
      { list: [
        "Install a home wallbox so you start every morning with a full battery",
        "Set your default charge limit to 80% for daily driving, and 100% before long trips",
        "Use the car's built-in navigation or ABRP to plan long routes with charging stops pre-calculated",
        "Drive the car for a month before judging your range — most new EV owners overcorrect and charge far more frequently than necessary",
      ]},
      { callout: { type: "tip", text: "Most EV owners report that range anxiety disappears within the first few weeks of ownership, once they understand their car's real-world range and develop a charging routine." } },
    ],
  },
  {
    slug: "true-cost-of-public-ev-charging",
    title: "The true cost of public EV charging vs home charging",
    excerpt: "Public charging is convenient but expensive. Understanding the real cost difference between home and public charging is essential for accurate EV running cost estimates.",
    date: "April 24, 2026",
    readTime: "4 min read",
    category: "Charging",
    tags: ["public charging", "home charging", "EV costs", "charging cost"],
    content: [
      { heading: "Why public charging costs matter" },
      { body: "The EV vs petrol cost comparison looks very different depending on where you charge. An EV owner who charges almost entirely at home on a cheap overnight tariff may spend $400 to $600 per year on energy for 15,000 km of driving. One who relies mainly on public DC fast chargers for the same distance may spend $1,400 to $2,000. The gap is significant." },
      { heading: "Home charging: the benchmark" },
      { body: "Home charging on a standard flat tariff in most countries costs between $0.20 and $0.35 per kWh. On a time-of-use overnight tariff, rates can fall to $0.10 to $0.18 per kWh in some markets. For a car using 18 kWh/100km and covering 15,000 km per year, the annual charging cost at $0.25/kWh is $675." },
      { table: {
        headers: ["Charging type", "Typical rate", "Annual cost (15,000 km at 18 kWh/100km)"],
        rows: [
          ["Home — off-peak tariff", "$0.12–$0.18/kWh", "$324–$486"],
          ["Home — standard tariff", "$0.22–$0.30/kWh", "$594–$810"],
          ["Public AC (slow)", "$0.35–$0.55/kWh", "$945–$1,485"],
          ["Public DC fast charge", "$0.55–$0.80/kWh", "$1,485–$2,160"],
        ],
      }},
      { heading: "Pricing structures on public networks" },
      { body: "Public charging networks use different pricing models that can make costs difficult to compare. Some charge per kWh (clearest to compare), some charge per minute (disadvantages slower-charging cars), and some charge a session fee plus a per-kWh rate. Always check the pricing structure of the network you plan to use regularly." },
      { heading: "The mixed-charging reality" },
      { body: "Most EV drivers do most of their charging at home and occasionally use public chargers for longer trips. Selecting 'Mix of both' in our calculator pre-fills a blended rate that reflects this real-world pattern. If you plan to rely heavily on public charging, adjust the electricity rate upward to reflect the network you will use most." },
      { callout: { type: "warning", text: "Roaming fees on some charging networks can add $0.10 to $0.20 per kWh on top of the base rate if you are not a member. Check whether a network subscription plan makes financial sense if you use one network frequently." } },
    ],
  },
  {
    slug: "which-ev-should-i-buy-2026",
    title: "Which EV should I buy in 2026? A practical buyers guide",
    excerpt: "With hundreds of EV models now available, choosing the right one can be overwhelming. Here is a framework for narrowing down the options based on how you actually drive.",
    date: "April 25, 2026",
    readTime: "6 min read",
    category: "Buying",
    tags: ["EV buying guide", "best EV 2026", "EV comparison", "electric car"],
    content: [
      { heading: "Start with your actual driving, not the spec sheet" },
      { body: "Range is the spec most buyers fixate on, but it is rarely the right starting point. A better question is: how far do you typically drive between charging opportunities? If you charge at home every night, a 300 km range car is more than enough for 99 percent of daily use. If you regularly make 400 km motorway runs without stopping, you need more range and should prioritise fast charging speed." },
      { heading: "The key questions to answer before you shortlist" },
      { list: [
        "Do you have access to home charging? If not, where will you mainly charge?",
        "What is your typical daily driving distance? And how often do you do long trips?",
        "Do you need to carry passengers regularly? How much boot space do you need?",
        "Is this a company car (different tax rules apply in most markets)?",
        "What is your budget, and does a government incentive change the effective purchase price?",
      ]},
      { heading: "Budget categories" },
      { body: "The EV market in 2026 spans a wide range. Entry-level city EVs (BYD Dolphin, MG4, Dacia Spring) start around $25,000 to $30,000 with 250 to 350 km of real-world range — more than enough for urban use. Mid-range family EVs (Tesla Model 3, Hyundai Ioniq 6, VW ID.4) sit between $45,000 and $65,000 with 450 to 600 km of real-world range. Premium options (BMW iX, Mercedes EQS, Polestar 3) start from $80,000 upward." },
      { heading: "What to look for beyond range" },
      { list: [
        "Peak DC charging speed — how fast can it add range at a motorway charger? Under 20 minutes for 100 km is the benchmark",
        "Real-world efficiency (kWh/100km) — lower is better and directly reduces your running costs",
        "Software and app ecosystem — how good is the navigation, remote scheduling, and over-the-air update system?",
        "Boot space and seat configuration for your actual use case",
        "Warranty terms, especially the battery warranty period and capacity retention threshold",
      ]},
      { callout: { type: "tip", text: "Test drive at least two or three models before deciding. EV driving dynamics vary more than petrol cars — the difference between a front-wheel-drive and all-wheel-drive EV, or between a high-riding SUV and a low-slung sedan, is significant." } },
      { heading: "Use the calculator to compare running costs" },
      { body: "Once you have a shortlist, use our calculator to compare the annual running costs for each model. Enter the kWh/100km figure for each EV, your local electricity rate, and your annual distance to see the cost difference. A more efficient EV will compound savings over years of ownership." },
    ],
  },
  {
    slug: "ev-vs-petrol-for-business-use",
    title: "EV vs petrol for business use: tax, FBT, and fleet savings",
    excerpt: "For business owners and employees with company cars, tax treatment can make EVs dramatically more attractive than their sticker price suggests.",
    date: "April 26, 2026",
    readTime: "5 min read",
    category: "Tax & Finance",
    tags: ["EV for business", "FBT", "novated lease", "company car", "fleet EV"],
    content: [
      { heading: "Why business use changes the EV calculation" },
      { body: "When an EV is used for business purposes, several tax advantages can apply that do not exist for private buyers. These can substantially reduce the effective cost of the vehicle and shift the break-even point significantly closer to the date of purchase." },
      { heading: "Australia: FBT exemption for EVs" },
      { body: "In Australia, eligible EVs provided as a fringe benefit (including through a novated lease) are exempt from fringe benefits tax provided the car's purchase price is below the luxury car tax threshold ($91,387 in 2025-26). For employees in the 37 to 47 percent tax bracket, a novated lease on an EV can reduce the effective cost by 30 to 40 percent compared to a private purchase and running costs paid from after-tax income." },
      { callout: { type: "info", text: "The Australian FBT exemption covers not just the car but also associated costs: registration, insurance, servicing, and charging at home. Home charging infrastructure may also be included if it is part of the novated lease arrangement." } },
      { heading: "United Kingdom: company car benefit-in-kind" },
      { body: "In the UK, company car benefit-in-kind tax is charged as a percentage of the car's list price, multiplied by the employee's income tax rate. For EVs, the BIK rate is 2 percent in 2025-26, compared to 20 to 37 percent for petrol cars depending on CO₂ emissions. On a £50,000 car for a 40 percent taxpayer, this means annual BIK tax of £400 for an EV versus £4,000 to £7,400 for a petrol equivalent." },
      { heading: "United States: Section 179 and MACRS depreciation" },
      { body: "US businesses can deduct the full purchase price of qualifying EVs in the year of purchase under Section 179, subject to annual limits. Additionally, the $7,500 federal tax credit applies to business purchases where the vehicle meets eligibility criteria. Combined with the fuel and maintenance savings, the total financial case for business EV adoption is often stronger than personal use." },
      { heading: "Fleet considerations" },
      { body: "For fleets running multiple vehicles, the per-vehicle savings compound quickly. A 10-vehicle fleet switching from petrol to EV at 30,000 km per year per vehicle, saving $3,000 per vehicle annually, generates $30,000 in fuel savings per year before any tax treatment. Most fleet managers now run total cost of ownership models rather than purchase price comparisons." },
    ],
  },
  {
    slug: "how-cold-weather-affects-ev-range",
    title: "How cold weather affects EV range — and what you can do about it",
    excerpt: "EV range drops in cold weather. Here is why it happens, how much range you actually lose, and the practical steps that reduce the impact.",
    date: "April 27, 2026",
    readTime: "4 min read",
    category: "Technology",
    tags: ["EV range", "cold weather", "battery performance", "winter driving"],
    content: [
      { heading: "Why cold weather reduces EV range" },
      { body: "Lithium-ion batteries operate less efficiently at low temperatures. The chemical reactions inside the cells slow down, reducing the battery's ability to deliver power quickly and reducing the total usable energy. Additionally, cabin heating in an EV draws directly from the main battery (unlike a petrol car, which uses waste engine heat). Together, these factors can reduce real-world range by 20 to 40 percent at temperatures around -10°C." },
      { heading: "How much range loss to expect" },
      { table: {
        headers: ["Temperature", "Approximate range reduction"],
        rows: [
          ["20°C (comfortable)", "Baseline — official range figures apply"],
          ["5°C", "5–15% reduction"],
          ["-5°C", "20–30% reduction"],
          ["-15°C or below", "30–45% reduction"],
        ],
      }},
      { heading: "The pre-conditioning technique" },
      { body: "Pre-conditioning is the most effective cold-weather strategy. It means warming the cabin and battery to operating temperature while the car is still plugged in, using grid electricity rather than battery energy. Most EVs allow you to schedule pre-conditioning via the companion app or the car's climate settings. Arriving at a warm battery means better performance from the moment you unplug." },
      { list: [
        "Schedule pre-conditioning to complete 15 to 30 minutes before departure",
        "The car uses grid electricity for heating — it does not drain your range before you leave",
        "A pre-conditioned battery also accepts charge faster at public chargers",
        "Some cars allow seat and steering wheel heating to be activated remotely to reduce cabin heating load",
      ]},
      { heading: "Adapting your driving in cold weather" },
      { body: "Use seat heating and heated steering wheel instead of full cabin heating where possible — they use a fraction of the energy. Plan charging stops more conservatively, reducing the distance between stops. Use regenerative braking settings to recover more energy. Avoid rapid acceleration in very cold temperatures when the battery has not yet warmed up." },
      { callout: { type: "info", text: "Heat pump-equipped EVs perform significantly better in cold weather than those with resistive heating only. Heat pumps transfer heat rather than generating it, using 2 to 3 times less energy for the same cabin temperature." } },
    ],
  },
  {
    slug: "ev-maintenance-costs-compared-to-petrol",
    title: "EV maintenance costs vs petrol: what you actually pay over 5 years",
    excerpt: "EVs have fewer moving parts than petrol cars, which translates to lower servicing bills. Here is what the real-world data shows about the maintenance cost difference.",
    date: "April 28, 2026",
    readTime: "5 min read",
    category: "Comparison",
    tags: ["EV maintenance", "servicing costs", "total cost of ownership", "EV vs petrol"],
    content: [
      { heading: "Fewer parts means fewer things to break" },
      { body: "A petrol engine has hundreds of moving parts — pistons, valves, camshafts, belts, alternators, starters, exhaust systems. Each is a potential point of failure and a source of maintenance cost. An EV drivetrain has dramatically fewer components. The electric motor itself has one moving part. This fundamental difference is the reason EV servicing costs are consistently lower." },
      { heading: "What EV owners skip entirely" },
      { list: [
        "Engine oil and filter changes",
        "Spark plug replacement",
        "Timing belt or chain service",
        "Coolant flush (simplified — less critical than petrol)",
        "Exhaust system maintenance or replacement",
        "Clutch replacement (on single-speed EVs)",
        "Air filter replacement (simplified)",
      ]},
      { heading: "What EV owners still pay for" },
      { list: [
        "Tyre replacement — similar to petrol, slightly higher frequency on heavier EVs",
        "Brake fluid — less frequent due to regenerative braking extending brake life",
        "Cabin air filter",
        "Wiper blades",
        "Annual safety inspection where required by law",
        "Software updates — usually over the air and free",
      ]},
      { heading: "5-year maintenance cost comparison" },
      { table: {
        headers: ["Item", "Petrol car (5 years)", "EV (5 years)"],
        rows: [
          ["Oil and filter changes (x10)", "$600–$1,000", "—"],
          ["Spark plugs", "$150–$400", "—"],
          ["Brake service", "$400–$800", "$150–$300"],
          ["Tyres", "$800–$1,200", "$900–$1,400"],
          ["General servicing", "$1,200–$2,000", "$600–$1,000"],
          ["Total estimate", "$3,150–$5,400", "$1,650–$2,700"],
        ],
      }},
      { body: "Figures are indicative averages across mainstream models. Luxury vehicles and high-performance variants in both categories will be higher. The EV figures include the annual service check most manufacturers recommend." },
      { heading: "The battery wildcard" },
      { body: "Battery replacement is the major long-term EV maintenance risk. A replacement battery pack can cost $10,000 to $20,000 for a full replacement, though this is rarely needed within the warranty period. Most real-world data suggests that for drivers covering average distances, battery degradation remains within acceptable limits well beyond 200,000 km. The risk is higher for high-mileage users in hot climates who rely heavily on DC fast charging." },
      { callout: { type: "info", text: "When calculating your EV's total cost of ownership, factor in the annual maintenance saving versus your current car. For many drivers, this saving alone offsets a significant portion of any EV price premium over the ownership period." } },
    ],
  },
  {
  slug: "why-the-upfront-price-of-an-ev-does-not-tell-the-whole-story",
  title: "Why the upfront price of an EV does not tell the whole story",
  excerpt: "Sticker shock is real, but the purchase price of an electric vehicle is only one piece of the puzzle. Here is what Australian buyers should factor in before making a decision.",
  date: "May 1, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["electric vehicles", "total cost of ownership", "EV savings", "Australia", "fuel costs", "EV vs petrol"],
  content: [
    {
      heading: "The sticker price trap",
      body: "Walk into a dealership or browse an EV listing online and the first number that jumps out is the drive-away price. For many Australians, that figure can feel confronting when compared side by side with a comparable petrol car. A mass-market EV might list for $10,000 to $20,000 more than its petrol equivalent, and that gap is enough to send plenty of buyers back to the forecourt for a traditional combustion vehicle. But here is the thing: the purchase price is just the beginning of the story. When you own a car, you pay for it every single day through fuel, servicing, registration, insurance and eventually resale. Focusing only on what you pay at the dealership is a bit like judging a house by its deposit rather than the full mortgage. To make a genuinely informed choice, you need to think about the total cost of ownership over the years you actually plan to drive the car."
    },
    {
      heading: "What is total cost of ownership?",
      body: "Total cost of ownership (TCO) is the full amount a vehicle costs you across its entire life in your hands. It brings together every expense, not just the purchase price, so you can compare two vehicles on an apples-to-apples basis. For most Australians driving 15,000 kilometres per year, the ongoing costs of a petrol car add up quickly, and that is where EVs tend to claw back their higher upfront price. The TCO calculation typically covers the following areas.",
      list: [
        "Purchase price (including any government rebates or stamp duty concessions)",
        "Fuel or electricity costs over your ownership period",
        "Scheduled servicing and maintenance",
        "Registration and compulsory third party insurance",
        "Comprehensive insurance premiums",
        "Loan interest if you are financing",
        "Estimated resale value or depreciation"
      ]
    },
    {
      heading: "Fuel savings: where EVs really shine",
      body: "Petrol prices in Australia have been volatile for years, regularly sitting above $2.00 per litre in capital cities and even higher in regional areas. Charging an EV at home overnight on a standard tariff generally costs the equivalent of around 30 to 50 cents per litre of petrol in energy terms, depending on your electricity plan and the efficiency of the vehicle. For a driver covering 15,000 km per year in a mid-size petrol SUV averaging 9 litres per 100 km, fuel alone can cost $2,700 or more annually at $2.00 per litre. A comparable EV using roughly 18 kWh per 100 km and charged at 25 cents per kWh would cost around $675 per year in electricity. That is a saving of over $2,000 every single year, and over a five-year ownership period that adds up to more than $10,000 back in your pocket before you factor in anything else."
    },
    {
      heading: "Servicing and maintenance costs",
      body: "Electric vehicles have far fewer moving parts than petrol cars. There is no oil to change, no timing belt to replace, no spark plugs, no exhaust system and no multi-speed transmission to service. Battery cooling systems and brake fluid still need attention, and tyres wear as normal, but the overall servicing bill for an EV is meaningfully lower than for a petrol equivalent. Independent studies in Australia and overseas consistently find that EV owners spend around 30 to 40 per cent less on servicing over a typical ownership period. For a petrol car that might cost $800 to $1,200 per year in scheduled servicing, switching to an EV could save you $300 to $500 a year on top of your fuel savings. Over five years that is another $1,500 to $2,500 in the plus column for the electric option."
    },
    {
      callout: {
        type: "tip",
        text: "Use the evrunningcosts.com calculator to plug in your own annual kilometres, local electricity rate and petrol price. The tool will show you a side-by-side five-year cost comparison so you can see your personalised break-even point rather than relying on national averages."
      }
    },
    {
      heading: "Government incentives and concessions in Australia",
      body: "The upfront price gap between EVs and petrol cars can also be narrowed by government incentives, which vary considerably depending on where you live. At the federal level, eligible EVs priced below the luxury car tax threshold are exempt from fringe benefits tax when provided through a novated lease, which can be a significant saving for employees. Several states and territories offer additional benefits such as stamp duty exemptions, registration discounts and cash rebates, though eligibility thresholds and program availability change regularly so it pays to check your state government website before you buy. When you subtract applicable rebates and concessions from the drive-away price, the real out-of-pocket cost of buying an EV often looks considerably more competitive than the advertised sticker price suggests."
    },
    {
      heading: "Depreciation and resale value",
      body: "Depreciation is the single largest cost of car ownership for most Australians, yet it is the one that gets the least attention at purchase time. EVs have had a mixed reputation on this front. Early models from some brands depreciated steeply as newer, longer-range alternatives entered the market. However, more established EV brands have shown competitive residual values, and as the used EV market matures in Australia there is growing buyer confidence in second-hand electric vehicles. When comparing depreciation, it is worth looking at three-year residual value estimates from independent valuation services rather than assuming EVs will always lose more value. In some segments, strong demand for used EVs is actually producing resale values that rival or beat comparable petrol models.",
      callout: {
        type: "info",
        text: "Battery warranty coverage matters for resale. Most mainstream EV manufacturers offer battery warranties of eight years or 160,000 km, whichever comes first. A valid warranty transferable to future owners adds meaningful confidence to the second-hand market."
      }
    },
    {
      heading: "Putting it all together",
      body: "When you add fuel savings, lower servicing costs and applicable government incentives together, many EVs on sale in Australia today reach cost parity with their petrol equivalents somewhere between three and six years of average driving. For buyers planning to keep their vehicle for seven to ten years, the total cost of ownership calculation often favours the EV by a significant margin even when the purchase price is notably higher. The key is to do the sums for your own situation: your annual kilometres, your local electricity and petrol prices, your access to home charging, and any incentives available in your state. A national average will never be as useful as a number tailored to your actual life. That is exactly what the calculator on this site is designed to help you work out, quickly and without any jargon. Before you let a sticker price make the decision for you, give yourself the full picture first."
    }
  ]
},
  {
  slug: "how-to-factor-in-government-incentives-when-comparing-ev-and",
  title: "How to factor in government incentives when comparing EV and petrol costs",
  excerpt: "Australian governments offer a range of rebates, tax breaks and stamp duty exemptions for EVs. Here is how to find what applies to you and include it in your cost comparison.",
  date: "May 3, 2026",
  readTime: "6 min read",
  category: "How-to",
  tags: ["EV incentives", "government rebates", "stamp duty", "FBT exemption", "EV vs petrol", "Australia"],
  content: [
    {
      heading: "Why incentives matter more than most people realise",
      body: "When people sit down to compare the cost of buying an EV versus a petrol car, they usually look at the sticker price, fuel savings and servicing costs. That is a solid start, but it misses a significant piece of the puzzle. Federal and state government incentives can shift the total cost of ownership by thousands of dollars, sometimes enough to tip the comparison firmly in favour of an EV. The tricky part is that incentives vary by state, change over time and apply in different ways depending on whether you are buying as an individual, through a business or via a novated lease. This guide walks you through the main types of incentives available in Australia as of mid-2026, and shows you how to plug them into a proper cost comparison."
    },
    {
      heading: "The main types of incentives on offer",
      body: "Australian EV incentives fall into a handful of broad categories. Understanding which bucket each one sits in helps you work out whether it reduces your upfront cost, your ongoing costs or your tax bill.",
      list: [
        "Purchase rebates and subsidies: A direct reduction in the purchase price, paid by a state or territory government. These have been the most visible incentives in recent years, though availability and amounts vary considerably by state.",
        "Stamp duty exemptions or concessions: Several states waive or reduce stamp duty on new EV purchases, which can save anywhere from a few hundred to a few thousand dollars depending on the vehicle price.",
        "Registration fee discounts: Some states offer reduced annual registration fees for EVs, which adds up over the life of the vehicle.",
        "Federal fringe benefits tax (FBT) exemption: If you are an employee using a novated lease, eligible low-emission vehicles can be fully exempt from FBT, which is one of the most valuable incentives available for salary-packaged vehicles.",
        "Luxury car tax threshold: The LCT threshold for fuel-efficient vehicles is higher than for other cars, meaning some EVs avoid luxury car tax that a comparable petrol vehicle would attract.",
        "Business depreciation incentives: Small businesses may be able to apply instant asset write-off or accelerated depreciation to an EV purchase, reducing taxable income in the year of purchase."
      ]
    },
    {
      heading: "State-by-state snapshot",
      body: "Incentives differ significantly depending on where you live. The table below gives a general overview as of May 2026, but you should always check with your state revenue office or the relevant government website for the most current figures, since these programs are updated regularly.",
      table: {
        headers: ["State/Territory", "Purchase rebate", "Stamp duty exemption", "Registration discount"],
        rows: [
          ["NSW", "No active rebate", "Yes, for eligible EVs under threshold", "No"],
          ["VIC", "No active rebate", "Yes, zero duty on new EVs", "No"],
          ["QLD", "No active rebate", "Yes, full exemption on new EVs", "No"],
          ["SA", "No active rebate", "Yes, full exemption on new EVs", "No"],
          ["WA", "Up to $3,500 rebate (income tested)", "Yes, full exemption", "No"],
          ["TAS", "No active rebate", "Concession available", "Yes, reduced fee"],
          ["ACT", "No active rebate", "Yes, full exemption", "Yes, zero registration"],
          ["NT", "No active rebate", "Partial concession", "No"]
        ]
      }
    },
    {
      heading: "How the FBT exemption works and why it is so powerful",
      body: "The federal FBT exemption is worth understanding in detail because it is often the single biggest incentive available, yet many employees do not know it applies to them. Under the current rules, eligible battery electric vehicles, plug-in hybrid electric vehicles and hydrogen fuel cell vehicles that fall under the luxury car tax threshold for fuel-efficient vehicles can be packaged through a novated lease without attracting fringe benefits tax. In practical terms, this means your employer can deduct your car payments, fuel or charging costs, registration, insurance and servicing from your pre-tax salary. Because you are paying with pre-tax dollars and there is no FBT liability on top, the effective cost of the vehicle can be significantly lower than buying it personally. The saving depends on your marginal tax rate. Someone on a 37 per cent marginal rate saving $15,000 a year in novated lease payments is effectively getting almost $5,600 back each year compared to paying from after-tax income. Over a five-year lease, that is a meaningful difference."
    },
    {
      callout: {
        type: "tip",
        text: "If your employer offers salary packaging, ask your HR or payroll team whether they have a novated lease provider set up. Even if EVs are not currently on your radar, understanding the FBT exemption before you buy could save you thousands. Some novated lease providers have online calculators that can show you your personalised after-tax saving in minutes."
      }
    },
    {
      heading: "How to include incentives in your cost comparison",
      body: "Once you know which incentives apply to your situation, you need to account for them correctly in your comparison. Here is a simple approach that works whether you are doing the maths yourself or using a calculator like ours.",
      list: [
        "Start with the drive-away price: Get a real quote including on-road costs. If a state stamp duty exemption applies, make sure the dealer or finance provider has already excluded stamp duty from the total.",
        "Subtract any direct purchase rebate: If your state offers a cash rebate at the time of purchase, subtract this from the drive-away price to get your effective purchase cost.",
        "Adjust for LCT if relevant: If the EV you are considering falls under the fuel-efficient LCT threshold but a comparable petrol vehicle does not, note that the petrol car carries an additional tax that should be reflected in its purchase price.",
        "Account for the FBT exemption as an annual saving: If you are using a novated lease, calculate your annual pre-tax salary packaging amount and apply your marginal tax rate to find the annual tax saving. Add this up over the lease term.",
        "Include ongoing cost differences: Lower registration fees and any ongoing government incentives for charging infrastructure should be counted as annual savings.",
        "Use a net present value approach for multi-year comparisons: Money saved in year four is worth slightly less than money saved today. For a rigorous comparison, discount future savings at a modest rate, around 4 to 6 per cent, to bring everything back to today's dollars."
      ]
    },
    {
      heading: "Common mistakes to avoid",
      body: "Even well-informed buyers make errors when factoring in incentives. A few things to watch out for.",
      list: [
        "Counting an incentive you are not eligible for: Some rebates are income-tested, capped at certain vehicle prices or only available on new vehicles. Always check the eligibility criteria.",
        "Forgetting that incentives are taxable in some cases: Business buyers should check with their accountant, since some incentives may need to be declared as income or reduce the asset's cost base for depreciation purposes.",
        "Assuming incentives will last: State rebates in particular have come and gone quickly in recent years. If you are planning to buy in six months, do not assume a current program will still be running.",
        "Double-counting the FBT benefit: If you are comparing a novated lease EV against a personally financed petrol car, make sure you are comparing like for like. The FBT saving only applies under a novated lease structure.",
        "Ignoring future incentive changes: Some states have announced plans to introduce road-user charges for EVs as EV uptake grows. These are real costs that should be factored into longer-term comparisons."
      ]
    },
    {
      heading: "Using our calculator to pull it all together",
      body: "Our EV vs petrol calculator lets you enter your state, purchase method and vehicle price so it can automatically apply the relevant stamp duty exemption and flag any available rebates. For FBT and novated lease scenarios, you can enter your gross income and the calculator will estimate your marginal tax rate and show the after-tax cost alongside a standard purchase comparison. If you are unsure which incentives apply to you, start with the calculator's guided mode and it will ask you a few simple questions to work out your situation. The goal is to give you a single, comparable total cost of ownership figure for an EV and a petrol alternative so you can make a genuinely informed decision rather than one based on the sticker price alone.",
      callout: {
        type: "info",
        text: "Incentive amounts and eligibility rules change regularly. We update our calculator whenever state or federal programs change, but for large purchases it is always worth confirming current figures directly with your state revenue office or a financial adviser."
      }
    }
  ]
},
  {
  slug: "electric-cars-vs-petrol-cars-which-has-lower-lifetime-emissi",
  title: "Electric cars vs petrol cars: which has lower lifetime emissions and costs?",
  excerpt: "We break down the real numbers behind electric and petrol cars in Australia, covering lifetime emissions, running costs, and what it all means for your hip pocket.",
  date: "May 10, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "emissions", "running costs", "Australia", "EV", "lifetime cost"],
  content: [
    {
      heading: "The big question Australians are asking",
      body: "With fuel prices stubbornly high and electricity rates shifting constantly, more Australians than ever are wondering whether switching to an electric vehicle actually makes sense. Is it better for the environment? Is it cheaper over the long run? And how do you even compare the two when so many variables are involved? This post walks through the key numbers so you can make a genuinely informed decision, whether you are shopping for your next car today or just curious about how it all stacks up."
    },
    {
      heading: "Lifetime emissions: the full picture",
      body: "A common argument against EVs is that manufacturing the battery produces a large carbon footprint, sometimes called the 'carbon debt'. That is true to a degree. Producing an EV, particularly the battery pack, does generate more emissions upfront than building a comparable petrol car. Studies generally estimate that manufacturing an EV produces roughly 70 to 100 percent more emissions than manufacturing a petrol car of similar size. However, this debt is paid back over time through lower operational emissions. In Australia, the national electricity grid has been getting cleaner every year as coal plants close and renewable energy capacity grows. As of 2026, the average grid emissions intensity sits around 0.45 to 0.50 kg of CO2-equivalent per kilowatt hour, depending on your state. That figure continues to fall. Over a 10 to 15 year ownership period, a typical EV driven in Australia will produce significantly fewer total lifecycle emissions than an equivalent petrol vehicle, even when you factor in battery production. If you are in South Australia, Tasmania, or the ACT, where renewable penetration is especially high, the emissions advantage of an EV is even more pronounced."
    },
    {
      heading: "How do running costs compare?",
      body: "This is where EVs tend to shine most clearly for Australian drivers. Electricity is generally cheaper per kilometre than petrol, and EVs have far fewer moving parts, which means lower servicing costs over time. Here is a rough comparison based on average Australian conditions in 2026.",
      table: {
        headers: ["Cost category", "Petrol car (per year)", "Electric car (per year)"],
        rows: [
          ["Fuel / charging", "$2,800 (at $2.00/L, 15,000 km)", "$600 (home charging at $0.30/kWh)"],
          ["Servicing", "$800 to $1,200", "$300 to $500"],
          ["Registration", "$700 to $900", "$700 to $900"],
          ["Insurance", "$1,200 to $1,800", "$1,300 to $1,900"],
          ["Total (approx.)", "$5,500 to $6,700", "$2,900 to $3,900"]
        ]
      }
    },
    {
      heading: "The upfront cost gap is narrowing",
      body: "One of the biggest sticking points for EV adoption in Australia has been the higher purchase price. That gap is closing. Entry-level EVs are now available from around $40,000 to $45,000 drive-away, and the used EV market has matured considerably. When you spread the purchase price premium over a typical ownership period and account for lower running costs, many EVs now reach total cost of ownership parity with petrol equivalents within four to seven years, sometimes sooner if you drive high annual kilometres. The Australian Government's Fringe Benefits Tax exemption for eligible EVs under the luxury car tax threshold also makes salary packaging an EV an attractive option for employees, effectively reducing the net cost significantly."
    },
    {
      heading: "Factors that tip the balance",
      body: "Not every situation is the same. Several factors will influence whether an EV or a petrol car comes out ahead for you personally.",
      list: [
        "Annual kilometres driven: the more you drive, the faster you recoup the EV purchase premium through fuel savings.",
        "Your electricity tariff: if you can charge on an off-peak or controlled load rate (often as low as $0.10 to $0.15 per kWh overnight), your savings increase substantially.",
        "Access to home charging: renters or apartment dwellers without dedicated charging may rely more on public charging, which costs more per kWh.",
        "Your state's grid mix: Queensland and Victoria still have higher grid emissions intensity than SA or Tasmania, so the emissions benefit varies by location.",
        "Vehicle type and size: larger EVs with bigger batteries have a higher manufacturing footprint to overcome.",
        "Resale value: EV resale values have stabilised but can still vary significantly by brand and battery condition.",
        "Government incentives: some states still offer stamp duty exemptions or rebates that reduce the upfront gap."
      ]
    },
    {
      callout: {
        type: "tip",
        text: "Use our EV vs petrol calculator to plug in your own numbers, including your postcode, annual kilometres, electricity tariff, and vehicle models. It will estimate your personalised lifetime cost and emissions comparison in under two minutes."
      }
    },
    {
      heading: "What about the charging network?",
      body: "Range anxiety was a legitimate concern a few years ago but it has diminished significantly. Australia's fast-charging network along major highways and in metropolitan areas has grown rapidly, with networks like Chargefox, Evie, Tesla Supercharger, and BP Pulse covering most populated routes. For daily driving, the vast majority of Australians travelling under 200 kilometres per day will rarely if ever need a public fast charger, as overnight home charging is sufficient. Long road trips do require a bit more planning than filling up at a servo, but with apps and in-car navigation improving, this is increasingly a minor inconvenience rather than a dealbreaker."
    },
    {
      heading: "So which should you choose?",
      body: "For most Australians who drive regularly, own or have access to home charging, and plan to keep their vehicle for more than five years, an electric car will likely deliver lower lifetime costs and lower lifetime emissions than a comparable petrol vehicle. The case is strongest if you drive high annual kilometres, have access to cheap overnight electricity, and live in a state with a cleaner grid. That said, petrol cars still make practical sense in some situations, particularly for people in very remote areas with limited charging infrastructure, those who cannot install a home charger, or those who need the flexibility of a vehicle type not yet well represented in the EV market, such as certain utes and larger four-wheel drives (though that segment is changing quickly too). The honest answer is that the right choice depends on your personal circumstances, and a good calculator can do the heavy lifting for you.",
      callout: {
        type: "info",
        text: "Australia's average grid emissions intensity is projected to drop further as more renewable capacity comes online over the next decade. An EV you buy today will produce even lower operational emissions in five years than it does now, making the lifetime emissions case for EVs stronger the longer you own one."
      }
    }
  ]
},
  {
  slug: "how-to-compare-the-total-cost-of-ownership-for-any-ev-and-pe",
  title: "How to compare the total cost of ownership for any EV and petrol model",
  excerpt: "Sticker price is only part of the story. Here is how to calculate the true long-term cost of an electric vehicle versus a petrol car so you can make a confident decision.",
  date: "May 17, 2026",
  readTime: "7 min read",
  category: "How-to",
  tags: ["total cost of ownership", "EV vs petrol", "calculator", "running costs", "Australia"],
  content: [
    {
      heading: "Why sticker price alone will mislead you",
      body: "Walk into any dealership and the price on the windscreen feels like the whole story. But for most Australians, a car is a five-to-ten-year commitment, and the purchase price is often a smaller piece of the total spend than you might expect. Fuel, servicing, insurance, registration, depreciation and financing costs all stack up over time. An EV that looks $15,000 more expensive at the point of sale can easily end up cheaper over a typical ownership period once you account for lower running costs. The only way to know for certain is to compare total cost of ownership, or TCO, rather than just the drive-away price."
    },
    {
      heading: "What total cost of ownership actually includes",
      body: "TCO is the sum of every dollar you spend on a vehicle from the day you buy it to the day you sell or scrap it. For a fair apples-to-apples comparison between an EV and a petrol car, you need to include the same categories for both. Here are the main cost buckets to consider:",
      list: [
        "Purchase price (or deposit plus loan repayments if financing)",
        "Fuel or electricity costs based on how many kilometres you drive each year",
        "Scheduled servicing and maintenance",
        "Tyres and consumables",
        "Registration and compulsory third-party insurance",
        "Comprehensive insurance premiums",
        "Depreciation over the ownership period",
        "Any government rebates or stamp duty concessions you are eligible for",
        "Home charger installation cost if buying an EV"
      ]
    },
    {
      heading: "Step-by-step: how to run the comparison",
      body: "Once you know which cost categories to include, the process is straightforward. Work through each step below and you will end up with a reliable annual and lifetime cost figure for each vehicle.",
    },
    {
      subheading: "Step 1: Set your ownership period and annual kilometres",
      body: "Decide how long you plan to keep the car and roughly how far you drive each year. The Australian average is around 13,000 km per year, but your actual figure matters a lot. The more you drive, the more fuel or energy savings compound in favour of an EV."
    },
    {
      heading: "Step 2: calculate fuel and energy costs",
      body: "For the petrol car, multiply your annual kilometres by the vehicle's fuel consumption (litres per 100 km) and then by the current petrol price in your area. Petrol prices vary significantly across states and between city and regional areas, so use a figure that reflects your real-world fill-ups. For the EV, multiply your annual kilometres by the vehicle's energy consumption (kWh per 100 km) and then by your home electricity rate. Most home chargers in Australia deliver electricity at somewhere between 20 and 35 cents per kWh depending on your plan and state. If you charge partly at public fast chargers, factor in those higher rates too. A realistic split for most EV owners is roughly 80 per cent home charging and 20 per cent public charging.",
      callout: {
        type: "tip",
        text: "If you have rooftop solar, your effective charging cost could be close to zero for daytime top-ups. Use your solar feed-in tariff as a proxy for the true cost of the electricity you are diverting to your car rather than exporting."
      }
    },
    {
      heading: "Step 3: estimate servicing and maintenance",
      body: "This is where EVs tend to have a clear structural advantage. EVs have no oil changes, no timing belts, fewer brake wear issues thanks to regenerative braking, and generally simpler drivetrains. Industry data consistently puts EV servicing costs at 30 to 50 per cent lower than equivalent petrol vehicles over a five-year period. For a ballpark figure, budget around $300 to $500 per year for EV servicing (tyre rotations, cabin air filters, software checks) versus $800 to $1,500 per year for a petrol car depending on the model and service intervals."
    },
    {
      heading: "Step 4: account for depreciation and resale value",
      body: "Depreciation is the single largest cost for most car owners and it is easy to overlook. The difference between what you pay and what you eventually sell the car for is a real cost, even if it does not show up as a monthly bill. EV resale values in Australia have stabilised considerably since the early 2020s as the used EV market has matured. Popular models from reputable manufacturers now hold their value reasonably well. Check recent private sale and auction data on sites like RedBook or CarsGuide for the specific models you are comparing rather than relying on rules of thumb.",
      callout: {
        type: "info",
        text: "Some states still offer stamp duty exemptions or reduced rates for new EVs. Check your state revenue office website for the current rules before finalising your numbers, as these concessions can shift the purchase price comparison meaningfully."
      }
    },
    {
      heading: "Use our calculator to pull it all together",
      body: "Doing all of this manually in a spreadsheet is absolutely possible, but it takes time and it is easy to miss a variable or use an outdated figure. Our TCO calculator on ev-vs-petrol-calc.com is designed specifically for Australian conditions. It pulls in current average fuel prices by state, lets you enter your actual electricity tariff, and applies up-to-date servicing benchmarks for hundreds of EV and petrol models available in Australia. You can adjust every assumption to match your situation and see instantly how the lifetime costs shift. The output shows you a year-by-year cost breakdown and a clear crossover point where the EV becomes cheaper in cumulative terms. For most drivers doing average kilometres, that crossover happens somewhere between year two and year four.",
      callout: {
        type: "warning",
        text: "Be cautious of comparisons you find on manufacturer websites or in press releases. They often use best-case fuel consumption figures, low petrol prices or high electricity rates to favour their own product. Always use your real-world numbers."
      }
    },
    {
      heading: "Making a decision that suits your situation",
      body: "A TCO comparison gives you the financial picture, but it is worth remembering that numbers alone do not capture everything. Your access to home charging, how often you drive long distances, whether you live in a regional area with limited public charging, and even how much you enjoy driving a particular car all factor into the right choice for you. That said, the maths for many Australian drivers now favours EVs over a typical ownership period, particularly for people who drive above average kilometres and can charge at home overnight. Running the comparison with your own figures is the best way to find out where the line sits for your circumstances."
    }
  ]
},
  {
  slug: "how-fuel-price-volatility-makes-the-case-for-switching-to-an",
  title: "How fuel price volatility makes the case for switching to an electric car",
  excerpt: "Petrol prices in Australia have always been unpredictable, but recent swings are making drivers rethink their next car. Here's how fuel price volatility strengthens the financial argument for going electric.",
  date: "May 24, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["fuel prices", "electric vehicles", "running costs", "EV savings", "petrol vs electric", "Australia"],
  content: [
    {
      heading: "The petrol price rollercoaster is getting worse",
      body: "If you've filled up your tank lately, you already know the pain. Australian petrol prices have always moved in cycles, but the swings have become sharper and harder to predict. One week you're paying $1.75 per litre, the next it's crept past $2.20. Global oil markets, the Australian dollar, refinery issues, and geopolitical tensions all feed into what you pay at the bowser. And none of those factors are going away anytime soon. For households trying to budget, this unpredictability is genuinely stressful. It makes it very difficult to know what your car will actually cost you from one month to the next."
    },
    {
      heading: "Why electricity costs are more stable",
      body: "Electricity prices in Australia are not immune to change either. We've seen increases over recent years tied to energy market reforms and infrastructure investment. But there's a crucial difference: electricity price changes tend to be gradual, announced in advance, and far less dramatic than the week-to-week swings you see at the petrol pump. If you're on a fixed-rate electricity plan, your charging cost per kilometre is essentially locked in. Better still, if you have solar panels at home, a significant portion of your charging can come at near-zero cost. That kind of cost certainty is something petrol drivers simply cannot access."
    },
    {
      heading: "What the numbers actually look like",
      body: "Let's put some rough figures around this. At $2.00 per litre, a petrol car averaging 10 litres per 100 km costs around $20 per 100 km in fuel alone. At $1.75 per litre, that drops to $17.50. At $2.25, it jumps to $22.50. Your monthly fuel spend can vary by $30 to $60 or more just because of market forces you can't control. An average EV in Australia uses roughly 15 to 18 kWh per 100 km. At a typical off-peak home charging rate of around $0.15 per kWh, that works out to roughly $2.25 to $2.70 per 100 km. Even at peak grid rates of $0.35 per kWh, you're looking at around $5.25 to $6.30 per 100 km. The difference is substantial, and the EV side of that equation barely moves.",
      table: {
        headers: ["Scenario", "Cost per 100 km", "Monthly cost (1,500 km)"],
        rows: [
          ["Petrol at $1.75/L (10L/100km)", "$17.50", "$262.50"],
          ["Petrol at $2.00/L (10L/100km)", "$20.00", "$300.00"],
          ["Petrol at $2.25/L (10L/100km)", "$22.50", "$337.50"],
          ["EV at $0.15/kWh (16kWh/100km)", "$2.40", "$36.00"],
          ["EV at $0.35/kWh (16kWh/100km)", "$5.60", "$84.00"]
        ]
      }
    },
    {
      heading: "The hidden cost of uncertainty",
      body: "Beyond the dollars and cents, there's a real cognitive and emotional cost to fuel price volatility. Budgeting for a household becomes harder when one of your regular expenses can shift by 20 to 30 per cent without warning. Families making decisions about longer road trips, daily commutes, or whether to take on extra driving for work often factor in this uncertainty in ways that quietly affect quality of life. Switching to an EV doesn't just save money in most scenarios. It also removes a major source of financial unpredictability from your monthly budget. That peace of mind has real value, even if it doesn't show up neatly on a spreadsheet."
    },
    {
      heading: "Factors that make the switch even more compelling right now",
      list: [
        "The range of affordable EVs available in Australia has expanded significantly, with more models under $50,000 than ever before.",
        "Many state governments still offer stamp duty exemptions or rebates for new EV purchases, reducing the upfront cost gap.",
        "Home solar installation rates in Australia are among the highest in the world, meaning many households can charge for very little.",
        "Public charging infrastructure has improved considerably, making range anxiety less of a practical concern for most drivers.",
        "EV servicing costs are generally lower than petrol vehicles due to fewer moving parts and no need for oil changes.",
        "Time-of-use electricity tariffs allow savvy EV owners to charge overnight at the cheapest possible rates."
      ]
    },
    {
      callout: {
        type: "tip",
        text: "Use the EV vs Petrol Calculator on this site to plug in your own driving habits, local electricity rate, and the current petrol price in your area. It shows you a personalised breakeven point and long-term savings estimate, so you can see exactly where you stand rather than relying on generic figures."
      }
    },
    {
      heading: "What about the upfront cost?",
      body: "The most common objection to switching to an EV is the higher purchase price compared to an equivalent petrol car. It's a fair point. Entry-level EVs typically cost more upfront than a comparable petrol hatchback or SUV. But the calculation changes significantly when you factor in lower running costs over time. For drivers covering 15,000 km or more per year, many EVs reach cost parity with their petrol equivalents within three to five years, sometimes sooner if petrol prices spike. The key is to look at the total cost of ownership over the life of the vehicle, not just the sticker price on the lot. A car you own for seven to ten years will accumulate a lot of fuel costs, and every time petrol prices surge, that total grows."
    },
    {
      heading: "Is now a good time to make the switch?",
      body: "For many Australian drivers, the answer is yes, particularly if you do a reasonable amount of driving, have access to home charging, and are due for a new car anyway. The financial case has never been stronger, and the practical barriers around range and charging have come down considerably. That said, switching isn't right for everyone. If you live in a regional area with limited charging infrastructure, drive very low annual kilometres, or rely heavily on long interstate hauls without convenient charging stops, you may want to wait a little longer. The best approach is to run your own numbers. Use a calculator that accounts for your actual driving patterns, your electricity rate, and realistic petrol price scenarios. The results might surprise you.",
      callout: {
        type: "info",
        text: "Fuel price forecasts are notoriously unreliable, but historical data shows Australian petrol prices have trended upward over the long term with frequent short-term spikes. Building that volatility into your cost comparison gives you a much more realistic picture than assuming prices stay flat."
      }
    }
  ]
},
  {
  slug: "how-many-miles-do-you-need-to-drive-before-an-ev-pays-off",
  title: "How many miles do you need to drive before an EV pays off?",
  excerpt: "Buying an electric vehicle costs more upfront than a comparable petrol car, but lower running costs mean you eventually come out ahead. Here is how to work out your personal break-even point as an Australian driver.",
  date: "June 1, 2026",
  readTime: "7 min read",
  category: "Calculator guide",
  tags: ["electric vehicles", "break-even", "running costs", "EV savings", "Australia"],
  content: [
    {
      heading: "The big question every EV buyer asks",
      body: "When you are staring down a sticker price that can be $10,000 to $30,000 higher than a comparable petrol car, it is only natural to wonder whether you will ever actually save money. The good news is that for most Australian drivers the answer is yes. The catch is that the payoff depends heavily on how much you drive, what you pay for electricity, and what petrol costs in your area. There is no single magic number that applies to everyone, but this guide will walk you through the logic so you can find your own break-even point."
    },
    {
      heading: "Why kilometres matter more than years",
      body: "Most break-even guides talk about years, but kilometres driven is the more honest measure. A tradie who racks up 35,000 km a year will hit break-even far sooner than a retiree doing 8,000 km a year, even if they both buy the same car on the same day. Every kilometre you drive in an EV instead of a petrol car generates a saving on fuel. The more you drive, the faster those savings stack up to cancel out the premium you paid at the dealership. That is why the question in the title is really the right one to ask."
    },
    {
      heading: "The numbers behind a typical Australian comparison",
      body: "Let us use a realistic mid-range example to make this concrete. Assume you are comparing a popular electric SUV priced at $65,000 against a similar petrol SUV at $48,000. That is a $17,000 price gap to recover. Here is what the running cost difference looks like on a per-kilometre basis using mid-2026 Australian averages.",
      table: {
        headers: ["Cost item", "Petrol SUV", "Electric SUV"],
        rows: [
          ["Fuel or electricity cost per 100 km", "$14.50 (at $2.10/L, 6.9L/100km)", "$3.60 (at 30 kWh/100km, 12c/kWh home charging)"],
          ["Annual servicing estimate", "$900", "$350"],
          ["Registration and insurance (similar)", "$1,800", "$1,800"],
          ["Total annual cost at 15,000 km", "$4,875", "$2,210"],
          ["Annual saving with EV", "", "$2,665"]
        ]
      }
    },
    {
      heading: "Calculating your break-even kilometre figure",
      body: "With a $17,000 price premium and a saving of roughly $2,665 per year at 15,000 km, you would break even in about 6.4 years. But what if you drive more? At 25,000 km a year the annual saving scales up to around $4,440, and you hit break-even in about 3.8 years. At 8,000 km a year it blows out to roughly 12 years, which may be longer than you plan to keep the car. In total kilometres driven, break-even for this example sits at around 95,000 to 100,000 km regardless of how quickly you accumulate them. That is a useful anchor number to keep in mind."
    },
    {
      callout: {
        type: "tip",
        text: "Use the ev-vs-petrol-calc.com calculator to plug in your own numbers. Enter your actual postcode electricity rate, your local petrol price, and your real annual kilometres, and the tool will show you a personalised break-even chart in seconds."
      }
    },
    {
      heading: "Factors that move the break-even point closer or further away",
      body: "The example above uses averages, but your situation may be quite different. Here are the main levers that will shift your personal break-even distance.",
      list: [
        "Home charging rate: If you are on a controlled-load or off-peak tariff as low as 8 to 10 cents per kWh, your electricity cost per kilometre drops significantly and break-even arrives sooner.",
        "Solar panels: Charging from rooftop solar can push the effective cost per kilometre close to zero during daylight hours, which dramatically improves the EV case.",
        "Petrol prices: Every time the bowser price rises, your petrol car costs more to run and your EV break-even point moves closer.",
        "Government incentives: Some states still offer stamp duty exemptions or rebates on new EVs in 2026. These reduce your effective price premium and shorten the payback period.",
        "EV model efficiency: A more efficient EV (using fewer kWh per 100 km) will save more per kilometre. Check the energy consumption figure, not just the range.",
        "Resale value: EVs from reputable brands have been holding their value reasonably well. A stronger resale value effectively reduces the total cost of ownership.",
        "Servicing savings: EVs have no oil changes, fewer brake replacements thanks to regenerative braking, and simpler drivetrains. These savings compound over time.",
        "Public charging habits: If you rely heavily on fast chargers at highway stops or shopping centres, your per-kilometre electricity cost rises and the savings narrow."
      ]
    },
    {
      heading: "A quick rule of thumb for Australian drivers",
      body: "If you drive more than 20,000 km per year and you have access to home charging, an EV will almost certainly pay off within five years for most models currently on sale in Australia. If you drive under 10,000 km per year, the financial case alone is unlikely to be compelling unless the price gap is small or you charge almost entirely on cheap solar. For drivers in the middle, the calculator on this site is the fastest way to get a clear answer without working through the maths yourself."
    },
    {
      heading: "The bottom line",
      callout: {
        type: "info",
        text: "Break-even is not just about kilometres. It is the combination of your price premium, your electricity tariff, your petrol spending, and how long you plan to own the car. Run your own numbers before you decide."
      },
      body: "There is no universal answer to how many kilometres you need to drive before an EV pays off, but for a typical Australian household driving around 15,000 km per year and charging at home, the break-even point tends to fall somewhere between 80,000 and 120,000 km. Many drivers reach that mark within five to eight years. If you drive more, you get there faster. The best thing you can do is stop relying on averages and spend two minutes entering your own figures into the calculator. You might be pleasantly surprised by how soon your EV starts paying you back."
    }
  ]
},
  {
  slug: "how-driving-habits-change-the-cost-equation-for-electric-vs",
  title: "How driving habits change the cost equation for electric vs petrol cars",
  excerpt: "Your annual kilometres, charging routine and daily commute all shift the maths on whether an EV or petrol car saves you money. Here is what Australian drivers need to know.",
  date: "June 8, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "running costs", "driving habits", "Australia", "EV savings", "cost comparison"],
  content: [
    {
      heading: "Why one-size-fits-all comparisons miss the point",
      body: "You have probably seen headlines claiming EVs save drivers thousands of dollars a year. You might have also seen the counterargument that the upfront cost makes them a bad deal. Both claims can be true at the same time, depending entirely on how you drive. The distance you cover each week, where you charge, how you use your car and even the time of day you plug in all affect which option works out cheaper over the life of the vehicle. This post breaks down the key driving habits that shift the numbers so you can make a decision based on your actual lifestyle rather than someone else's average."
    },
    {
      heading: "Annual kilometres: the single biggest lever",
      body: "The more you drive, the faster an EV pays back its higher purchase price. Petrol costs in Australia have hovered well above $2 per litre in most capital cities, and a typical petrol car uses around 8 to 11 litres per 100 km. An EV covering the same distance draws roughly 15 to 20 kWh per 100 km, which at average grid electricity prices costs a fraction of the equivalent fuel bill. If you are driving 25,000 km or more each year, the fuel savings stack up quickly and the breakeven point against a comparable petrol car arrives sooner. If you are only clocking 8,000 km a year, the savings are real but slower to accumulate, meaning the maths tilts more towards the purchase price difference.",
      table: {
        headers: ["Annual km", "Est. petrol fuel cost", "Est. EV charging cost", "Annual saving"],
        rows: [
          ["8,000 km", "$1,760", "$480", "$1,280"],
          ["15,000 km", "$3,300", "$900", "$2,400"],
          ["25,000 km", "$5,500", "$1,500", "$4,000"],
          ["40,000 km", "$8,800", "$2,400", "$6,400"]
        ]
      }
    },
    {
      heading: "Home charging vs public charging: a big cost difference",
      body: "One of the most important factors in the EV cost equation is where you charge. Home charging overnight, particularly on an off-peak tariff, is far cheaper than using a public fast charger. Many Australian energy retailers offer overnight rates below 15 cents per kWh, while public DC fast chargers can cost 55 to 75 cents per kWh or more. If you live in a house with a dedicated charger and you plug in each night, your per-kilometre energy cost is very low. If you rely primarily on public charging, say because you live in an apartment without charging access, the economics shift considerably. Some apartment dwellers and renters find that public charging costs eat into the savings they expected from switching."
    },
    {
      callout: {
        type: "tip",
        text: "If you have solar panels at home, charging your EV during the middle of the day using your own generated electricity can bring the effective cost per kilometre close to zero. Factor this into your calculation if you have or plan to install rooftop solar."
      }
    },
    {
      heading: "Trip type matters: city driving vs highway driving",
      body: "EVs shine in stop-and-go city traffic. Regenerative braking recovers energy each time you slow down, which means urban driving is far more efficient for an EV than for a petrol vehicle. Petrol engines tend to run more efficiently at steady highway speeds, so the gap between EV and petrol running costs narrows a little on long country trips. For drivers who do mostly urban commuting, the efficiency advantage of an EV is at its strongest. For those spending hours on regional highways every week, the savings are still real but slightly smaller on a per-kilometre basis. Range anxiety is also more relevant for frequent long-distance drivers, though Australia's fast-charging network has expanded significantly in recent years.",
      list: [
        "City and suburban commuters get the best efficiency from regenerative braking",
        "Highway driving narrows the efficiency gap slightly but EVs are still cheaper to run",
        "Long-distance regional drivers should check fast-charger locations along their regular routes",
        "Petrol cars do not require any charging infrastructure planning",
        "Mixed driving typical of most Australians still favours EVs on running costs"
      ]
    },
    {
      heading: "How often you service your car affects the total cost",
      body: "EVs have fewer moving parts than internal combustion engine vehicles. There is no oil to change, no timing belt to replace, no transmission fluid and fewer brake pad replacements thanks to regenerative braking. The average Australian petrol car owner spends somewhere between $500 and $1,200 per year on scheduled maintenance depending on the vehicle and service history. EV servicing costs are generally lower, often in the range of $200 to $500 annually for tyre rotations, cabin air filters and software checks. Over a five-year ownership period, this difference can add up to several thousand dollars and should be included in any honest comparison."
    },
    {
      heading: "The breakeven point: what it means for your situation",
      body: "The breakeven point is how long it takes for the combined running cost savings of an EV to offset its higher purchase price compared to a similar petrol car. High annual kilometres, home charging, urban driving and lower servicing costs all push the breakeven point earlier. Low annual kilometres, reliance on public fast charging and a very competitive petrol car price all push it later. For a typical Australian driver covering around 15,000 km per year with home charging, the breakeven on a mid-range EV compared to a comparable petrol model currently sits somewhere between three and six years depending on the specific vehicles. Our calculator on this site lets you plug in your own numbers to get a personalised estimate.",
      callout: {
        type: "info",
        text: "Use the EV vs Petrol Calculator on this site to enter your actual annual kilometres, charging method, electricity tariff and fuel price. The result will be specific to your driving profile rather than a national average."
      }
    },
    {
      heading: "A few habits worth reviewing before you decide",
      body: "Before committing to either an EV or sticking with petrol, it is worth honestly assessing a few things about how you actually use your car day to day. Small details can shift the numbers more than you might expect.",
      list: [
        "Check your odometer history: how many kilometres did you drive in the last 12 months?",
        "Assess your charging access: do you have off-street parking with power access at home?",
        "Consider your typical trip profile: mostly short urban trips, long highway runs or a mix?",
        "Look at your current servicing costs and factor in how long you plan to keep the vehicle",
        "If you have solar panels, calculate how much free or low-cost charging you could realistically do",
        "Think about whether your driving patterns might change in the next few years"
      ]
    }
  ]
},
  {
  slug: "how-electricity-prices-affect-the-savings-from-switching-to",
  title: "How electricity prices affect the savings from switching to an EV",
  excerpt: "Your electricity rate is one of the biggest variables in the EV savings equation. Here is what Australian drivers need to know before making the switch.",
  date: "June 15, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["electricity prices", "EV savings", "running costs", "Australia", "charging"],
  content: [
    {
      heading: "The fuel cost equation has changed",
      body: "When Australians talk about switching to an electric vehicle, the conversation almost always lands on fuel savings. Petrol prices are visible and painful, updated on a big sign at every servo you drive past. Electricity costs, on the other hand, are buried in a quarterly bill and vary enormously depending on where you live, who your retailer is, and when you charge. That variability matters a lot. Two EV owners driving identical cars the same number of kilometres each year can end up with very different savings simply because of their electricity rate. Understanding how your rate affects the numbers is one of the most useful things you can do before you commit to going electric."
    },
    {
      heading: "Why electricity rates vary so much in Australia",
      body: "Australia does not have a single national electricity market in the way it has a single petrol price benchmark. Retail electricity prices differ by state, by distributor network, by tariff type, and by retailer plan. In 2026, flat-rate residential tariffs across the country range from roughly 25 cents per kilowatt-hour in parts of Queensland to over 40 cents per kilowatt-hour in South Australia. Add solar feed-in tariffs, time-of-use plans, and EV-specific tariffs into the mix and the spread widens further. The rate you are actually paying right now might be quite different from the default rate your neighbour is on, even if you live on the same street.",
      list: [
        "Flat-rate tariffs: a single price per kWh regardless of when you use power",
        "Time-of-use tariffs: cheaper off-peak rates (often overnight) and more expensive peak rates",
        "EV-specific tariffs: some retailers offer dedicated low overnight rates for EV charging",
        "Solar self-consumption: if you have rooftop solar, charging during the day can reduce your effective cost to near zero",
        "Controlled load tariffs: a separate cheaper circuit, sometimes available for EV charging in certain networks"
      ]
    },
    {
      heading: "How the rate changes your annual savings",
      body: "Let us look at a concrete example. Assume you drive 15,000 kilometres per year in a mid-size EV with an efficiency of 18 kWh per 100 km. That means you consume around 2,700 kWh of electricity annually for driving. Now compare that against a petrol equivalent consuming 8 litres per 100 km, with petrol at $2.00 per litre.",
      table: {
        headers: ["Electricity rate (per kWh)", "Annual electricity cost", "Annual petrol cost", "Annual saving"],
        rows: [
          ["$0.25", "$675", "$2,400", "$1,725"],
          ["$0.30", "$810", "$2,400", "$1,590"],
          ["$0.35", "$945", "$2,400", "$1,455"],
          ["$0.40", "$1,080", "$2,400", "$1,320"],
          ["$0.10 (solar or EV tariff)", "$270", "$2,400", "$2,130"]
        ]
      }
    },
    {
      heading: "The solar charging advantage",
      body: "If your home has rooftop solar, the calculus shifts dramatically in your favour. Instead of exporting excess solar generation at a feed-in tariff that has dropped to as low as 4 to 6 cents per kWh in many states, you can use that energy to charge your EV at an effective cost of almost nothing. Drivers who can schedule their charging between 10am and 3pm and work from home, or who have a smart charger that tops up automatically during solar generation hours, are routinely achieving effective charging costs well below 10 cents per kWh. Over a year, that can push savings past $2,000 compared to petrol, even before you factor in lower servicing costs.",
      callout: {
        type: "tip",
        text: "If you have solar panels, set your EV charger to run during peak generation hours rather than overnight. On a good sunny day you can fill up for virtually nothing, instead of exporting cheap solar back to the grid."
      }
    },
    {
      heading: "Time-of-use tariffs and overnight charging",
      body: "For households without solar, a time-of-use or EV-specific tariff is the next best option. Several Australian retailers now offer overnight rates as low as 15 to 20 cents per kWh between 11pm and 6am. If you plug in before bed every night, you could halve your effective charging cost compared to a flat-rate tariff. The catch is that your daytime rate on these plans is often higher, so households with heavy daytime usage need to do the sums carefully. For most EV-owning households where the car charges overnight and other consumption patterns stay roughly the same, the switch to a time-of-use plan is almost always worth it.",
      callout: {
        type: "warning",
        text: "Switching to a time-of-use tariff to save on EV charging can backfire if your household uses a lot of power during peak evening hours (typically 3pm to 9pm). Check your usage pattern on your retailer app before switching plans."
      }
    },
    {
      heading: "Public charging costs are a different story",
      body: "Home charging is where the real savings live for most Australians. Public DC fast chargers, while convenient on long trips, typically cost between 45 and 75 cents per kWh in 2026, and some operators charge session fees on top of that. If you relied entirely on public charging, the cost advantage over petrol would shrink significantly or disappear altogether. The good news is that most Australian EV owners do the vast majority of their charging at home. Public charging is best thought of as a top-up for longer journeys, not a regular fuelling strategy."
    },
    {
      heading: "Use the calculator to find your personal number",
      body: "The examples above use round numbers to illustrate the principle, but your actual savings depend on your specific electricity rate, your driving habits, your vehicle's efficiency, and where you charge. Our EV vs petrol calculator lets you plug in your own electricity tariff, your postcode, your annual kilometres, and the specific models you are comparing. The difference between entering 28 cents per kWh and 38 cents per kWh can change your projected five-year saving by thousands of dollars, so it is worth taking the five minutes to get the inputs right rather than relying on generic national averages.",
      callout: {
        type: "info",
        text: "Not sure what rate you are on? Check your latest electricity bill for the supply and usage charges section, or log in to your retailer's app. Look for the usage rate in cents per kWh, not the daily supply charge."
      }
    }
  ]
},
  {
  slug: "electric-car-vs-petrol-which-is-cheaper-to-run-in-2025",
  title: "Electric car vs petrol: which is cheaper to run in 2025?",
  excerpt: "Fuel prices, electricity rates, servicing costs and more. We break down the real numbers so you can see which powertrain actually saves you money on Australian roads.",
  date: "June 22, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "running costs", "Australia", "EV savings", "fuel costs"],
  content: [
    {
      heading: "The big question Australian drivers are asking",
      body: "With petrol prices stubbornly sitting above $2.00 per litre in most capital cities and electricity tariffs creeping upward, the question of whether an electric vehicle (EV) is genuinely cheaper to run than a petrol car has never been more relevant. The answer depends on how you drive, where you live and how you charge. Let us walk through the numbers honestly so you can make an informed decision rather than rely on marketing claims from either side.",
    },
    {
      heading: "Fuel and energy costs: the day-to-day numbers",
      body: "The most obvious ongoing cost is energy. Petrol cars guzzle liquid fuel priced at the bowser, while EVs sip electricity priced per kilowatt-hour. Here is a straightforward comparison based on 2025 Australian averages.",
      table: {
        headers: ["", "Petrol car", "Electric car"],
        rows: [
          ["Average fuel/energy cost", "$2.05 per litre", "$0.30 per kWh (home)"],
          ["Typical consumption", "9L per 100 km", "18 kWh per 100 km"],
          ["Cost per 100 km", "$18.45", "$5.40"],
          ["Annual cost (15,000 km)", "$2,768", "$810"],
          ["Annual saving with EV", "", "$1,958"],
        ],
      },
    },
    {
      heading: "Servicing and maintenance costs",
      body: "EVs have far fewer moving parts than petrol vehicles. There is no oil to change, no timing belt to replace and no exhaust system to worry about. Regenerative braking also reduces brake wear significantly. For a typical mid-size petrol car, annual servicing in Australia runs between $400 and $800 depending on the model and dealer. An equivalent EV generally costs between $150 and $350 per year for routine checks, tyre rotations and software updates. Over five years that difference adds up to roughly $2,000 to $4,000 in savings on the EV side.",
      callout: {
        type: "info",
        text: "Some EV manufacturers include servicing in the purchase price for the first few years. Check your contract carefully before comparing ongoing costs with a petrol car.",
      },
    },
    {
      heading: "Registration, insurance and other fixed costs",
      body: "Registration fees vary by state, but most Australian states now charge EVs at a similar rate to comparable petrol vehicles after the federal government wound back EV registration discounts in several jurisdictions during 2024 and 2025. Insurance is where things get interesting. EVs often attract higher premiums because replacement parts and specialist repairs can cost more. A mainstream petrol hatchback might cost $1,200 per year to insure, while a comparable EV could run $1,500 to $1,900. This gap is narrowing as more repairers become EV-qualified, but it is still worth factoring in when you run the numbers.",
    },
    {
      heading: "The hidden advantage: home charging habits",
      body: "One of the most overlooked factors in the EV vs petrol debate is how and when you charge. Drivers who can charge overnight on an off-peak tariff unlock the biggest savings. Some energy retailers in New South Wales, Victoria and Queensland offer EV-specific plans with rates as low as $0.10 to $0.15 per kWh during overnight windows. At those rates, the cost per 100 km can drop below $3.00, making the annual running cost advantage even more dramatic. If you rely heavily on public DC fast chargers, costs rise considerably and can approach or even exceed petrol running costs for high-mileage drivers.",
      callout: {
        type: "tip",
        text: "Use our free EV vs petrol calculator to enter your own electricity tariff, driving distance and petrol price. You will get a personalised annual cost comparison in under a minute.",
      },
    },
    {
      heading: "What genuinely favours petrol cars right now",
      body: "It is only fair to acknowledge where petrol vehicles still have the edge in 2025.",
      list: [
        "Lower purchase price: the cheapest new EVs in Australia start around $38,000, while comparable petrol cars start closer to $22,000.",
        "Long trips are easier: petrol refills take 3 minutes; even fast charging takes 20 to 45 minutes for an 80 per cent top-up.",
        "Rural and regional drivers face a thinner public charging network, making longer journeys more stressful.",
        "Resale values for EVs remain less predictable, with battery degradation a common concern among buyers.",
        "Higher upfront insurance costs can erode year-one savings for some drivers.",
      ],
    },
    {
      heading: "So which is actually cheaper over five years?",
      body: "Running the numbers over a typical five-year ownership period for a mainstream model in each category, and assuming 15,000 km per year, home charging and average urban driving, an EV comes out ahead by roughly $8,000 to $12,000 in total running costs. However, if you factor in the higher purchase price of the EV, the breakeven point lands somewhere between three and six years depending on the specific models compared and your individual driving pattern. The more you drive, the faster the EV pays for itself. A driver covering 25,000 km per year will reach breakeven much sooner than someone doing 8,000 km.",
      callout: {
        type: "warning",
        text: "These figures are estimates based on 2025 Australian averages. Electricity tariffs, petrol prices and insurance premiums vary significantly by state and individual circumstance. Always plug your own numbers into a calculator before making a financial decision.",
      },
    },
    {
      heading: "How to calculate your own breakeven point",
      body: "The simplest way to work out whether an EV makes sense for your situation is to use a dedicated calculator built for Australian conditions. Our ev-vs-petrol-calc.com tool lets you enter your postcode, annual kilometres, current petrol spend, home electricity rate and preferred EV model. It then produces a side-by-side cost comparison across one, three, five and ten years. You can also toggle between home charging only and a mix of home and public charging to see how your habits affect the outcome. The calculator is free, takes about two minutes and is updated regularly with current Australian fuel and electricity price data.",
    },
  ],
},
  {
  slug: "how-to-calculate-the-true-cost-of-owning-an-electric-car-vs",
  title: "How to calculate the true cost of owning an electric car vs a petrol car",
  excerpt: "Sticker price is just the beginning. Here is how to work out what an electric car or petrol car will actually cost you over time as an Australian driver.",
  date: "June 29, 2026",
  readTime: "7 min read",
  category: "How-to",
  tags: ["electric vehicles", "petrol cars", "cost comparison", "EV ownership", "Australia", "running costs", "calculator guide"],
  content: [
    {
      heading: "Why the purchase price is only half the story",
      body: "When most Australians shop for a new car, they focus on the drive-away price. That number is visible, easy to compare, and sits front and centre on every dealer listing. But the purchase price tells you almost nothing about what the car will actually cost you over five or ten years of ownership. Fuel, insurance, servicing, registration, depreciation and charging infrastructure all add up in ways that are very different between an electric vehicle and a conventional petrol car. To make a genuinely informed decision, you need to look at the total cost of ownership, which means adding up every dollar you will spend from the day you drive away to the day you sell."
    },
    {
      heading: "The key costs to include in your comparison",
      body: "A thorough comparison needs to account for both upfront and ongoing costs. Here is what to include for each vehicle type.",
      list: [
        "Purchase price (including stamp duty, dealer delivery and any optional extras)",
        "Government rebates and incentives (federal and state-level EV incentives can significantly reduce the upfront cost of an electric vehicle)",
        "Fuel or electricity costs (based on your annual kilometres driven and local prices)",
        "Servicing and maintenance (EVs have fewer moving parts and generally lower service costs)",
        "Registration and compulsory third party insurance (CTP) fees",
        "Comprehensive insurance premiums (EVs can cost more to insure due to higher repair costs)",
        "Depreciation (how much value the car loses each year)",
        "Home charging equipment installation if you are buying an EV",
        "Loan interest if you are financing the purchase",
        "Resale value at the end of your ownership period"
      ]
    },
    {
      heading: "How to estimate your fuel and electricity costs",
      body: "Fuel and electricity are usually the biggest ongoing cost difference between the two vehicle types. To estimate your annual fuel spend for a petrol car, multiply your annual kilometres by the car's fuel consumption per 100 km, then divide by 100, then multiply by the current petrol price per litre. For example, a car using 8 litres per 100 km driven 15,000 km per year at $2.10 per litre costs roughly $2,520 a year in fuel. For an electric vehicle, the same calculation uses kilowatt-hours per 100 km and your electricity rate. A typical EV uses around 18 kWh per 100 km. At a home charging rate of $0.30 per kWh, that same 15,000 km would cost around $810 a year. The gap is significant, and it compounds over several years. Keep in mind that if you charge mostly on public fast chargers, the cost per kWh is much higher and will narrow that gap considerably."
    },
    {
      callout: {
        type: "tip",
        text: "Use our free calculator at ev-vs-petrol-calc.com to plug in your own numbers. You can adjust annual kilometres, local fuel prices, electricity rates and ownership period to get a personalised estimate in minutes."
      }
    },
    {
      heading: "Servicing and maintenance: where EVs often win",
      body: "Electric vehicles have significantly fewer components that wear out or need regular replacement. There is no engine oil, no timing belt, no exhaust system and no transmission fluid. Regenerative braking also means brake pads last much longer than on a petrol car. A typical petrol car might cost between $400 and $800 per year in servicing, while many EV owners report annual service costs well under $300. Over a five-year period, this difference can add up to well over $2,000. That said, if your EV battery needs replacement outside the warranty period, the cost can be substantial, so it is worth checking the manufacturer's battery warranty before you buy. Most major manufacturers now offer at least eight years or 160,000 km of battery coverage in Australia."
    },
    {
      heading: "Depreciation and resale value",
      body: "Depreciation is often the single largest cost of car ownership, yet most people ignore it entirely. A new car typically loses 15 to 25 per cent of its value in the first year alone. For EVs, the depreciation picture has been mixed. Early models depreciated quickly as newer technology arrived, but more recent EVs from established brands are holding their value much better. Petrol cars generally have a well-established and predictable resale market in Australia. When running your cost comparison, it is worth looking up used car listings for the specific models you are considering to get a realistic sense of what each will be worth after three or five years. Subtract the expected resale value from your total ownership costs to arrive at a true net cost figure."
    },
    {
      heading: "A simple comparison table",
      table: {
        headers: ["Cost category", "Typical petrol car (5 years)", "Typical EV (5 years)"],
        rows: [
          ["Purchase price (after incentives)", "$35,000", "$42,000"],
          ["Fuel / electricity", "$12,500", "$4,000"],
          ["Servicing and maintenance", "$3,500", "$1,500"],
          ["Registration and CTP", "$4,500", "$4,500"],
          ["Comprehensive insurance", "$7,500", "$9,000"],
          ["Home charger installation", "N/A", "$1,200"],
          ["Depreciation (estimated)", "$17,000", "$18,000"],
          ["Total 5-year cost", "$80,000", "$80,200"]
        ]
      }
    },
    {
      callout: {
        type: "info",
        text: "The figures in the table above are illustrative averages based on Australian conditions in mid-2026. Your actual costs will vary depending on the specific models you compare, your location, driving habits and electricity tariff. Always run the numbers for your own situation."
      }
    },
    {
      heading: "Putting it all together",
      body: "As the table above shows, the total cost of owning an EV and a comparable petrol car can end up surprisingly close once you account for all the variables. The higher purchase price of an EV is often offset by lower running costs, particularly if you do a lot of kilometres and charge mostly at home overnight. Petrol cars tend to make more financial sense for drivers who cover fewer kilometres each year, live in regional areas without reliable home charging, or plan to keep the car for only a short period. The best approach is to build a full ownership cost model using your own numbers rather than relying on headlines or general rules of thumb. Our calculator is designed to make that process straightforward for Australian drivers, with default values based on current local fuel prices, electricity tariffs and registration costs. Try it out, adjust the inputs to match your situation, and you will have a much clearer picture of which option actually makes sense for your household."
    }
  ]
},
  {
  slug: "how-to-use-a-cost-calculator-to-decide-if-an-ev-is-right-for",
  title: "How to use a cost calculator to decide if an EV is right for you",
  excerpt: "Thinking about making the switch to an electric vehicle? A cost calculator can cut through the noise and show you the real numbers behind the decision. Here is how to use one effectively.",
  date: "July 5, 2026",
  readTime: "6 min read",
  category: "Calculator guide",
  tags: ["EV", "cost calculator", "electric vehicles", "Australia", "petrol vs electric", "running costs"],
  content: [
    {
      heading: "Why gut feeling is not enough",
      body: "Buying a car is one of the biggest financial decisions most Australians make. When it comes to electric vehicles, the upfront price tag can feel like a shock compared to a comparable petrol model. But purchase price is only part of the story. Fuel costs, servicing, government incentives, and the way you drive all play a role in the total cost of owning a vehicle over time. That is where a cost calculator comes in. Rather than guessing or relying on a mate's opinion, you can plug in your own numbers and see a clear comparison tailored to your situation."
    },
    {
      heading: "What a cost calculator actually does",
      body: "A good EV vs petrol cost calculator takes a range of inputs specific to you and your lifestyle, then works out the total cost of ownership over a set period, usually three, five, or ten years. It goes beyond just the sticker price and factors in things like how much you drive, what you pay for electricity and petrol, and whether you are eligible for any state or federal rebates. The result is a side-by-side comparison that makes it much easier to see which option genuinely saves you money over time, rather than just which one costs less to drive off the lot."
    },
    {
      heading: "The key inputs you will need",
      body: "Before you sit down with a calculator, it helps to gather a few pieces of information. Do not worry if some of your figures are estimates. Most calculators will use sensible Australian defaults if you leave a field blank, but the more accurate your inputs, the more useful your result will be.",
      list: [
        "Your annual kilometres driven (check your last registration or logbook if you are unsure)",
        "Your current petrol costs per litre or your average weekly spend at the bowser",
        "Your home electricity tariff in cents per kilowatt-hour (find this on your power bill)",
        "Whether you have or plan to install solar panels at home",
        "The purchase price of the EV and petrol vehicles you are comparing",
        "Any applicable stamp duty concessions or rebates in your state or territory",
        "Your expected loan interest rate if you are financing the purchase",
        "How long you plan to keep the vehicle"
      ]
    },
    {
      heading: "Understanding the results",
      body: "Once you hit calculate, you will typically see a breakdown across several cost categories. Pay close attention to the crossover point, which is the moment in time when the EV becomes cheaper overall despite its higher upfront cost. For many Australian drivers, this sits somewhere between two and five years depending on how much they drive and what they pay for electricity. A high-kilometre driver who charges at home on a cheap overnight tariff will usually reach that crossover point much sooner than someone who drives infrequently or relies on public charging."
    },
    {
      callout: {
        type: "tip",
        text: "If you have rooftop solar, make sure the calculator you are using allows you to enter a lower effective charging cost. Charging your EV during the day from solar can bring your per-kilometre fuel cost close to zero, which dramatically improves the long-term numbers."
      }
    },
    {
      heading: "Factors that are easy to overlook",
      body: "A lot of people focus on fuel costs and forget about some of the other savings that come with an EV. Servicing is one of the big ones. Electric vehicles have far fewer moving parts than petrol engines, so there is no oil to change, no timing belt to replace, and generally lower maintenance bills over time. Stamp duty exemptions are available in several Australian states and territories, which can knock thousands of dollars off the effective purchase price. Some calculators also factor in resale value and depreciation, which can swing the comparison significantly depending on the models you are looking at.",
      list: [
        "Reduced servicing and maintenance costs over the ownership period",
        "Stamp duty exemptions available in some states and territories",
        "Fringe benefits tax exemptions for eligible EVs used through a novated lease",
        "Potential savings from Vehicle Emissions Duty differences between states",
        "Home charging equipment costs and any available installation rebates"
      ]
    },
    {
      heading: "When the numbers might not favour an EV",
      body: "A calculator will also tell you honestly when an EV might not be the right financial call, at least not yet. If you live in a regional area where public charging is scarce and you do not have reliable home charging, the convenience costs can add up. If you drive very low kilometres each year, the fuel savings may take longer to offset the higher purchase price. And if you are comparing a budget petrol hatchback against a premium EV, the maths may simply not stack up in the short term. The calculator is not there to sell you on an EV. It is there to show you the truth.",
      callout: {
        type: "warning",
        text: "Do not forget to account for public charging costs if you will not always be charging at home. Public fast charging in Australia can cost significantly more per kilowatt-hour than your home tariff, and this can erode the fuel savings that make EVs attractive."
      }
    },
    {
      heading: "Making the most of your results",
      body: "Once you have run the numbers, try a few different scenarios. What if petrol prices rise by 20 cents a litre over the next two years? What if you negotiate a better electricity rate? What if you keep the car for seven years instead of five? Tweaking the inputs helps you understand how sensitive the outcome is to variables outside your control. If the EV comes out ahead across multiple scenarios, that is a strong signal it is the right financial choice for you. If the result flips depending on assumptions, you have a more borderline decision and may want to weigh up non-financial factors like driving experience, environmental impact, and how much you value never queuing at a petrol station again."
    }
  ]
},
  {
  slug: "electric-car-depreciation-vs-petrol-car-depreciation-what-th",
  title: "Electric car depreciation vs petrol car depreciation: what the numbers show",
  excerpt: "Depreciation is the single biggest cost of car ownership, yet most buyers never think about it. Here is what Australian data shows about how electric and petrol cars lose their value over time.",
  date: "July 12, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["depreciation", "electric cars", "petrol cars", "car ownership costs", "Australia", "EV", "resale value"],
  content: [
    {
      heading: "Why depreciation matters more than fuel costs",
      body: "When Australians compare electric vehicles (EVs) to petrol cars, the conversation almost always lands on fuel savings. And yes, charging an EV is significantly cheaper than filling up at the bowser. But for most drivers, depreciation quietly outweighs every other running cost combined. Depreciation is the gap between what you paid for your car and what you can sell it for later. On a typical new car, that gap can swallow 15 to 25 percent of the purchase price in the very first year alone. Over five years, many vehicles lose between 40 and 65 percent of their value. Understanding how EVs and petrol cars compare on this front is essential to working out the true cost of ownership."
    },
    {
      heading: "How depreciation is calculated",
      body: "Depreciation is not a fee you pay directly, but it is very real. It shows up the moment you try to sell or trade in your vehicle. There are a few ways to estimate it. The most common is the straight-line method, where you divide the total value lost over a set number of years. A more accurate approach uses a declining balance method, because cars tend to lose more value in their early years and less as they age. For the purposes of comparing EVs and petrol cars, most analysts look at five-year depreciation as a benchmark, since that is roughly how long the average Australian keeps a new car.",
      list: [
        "Straight-line depreciation: spreads the loss evenly across a set period",
        "Declining balance method: assumes steeper early losses that taper off over time",
        "Market-based depreciation: tracks actual resale prices in the used car market",
        "Residual value percentage: expresses what fraction of the original price remains after a given period"
      ]
    },
    {
      heading: "What the Australian used car market is showing",
      body: "Australian used car data from the past two to three years paints an interesting picture. Early EVs, particularly those released between 2019 and 2022, have depreciated sharply as newer, longer-range models have entered the market at competitive prices. Buyers who purchased a 2021 model EV with a 400 km range found their car competing against 2024 and 2025 models offering 500 km or more at similar or lower prices. That technology leap accelerated depreciation in a way that simply does not happen with petrol cars, where engine technology evolves more slowly. Meanwhile, popular petrol SUVs and utes have held their value relatively well, partly because of continued strong demand and partly because used car prices broadly inflated after the global supply shortages of 2021 to 2023.",
      callout: {
        type: "warning",
        text: "EV depreciation can be heavily influenced by rapid battery technology improvements. A newer model offering significantly more range or faster charging can reduce the resale appeal of your existing EV faster than you might expect."
      }
    },
    {
      heading: "Five-year depreciation comparison by segment",
      body: "The table below provides approximate five-year depreciation estimates for common vehicle segments in Australia. These figures are indicative and based on observed market trends as of mid-2026. Individual results will vary based on kilometres driven, condition, colour, optional features and regional demand.",
      table: {
        headers: ["Segment", "Example petrol model", "Petrol 5-yr depreciation", "Example EV model", "EV 5-yr depreciation"],
        rows: [
          ["Small hatchback", "Toyota Corolla", "35-42%", "BYD Dolphin", "45-52%"],
          ["Medium SUV", "Mazda CX-5", "38-45%", "Tesla Model Y", "40-48%"],
          ["Large SUV", "Toyota LandCruiser 300", "20-30%", "Kia EV9", "38-46%"],
          ["Performance", "Ford Mustang GT", "40-50%", "Tesla Model 3 Performance", "42-50%"],
          ["Ute", "Ford Ranger", "25-35%", "LDV eT60", "50-60%"]
        ]
      }
    },
    {
      heading: "Factors that affect EV depreciation specifically",
      body: "EVs face some unique depreciation pressures that petrol car buyers do not have to think about as carefully. Understanding these can help you make a smarter buying decision and potentially protect your resale value.",
      list: [
        "Battery health: a degraded battery that delivers noticeably less range than when new will significantly reduce a used EV's appeal",
        "Technology pace: rapid improvements in range, charging speed and software can make older EVs feel outdated sooner",
        "Brand perception: well-established EV brands tend to hold value better than newer or less familiar entrants",
        "Government incentives: changes to EV subsidies or the fringe benefits tax exemption can shift new car prices and flow through to the used market",
        "Charging infrastructure: EVs in cities with good public charging infrastructure tend to hold value better than those in regional areas",
        "Software and updates: EVs that receive ongoing over-the-air updates tend to age more gracefully than those that do not"
      ]
    },
    {
      heading: "When EVs can actually depreciate less",
      body: "It would be unfair to paint all EVs as poor value holders. Some models have shown surprisingly strong resale performance. The Tesla Model Y, for instance, became one of the best-selling cars in Australia in 2024 and 2025, which has supported its used car demand. Similarly, vehicles from brands with strong service networks and battery warranty programmes tend to fare better. There is also an argument that as EV technology matures and the pace of improvement slows, the steep early depreciation curves seen in the first generation of mainstream EVs will flatten out. A 2025 or 2026 model EV may well hold its value more like a petrol car than a 2021 model did, simply because the technology gap between model years is narrowing.",
      callout: {
        type: "tip",
        text: "If you are buying an EV and plan to sell it within three to four years, look for models with strong local sales volumes. High demand in the new car market usually translates to healthier resale prices."
      }
    },
    {
      heading: "How to factor depreciation into your total cost of ownership",
      body: "The best way to compare an EV and a petrol car fairly is to look at total cost of ownership over a realistic period, typically three to five years. This means adding up purchase price, fuel or charging costs, registration, insurance, servicing, and then subtracting the estimated resale value at the end of that period. Our calculator at ev-vs-petrol-calc.com lets you plug in your own numbers and see a side-by-side comparison. You can adjust the depreciation rate yourself if you have a specific vehicle in mind, or use the defaults based on current Australian market data. In many cases, the fuel savings from an EV partially or fully offset its faster depreciation, particularly for high-kilometre drivers. But the outcome is highly individual and depends on your purchase price, how long you keep the car, and which specific models you are comparing.",
      callout: {
        type: "info",
        text: "Our EV vs petrol calculator includes a depreciation field so you can model your specific situation. Try adjusting the resale value percentage to see how much it shifts the overall cost comparison."
      }
    },
    {
      heading: "The bottom line",
      body: "Depreciation is not a reason to avoid electric cars, but it is a reason to go in with your eyes open. Early adopters of EV technology paid a premium and faced steeper resale losses as the market matured quickly around them. As the EV market in Australia continues to grow and stabilise, that pattern is starting to soften. For now, the smartest approach is to treat depreciation as a core part of your buying decision rather than an afterthought. Use real numbers, compare specific models, and factor in how long you genuinely plan to keep the vehicle. A car that costs more to buy but holds its value can easily end up cheaper in the long run than one that looks affordable today but loses value quickly."
    }
  ]
},
  {
  slug: "insurance-costs-for-electric-cars-vs-petrol-cars-what-to-exp",
  title: "Insurance costs for electric cars vs petrol cars: what to expect",
  excerpt: "Thinking about switching to an EV but wondering how it will affect your insurance premium? Here is what Australian drivers need to know about insuring electric cars compared to petrol vehicles.",
  date: "July 20, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["insurance", "electric vehicles", "petrol cars", "EV costs", "Australia", "car insurance"],
  content: [
    {
      heading: "Why insurance costs matter in the EV vs petrol debate",
      body: "When Australians compare the cost of owning an electric vehicle against a petrol car, most people focus on fuel savings and purchase price. Insurance is often an afterthought, but it can add hundreds or even thousands of dollars to your annual running costs. Understanding how insurers price EV policies differently from petrol car policies will help you build a more accurate picture of what ownership really costs over time."
    },
    {
      heading: "Do electric cars cost more to insure in Australia?",
      body: "In most cases, yes. Electric vehicles typically attract higher insurance premiums than comparable petrol cars in Australia. The gap varies by make, model, insurer and your personal circumstances, but a difference of 10 to 25 per cent above a comparable petrol model is common. That said, the market is shifting as EVs become more mainstream and insurers gather better claims data. Premiums have been gradually softening for popular models like the Tesla Model 3 and BYD Atto 3 as parts supply improves and repairers gain experience."
    },
    {
      heading: "What drives the higher cost for EVs?",
      body: "Several factors push EV insurance premiums higher than those for petrol equivalents. Understanding them helps you shop smarter and potentially negotiate a better deal.",
      list: [
        "Higher purchase price: EVs generally cost more to buy, which increases the insured value and therefore the premium.",
        "Expensive battery packs: The battery is often the single most costly component in an EV and can account for 30 to 50 per cent of the vehicle's value. Damage to the battery, even minor, can result in a large claim.",
        "Specialist repairs: Not every panel beater or mechanic can work on an EV. Repairs often require certified technicians, specialist equipment and longer turnaround times, all of which push up labour costs.",
        "Parts availability: Import delays and limited local parts stock for some EV brands can extend repair times and increase costs, particularly for newer or less common models.",
        "Limited claims history: Insurers price risk based on historical data. Many EV models are relatively new to Australia, so insurers have less data to work with and price cautiously.",
        "Higher theft risk for some models: Certain premium EVs are targeted by thieves, which insurers factor into their risk calculations."
      ]
    },
    {
      heading: "How petrol car insurance compares",
      body: "Petrol vehicles benefit from decades of claims data, a mature repair industry and widely available parts. Labour costs are generally lower because most mechanics can service and repair petrol engines. Replacement parts for common models like the Toyota Corolla or Mazda CX-5 are plentiful and competitively priced. All of this gives insurers confidence to price premiums more aggressively. For a mid-sized petrol SUV, comprehensive insurance typically runs between $1,200 and $2,000 per year for an average adult driver in a metro area. An equivalent electric SUV can sit anywhere from $1,500 to $2,800 depending on the model and insurer."
    },
    {
      heading: "A rough comparison by vehicle segment",
      body: "The table below gives a ballpark sense of how annual comprehensive insurance premiums compare across common segments. These figures are indicative only and based on market averages for a 35-year-old driver in a capital city with a clean record. Always get your own quotes.",
      table: {
        headers: ["Segment", "Typical petrol premium (per year)", "Typical EV premium (per year)", "Approximate difference"],
        rows: [
          ["Small hatchback", "$1,100 to $1,500", "$1,400 to $1,900", "+20 to 30%"],
          ["Medium sedan", "$1,200 to $1,700", "$1,600 to $2,400", "+20 to 40%"],
          ["Medium SUV", "$1,300 to $2,000", "$1,700 to $2,800", "+20 to 35%"],
          ["Large/premium SUV", "$1,800 to $3,000", "$2,500 to $4,500", "+25 to 50%"]
        ]
      }
    },
    {
      heading: "Tips to reduce your EV insurance premium",
      body: "Even if EV premiums are higher on average, there are genuine ways to bring your costs down.",
      list: [
        "Shop around: Not all insurers price EVs the same way. Some, like Tesla Insurance (where available) or specialist EV-friendly policies, can offer more competitive rates.",
        "Increase your excess: Opting for a higher excess can noticeably reduce your annual premium, though make sure you can actually cover the excess if you need to claim.",
        "Bundle policies: Many insurers offer discounts if you hold multiple policies with them, such as home and contents plus motor.",
        "Install a dashcam: Some insurers offer modest discounts or faster claims processing for drivers with dashcam footage.",
        "Garage parking: Parking your EV in a locked garage reduces theft risk and can lower your premium.",
        "Annual payment: Paying your premium annually rather than monthly usually works out cheaper overall.",
        "Agreed value vs market value: Agreed value policies give you certainty but can cost more upfront. For a rapidly depreciating EV, market value cover may work out more economical after the first year or two."
      ]
    },
    {
      callout: {
        type: "tip",
        text: "Use the EV vs petrol calculator on this site to factor in your estimated annual insurance premium alongside fuel, registration and servicing costs. Even if your EV costs more to insure, the overall cost of ownership can still come out ahead once you account for lower fuel and maintenance expenses."
      }
    },
    {
      heading: "The bottom line",
      body: "Electric cars do tend to cost more to insure than equivalent petrol vehicles in Australia right now, but the gap is narrowing as the market matures. For most EV owners, the savings on fuel and servicing still outweigh the higher insurance cost, but it is worth doing the numbers for your specific situation rather than assuming either way. Get at least three quotes before buying, factor the premium into your total cost of ownership calculation, and review your policy annually because the market is changing quickly. As more Australians adopt EVs and local repair infrastructure improves, insurance premiums for electric vehicles should continue to moderate over the next few years."
    }
  ]
},
  {
  slug: "how-battery-replacement-costs-factor-into-the-long-term-ev-o",
  title: "How battery replacement costs factor into the long-term EV ownership equation",
  excerpt: "Battery replacement is one of the most talked-about fears in EV ownership, but how much does it actually matter for your back pocket? We break down the numbers for Australian drivers.",
  date: "July 26, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["EV ownership", "battery replacement", "long-term costs", "Australia", "electric vehicles"],
  content: [
    {
      heading: "The big battery question most buyers ask",
      body: "If you have spent any time researching electric vehicles, you have almost certainly stumbled across the battery replacement cost argument. Someone in a comment section, a sceptical relative, or a petrol-station attendant has probably told you that once the battery dies you will be up for tens of thousands of dollars. It is one of the most persistent concerns about EVs in Australia, and like most persistent concerns, the truth is more nuanced than the headline figure suggests. This post walks through what battery replacement actually costs, how likely you are to ever need one, and how to factor it sensibly into your total cost of ownership calculation."
    },
    {
      heading: "What does an EV battery actually cost to replace in Australia?",
      body: "Battery replacement costs vary significantly depending on the make, model, and battery chemistry. As of mid-2026, here is a rough picture of what Australian owners are facing for a full out-of-warranty battery replacement:",
      table: {
        headers: ["Vehicle", "Battery size (kWh)", "Estimated replacement cost (AUD)"],
        rows: [
          ["Tesla Model 3 Standard Range", "60", "$12,000 - $18,000"],
          ["Tesla Model 3 Long Range", "82", "$18,000 - $25,000"],
          ["BYD Atto 3", "60.5", "$10,000 - $16,000"],
          ["Hyundai IONIQ 6 Standard Range", "53", "$11,000 - $17,000"],
          ["Nissan Leaf (older gen)", "40", "$8,000 - $14,000"],
          ["MG ZS EV", "51", "$9,000 - $15,000"]
        ]
      }
    },
    {
      heading: "How likely are you to actually need a replacement?",
      body: "Here is the part that often gets left out of the fear-mongering: most EV batteries are remarkably durable. Modern lithium-ion packs are engineered to outlast the useful life of the vehicle in most real-world driving scenarios. Battery management systems actively protect cells from the conditions that cause rapid degradation, such as frequent fast charging to 100 per cent or consistently draining to near zero. Studies of real-world Tesla, Nissan and Hyundai fleets consistently show that average battery degradation sits at around 2 to 3 per cent per year under normal use. That means a battery that started with 400 km of range might drop to around 330 to 340 km after ten years. That is a noticeable reduction, but it is rarely the catastrophic failure that the replacement cost conversation implies. Most Australian drivers will never replace their battery at all during the years they own the car."
    },
    {
      heading: "Warranty coverage changes the maths considerably",
      body: "Every major EV brand sold in Australia now offers an eight-year or 160,000 km battery warranty, whichever comes first. Most of these warranties cover the battery if it degrades below 70 per cent of its original capacity. That is a meaningful protection that most petrol car components simply do not come with.",
      list: [
        "Tesla: 8 years / 160,000 km, minimum 70% capacity retention",
        "BYD: 8 years / 160,000 km, minimum 70% capacity retention",
        "Hyundai and Kia: 8 years / 160,000 km, minimum 70% capacity retention",
        "MG: 8 years / 160,000 km, minimum 70% capacity retention",
        "Nissan Leaf (newer models): 8 years / 160,000 km, minimum 75% capacity retention",
        "Polestar: 8 years / 160,000 km, minimum 70% capacity retention"
      ]
    },
    {
      callout: {
        type: "info",
        text: "If you are buying a used EV, always request a battery health report before purchasing. Many dealers and independent EV specialists in Australia can produce one using diagnostic tools. A battery sitting above 80% capacity after five or more years is generally considered healthy."
      }
    },
    {
      heading: "How to build battery costs into your long-term ownership calculation",
      body: "The sensible way to account for battery replacement risk is to treat it like any other major mechanical risk on a long-lived asset. You are not paying for it upfront, you are weighing the probability of needing it against the cost if you do. A straightforward approach is to amortise the risk over your expected ownership period. For example, if you plan to own the car for 12 years and the replacement cost is $15,000, but you estimate there is only a 20 per cent chance you will need it (given the warranty covers the first eight years), the expected cost is $3,000. Spread over 12 years, that is $250 per year or about $21 per month. Compare that to annual servicing costs on a petrol vehicle, which in Australia typically run between $300 and $800 per year depending on the model, and the battery risk starts to look far less alarming. Our calculator on this site lets you plug in your own battery risk estimate and ownership period so you can see how it interacts with fuel savings, charging costs, and depreciation in your specific situation."
    },
    {
      heading: "The cost trend is going in the right direction",
      body: "It is worth noting that battery replacement costs have been falling steadily. In 2020, a replacement pack for a mid-size EV might have cost $25,000 to $35,000 in Australia. By 2026 those figures have dropped considerably, and the trajectory is expected to continue downward as manufacturing scale increases and newer cell chemistries like lithium iron phosphate (LFP) become more common. LFP batteries, which are now standard in many entry-level and mid-range EVs, are generally cheaper to produce and tend to degrade more slowly than the older NMC chemistry. If you buy an EV today and need a replacement in 2035, you will almost certainly be paying less in real terms than today's quotes suggest.",
      callout: {
        type: "tip",
        text: "When comparing EV models, check whether the battery uses LFP (lithium iron phosphate) or NMC (nickel manganese cobalt) chemistry. LFP batteries are generally more tolerant of frequent full charges and tend to have longer cycle lives, which matters if you regularly top up to 100 per cent."
      }
    },
    {
      heading: "Putting it all together",
      body: "Battery replacement is a real cost to keep in your mental model when buying an EV, but it is rarely the dealbreaker it is made out to be. The combination of strong warranty coverage, steadily improving battery longevity, and falling replacement costs means that for most Australian drivers, the expected battery-related cost over a typical ownership period is far lower than petrol engine repair and servicing expenses. The smartest thing you can do is run the full numbers for your situation, including your annual kilometres, local electricity rates, and how long you plan to keep the car, rather than letting a worst-case replacement figure drive your decision. That is exactly what the calculator on this site is built to help you do."
    }
  ]
},
  {
  slug: "electric-car-vs-petrol-car-a-beginner-s-guide-to-understandi",
  title: "Electric car vs petrol car: a beginner's guide to understanding the cost difference",
  excerpt: "Thinking about making the switch to an electric car? We break down the real costs of EVs vs petrol cars in Australia so you can make a smarter decision for your wallet.",
  date: "August 2, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "cost comparison", "EV buying guide", "Australia"],
  content: [
    {
      heading: "So you're thinking about going electric",
      body: "Electric vehicles have gone from a niche curiosity to a genuine mainstream option for Australian drivers. Sales have been climbing steadily, charging infrastructure is expanding, and the range of models available now covers everything from small city hatchbacks to large family SUVs. But one question comes up more than any other: are they actually cheaper to own than a petrol car? The honest answer is: it depends. But with a bit of number crunching, you can work out exactly where you stand. This guide walks you through the key costs involved so you can make a confident, informed decision."
    },
    {
      heading: "The upfront price gap is real, but it's shrinking",
      body: "Let's start with the most obvious difference. Electric cars still tend to cost more to buy upfront than comparable petrol models. A small petrol hatchback might start around $25,000 to $30,000, while a comparable EV is often in the $40,000 to $50,000 range. However, that gap has narrowed significantly over the past few years, and it continues to close as more manufacturers enter the Australian market with competitively priced models. It's also worth noting that the Australian Government's fringe benefits tax (FBT) exemption for eligible EVs used through a novated lease can dramatically reduce the effective cost for employees. If your employer offers salary packaging, an EV through a novated lease could end up costing you less out of pocket than a petrol car at a lower sticker price."
    },
    {
      heading: "Running costs: where EVs start to win",
      body: "This is where the story gets interesting for EV owners. The cost to run an electric car in Australia is substantially lower than a petrol equivalent, and that gap adds up quickly over the years you own the vehicle.",
      list: [
        "Fuel vs electricity: The average Australian petrol car uses around 8 to 10 litres per 100km. At roughly $2.00 per litre, that's $16 to $20 per 100km. A comparable EV uses around 15 to 20 kWh per 100km. If you charge at home overnight on a standard tariff of around $0.30 per kWh, that's just $4.50 to $6.00 per 100km.",
        "Servicing: Petrol cars require regular oil changes, spark plug replacements, transmission services and more. EVs have far fewer moving parts, which means servicing is simpler and less frequent. Many EV owners report annual servicing costs that are 30 to 50 per cent lower than their previous petrol vehicles.",
        "Brake wear: EVs use regenerative braking, which means the electric motor slows the car down and recovers energy, reducing wear on physical brake pads. This is a small but real saving over time.",
        "Registration and insurance: These costs are broadly similar between EVs and petrol cars, though some insurers are still adjusting their pricing for EVs. It pays to shop around.",
        "Tyres: EVs are heavier than petrol equivalents, which can lead to slightly faster tyre wear. Budget for this when comparing total running costs."
      ]
    },
    {
      callout: {
        type: "tip",
        text: "If you drive more than 15,000 km per year, the fuel savings from an EV can add up to thousands of dollars annually. Use our EV vs petrol calculator to plug in your own driving habits and see your personal break-even point."
      }
    },
    {
      heading: "Understanding the break-even point",
      body: "The break-even point is the moment when the total cost of owning an EV (including that higher purchase price) becomes equal to the total cost of owning a petrol car. After that point, the EV is genuinely saving you money. The break-even timeline varies depending on several factors.",
      list: [
        "How much you paid for each vehicle",
        "Your annual kilometres driven",
        "Your local electricity tariff and how often you charge at home vs public chargers",
        "Current petrol prices in your area",
        "Whether you access any government incentives or salary packaging benefits",
        "Your expected servicing costs for each vehicle"
      ]
    },
    {
      heading: "A rough cost comparison over five years",
      body: "To give you a concrete sense of the numbers, here's a simplified comparison between a mid-range petrol SUV and a comparable EV for an average Australian driver covering around 15,000 km per year.",
      table: {
        headers: ["Cost category", "Petrol SUV", "Electric SUV"],
        rows: [
          ["Purchase price (approx.)", "$45,000", "$60,000"],
          ["Fuel / charging over 5 years", "$13,500", "$3,375"],
          ["Servicing over 5 years", "$5,000", "$2,500"],
          ["Total estimated cost", "$63,500", "$65,875"]
        ]
      }
    },
    {
      callout: {
        type: "info",
        text: "These figures are illustrative estimates based on average Australian conditions as of mid-2026. Actual costs will vary depending on your vehicle, driving habits, electricity tariff and whether you access salary packaging or government incentives. Use our calculator for a personalised comparison."
      }
    },
    {
      heading: "State incentives and government rebates",
      body: "Several Australian states and territories have introduced rebates, stamp duty exemptions or registration discounts for electric vehicles, though the availability and size of these incentives has shifted considerably over time. At the federal level, the FBT exemption for eligible EVs under a novated lease remains one of the most powerful financial tools available to Australian employees. If you are purchasing a car through your employer's salary packaging scheme, it is well worth getting advice from a novated lease provider to understand exactly what you could save. Even without direct rebates, the lower goods and services tax (GST) impact on a vehicle purchased through a novated lease can make a meaningful difference to the total cost.",
    },
    {
      heading: "Things to consider before you decide",
      body: "Making the switch to an EV is a great financial decision for many Australians, but it is not the right move for everyone right now. Here are a few honest considerations to keep in mind before you commit.",
      list: [
        "Do you have access to home charging? Drivers with off-street parking and the ability to install a home charger get the most out of EV ownership. Apartment dwellers or those relying solely on public charging may find costs and convenience less favourable.",
        "How far do you regularly drive? EVs suit most daily driving needs comfortably, but if you frequently take long regional trips, you'll want to plan around charging stops.",
        "How long do you plan to keep the car? The longer you own an EV, the more the running cost savings compound. If you change cars every two to three years, the upfront premium may not fully pay off.",
        "What does the resale market look like? EV resale values in Australia have been evolving. It is worth researching how specific models hold their value before you buy.",
        "Are you comfortable with the technology? Modern EVs are genuinely easy to live with, but if you have concerns about range anxiety or charging logistics, it is worth test driving and doing a trial period before fully committing."
      ]
    },
    {
      heading: "Ready to crunch your own numbers?",
      body: "Every driver's situation is different, and the best way to understand what an EV would actually cost you is to run the numbers based on your own circumstances. Our EV vs petrol calculator lets you enter your driving distance, your local electricity and fuel prices, the purchase prices you're considering, and more. It will show you a personalised break-even point and five-year cost comparison so you can see exactly where you stand. No guesswork, just clear numbers to help you make the decision that's right for you."
    }
  ]
},
  {
  slug: "road-tax-and-registration-fees-for-evs-vs-petrol-cars-around",
  title: "Road tax and registration fees for EVs vs petrol cars around the world",
  excerpt: "Wondering how Australia's EV road taxes and registration fees stack up against the rest of the world? We break down what drivers in different countries pay and what it means for your hip pocket.",
  date: "August 9, 2026",
  readTime: "7 min read",
  category: "Regulation",
  tags: ["road tax", "registration fees", "EV", "petrol", "Australia", "international comparison", "electric vehicles"],
  content: [
    {
      heading: "Why road tax and registration fees matter for EV buyers",
      body: "When you're weighing up whether to switch to an electric vehicle, the purchase price and charging costs get most of the attention. But registration fees and road user charges can add up to hundreds or even thousands of dollars over a vehicle's lifetime. As governments around the world scramble to replace falling fuel excise revenue, the rules around how EVs are taxed on the road are changing fast. Whether you're curious about what Australians pay compared to drivers in the US, UK, or Norway, or you just want to understand your own state's rules better, this guide has you covered."
    },
    {
      heading: "How Australia handles EV road taxes",
      body: "Australia's approach to EV road costs is a patchwork of state and territory rules, which can make it confusing. Historically, EV drivers benefited from lower registration costs in some states and avoided fuel excise altogether. However, that's been changing. Several states introduced kilometre-based road user charges for zero and low-emission vehicles, though the High Court struck down Victoria's scheme in 2023, ruling that only the federal government can levy such a charge. Since then, the federal government has been working on a national framework, but progress has been gradual.",
    },
    {
      heading: "State-by-state snapshot for Australian EV owners",
      body: "Registration fees in Australia are set by each state and territory. Here's a rough overview of how EVs are treated compared to equivalent petrol vehicles as of mid-2026.",
      table: {
        headers: ["State/Territory", "EV registration fee (approx.)", "Petrol equivalent (approx.)", "Road user charge for EVs"],
        rows: [
          ["New South Wales", "$400 per year", "$400 per year", "Federal scheme applies"],
          ["Victoria", "$450 per year", "$450 per year", "Federal scheme applies"],
          ["Queensland", "$350 per year", "$350 per year", "Federal scheme applies"],
          ["South Australia", "$380 per year", "$380 per year", "Federal scheme applies"],
          ["Western Australia", "$370 per year", "$370 per year", "Federal scheme applies"],
          ["Tasmania", "$310 per year", "$310 per year", "Federal scheme applies"],
          ["ACT", "$0 (zero-emission vehicles exempt)", "$320 per year", "Federal scheme applies"],
          ["Northern Territory", "$290 per year", "$290 per year", "Federal scheme applies"]
        ]
      }
    },
    {
      callout: {
        type: "info",
        text: "The ACT continues to offer free registration for zero-emission vehicles as part of its broader EV incentive package. If you're based in Canberra, this is a meaningful ongoing saving worth factoring into your total cost of ownership."
      }
    },
    {
      heading: "How other countries tax EVs on the road",
      body: "Australia is far from alone in grappling with how to fairly tax EVs. Here's how a selection of countries approach the question.",
      list: [
        "United States: No federal road user charge for EVs exists yet, but over 30 states have introduced flat annual EV fees ranging from around USD $50 to $225 on top of standard registration. These fees are designed to compensate for lost fuel tax revenue.",
        "United Kingdom: EVs pay zero Vehicle Excise Duty (road tax) up until April 2025, after which the government began phasing in standard rates. By 2026, most EVs pay the same annual road tax as petrol cars, roughly GBP $190 per year.",
        "Norway: Norway is the global leader in EV adoption and has kept EV costs low. EVs pay a reduced annual registration fee and have historically been exempt from many tolls, though some of those benefits have been wound back to manage congestion.",
        "Germany: Annual vehicle tax (Kraftfahrzeugsteuer) is waived for EVs registered before a certain date, with newer EVs still receiving significant discounts. Petrol cars pay based on engine size and emissions.",
        "Netherlands: EVs are exempt from the annual motor vehicle tax (MRB) through a series of extensions, though partial rates began applying from 2025. The government is gradually reducing the gap between EV and petrol car tax treatment.",
        "New Zealand: New Zealand introduced a road user charge for EVs in 2024 after previously exempting them. Light EVs now pay NZD $76 per 1,000 km, which is lower than the equivalent diesel rate.",
        "China: EVs are exempt from the annual vehicle and vessel tax in most provinces, which has been a meaningful incentive alongside purchase subsidies.",
        "Canada: No federal road user charge for EVs, but provincial registration fees vary widely. Some provinces offer reduced fees for EVs as part of their green vehicle incentive programs."
      ]
    },
    {
      heading: "The fuel excise gap: why governments are chasing EV drivers",
      body: "In Australia, the federal government collects fuel excise of around 50 cents per litre on petrol and diesel. As more drivers switch to EVs, that revenue shrinks. The Australian government currently collects billions of dollars annually from fuel excise, which funds roads and other infrastructure. EVs contribute nothing to that pool directly. This is the core reason why road user charges for EVs are becoming more common globally. The debate is really about fairness: should EV drivers pay for the roads they use? Most policy makers say yes, but the design of the charge matters a lot. A flat annual fee hits low-mileage drivers harder, while a per-kilometre charge is more closely tied to actual road use."
    },
    {
      heading: "What this means for your total cost of ownership",
      body: "Registration fees and road user charges might seem like a minor line item compared to fuel or loan repayments, but they compound over time. If you keep a car for ten years, a $500 annual saving on registration adds up to $5,000. Conversely, a new road user charge of 2.5 cents per kilometre on a car driven 15,000 km per year works out to $375 per year, or $3,750 over a decade. These numbers are worth plugging into a proper calculator rather than estimating in your head.",
      callout: {
        type: "tip",
        text: "Use our EV vs petrol cost calculator at ev-vs-petrol-calc.com to include registration fees, road user charges, fuel costs, and depreciation in one place. Getting a complete picture is the best way to make a confident decision."
      }
    },
    {
      heading: "What to watch for in the coming years",
      body: "The regulatory landscape for EV road taxes is moving quickly, both in Australia and globally. Here are the key trends worth keeping an eye on.",
      list: [
        "A national Australian road user charge framework is expected to be finalised and rolled out progressively over the next few years, replacing the current state-by-state uncertainty.",
        "Registration fee concessions for EVs in states like the ACT may be reviewed as EV uptake grows and budget pressures increase.",
        "More countries are moving toward usage-based charging rather than flat fees, which tends to be fairer for low-mileage drivers and better reflects actual infrastructure wear.",
        "GPS-based road pricing pilots are underway in several countries, which could eventually replace fuel excise entirely with a more granular per-kilometre or even per-road charge.",
        "Fleet and commercial vehicle rules are often different from private car rules, so business owners should check the specific treatment for their state and vehicle type."
      ]
    }
  ]
},
  {
  slug: "how-home-charging-affects-your-electric-car-running-costs",
  title: "How home charging affects your electric car running costs",
  excerpt: "Charging your EV at home is one of the biggest factors in keeping running costs low. Here is what Australian drivers need to know about tariffs, timing, and real savings.",
  date: "August 16, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["home charging", "running costs", "electricity tariffs", "EV savings", "Australia"],
  content: [
    {
      heading: "Why home charging matters so much for your running costs",
      body: "If you have switched to an electric vehicle or are thinking about it, you have probably already seen the comparison figures for fuel versus electricity. But those numbers can be misleading if they are based on public charging rates. The real savings for most Australian EV drivers come from charging at home, overnight, using your own electricity plan. Getting this right can mean the difference between spending roughly the same as a petrol car or cutting your driving costs by more than half."
    },
    {
      heading: "Understanding your electricity tariff",
      body: "Not all electricity plans are equal, and the one you are currently on may not be the best fit for an EV owner. In Australia, the main tariff types you will encounter are flat-rate, time-of-use, and demand tariffs. Each affects your EV charging costs in a different way.",
      list: [
        "Flat-rate tariffs charge the same rate per kilowatt-hour (kWh) no matter when you use power. Simple, but you miss out on cheaper off-peak windows.",
        "Time-of-use (TOU) tariffs charge different rates depending on the time of day. Off-peak periods, usually late at night and early morning, can be significantly cheaper.",
        "Demand tariffs charge based on your peak power draw in a given period. These can work against EV owners who charge quickly at high power levels.",
        "Solar feed-in tariffs can offset your charging costs if you have rooftop solar and use a smart charger to store or redirect that energy."
      ]
    },
    {
      heading: "What does home charging actually cost?",
      body: "To give you a realistic picture, here is a comparison based on typical Australian electricity rates and a common mid-size EV with an energy consumption of around 18 kWh per 100 km.",
      table: {
        headers: ["Charging scenario", "Rate (per kWh)", "Cost per 100 km", "Cost per 15,000 km/year"],
        rows: [
          ["Flat-rate tariff", "$0.30", "$5.40", "$810"],
          ["TOU off-peak charging", "$0.15", "$2.70", "$405"],
          ["Solar self-consumption", "$0.05 (approx.)", "$0.90", "$135"],
          ["Public DC fast charger", "$0.65", "$11.70", "$1,755"]
        ]
      }
    },
    {
      callout: {
        type: "tip",
        text: "If you are on a flat-rate tariff and charging at home, switching to a time-of-use plan and scheduling your EV to charge overnight could cut your annual charging bill by around 50 per cent without changing anything else."
      }
    },
    {
      heading: "How to make the most of off-peak charging",
      body: "Most modern EVs and home chargers let you schedule charging to start at a specific time. This means you can plug in when you get home in the evening and set the car to begin drawing power after 10 pm or 11 pm, when off-peak rates kick in for most TOU plans. Here are some practical steps to get started.",
      list: [
        "Check your current electricity plan and look up when off-peak periods apply in your state or territory.",
        "Contact your energy retailer and ask whether switching to a TOU plan makes sense for your usage pattern.",
        "Use your EV's built-in scheduling feature or a smart charger app to set a charging window that aligns with off-peak hours.",
        "If you have solar panels, talk to your installer or retailer about a plan that lets you maximise self-consumption during the day and off-peak charging at night.",
        "Monitor your electricity bills for the first couple of months after switching to make sure the new plan is delivering savings."
      ]
    },
    {
      heading: "The role of solar panels and battery storage",
      body: "For Australian homeowners with rooftop solar, the maths gets even more interesting. If you can charge your EV during the day while solar panels are generating power, you are effectively using near-free electricity rather than exporting it to the grid for a modest feed-in tariff. Home battery storage takes this a step further, letting you store solar energy during the day and use it to charge your car overnight. The upfront cost of a home battery system is still significant, but for high-mileage drivers the payback period is shortening as battery prices continue to fall."
    },
    {
      heading: "Things to watch out for",
      body: "Home charging is not without its considerations. A few things worth keeping in mind before you assume the cheapest possible rate is always achievable.",
      list: [
        "Demand tariffs can catch EV owners off guard. If your plan charges based on peak demand, adding a 7 kW home charger to your evening routine could push up your bill unexpectedly.",
        "Older homes may need a switchboard upgrade before a Level 2 charger can be safely installed, adding to the upfront cost.",
        "Renters face real barriers since installing a home charger depends on landlord approval and is not always possible.",
        "If you live in an apartment, body corporate rules and shared electrical infrastructure can complicate home charging significantly."
      ]
    },
    {
      callout: {
        type: "warning",
        text: "Before signing up for a new electricity plan based on EV charging, check whether your property's wiring and switchboard can support a dedicated home charger circuit. An electrician can assess this quickly and it is worth doing before you commit."
      }
    },
    {
      heading: "Use our calculator to see your own numbers",
      body: "The figures in this article are illustrative, but your actual savings depend on your specific electricity plan, your EV's efficiency, how many kilometres you drive each year, and whether you have solar. Our EV vs petrol running cost calculator lets you plug in your own details, including your home electricity rate and estimated charging split between home and public chargers, so you can see a personalised cost comparison. Small changes to your charging habits can have a surprisingly large effect on your annual running costs, and seeing the numbers for your own situation is the best way to decide where to focus."
    }
  ]
},
  {
  slug: "petrol-car-maintenance-costs-vs-electric-car-maintenance-cos",
  title: "Petrol car maintenance costs vs electric car maintenance costs explained",
  excerpt: "Wondering how much you'll actually save on servicing by switching to an EV? We break down the real maintenance costs for petrol and electric cars in Australia so you can make an informed decision.",
  date: "August 23, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["maintenance", "electric vehicles", "petrol cars", "running costs", "Australia", "EV savings"],
  content: [
    {
      heading: "Why maintenance costs matter more than most people think",
      body: "When Australians compare petrol cars to electric vehicles, the conversation usually starts and ends with the purchase price or fuel savings. But maintenance is one of the biggest ongoing costs of owning any vehicle, and it's an area where EVs have a genuinely significant advantage. Over a five or ten year ownership period, the difference in servicing bills can easily run into thousands of dollars. Understanding where those savings come from helps you make a smarter buying decision and gives you a clearer picture of the true cost of ownership.",
    },
    {
      heading: "What petrol car servicing actually costs",
      body: "Petrol vehicles have complex engines with hundreds of moving parts, and keeping them running reliably requires regular, often expensive, servicing. Here's a look at the typical maintenance items petrol car owners deal with:",
      list: [
        "Oil and filter changes every 10,000 to 15,000 km, costing $100 to $300 per service depending on the vehicle",
        "Spark plug replacement every 30,000 to 100,000 km, typically $150 to $400",
        "Timing belt or chain service every 60,000 to 100,000 km, which can cost $600 to $1,500",
        "Coolant flush every two to five years, around $100 to $200",
        "Transmission fluid changes every 60,000 to 100,000 km, costing $150 to $400",
        "Air filter replacement, roughly $50 to $150 every 15,000 to 30,000 km",
        "Brake pad and rotor replacement, typically $300 to $800 per axle",
        "Exhaust system repairs as the vehicle ages, potentially hundreds to thousands of dollars",
      ],
    },
    {
      heading: "What electric car servicing actually costs",
      body: "Electric vehicles have far fewer moving parts than petrol cars. There's no combustion engine, no oil, no spark plugs, no timing belt, and no traditional gearbox. This dramatically reduces both the frequency and cost of servicing. A typical EV service in Australia involves checking and topping up brake fluid, inspecting tyres, rotating wheels, and checking cabin air filters. Some manufacturers recommend annual check-ups that cost anywhere from $150 to $400. The big-ticket mechanical items that regularly hit petrol car owners simply don't exist in an EV. Brake wear is also reduced because EVs use regenerative braking, which means the friction brakes are used much less often. Many EV owners report their brake pads lasting well over 100,000 km.",
      callout: {
        type: "tip",
        text: "If you drive a lot of city kilometres with plenty of stop-start traffic, regenerative braking gives EVs an even bigger advantage. Your brake pads could last the life of the vehicle in some cases.",
      },
    },
    {
      heading: "Side-by-side cost comparison",
      body: "To give you a clearer sense of the numbers, here's a rough comparison of typical maintenance costs over five years for a mid-range petrol car versus a comparable EV, assuming around 15,000 km per year of driving.",
      table: {
        headers: ["Maintenance item", "Petrol car (5 years)", "Electric car (5 years)"],
        rows: [
          ["Oil and filter changes", "$750 to $1,500", "Not applicable"],
          ["Spark plug replacement", "$150 to $400", "Not applicable"],
          ["Timing belt or chain", "$600 to $1,500", "Not applicable"],
          ["Transmission service", "$150 to $400", "Not applicable"],
          ["Brake pad replacement", "$300 to $800", "$0 to $300 (reduced wear)"],
          ["Coolant and fluid flushes", "$200 to $400", "$100 to $200"],
          ["Tyre rotation and checks", "$200 to $400", "$200 to $400"],
          ["General annual service fees", "$750 to $1,500", "$750 to $2,000"],
          ["Estimated total", "$3,100 to $6,900", "$1,050 to $2,900"],
        ],
      },
    },
    {
      heading: "The battery question",
      body: "The one area where EVs introduce a unique cost concern is the battery pack. Battery replacement is expensive, with costs typically ranging from $10,000 to $20,000 or more depending on the vehicle. However, most modern EV batteries are designed to last 150,000 to 300,000 km or more, and Australian consumer law provides strong protections under the Australian Consumer Law if a battery fails prematurely. Most manufacturers also offer battery warranties of eight years or around 160,000 km. As battery technology matures and second-hand battery markets develop, replacement costs are expected to fall significantly. For the majority of drivers, battery replacement during their ownership period is unlikely.",
      callout: {
        type: "info",
        text: "Under Australian Consumer Law, a major failure in a vehicle component like a battery entitles you to a repair, replacement, or refund regardless of whether a manufacturer's warranty is still active. Keep records of your battery health over time.",
      },
    },
    {
      heading: "Other running costs worth factoring in",
      body: "Maintenance is just one piece of the puzzle. When comparing the total cost of running a petrol car versus an EV in Australia, you should also consider the following:",
      list: [
        "Fuel versus electricity costs: electricity is generally cheaper per kilometre than petrol, particularly if you charge at home on an off-peak tariff",
        "Registration costs: these vary by state and are generally similar for both vehicle types, though some states previously offered registration discounts for EVs",
        "Insurance: EV insurance premiums can be slightly higher due to repair costs, though this gap is narrowing as the market matures",
        "Stamp duty: some Australian states and territories have reduced or removed stamp duty concessions for EVs, so check what applies in your state",
        "Charging infrastructure costs: installing a home charger typically costs $1,000 to $2,000 upfront but pays off quickly through cheaper home charging rates",
      ],
    },
    {
      heading: "How to calculate your own savings",
      body: "Everyone's situation is different. How much you drive, the type of vehicle you're comparing, your local electricity rates, and how long you plan to keep the car all affect the outcome. Our EV vs petrol calculator at ev-vs-petrol-calc.com lets you plug in your specific numbers to get a personalised estimate of how much you could save on fuel and maintenance by switching to an electric vehicle. You can adjust your annual kilometres, fuel price, electricity tariff, and vehicle type to see how the numbers stack up for your situation. The maintenance savings alone are often enough to shift the total cost of ownership firmly in favour of an EV, even when the purchase price is higher.",
      callout: {
        type: "tip",
        text: "Try running a comparison with our calculator using your actual annual kilometres and local electricity rate. Many drivers are surprised to find the EV breaks even sooner than they expected once maintenance savings are included.",
      },
    },
    {
      heading: "The bottom line",
      body: "Petrol cars carry a genuine and ongoing maintenance burden that adds up significantly over time. Electric vehicles are simpler machines with fewer components that wear out, which translates into real, measurable savings for Australian drivers. While EVs have their own cost considerations, particularly around battery technology and upfront purchase price, the servicing advantage is hard to ignore. For anyone doing the sums on whether an EV makes financial sense, maintenance costs deserve to be front and centre in the calculation.",
    },
  ],
},
  {
  slug: "the-best-time-to-switch-from-a-petrol-car-to-an-electric-car",
  title: "The best time to switch from a petrol car to an electric car based on costs",
  excerpt: "Thinking about making the switch to an EV but not sure if the timing is right? We break down the financial signals that tell you when it actually makes sense to go electric.",
  date: "August 31, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "EV costs", "Australia", "cost comparison", "fuel savings", "EV incentives"],
  content: [
    {
      heading: "Is now the right time to switch?",
      body: "It is one of the most common questions we hear from Australian drivers: when does it actually make financial sense to swap a petrol car for an electric one? The honest answer is that it depends on your individual situation, but there are some clear signals that the numbers are swinging in favour of EVs more than ever before. In this post, we walk through the key cost factors so you can make a confident, well-timed decision.",
    },
    {
      heading: "The true cost of keeping your petrol car",
      body: "Before you can decide when to switch, you need to understand what your current petrol car is actually costing you. Most drivers underestimate this because they only think about fuel at the bowser. The real number includes fuel, servicing, registration, insurance and depreciation. In Australia, the average petrol car costs between $12,000 and $18,000 per year to own and run when you factor everything in. Petrol prices have remained volatile, regularly pushing above $2.00 per litre in capital cities, and servicing costs for combustion engines tend to climb as a car ages.",
    },
    {
      heading: "What an EV actually costs to run in Australia",
      body: "Electric vehicles have a higher upfront purchase price on average, but their running costs are significantly lower. Electricity is cheaper than petrol on a per-kilometre basis in every Australian state. Home charging overnight on an off-peak rate can bring your fuel equivalent cost down to around two to four cents per kilometre, compared to roughly twelve to fifteen cents per kilometre for a typical petrol car. EVs also have fewer moving parts, which means less servicing. No oil changes, no timing belts, no exhaust repairs. Annual servicing costs for EVs typically run between $150 and $400, versus $800 to $1,500 for petrol vehicles.",
    },
    {
      heading: "Signs it is the right time to switch",
      body: "Rather than picking an arbitrary year, look for these personal and market signals that indicate the switch will pay off sooner rather than later.",
      list: [
        "Your current petrol car is coming up for a major service or needs expensive repairs, making the total cost of holding it much higher.",
        "You drive more than 15,000 kilometres per year, which means your fuel savings will accumulate quickly and shorten the EV payback period.",
        "You have access to home charging, either through an existing solar system or a standard power outlet, which dramatically reduces your charging costs.",
        "You are buying or leasing a new car anyway, so the comparison is EV purchase price versus petrol purchase price, not EV versus a car you already own outright.",
        "Your employer offers a novated lease arrangement, which can save you tens of thousands in tax on an eligible EV under the current FBT exemption.",
        "State-based incentives or rebates are available in your state, such as stamp duty exemptions or purchase rebates, reducing your upfront cost.",
        "The resale value of your current petrol car is still reasonable, giving you a strong trade-in to offset the EV purchase price.",
      ],
    },
    {
      heading: "The payback period: how long until an EV saves you money",
      body: "The payback period is the time it takes for your running cost savings to offset the higher purchase price of an EV compared with an equivalent petrol car. In Australia in 2026, the gap between EV and petrol vehicle purchase prices has narrowed considerably, with a number of popular EVs now priced under $50,000 before on-road costs. For a driver covering 20,000 kilometres per year, switching from a mid-size petrol SUV to a comparable EV can deliver annual savings of $2,500 to $4,500 on fuel and servicing alone. That puts the payback period at roughly three to six years depending on the price difference, your electricity rate and how much you drive.",
      callout: {
        type: "tip",
        text: "Use our EV vs petrol calculator to plug in your exact driving distance, postcode and current fuel spend. It will calculate your personalised payback period in under two minutes.",
      },
    },
    {
      heading: "When it might be better to wait",
      body: "Switching to an EV is not always the right move right now for every driver. There are situations where holding off makes more financial sense.",
      list: [
        "You have a petrol car that is paid off and in good mechanical condition, and you only drive short distances each week. Your savings will be modest and the payback period will stretch out.",
        "You live in a regional or rural area without reliable access to public fast chargers and no ability to charge at home. Range anxiety becomes a real practical concern.",
        "You are planning to sell or move in the next year or two and your living situation will change significantly. Wait until your circumstances are more settled.",
        "The specific EV model you want has a long wait time, and a newer, cheaper model is expected to land in Australia within six to twelve months.",
      ],
    },
    {
      heading: "How Australian incentives affect your timing",
      body: "Federal and state-level policy continues to shape the financial case for EVs in Australia. The Commonwealth FBT exemption for eligible battery electric vehicles under the luxury car tax threshold remains in place as of mid-2026, making novated leases a powerful option for employees. Several states also continue to offer stamp duty concessions or upfront rebates. These incentives are not guaranteed to last forever, and some state schemes have already wound back as EV uptake has grown. If an incentive that applies to you is still available, that is a strong reason to act sooner rather than later.",
      callout: {
        type: "warning",
        text: "Incentive schemes change regularly. Always check the current status of federal and state EV incentives before making a purchasing decision, as eligibility rules and funding caps can shift quickly.",
      },
    },
    {
      heading: "The bottom line",
      body: "The best time to switch to an EV is when your individual numbers add up, not simply because it is a popular thing to do. For most Australians who drive regularly, have access to home charging and are in the market for a new or near-new car, 2026 is genuinely one of the most compelling years to make the move. Prices are down, model choice is up, and the running cost savings are real. Start by calculating your own numbers using our free calculator, and you will have a clear, honest picture of what the switch means for your wallet.",
      callout: {
        type: "info",
        text: "Our calculator is free to use and requires no sign-up. Enter your current car details, your annual kilometres and your electricity rate to get a personalised cost comparison in seconds.",
      },
    },
  ],
},
  {
  slug: "the-real-cost-of-public-ev-charging-vs-filling-up-at-a-petro",
  title: "The real cost of public EV charging vs filling up at a petrol station",
  excerpt: "Thinking about switching to an EV but not sure how the numbers stack up at a public charger compared to the servo? We break down the real costs for Australian drivers in 2026.",
  date: "September 7, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["EV charging", "petrol costs", "public charging", "running costs", "Australia", "electric vehicles"],
  content: [
    {
      heading: "Why this comparison matters more than ever",
      body: "One of the most common questions we get from Australian drivers considering an EV is whether public charging is actually cheaper than petrol. It sounds like it should be a simple yes, but the honest answer is: it depends. Home charging is almost always cheaper than petrol, but public charging is a different story. With electricity prices rising across most states and public charging networks expanding rapidly, the gap between filling up at a servo and topping up at a public charger has narrowed considerably. This post cuts through the noise and gives you real numbers to work with."
    },
    {
      heading: "How petrol costs are calculated",
      body: "When you pull into a petrol station, the cost is straightforward. You pay a cents-per-litre price and your car consumes a certain number of litres per 100 km. As of mid-2026, unleaded petrol in Australian capital cities is averaging around $2.05 per litre, though prices vary significantly between cities and regional areas. A typical medium-sized petrol car uses around 8 to 10 litres per 100 km. At $2.05 per litre, that works out to roughly $16.40 to $20.50 per 100 km. For a driver covering 15,000 km per year, you are looking at fuel costs somewhere between $2,460 and $3,075 annually."
    },
    {
      heading: "How public EV charging costs are calculated",
      body: "Public EV charging is priced in a few different ways depending on the network and charger type, which is where things get a little more complicated. Most DC fast chargers in Australia now charge per kilowatt-hour (kWh), which is the most consumer-friendly model. Some older or council-run chargers still offer free charging, though these are becoming rarer. A typical medium-sized EV uses around 15 to 18 kWh per 100 km. Public DC fast charger rates across major Australian networks currently sit between $0.45 and $0.65 per kWh. Using a midpoint of $0.55 per kWh, that works out to roughly $8.25 to $9.90 per 100 km. Over 15,000 km per year, that is approximately $1,238 to $1,485 in public charging costs."
    },
    {
      heading: "A side-by-side cost comparison",
      table: {
        headers: ["", "Petrol car", "EV on public charging"],
        rows: [
          ["Average energy cost", "$2.05 per litre", "$0.55 per kWh"],
          ["Consumption per 100 km", "9 litres", "16.5 kWh"],
          ["Cost per 100 km", "$18.45", "$9.08"],
          ["Annual cost (15,000 km)", "$2,768", "$1,361"],
          ["Annual saving vs petrol", "N/A", "~$1,400"]
        ]
      }
    },
    {
      heading: "The hidden factors that affect the real cost",
      body: "The numbers above tell a compelling story, but a few real-world factors can shift the equation for individual drivers.",
      list: [
        "Idle fees: Many public chargers now charge a per-minute fee once your vehicle is fully charged and still occupying the bay. These can add up quickly if you forget to move your car.",
        "Session fees: Some networks charge a flat connection fee of $1 to $2 on top of the per-kWh rate, which hurts short top-up sessions more than long ones.",
        "Subscription plans: Networks like Chargefox and Evie offer monthly plans that reduce the per-kWh rate significantly. If you charge publicly often, these can save you a decent amount.",
        "Charging speed and efficiency: Charging at very high speeds (150 kW or above) can slightly reduce your battery's efficiency over time, meaning more kWh consumed per 100 km in the long run.",
        "Regional pricing variation: Charging rates vary between states. South Australian and Queensland chargers tend to be slightly more expensive than those in Victoria and NSW.",
        "Time-of-use pricing: A small number of public chargers now offer cheaper rates during off-peak hours, typically overnight or early morning."
      ]
    },
    {
      callout: {
        type: "info",
        text: "Most EV drivers in Australia do the majority of their charging at home overnight, where costs typically sit between $0.10 and $0.22 per kWh depending on your electricity plan and state. Public charging is generally used for longer trips or top-ups on the go. If you can charge mostly at home, your annual fuel equivalent cost drops dramatically compared to the public-only figures shown above."
      }
    },
    {
      heading: "When public charging can cost more than petrol",
      body: "It might seem counterintuitive, but there are scenarios where relying heavily on public DC fast charging can end up costing more per kilometre than petrol. If you are driving a less efficient EV that uses 22 kWh or more per 100 km, and you are paying $0.65 per kWh at a premium fast charger, you are paying around $14.30 per 100 km. That is still below the average petrol cost, but the margin is much smaller than many EV advocates suggest. Add in a $2 session fee on short stops and the occasional idle fee, and a heavy public charging habit can start to look less impressive financially. The key takeaway is that EVs deliver their biggest cost advantage when combined with regular home charging."
    },
    {
      heading: "How to calculate your own break-even point",
      body: "Everyone's driving habits are different, so the best way to understand your personal costs is to run the numbers based on your own situation. Our calculator at ev-vs-petrol-calc.com lets you plug in your specific postcode, your current petrol spend, your likely home charging rate, and how often you would rely on public chargers. It then gives you a personalised estimate of annual savings and a break-even timeline that accounts for the higher purchase price of an EV. A few inputs that are worth gathering before you calculate:",
      list: [
        "Your current average fuel spend per month in dollars",
        "Your average kilometres driven per year",
        "Your home electricity tariff in cents per kWh (check your last bill)",
        "The percentage of charging you expect to do at home versus in public",
        "The purchase price difference between your current car and the EV you are considering"
      ]
    },
    {
      callout: {
        type: "tip",
        text: "If you live in an apartment or do not have off-street parking, home charging may not be an option right now. In that case, factor in the full public charging cost when using the calculator. Workplace charging, where available, can bridge the gap and is often free or subsidised by employers, so it is worth checking if your employer offers this perk before writing off an EV purchase."
      }
    }
  ]
},
  {
  slug: "the-real-cost-of-public-ev-charging-vs-filling-up-at-a-petro",
  title: "The real cost of public EV charging vs filling up at a petrol station",
  excerpt: "Thinking about switching to an EV but unsure how public charging costs stack up against a trip to the bowser? We break down the real numbers for Australian drivers.",
  date: "September 14, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["EV charging", "petrol costs", "running costs", "Australia", "electric vehicles", "fuel comparison"],
  content: [
    {
      heading: "Why this comparison matters more than ever",
      body: "One of the biggest questions Australian drivers ask before making the switch to an electric vehicle is whether charging costs will actually save them money. Home charging is usually the cheap and easy answer, but what about when you are on the road and relying on public chargers? That is where things get more complicated. Public charging rates vary enormously depending on the network, the charger type, your location, and even the time of day. Meanwhile, petrol prices have been bouncing around between $1.80 and $2.20 per litre in most Australian capitals through 2026. To make a genuinely useful comparison, we need to look at what you are actually paying per 100 kilometres, not just the price on the screen at the charger or the bowser.",
    },
    {
      heading: "How public EV charging is priced in Australia",
      body: "Unlike petrol, which is priced per litre at a consistent unit everywhere, public EV charging can be billed in several different ways depending on the network. This inconsistency is one of the most frustrating things for EV drivers trying to budget their trips.",
      list: [
        "Per kilowatt-hour (kWh): The most transparent method, similar to how your home electricity bill works. Common on networks like Chargefox and Evie Networks.",
        "Per minute: Charged based on how long your car is plugged in, regardless of how fast it is actually charging. This can be expensive if your car charges slowly.",
        "Per session: A flat fee per charge, sometimes combined with a per-kWh or per-minute rate.",
        "Subscription models: Some networks offer monthly memberships that reduce the per-kWh rate significantly for frequent users.",
        "Free charging: Still available at some shopping centres, councils, and dealerships, though becoming less common.",
      ],
    },
    {
      heading: "What public charging actually costs per 100 km",
      body: "To make a fair comparison, we need to convert everything into a cost per 100 kilometres. A typical modern EV in Australia consumes somewhere between 15 and 20 kWh per 100 km. Let us use 17 kWh/100 km as a reasonable middle-ground figure for a mid-size EV like a Tesla Model 3 or BYD Atto 3. Public DC fast charger rates in 2026 are sitting around $0.45 to $0.65 per kWh on most major networks, though some premium locations charge up to $0.79 per kWh. Using $0.55 per kWh as an average, you are looking at roughly $9.35 per 100 km on public charging. At the budget end of $0.45 per kWh, that drops to around $7.65 per 100 km. At the expensive end of $0.75 per kWh, it climbs to $12.75 per 100 km.",
      table: {
        headers: ["Charging rate (per kWh)", "Cost per 100 km (17 kWh/100 km)"],
        rows: [
          ["$0.45 (budget network)", "$7.65"],
          ["$0.55 (average network)", "$9.35"],
          ["$0.65 (premium network)", "$11.05"],
          ["$0.75 (expensive location)", "$12.75"],
        ],
      },
    },
    {
      heading: "How petrol costs compare per 100 km",
      body: "For petrol vehicles, the same per-100-km calculation applies. A medium-sized petrol car like a Toyota Corolla or Mazda 3 uses roughly 7 to 8 litres per 100 km. An SUV or larger vehicle might use 10 to 12 litres per 100 km. With unleaded petrol averaging around $1.95 per litre in Australian capital cities in mid-2026, here is what that looks like in practice. A fuel-efficient petrol car at 7 litres per 100 km costs approximately $13.65 per 100 km. An average family sedan at 9 litres per 100 km costs around $17.55 per 100 km. A larger SUV at 11 litres per 100 km comes in at roughly $21.45 per 100 km. Even using a mid-range public charger, an EV is generally cheaper to run per kilometre than an equivalent petrol vehicle. The gap narrows if you are using premium fast chargers, but it rarely disappears entirely.",
    },
    {
      heading: "The hidden factors that affect the real comparison",
      body: "Raw per-kilometre costs only tell part of the story. There are several other factors that can shift the balance one way or the other for Australian drivers.",
      list: [
        "Idle fees: Many public charging networks now charge a fee if you leave your car plugged in after it has finished charging. These can add up quickly if you forget to move the car.",
        "Network membership fees: If you pay a monthly subscription to get cheaper charging rates, that fixed cost needs to be factored into your overall spend.",
        "Charging speed and your car: A slower on-board charger means more time on a per-minute priced charger, even if the power delivered is the same.",
        "Regional vs city pricing: Charging in regional Australia can be more expensive due to fewer competing networks and higher infrastructure costs.",
        "Petrol price cycles: Australian petrol prices follow well-known weekly cycles. Experienced drivers fill up at the bottom of the cycle and can save 20 to 30 cents per litre compared to peak prices.",
        "EV efficiency in extreme temperatures: EVs lose range in very cold or very hot weather, which means more charging stops and higher costs on long summer or winter road trips.",
      ],
    },
    {
      callout: {
        type: "tip",
        text: "If you are planning a long road trip, try to map your charging stops using a network that bills per kWh rather than per minute. At a busy DC fast charger, charging speeds can sometimes drop due to thermal management or network load sharing, and you do not want to be paying for time you are not getting energy.",
      },
    },
    {
      heading: "When public charging beats petrol, and when it does not",
      body: "Public EV charging almost always beats petrol on a pure per-kilometre cost basis for efficient EVs compared against average or larger petrol cars. The scenario where public charging becomes less attractive is when you are comparing it to a very fuel-efficient petrol hybrid or small city car, or when you are stuck using premium-priced ultra-fast chargers for every single charge because you have no access to home charging. For drivers who live in apartments without charging infrastructure and rely entirely on public networks, the cost advantage of an EV shrinks considerably. In some edge cases, particularly with older EVs that have higher consumption figures and frequent use of expensive chargers, the running costs can actually be comparable to a petrol vehicle. This is worth factoring in honestly before making the switch.",
      callout: {
        type: "warning",
        text: "If you live in an apartment and cannot charge at home, make sure you model your charging costs based on public network rates before assuming an EV will save you money. The savings are real for most drivers, but not guaranteed for everyone.",
      },
    },
    {
      heading: "Use our calculator to get your personalised estimate",
      body: "Every driver's situation is different. Your vehicle's real-world consumption, your local charging network options, how often you drive long distances, and whether you have home charging all affect the final number. Rather than relying on rough averages, use the ev-vs-petrol-calc.com calculator to plug in your own figures. You can enter your EV model or estimated consumption, the public charging rate you typically pay, your current petrol price, and your weekly driving distance to get a clear side-by-side cost comparison tailored to your actual driving life. The goal is not to tell you EVs are always cheaper or always more expensive. It is to give you the honest numbers so you can make the right call for your situation.",
    },
  ],
},
  {
  slug: "insurance-costs-for-electric-cars-vs-petrol-cars-what-to-exp",
  title: "Insurance costs for electric cars vs petrol cars: what to expect",
  excerpt: "Wondering whether insuring an electric car will cost you more than a petrol one? We break down the key differences, what drives the premiums, and how to keep your costs in check.",
  date: "September 21, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["insurance", "electric cars", "petrol cars", "running costs", "Australia", "EV ownership"],
  content: [
    {
      heading: "Is EV insurance more expensive in Australia?",
      body: "The short answer is yes, in most cases electric vehicles currently attract higher insurance premiums than comparable petrol cars in Australia. But the gap is narrowing, and how much you pay depends on a wide range of factors beyond just what powers your car. Understanding those factors can help you shop smarter and avoid paying more than you need to."
    },
    {
      heading: "Why electric cars tend to cost more to insure",
      body: "Insurance premiums are essentially a reflection of risk and repair costs. Electric vehicles introduce a few unique challenges that push premiums up compared with traditional petrol cars.",
      list: [
        "Higher purchase price: EVs generally cost more to buy, which means insurers pay out more if your car is written off. A higher sum insured almost always means a higher premium.",
        "Expensive battery packs: The battery is the most valuable component in an EV, sometimes accounting for 30 to 50 per cent of the vehicle's total value. Replacing or repairing a damaged battery is extremely costly.",
        "Specialist repair costs: Not every panel beater or mechanic is qualified to work on EVs. Fewer approved repairers means less competition and higher labour rates.",
        "Parts availability: EV-specific parts can have longer lead times, especially for newer or less common models, which increases the cost of claims.",
        "Newer technology: Insurers have less historical claims data for EVs, so they price conservatively to manage uncertainty."
      ]
    },
    {
      heading: "How petrol car insurance compares",
      body: "Petrol cars have decades of claims data behind them. Insurers understand exactly how much it costs to repair a cracked bumper, replace an engine component, or write off a specific model. This predictability generally leads to lower premiums. The repair network is also far more extensive, meaning competitive labour rates and quicker turnaround times. That said, high-end petrol vehicles or performance cars can still carry very steep premiums, so it is not as simple as saying petrol is always cheaper."
    },
    {
      heading: "Average premium differences: a rough guide",
      body: "Exact figures vary widely depending on the insurer, your location, driving history, and the specific vehicle. The table below gives a general sense of what Australian drivers are reporting in 2026 for comparable vehicle segments.",
      table: {
        headers: ["Vehicle segment", "Typical petrol annual premium", "Typical EV annual premium", "Approximate difference"],
        rows: [
          ["Small hatchback / sedan", "$900 to $1,300", "$1,200 to $1,700", "+20% to +35%"],
          ["Medium SUV", "$1,100 to $1,600", "$1,500 to $2,200", "+25% to +40%"],
          ["Large / luxury SUV", "$1,500 to $2,500", "$2,000 to $3,500", "+25% to +45%"],
          ["Performance / prestige", "$2,000 to $5,000+", "$2,500 to $6,000+", "+10% to +30%"]
        ]
      }
    },
    {
      callout: {
        type: "info",
        text: "These figures are indicative estimates based on market research and community-reported data as of mid-2026. Always get multiple quotes tailored to your specific vehicle, postcode, and driver profile before making a decision."
      }
    },
    {
      heading: "Factors that affect your individual premium",
      body: "Whether you drive an EV or a petrol car, your personal circumstances will heavily influence what you actually pay. Keep these variables in mind when comparing quotes.",
      list: [
        "Your age and driving history: Younger drivers or those with prior claims will pay more regardless of vehicle type.",
        "Where you live: Inner-city postcodes with higher theft or accident rates attract higher premiums.",
        "Annual kilometres driven: The more you drive, the greater your exposure to risk.",
        "Where you park: A secured garage or carport can reduce your premium compared with street parking.",
        "Your chosen excess: A higher voluntary excess typically lowers your premium.",
        "The level of cover: Comprehensive cover costs more than third-party fire and theft or third-party property only.",
        "Agreed value vs market value: Agreed value policies tend to cost more but give you certainty at claim time.",
        "No-claims discount: A strong claims-free history can significantly reduce your premium over time."
      ]
    },
    {
      heading: "Tips for reducing your EV insurance costs",
      body: "Even if EV premiums are higher on average, there are practical steps you can take to bring your costs down.",
      list: [
        "Compare multiple insurers: Not all insurers price EVs the same way. Some are actively trying to grow their EV book and price accordingly. Use comparison sites and also call insurers directly.",
        "Ask about EV-specific policies: A handful of Australian insurers now offer policies tailored to EVs, which may include better cover for charging equipment and battery-specific events.",
        "Bundle your policies: Combining your car insurance with home or contents insurance under one insurer often unlocks a discount.",
        "Choose a higher excess: If you are a careful driver with a good history, a higher excess can meaningfully reduce your annual premium.",
        "Install approved security: Dashcams and approved tracking devices may attract a discount with some insurers.",
        "Pay annually: Monthly payment plans usually include a fee or interest component. Paying upfront saves money.",
        "Review your sum insured regularly: As your EV depreciates, make sure your agreed value is not set higher than necessary."
      ]
    },
    {
      heading: "The bigger picture: total cost of ownership",
      body: "Insurance is just one piece of the puzzle. While EVs may cost more to insure today, they often offset that through lower fuel costs, reduced servicing expenses, and government incentives that are still available in many Australian states and territories. When comparing an EV to a petrol equivalent, it pays to look at the full cost of ownership over three to five years rather than focusing on any single line item. Our calculator on ev-vs-petrol-calc.com lets you plug in your own numbers, including insurance costs, to get a personalised comparison for your situation.",
      callout: {
        type: "tip",
        text: "Try adding your current or quoted insurance premiums into the ev-vs-petrol-calc.com calculator alongside fuel, servicing, and registration costs. You might find the overall picture is closer than you expect, or that one option is clearly ahead for your circumstances."
      }
    }
  ]
},
  {
  slug: "how-electricity-prices-affect-the-savings-from-switching-to",
  title: "How electricity prices affect the savings from switching to an EV",
  excerpt: "Electricity rates vary wildly across Australia, and that variation has a bigger impact on your EV savings than most people realise. Here is what you need to know before you make the switch.",
  date: "September 28, 2026",
  readTime: "6 min read",
  category: "Tips",
  tags: ["electricity prices", "EV savings", "running costs", "Australia", "charging", "tariffs"],
  content: [
    {
      heading: "Why electricity prices matter more than you might think",
      body: "When people calculate the savings from switching to an electric vehicle, they often focus on the price of petrol versus the price of electricity in broad strokes. But the truth is that the rate you pay for electricity can make or break the business case for going electric. A driver charging at a generous off-peak rate in South Australia will have a very different experience to someone on a flat-rate plan in Queensland or a time-of-use plan in New South Wales. Understanding how your specific electricity tariff interacts with your driving habits is one of the most important things you can do before committing to an EV."
    },
    {
      heading: "The current state of electricity prices in Australia",
      body: "Australian electricity prices have continued to shift over the past few years due to changes in the energy mix, grid infrastructure investment, and wholesale market conditions. As of late 2026, average household electricity rates sit somewhere between 28 and 42 cents per kilowatt-hour depending on your state and retailer, though off-peak rates on time-of-use plans can be significantly lower. Here is a rough guide to typical flat rates by state:",
      table: {
        headers: ["State", "Typical flat rate (c/kWh)", "Typical off-peak rate (c/kWh)"],
        rows: [
          ["NSW", "32", "18"],
          ["VIC", "30", "16"],
          ["QLD", "34", "20"],
          ["SA", "40", "22"],
          ["WA", "31", "17"]
        ]
      }
    },
    {
      heading: "How the rate you pay changes your fuel cost comparison",
      body: "The clearest way to see the effect of electricity pricing is to compare the cost per 100 kilometres for an EV versus a petrol car. A typical EV uses around 15 to 18 kWh per 100 km. At 30 cents per kWh, that works out to roughly $4.50 to $5.40 per 100 km. At 40 cents per kWh, it climbs to $6.00 to $7.20. Compare that to a petrol car averaging 8 litres per 100 km at $2.10 per litre, which costs around $16.80 per 100 km. Even at the higher electricity rate, the EV is still significantly cheaper to run. But the gap between those two scenarios is real, and over 15,000 kilometres a year it can add up to several hundred dollars in difference."
    },
    {
      heading: "Time-of-use tariffs: the biggest lever you have",
      body: "If your retailer offers a time-of-use tariff, switching to one before you get your EV can meaningfully improve your savings. These plans charge different rates depending on when you use electricity, with off-peak windows typically running overnight between around 10 pm and 7 am. Charging your EV during those hours can cut your effective fuel cost almost in half compared to charging at peak times during the evening. Most modern EVs and home chargers let you schedule charging so it starts automatically at the cheapest time of night. This is one of the simplest and most effective ways to maximise the savings from your vehicle.",
      callout: {
        type: "tip",
        text: "Before you buy an EV, contact your electricity retailer and ask about time-of-use plans. Switching to off-peak charging can save you $400 to $700 per year depending on how much you drive."
      }
    },
    {
      heading: "Solar panels change the equation entirely",
      body: "For homeowners with rooftop solar, the calculus changes dramatically. If you can charge your EV during daylight hours using solar generation, your effective electricity cost can drop close to zero, depending on your system size and household consumption. Even a modest 6.6 kW system can generate enough excess energy on sunny days to cover most or all of a typical day's driving. Some households are finding that their EV running costs are negligible once solar is factored in. Feed-in tariffs for exported solar have fallen considerably in most states, which actually makes it more attractive to self-consume that power by charging your car rather than sending it back to the grid for a few cents per kWh."
    },
    {
      heading: "Public and workplace charging: what does it really cost?",
      body: "Not everyone charges exclusively at home, and public charging rates are a different story. DC fast chargers at service stations and shopping centres typically charge between 45 and 75 cents per kWh, which can bring your per-kilometre cost closer to that of a petrol car for road trips. The key things to factor in when calculating your real-world savings include:",
      list: [
        "What percentage of your charging will be done at home versus in public",
        "Whether your workplace offers free or subsidised charging",
        "Whether you have access to off-peak or solar charging at home",
        "How often you do long highway trips that require fast charging",
        "Whether your EV has a subscription included for any charging networks"
      ]
    },
    {
      heading: "Use our calculator to model your specific situation",
      body: "Because electricity rates, driving patterns, and vehicle efficiency all vary so much, there is no single answer that applies to every Australian driver. That is exactly why we built the ev-vs-petrol-calc.com calculator. You can enter your actual electricity tariff, including off-peak rates if you have them, your estimated annual kilometres, and your solar situation, and the tool will give you a personalised breakdown of what you would spend fuelling a petrol car versus an EV over one, five, and ten years. Small changes in the electricity rate you enter can shift the outcome by thousands of dollars over the life of the vehicle, so it is worth taking a few minutes to get the numbers right.",
      callout: {
        type: "info",
        text: "Check your latest electricity bill for your exact rate in cents per kWh. Do not use a round number or a guess. Even a difference of 5 cents per kWh can change your 10-year savings estimate by over $1,000."
      }
    },
    {
      heading: "The bottom line",
      body: "Electricity prices are one of the most powerful variables in the EV savings equation, and they are also one of the few you can actually influence. Switching to a time-of-use tariff, charging overnight, and making use of solar where possible are all practical steps that can significantly improve the financial case for going electric. Even at today's higher grid electricity rates, the majority of Australian drivers will still come out ahead compared to running a petrol vehicle, particularly once you account for lower servicing costs. The key is to run the numbers based on your own situation rather than relying on general estimates.",
      callout: {
        type: "warning",
        text: "If you are considering an EV but live in a unit or apartment without access to home charging, make sure you factor in the cost and availability of public charging in your area. Relying entirely on fast chargers will significantly reduce your savings compared to home charging."
      }
    }
  ]
},
  {
  slug: "electric-car-depreciation-vs-petrol-car-depreciation-what-th",
  title: "Electric car depreciation vs petrol car depreciation: what the numbers show",
  excerpt: "Depreciation is the single biggest cost of car ownership, yet most buyers overlook it. We break down how electric and petrol cars hold their value in Australia and what it means for your wallet.",
  date: "October 5, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["depreciation", "electric cars", "petrol cars", "car costs", "Australia", "EV", "resale value"],
  content: [
    {
      heading: "Why depreciation matters more than fuel savings",
      body: "When Australians compare electric cars to petrol cars, the conversation almost always lands on fuel costs. How much will you save at the bowser? What does charging actually cost? These are fair questions, but they miss the bigger picture. Depreciation, the loss in value your car suffers from the moment you drive it off the lot, typically dwarfs fuel expenses over a three to five year ownership period. A car that loses $15,000 in value over three years is costing you $5,000 per year before you have even filled the tank or plugged in the cable. Getting a handle on depreciation rates for both electric vehicles (EVs) and petrol cars is one of the most useful things you can do before signing a purchase contract."
    },
    {
      heading: "How depreciation is calculated",
      body: "Depreciation is simply the difference between what you paid for a car and what you can sell it for later. It is usually expressed as a percentage of the original purchase price lost per year, or as a total percentage retained after a set number of years. Dealers, fleet managers, and finance companies use residual value guides published by firms like Glass's and RedBook to estimate these figures. For everyday buyers, the simplest approach is to track real asking prices for used examples of the same model and compare them to the new price at the time of sale. Keep in mind that on-road costs, dealer delivery fees, and any options you added all increase your total outlay but rarely add proportional resale value."
    },
    {
      heading: "What the numbers look like for petrol cars",
      body: "Petrol cars in Australia have a well-established depreciation curve. Most mainstream models shed roughly 15 to 25 percent of their value in the first year alone, largely because a used car with even a few thousand kilometres can undercut the new-car price significantly. By year three, the typical petrol passenger car retains somewhere between 45 and 60 percent of its original value, depending on the brand, model popularity, fuel efficiency, and condition. Utes and SUVs have historically held value better than sedans, partly because of strong demand from tradespeople and families. Luxury petrol vehicles often depreciate fastest in absolute dollar terms, even if the percentage looks similar to mainstream models.",
      table: {
        headers: ["Year", "Typical resale value retained (petrol)"],
        rows: [
          ["Year 1", "75-85%"],
          ["Year 2", "65-75%"],
          ["Year 3", "55-65%"],
          ["Year 5", "40-50%"],
          ["Year 7", "30-40%"]
        ]
      }
    },
    {
      heading: "What the numbers look like for electric cars",
      body: "EV depreciation in Australia has been a moving target. In 2022 and 2023, strong demand and tight supply meant some popular models like the Tesla Model 3 and Model Y were actually holding value exceptionally well, with some used examples selling close to new-car prices. By 2025 and into 2026, the market has matured. Supply has increased, new entrants from Chinese manufacturers have put downward pressure on pricing across the board, and buyers now have more choice. As a result, EV depreciation has converged closer to petrol-car norms for most mainstream models, though the picture varies significantly by brand. Entry-level Chinese EVs have shown steep depreciation as newer, cheaper alternatives arrive. Established brands like Tesla still tend to retain value better than the average petrol car in their segment, while European EV brands sit somewhere in the middle.",
      table: {
        headers: ["Year", "Typical resale value retained (EV, mainstream)"],
        rows: [
          ["Year 1", "78-88%"],
          ["Year 2", "65-78%"],
          ["Year 3", "53-68%"],
          ["Year 5", "38-52%"],
          ["Year 7", "28-42%"]
        ]
      }
    },
    {
      heading: "Key factors that affect EV resale values specifically",
      body: "Electric cars have a few unique variables that influence how quickly they lose value. Understanding these can help you choose a model that holds its worth better.",
      list: [
        "Battery health and warranty: buyers pay a premium for EVs with remaining battery warranty coverage and documented state-of-health readings above 90 percent.",
        "Software and feature updates: EVs that receive over-the-air updates stay relevant longer, which supports resale prices.",
        "Charging network compatibility: cars that can use the dominant fast-charging networks (including Tesla Superchargers and the growing NACS-compatible network) are more attractive to buyers.",
        "Government incentive changes: when new-car EV incentives are reduced or removed, used EV prices can soften because the gap to new narrows less than expected.",
        "Pace of new model releases: a manufacturer that refreshes its lineup frequently can make older models feel outdated faster, accelerating depreciation.",
        "Brand perception and service network: brands with strong local dealer and service support tend to hold value better than those with limited presence."
      ]
    },
    {
      callout: {
        type: "info",
        text: "Under Australian tax rules, businesses using the instant asset write-off or the car depreciation limit should note that the luxury car tax threshold and the car limit for depreciation purposes apply equally to EVs and petrol vehicles. From the 2025-26 financial year, the depreciation cost limit for cars is $69,674. Speak to your accountant about how this affects your deductions if you are buying a vehicle primarily for business use."
      }
    },
    {
      heading: "Comparing total ownership cost, not just depreciation",
      body: "Depreciation does not exist in a vacuum. To get a true picture of which type of car costs less to own, you need to fold in fuel or charging costs, servicing, insurance, registration, and finance charges. EVs typically have lower running costs per kilometre because electricity is cheaper than petrol and because they have fewer moving parts that need regular servicing. A mid-size EV might cost $4 to $6 per 100 kilometres to run on home charging, compared to $12 to $16 per 100 kilometres for an equivalent petrol car at current fuel prices. These savings can offset faster depreciation in some scenarios, or amplify the advantage when depreciation rates are similar. Our calculator on this site lets you plug in your specific purchase price, expected ownership period, annual kilometres, local electricity tariff, and fuel price to get a personalised comparison."
    },
    {
      heading: "Practical tips for minimising your depreciation hit",
      body: "Whether you go electric or stick with petrol, there are strategies that help you preserve as much resale value as possible.",
      list: [
        "Buy a model with a strong reliability reputation: word-of-mouth and owner reviews drive used-car demand more than advertising.",
        "Consider buying a one to two year old used vehicle yourself: let someone else absorb the steepest part of the depreciation curve.",
        "Keep your service history complete and documented: full logbook servicing, even for EVs that need less of it, reassures buyers.",
        "Avoid unusual colours or excessive optional extras: resale markets favour common colours like white, grey, and black.",
        "For EVs, get a battery health report before selling: a documented healthy battery commands a higher price.",
        "Time your sale before a known model refresh or new generation release if possible.",
        "Keep interior condition excellent: scuffed screens, worn seats, and pet odours cut resale prices disproportionately."
      ]
    },
    {
      heading: "The bottom line for Australian buyers",
      body: "The gap between EV and petrol depreciation has narrowed considerably as the Australian market matures. For most mainstream models bought new in 2026, you can expect broadly similar depreciation percentages over a standard three to five year ownership period, with fuel and service savings often tipping the total cost of ownership in favour of EVs for higher-mileage drivers. The biggest risks remain on the EV side: rapid technology change, new entrants undercutting prices, and potential shifts in government policy can all move resale values in ways that are harder to predict than for petrol cars with decades of market data behind them. Do your homework on the specific model you are considering, run the numbers through our calculator, and treat depreciation as the first line item in your budget, not an afterthought.",
      callout: {
        type: "tip",
        text: "Use the ev-vs-petrol-calc.com total cost calculator to compare depreciation, fuel, charging, servicing, and finance costs side by side for any two vehicles. Enter your expected annual kilometres and ownership period to see which option genuinely comes out ahead for your situation."
      }
    }
  ]
},
  {
  slug: "how-to-factor-in-government-incentives-when-comparing-ev-and",
  title: "How to factor in government incentives when comparing EV and petrol costs",
  excerpt: "Australian governments offer a range of rebates, stamp duty exemptions and tax breaks for EV buyers. Here is how to find what applies to you and plug those numbers into your cost comparison.",
  date: "October 12, 2026",
  readTime: "7 min read",
  category: "How-to",
  tags: ["EV incentives", "government rebates", "EV vs petrol", "Australia", "stamp duty", "FBT exemption", "cost comparison"],
  content: [
    {
      heading: "Why incentives matter more than you might think",
      body: "When most people sit down to compare the cost of an electric vehicle against a petrol car, they focus on the sticker price, fuel costs and servicing. That is a good start, but it leaves out a significant piece of the puzzle: government incentives. In Australia, federal and state governments have put real money on the table to accelerate EV adoption, and if you ignore those numbers your comparison will be skewed from the beginning. Depending on where you live and how you plan to use the vehicle, incentives can reduce your effective purchase price by several thousand dollars, sometimes more. This guide walks you through the main types of incentives available, how to find out what applies to your situation, and how to feed those figures into a proper cost comparison."
    },
    {
      heading: "The main types of incentives available in Australia",
      body: "Australian EV incentives broadly fall into a few categories. Not every incentive applies in every state, and eligibility rules change regularly, so always check the current rules with the relevant government body before making a decision.",
      list: [
        "Purchase rebates: A one-off cash rebate applied at the point of sale or claimed after purchase. Queensland, Western Australia, South Australia and the ACT have all offered rebates at various times, though availability and amounts vary.",
        "Stamp duty exemptions or concessions: Several states waive or reduce stamp duty on new EVs. This can save buyers anywhere from a few hundred to a few thousand dollars depending on the vehicle price and the state.",
        "Registration fee discounts: Some states offer reduced registration costs for EVs, which is a smaller but still meaningful ongoing saving.",
        "Federal fringe benefits tax (FBT) exemption: If you are using a novated lease or a company car arrangement, eligible EVs under the luxury car tax threshold are exempt from FBT. This is one of the most powerful incentives for employees and business owners.",
        "Income tax savings through novated leasing: Because lease payments are made from pre-tax salary, the effective cost of the vehicle is lower for anyone in a higher tax bracket.",
        "Interest-free or low-interest loans: Some state governments and councils have partnered with lenders to offer green car loans at reduced rates.",
        "Infrastructure rebates: A handful of programs offer rebates on home charger installation, which reduces the upfront cost of switching."
      ]
    },
    {
      callout: {
        type: "info",
        text: "Incentive programs are updated frequently. The information in this post reflects the landscape as at October 2026, but you should verify current offerings through your state revenue office and the Australian Tax Office before making any financial decisions."
      }
    },
    {
      heading: "How to find what applies to you",
      body: "The easiest way to get a clear picture is to work through a short checklist based on your state, your buying method and your employment situation.",
      subheading: "Step 1: Check your state government website",
      body: "Search for your state revenue office or department of transport and look for their EV incentives page. Most states now have a dedicated page that lists current rebates, stamp duty rules and registration discounts. Make a note of the dollar values and any eligibility requirements such as purchase price caps or income limits."
    },
    {
      subheading: "Step 2: Work out your buying method",
      body: "Are you buying outright, financing through a personal loan, or using a novated lease? The FBT exemption only benefits you if you are using a novated lease or a company vehicle arrangement. If you are buying privately with a personal loan, the FBT exemption does not apply to you directly, though it can still affect resale values. Once you know your buying method, you can narrow down which incentives are actually relevant to your situation."
    },
    {
      subheading: "Step 3: Calculate the net purchase price",
      body: "Take the drive-away price of the EV you are considering, then subtract any applicable rebate and stamp duty saving. This gives you the true out-of-pocket cost to compare against the petrol vehicle. For example, if an EV has a drive-away price of $55,000 and your state offers a $3,000 rebate plus $1,500 in stamp duty savings, your effective purchase price is $50,500. That changes the comparison significantly."
    },
    {
      heading: "Plugging incentives into your cost comparison",
      body: "Once you have your adjusted purchase price and a list of ongoing savings, you can run a proper total cost of ownership comparison. Here is how to handle each type of incentive in your calculations.",
      table: {
        headers: ["Incentive type", "Where it fits in your comparison", "One-off or ongoing"],
        rows: [
          ["Purchase rebate", "Subtract from upfront vehicle cost", "One-off"],
          ["Stamp duty exemption", "Subtract from upfront vehicle cost", "One-off"],
          ["Registration discount", "Add to annual running cost savings", "Ongoing"],
          ["FBT exemption", "Reduces effective lease cost each year", "Ongoing"],
          ["Home charger rebate", "Subtract from infrastructure setup cost", "One-off"],
          ["Low-interest green loan", "Use actual interest rate in loan repayment calc", "Ongoing"]
        ]
      }
    },
    {
      heading: "Using the ev-vs-petrol-calc.com calculator with incentives",
      body: "Our calculator has dedicated fields for government incentives so you do not have to do the maths by hand. Here is how to use them effectively.",
      list: [
        "Enter the drive-away price as the vehicle purchase price, then use the rebate field to enter any state or federal rebate amount. The calculator will subtract this automatically.",
        "If your state offers a stamp duty exemption, enter the amount you would have paid on a standard vehicle purchase and note it as a saving in the upfront cost section.",
        "For registration discounts, enter your actual estimated annual registration cost rather than the standard rate.",
        "If you are using a novated lease and benefit from the FBT exemption, use the novated lease mode in the calculator. This adjusts the pre-tax salary deduction and shows your real after-tax cost per year.",
        "In the infrastructure section, enter your charger installation cost minus any rebate you are eligible for."
      ]
    },
    {
      callout: {
        type: "tip",
        text: "If you are unsure whether you qualify for the FBT exemption, talk to your employer's payroll team or a tax accountant before running your comparison. The saving can be substantial for higher-income earners but the rules around eligible vehicles and arrangement types do have nuances."
      }
    },
    {
      heading: "A realistic example to bring it together",
      body: "Say you are in Victoria, employed full time and considering a novated lease on an EV priced at $58,000 drive-away. Victoria currently offers a stamp duty exemption on EVs under a certain price threshold. You are also eligible for the federal FBT exemption through your employer's novated lease arrangement. After the stamp duty saving of roughly $2,200 and factoring in the pre-tax salary benefit of the novated lease over three years, your effective cost of the vehicle could be meaningfully lower than the sticker price suggests. When you compare that adjusted figure against a similarly sized petrol SUV at $48,000, add in the fuel cost difference and lower EV servicing costs, the EV may well come out ahead over a five-year period even before you count the registration discount. The key is not to skip this step. Running the comparison on sticker prices alone almost always makes the EV look more expensive than it actually is once you live with it for a few years."
    },
    {
      heading: "Staying up to date as rules change",
      body: "One of the trickier aspects of comparing EVs and petrol cars in Australia right now is that the incentive landscape is still shifting. State governments add, modify and wind back programs as EV uptake grows. The federal FBT exemption has its own review timeline. Keeping an eye on changes is worth doing, especially if you are not planning to buy immediately. We recommend bookmarking your state's EV incentives page and checking back every few months. We also update our calculator regularly to reflect current incentive amounts, so running a fresh comparison closer to your purchase date will give you the most accurate picture. The bottom line is simple: incentives are real money, and leaving them out of your comparison is leaving money on the table."
    }
  ]
},
  {
  slug: "electric-car-vs-petrol-car-a-beginner-s-guide-to-understandi",
  title: "Electric car vs petrol car: a beginner's guide to understanding the cost difference",
  excerpt: "Thinking about making the switch to an electric car but not sure if the numbers stack up? We break down the real costs of electric vs petrol ownership for Australian drivers.",
  date: "October 19, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "cost comparison", "EV ownership", "Australia", "fuel costs", "car buying guide"],
  content: [
    {
      heading: "So you're thinking about going electric",
      body: "The electric vehicle (EV) market in Australia has grown enormously over the past few years. More models are available, charging infrastructure has improved, and the federal government's fringe benefits tax exemption for eligible EVs has made them even more attractive for many buyers. But if you've ever tried to compare the true cost of an electric car against a petrol car, you've probably found it a little confusing. Purchase price, fuel savings, servicing, depreciation, charging costs... where do you even start? This guide cuts through the noise and gives you a straightforward look at what it actually costs to own each type of vehicle in Australia."
    },
    {
      heading: "The upfront cost: EVs still cost more to buy",
      body: "The most obvious difference between electric and petrol cars is the sticker price. In Australia, entry-level EVs typically start around $40,000 to $50,000 for popular models, while you can find a reliable petrol hatchback or small SUV for anywhere between $25,000 and $40,000. That gap is real, and it matters. However, the upfront price is only one part of the equation. The cheaper car to buy is not always the cheaper car to own. To understand the full picture, you need to look at what you'll spend over the entire time you own the vehicle, which is what we call the total cost of ownership.",
      callout: {
        type: "info",
        text: "The Australian government's FBT exemption means eligible EVs novated leased through an employer can result in significant tax savings. Check with your employer or a salary packaging provider to see if you qualify."
      }
    },
    {
      heading: "Running costs: where EVs start to win",
      body: "This is where the story gets more interesting for EV owners. The day-to-day cost of running an electric car is substantially lower than running a petrol car in Australia. Let's look at the two biggest ongoing expenses: fuel and servicing.",
      subheading: "Charging vs filling up",
      body: "The average Australian drives around 15,000 kilometres per year. A typical petrol car uses roughly 8 to 10 litres per 100 km. With petrol sitting around $1.90 to $2.20 per litre in most Australian cities, that works out to somewhere between $2,280 and $3,300 per year just in fuel. An equivalent EV might use around 15 to 18 kWh per 100 km. If you charge mostly at home using a standard off-peak electricity rate of around 25 to 35 cents per kWh, your annual charging cost could be as low as $560 to $945. Even if you do a mix of home and public charging, you're very likely to spend significantly less than a petrol car owner."
    },
    {
      heading: "Servicing and maintenance: fewer moving parts, fewer bills",
      body: "Petrol engines are complex. They have hundreds of moving parts, require regular oil changes, new air filters, spark plugs, timing belts, and more. Electric motors, by contrast, are far simpler. There's no engine oil to change, no timing belt to worry about, and regenerative braking means brake pads last much longer than on a petrol car. Most EV owners report servicing costs that are 30 to 50 per cent lower than what they previously spent on petrol vehicles. The main ongoing maintenance items for an EV are tyres, cabin air filters, and windscreen washer fluid. That's a pretty short list."
    },
    {
      heading: "A quick cost comparison: what the numbers look like",
      body: "To give you a clearer picture, here's a rough side-by-side comparison based on average Australian conditions over a 5-year ownership period. Keep in mind these are estimates and your actual costs will vary depending on your driving habits, location, electricity tariff, and the specific vehicles you're comparing.",
      table: {
        headers: ["Cost category", "Petrol car (est.)", "Electric car (est.)"],
        rows: [
          ["Purchase price", "$35,000", "$48,000"],
          ["Fuel / charging (5 years)", "$13,750", "$4,500"],
          ["Servicing (5 years)", "$7,500", "$3,500"],
          ["Registration & insurance (5 years)", "$9,000", "$9,500"],
          ["Total estimated cost", "$65,250", "$65,500"]
        ]
      }
    },
    {
      heading: "Other things worth considering",
      body: "Beyond the raw numbers, there are a few other factors that Australian buyers should keep in mind when making this decision.",
      list: [
        "Depreciation: EVs are still a relatively new technology, and resale values can be harder to predict. Some popular models hold their value well, while others have depreciated quickly as newer, cheaper EVs enter the market.",
        "Charging at home: if you live in a house with off-street parking, installing a home charger (typically $1,000 to $2,500 installed) is straightforward and makes daily charging very convenient. Apartment dwellers may face more challenges.",
        "Long-distance driving: Australia's vast distances mean range anxiety is a genuine concern for some drivers. Check that your preferred EV has enough range for your regular trips, and plan for charging stops on longer journeys.",
        "State-based incentives: some Australian states offer additional rebates or stamp duty exemptions for EVs. These can reduce the upfront cost gap considerably.",
        "Vehicle to grid (V2G) technology: some newer EVs can feed power back into your home or the grid, potentially earning you money or reducing your electricity bill further."
      ]
    },
    {
      heading: "How to calculate your personal break-even point",
      body: "The break-even point is when the total cost of owning an EV drops below what you would have spent on an equivalent petrol car. For most Australian drivers, this typically falls somewhere between three and six years, depending on how much they drive and how cheaply they can charge. The easiest way to figure out your own break-even is to use a calculator that takes into account your specific situation, including your annual kilometres, local electricity rates, petrol prices in your area, and the specific vehicles you're comparing.",
      callout: {
        type: "tip",
        text: "Use the ev-vs-petrol-calc.com calculator to plug in your own numbers and see exactly when an EV would start saving you money based on your real driving habits and location."
      }
    },
    {
      heading: "The bottom line",
      body: "There's no single right answer for everyone. If you drive a lot, can charge at home, and plan to keep your car for five or more years, an EV will very likely save you money over the long run despite the higher purchase price. If you drive minimal kilometres, need to travel long distances regularly, or don't have access to home charging, the case for switching is a little less clear-cut right now. The good news is that EVs are becoming more affordable every year, charging infrastructure across Australia continues to improve, and the running cost advantages are only going to become more attractive as petrol prices remain volatile. Doing your homework now puts you in a great position to make the right decision for your budget and your lifestyle.",
      callout: {
        type: "warning",
        text: "Always get independent financial advice before making a major purchase decision. The figures in this article are estimates based on average Australian conditions and may not reflect your personal circumstances."
      }
    }
  ]
},
  {
  slug: "how-to-use-a-cost-calculator-to-decide-if-an-ev-is-right-for",
  title: "How to use a cost calculator to decide if an EV is right for you",
  excerpt: "Thinking about switching to an electric vehicle but not sure if the numbers stack up? Here is how to use a cost calculator to get a clear, honest picture of what an EV would actually cost you in Australia.",
  date: "October 26, 2026",
  readTime: "6 min read",
  category: "Calculator guide",
  tags: ["EV calculator", "electric vehicle cost", "petrol vs electric", "Australia", "how-to"],
  content: [
    {
      heading: "Why guessing is not good enough",
      body: "The decision to buy an electric vehicle is one of the bigger financial calls you will make. And yet most Australians approach it with a rough gut feel, a few conversations with mates, and maybe a glance at the sticker price. The problem is that the sticker price tells you almost nothing. What you really need to know is the total cost of ownership over the years you plan to drive the car. That is where a proper cost calculator comes in. It takes the guesswork out and gives you actual numbers you can act on.",
    },
    {
      heading: "What a cost calculator actually does",
      body: "A good EV versus petrol calculator compares two vehicles side by side over a period you choose, usually three, five, or seven years. It accounts for all the costs that matter, not just fuel. Here is what a solid calculator will factor in:",
      list: [
        "Purchase price (including any government rebates or stamp duty concessions available in your state)",
        "Fuel or electricity costs based on how many kilometres you drive each year",
        "Servicing and maintenance costs (EVs generally have fewer moving parts and lower ongoing service costs)",
        "Registration fees, which can vary between states and vehicle types",
        "Insurance estimates based on vehicle value",
        "Depreciation over your ownership period",
        "Charging infrastructure costs, such as installing a home wall charger",
        "Any applicable fringe benefits tax if the vehicle is salary sacrificed through your employer",
      ],
    },
    {
      heading: "Step by step: how to get useful results",
      body: "Getting meaningful output from a calculator depends on putting in accurate inputs. Here is how to work through it properly.",
      subheading: "Step 1: Enter your real driving habits",
      body: "The single biggest variable is how far you drive each year. Pull up your logbook or check your last few fuel receipts to work out a realistic annual kilometre figure. Do not just estimate. If you drive 12,000 km a year, that is very different from 25,000 km, and the calculator results will reflect that gap significantly.",
    },
    {
      subheading: "Step 2: Use your actual electricity and petrol costs",
      body: "The calculator will ask for your electricity tariff and your average petrol price. Do not use headline figures from the news. Log in to your energy account and find your actual cents per kilowatt-hour rate, including any time-of-use rates if you plan to charge overnight. For petrol, use what you have been paying at your local servo over the past month or two. These two numbers drive a large portion of the running cost comparison, so accuracy here matters.",
    },
    {
      subheading: "Step 3: Compare like-for-like vehicles",
      body: "Try to compare vehicles that are genuinely similar in size, features, and use case. Comparing a base model petrol hatchback to a premium EV SUV will skew the numbers in an unhelpful direction. Pick the petrol car you would actually buy if you were not going electric, then find an EV in the same segment. That comparison will give you a fair picture.",
    },
    {
      callout: {
        type: "tip",
        text: "If you are in New South Wales, Victoria, Queensland, or another state that offers EV incentives, make sure the calculator you use applies those correctly. Rebates and stamp duty exemptions can shift the upfront cost by several thousand dollars and meaningfully change the break-even point.",
      },
    },
    {
      heading: "Understanding the break-even point",
      body: "The break-even point is the moment in time when the total cost of owning the EV drops below the total cost of owning the petrol alternative. Because EVs tend to cost more upfront but less to run, there is always a crossover. A calculator will show you when that crossover happens for your specific situation. For many Australians driving average distances with standard electricity tariffs, the break-even lands somewhere between three and six years. If you plan to keep the car for longer than that, the EV almost always comes out ahead over the full ownership period. If you are likely to sell in two years, the numbers may not favour an EV just yet.",
    },
    {
      heading: "What the calculator cannot tell you",
      body: "A cost calculator is a powerful tool but it does have limits. It cannot predict future petrol prices or electricity tariffs with certainty, though you can run scenarios with different assumptions to stress test the result. It also cannot quantify how convenient public charging is in your area, whether your apartment building will allow a home charger to be installed, or how you will feel about range anxiety on a long trip to the country. These are real considerations that sit outside the maths. Use the calculator to get confident on the financial side, then weigh up the lifestyle factors separately.",
      callout: {
        type: "warning",
        text: "Be cautious of calculators that do not include depreciation or that use overly optimistic electricity rates. Always check which assumptions are baked in so you can adjust them to match your real situation.",
      },
    },
    {
      heading: "Running a few different scenarios",
      body: "One of the most useful things you can do is run the calculator more than once with different inputs. Try a low annual kilometre scenario and a high one. Try your current electricity tariff and a slightly higher one in case rates rise. Try a three-year ownership period and a seven-year one. Seeing how the results shift across these scenarios helps you understand which factors matter most in your decision and gives you a much more rounded view than a single calculation.",
    },
    {
      heading: "Ready to run the numbers?",
      body: "The ev-vs-petrol-calc.com calculator is built specifically for Australian conditions. It uses current Australian electricity and fuel benchmarks, applies state-based incentives automatically, and lets you customise every input so the results reflect your actual life. If you have been sitting on the fence about going electric, spending ten minutes with the calculator is the most practical first step you can take. Put your real numbers in, see where the break-even lands, and make the call with confidence rather than guesswork.",
      callout: {
        type: "info",
        text: "The calculator is free to use and does not require you to create an account. You can save or share your results as a link if you want to compare scenarios later or show them to a partner or financial adviser.",
      },
    },
  ],
},
  {
  slug: "how-to-compare-the-total-cost-of-ownership-for-any-ev-and-pe",
  title: "How to compare the total cost of ownership for any EV and petrol model",
  excerpt: "Sticker price is only part of the story. Learn how to do a proper total cost of ownership comparison between any electric and petrol vehicle so you can make a confident, informed decision.",
  date: "November 2, 2026",
  readTime: "7 min read",
  category: "How-to",
  tags: ["total cost of ownership", "EV vs petrol", "car buying", "Australia", "calculator guide", "running costs"],
  content: [
    {
      heading: "Why sticker price tells you almost nothing",
      body: "Walk into a dealership and the price tag on the windscreen feels like the whole story. But for most Australian drivers, the purchase price is actually one of the smaller factors when you look at what a car truly costs over five or ten years of ownership. Fuel, servicing, insurance, registration, depreciation and even the cost of borrowing money all stack up in ways that can completely flip which vehicle is the better deal. This is what total cost of ownership (TCO) is all about, and it is the fairest way to compare an EV against a petrol equivalent.",
    },
    {
      heading: "What total cost of ownership actually includes",
      body: "TCO adds up every dollar you spend on a vehicle from the day you buy it to the day you sell or scrap it. When comparing an EV to a petrol car, you need to account for the following categories:",
      list: [
        "Purchase price (including any applicable government rebates or stamp duty differences)",
        "Finance costs if you are borrowing, including interest over the loan term",
        "Fuel or electricity costs based on your annual kilometres and local energy prices",
        "Scheduled servicing and maintenance (EVs generally have lower ongoing costs here)",
        "Tyres and consumables such as brake pads (EVs use regenerative braking and wear pads more slowly)",
        "Registration and compulsory third party insurance",
        "Comprehensive insurance premiums",
        "Depreciation, or how much value the car loses over time",
        "Any home charging equipment you need to install for an EV",
        "Resale value at the end of your ownership period",
      ],
    },
    {
      heading: "How to use the ev-vs-petrol-calc.com calculator",
      body: "Our calculator is designed to handle all of the categories above without requiring a spreadsheet or a finance degree. Here is how to get the most accurate result from it. Start by entering the drive-away price for each vehicle, not just the manufacturer's list price. Drive-away includes on-road costs, stamp duty and dealer delivery fees, which vary by state. Next, enter your postcode so the tool can apply the correct state-based rebates and any applicable EV stamp duty exemptions. As of late 2026, several Australian states still offer purchase incentives for EVs, and the calculator keeps these up to date automatically.",
    },
    {
      callout: {
        type: "tip",
        text: "Always use the drive-away price rather than the manufacturer's list price when entering vehicle costs. Drive-away figures include stamp duty and dealer fees, which differ significantly between states and can add thousands to the real purchase cost.",
      },
    },
    {
      heading: "Getting your energy and fuel costs right",
      body: "This is where many back-of-envelope comparisons go wrong. For petrol costs, enter the fuel consumption figure from the manufacturer (in litres per 100 km) and the average petrol price in your area. For electricity costs on an EV, the calculator uses your postcode to suggest a regional average, but you should override this with your actual tariff if you know it. If you charge mostly overnight on an off-peak rate, your cost per kilometre will be considerably lower than someone on a flat rate. If you rely heavily on public DC fast chargers, your cost per kilometre will be higher. The calculator lets you set a mix of home charging and public charging to reflect your real habits.",
    },
    {
      heading: "Depreciation and resale value",
      body: "Depreciation is often the single largest cost of car ownership for Australians, yet it is the most frequently ignored. EVs have historically depreciated faster than petrol equivalents in some segments, though this gap has narrowed considerably as buyer confidence has grown and the used EV market has matured. Our calculator uses current Australian used car market data to estimate residual values at one, three and five year marks for each model you compare. If you plan to keep the car for a long time, depreciation matters less. If you change cars every three years, it can be the deciding factor.",
      callout: {
        type: "info",
        text: "Residual value estimates in the calculator are updated quarterly using Australian used car market data. They are projections only and your actual resale price will depend on vehicle condition, kilometres travelled and market conditions at the time of sale.",
      },
    },
    {
      heading: "A worked example: small SUV comparison",
      body: "To show how the numbers can look in practice, here is a simplified example comparing a popular petrol small SUV against a comparable EV, for a driver in suburban Melbourne doing 15,000 km per year and keeping the car for five years.",
      table: {
        headers: ["Cost category", "Petrol SUV", "EV SUV"],
        rows: [
          ["Drive-away price", "$42,000", "$52,000"],
          ["Less government rebate", "$0", "-$3,000"],
          ["Net purchase cost", "$42,000", "$49,000"],
          ["5-year fuel/electricity", "$12,750", "$3,900"],
          ["5-year servicing", "$6,500", "$2,800"],
          ["5-year registration", "$4,200", "$4,200"],
          ["Estimated depreciation (5 yr)", "$18,000", "$21,000"],
          ["Total 5-year cost", "$83,450", "$80,900"],
        ],
      },
    },
    {
      heading: "Common mistakes to avoid",
      body: "Even with a good calculator, it is easy to skew your comparison by making a few common errors. Watch out for these when you run your numbers:",
      list: [
        "Using the ADR fuel consumption figure instead of your real-world consumption, which is typically 15 to 25 per cent higher",
        "Forgetting to include the cost of a home EV charger installation, which can range from $800 to $2,500 depending on your switchboard",
        "Ignoring the time value of money by not accounting for the higher upfront cost of an EV when comparing",
        "Assuming identical insurance premiums when EVs often cost more to insure due to higher repair costs",
        "Using a single electricity price when you might benefit from a time-of-use tariff by charging overnight",
      ],
    },
    {
      callout: {
        type: "warning",
        text: "Do not rely on manufacturer fuel consumption figures for your petrol car cost estimate. Real-world consumption is almost always higher. Use your own data from previous fill-ups if you have it, or add around 20 per cent to the official figure as a rough correction.",
      },
    },
    {
      heading: "Making a decision that fits your situation",
      body: "The right answer is different for every driver. Someone who does long regional drives and has limited access to charging infrastructure may find that a petrol car still makes financial sense right now. Someone who commutes daily in a city, charges at home overnight and keeps their car for seven or more years will almost certainly find the EV comes out ahead. That is exactly why a personalised calculator beats any generic comparison you find in a newspaper or on a car review site. Plug in your own numbers, your own state, your own driving habits and your own ownership period. The result you get will be relevant to you, not to some average Australian that may not look anything like you.",
    },
  ],
},
  {
  slug: "how-fuel-price-volatility-makes-the-case-for-switching-to-an",
  title: "How fuel price volatility makes the case for switching to an electric car",
  excerpt: "Petrol prices in Australia can swing by 30 cents a litre in a single week. We look at how that unpredictability hits your hip pocket and why switching to an EV could give you a much smoother ride.",
  date: "November 9, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["fuel prices", "electric vehicles", "EV savings", "petrol costs", "Australia", "running costs"],
  content: [
    {
      heading: "The price at the pump is never the same twice",
      body: "If you have ever pulled into a servo on a Tuesday and paid $1.65 a litre, then driven past the same station on Friday to see $2.10 on the board, you already understand fuel price volatility. It is not just an annoyance. For Australian households that drive regularly, unpredictable petrol prices make budgeting genuinely difficult. You can plan your grocery spend, your electricity bill, and your mortgage repayment with reasonable confidence, but the cost of filling your tank can shift dramatically from one week to the next. That uncertainty has a real financial cost, and it is one that electric vehicle owners largely avoid."
    },
    {
      heading: "Why petrol prices are so hard to predict",
      body: "Australian petrol prices are tied to the global oil market, which is influenced by geopolitical events, OPEC production decisions, the Australian dollar exchange rate, and seasonal demand. Local refinery capacity and retailer pricing cycles add another layer of complexity. Capital cities like Sydney and Melbourne follow a well-documented price cycle where costs rise sharply and then fall gradually over a period of roughly four to six weeks. Regional drivers often face even higher prices with less predictable movement. The result is that no matter how carefully you plan, the fuel line in your household budget is always a moving target.",
      list: [
        "Global crude oil prices fluctuate daily based on supply and demand",
        "The AUD/USD exchange rate affects what Australians pay at the pump",
        "OPEC and major oil-producing nations can cut or increase supply with little warning",
        "Local pricing cycles in major cities can add 20 to 40 cents per litre at the wrong time",
        "Conflict, natural disasters, and trade disruptions can cause sudden price spikes",
        "Regional and rural Australians typically pay a premium on top of already volatile city prices"
      ]
    },
    {
      heading: "What volatility actually costs you over a year",
      body: "Let us put some numbers around this. The average Australian drives roughly 13,000 kilometres per year. In a mid-size petrol car with a fuel efficiency of around 10 litres per 100 km, that is 1,300 litres of petrol annually. When the average price sits at $1.80 per litre, your annual fuel bill is $2,340. But if prices spike to $2.10 for even a quarter of your fill-ups across the year, that figure climbs noticeably. More importantly, there is a planning problem. You simply cannot know in advance what your fuel spend will be. That makes it hard to set a realistic transport budget and even harder to compare the true cost of your current car against an alternative.",
      callout: {
        type: "info",
        text: "Use the EV vs Petrol calculator on this site to plug in your actual driving distance, your local electricity rate, and current petrol prices. The calculator lets you model different fuel price scenarios so you can see exactly how much petrol price swings affect your annual running costs compared to an EV."
      }
    },
    {
      heading: "How electricity costs compare",
      body: "Electricity prices in Australia have risen over the past few years, and that is a fair concern for anyone considering an EV. But there are two key differences between electricity and petrol as an energy source for your car. First, the cost per kilometre for electricity is significantly lower. Charging a typical EV at the average Australian residential rate of around 30 to 35 cents per kilowatt hour works out to roughly 5 to 7 cents per kilometre. A comparable petrol car at $1.90 per litre costs around 19 cents per kilometre. Second, electricity prices, while not perfectly stable, do not swing by 20 per cent in a single week the way petrol can. If you add solar panels and home charging, your effective fuel cost can drop close to zero during daylight hours, locking in a rate that petrol simply cannot match."
    },
    {
      heading: "The budgeting advantage of going electric",
      body: "One underappreciated benefit of an EV is that it turns your transport energy cost into something much closer to a fixed expense. If you charge at home overnight on a flat-rate electricity tariff, you know almost exactly what each month will cost you. Many EV owners on time-of-use tariffs charge during off-peak periods, often between 10pm and 7am, where rates can be as low as 15 to 20 cents per kilowatt hour. That predictability has genuine value. It means you can budget your transport costs with the same confidence you have for rent or a mortgage repayment. For households managing tight finances, removing one major variable from the equation is a meaningful quality-of-life improvement.",
      callout: {
        type: "tip",
        text: "If you have rooftop solar, consider setting your EV to charge during the middle of the day when your panels are producing the most power. Many newer EVs and home chargers allow you to schedule charging windows, which can reduce your effective per-kilometre cost to near zero."
      }
    },
    {
      heading: "What to watch out for when making the switch",
      body: "Switching to an EV is not without its own considerations. The upfront purchase price of electric vehicles remains higher than equivalent petrol models for many segments, though that gap has been narrowing. Charging infrastructure outside major cities is improving but is not yet at petrol station density. And if you live in an apartment without access to home charging, your options are more limited. These are real factors and worth weighing carefully.",
      list: [
        "Higher purchase price: compare the total cost of ownership, not just the sticker price",
        "Home charging access: renters and apartment dwellers may have limited options",
        "Long road trips: plan your route around fast chargers using apps like PlugShare or the NRMA map",
        "Electricity tariff: check whether your retailer offers an EV-friendly or off-peak rate",
        "Battery range: match the vehicle range to your actual daily driving needs",
        "Resale value: EV resale values are still maturing in Australia, so factor this into your calculations"
      ]
    },
    {
      heading: "Running the numbers before you decide",
      body: "The best way to cut through the noise is to compare costs based on your own situation rather than national averages. How far do you drive each week? What petrol price do you typically pay? What is your home electricity rate? Do you have solar? These inputs make an enormous difference to the outcome. Our EV vs Petrol calculator is designed specifically for Australian users and lets you adjust all of these variables. You can model a conservative scenario with higher electricity prices and a lower petrol price, or a more realistic scenario based on current market conditions. The goal is to give you a clear, honest picture of whether an EV makes financial sense for your household right now, not just in theory.",
      callout: {
        type: "warning",
        text: "Be cautious of comparisons that use a single fixed petrol price. Given how volatile fuel costs are in Australia, any calculation that does not account for price variability will likely understate the long-term savings of switching to an EV."
      }
    },
    {
      heading: "The bottom line",
      body: "Fuel price volatility is not going away. The same global forces that have driven petrol above $2.00 a litre in Australian cities multiple times in recent years are still in play. For drivers who are tired of watching the number on the pump change every week, an electric vehicle offers something genuinely valuable: a stable, predictable, and significantly cheaper cost per kilometre. The upfront investment still needs to stack up for your situation, but for many Australian households, the maths is becoming increasingly hard to ignore. Use the calculator, run your own numbers, and see where you stand."
    }
  ]
},
  {
  slug: "how-driving-habits-change-the-cost-equation-for-electric-vs",
  title: "How driving habits change the cost equation for electric vs petrol cars",
  excerpt: "Your annual kilometres, charging setup and daily routine can shift the financial case for going electric dramatically. Here is what Australian drivers need to know before making the switch.",
  date: "November 16, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["electric vehicles", "petrol cars", "running costs", "driving habits", "Australia", "EV calculator", "fuel costs", "charging"],
  content: [
    {
      heading: "It is not just about the sticker price",
      body: "When Australians compare electric vehicles (EVs) to petrol cars, the conversation usually starts and ends at the purchase price. That is understandable, because the upfront gap can still be significant. But the sticker price only tells part of the story. How you actually use your car, where you drive, how far you travel each week, and how you charge, can completely flip the financial comparison. Two drivers buying the same EV can end up with very different cost outcomes simply because of how they live their lives."
    },
    {
      heading: "Annual kilometres: the single biggest lever",
      body: "The more you drive, the faster you recoup an EV's higher purchase price through fuel savings. Electricity costs roughly a third to a quarter of what petrol costs per kilometre in most parts of Australia right now. That means high-kilometre drivers benefit enormously from switching, while someone who barely uses their car may not break even within a typical ownership period.",
      list: [
        "Under 10,000 km per year: the payback period stretches out considerably and petrol cars may remain cheaper over five years",
        "10,000 to 15,000 km per year: break-even is realistic within five to seven years depending on the models compared",
        "15,000 to 20,000 km per year: EVs typically become cheaper to own within four to six years",
        "Over 20,000 km per year: the savings case for EVs is usually very strong, often breaking even in three to five years",
        "High-mileage workers such as tradies or regional salespeople can see the biggest lifetime savings of all"
      ]
    },
    {
      heading: "Home charging versus public charging: a cost gap you cannot ignore",
      body: "One of the most important variables in the EV cost equation is where you charge. Drivers with a home charger, particularly those on a time-of-use electricity tariff, can charge overnight at some of the cheapest rates available. In contrast, relying heavily on public DC fast chargers can push your per-kilometre electricity cost much closer to what you would spend on petrol, narrowing the savings gap significantly.",
      callout: {
        type: "tip",
        text: "If you live in a house and can install a home charger, you are in the best possible position to maximise EV savings. Even a standard 10-amp plug can work for low-kilometre drivers, while a 7kW wall charger suits most households. Check whether your electricity retailer offers an EV tariff, as some are as low as 10 to 15 cents per kWh overnight."
      }
    },
    {
      heading: "City driving versus highway driving",
      body: "EVs recover energy through regenerative braking, which makes them particularly efficient in stop-start city traffic. Petrol engines, on the other hand, tend to perform more efficiently at steady highway speeds. This means urban commuters typically see a larger efficiency advantage with an EV compared to someone who does mostly long highway runs. If your daily drive involves a lot of traffic lights, school zones and suburban streets, your real-world EV savings will likely be higher than the official estimates suggest."
    },
    {
      heading: "How different driver profiles stack up",
      body: "To make this concrete, consider how three different Australian driver profiles compare when choosing between a mid-range EV and a comparable petrol car.",
      table: {
        headers: ["Driver profile", "Annual km", "Charging method", "Likely outcome"],
        rows: [
          ["City commuter with home charger", "14,000 km", "Mostly home overnight", "EV likely cheaper within 5 years"],
          ["Suburban family, mixed use", "18,000 km", "Mix of home and public", "EV competitive, break-even around 5 to 6 years"],
          ["Regional driver, highway focused", "25,000 km", "Mostly public fast charging", "Savings reduced, petrol may still compete"],
          ["Low-use retiree", "7,000 km", "Home charger available", "Petrol likely cheaper over 5 years on purchase price alone"],
          ["High-km tradie, metro area", "30,000 km", "Home charger overnight", "EV very likely cheaper over 5 years, strong savings case"]
        ]
      }
    },
    {
      heading: "Other habits that affect the numbers",
      body: "Beyond kilometres and charging, a few other driving habits can nudge the equation one way or the other.",
      list: [
        "Air conditioning use: heavy AC use in Queensland or Western Australia will reduce your EV range and increase running costs slightly",
        "Towing and carrying heavy loads: EVs use more energy under heavy load, so frequent towing reduces the efficiency advantage",
        "Driving style: aggressive acceleration and high speeds reduce range and increase per-kilometre costs for EVs just as they do for petrol cars",
        "Parking with solar: if your home or workplace has solar panels and you can charge during the day, your effective charging cost can drop to near zero",
        "Planned long trips: occasional long road trips are manageable with modern EVs and fast charger networks, but they do require more planning than a petrol fill-up"
      ]
    },
    {
      heading: "Use a calculator to crunch your specific numbers",
      body: "General rules of thumb are useful, but nothing beats putting your actual numbers in. Our EV vs petrol calculator at ev-vs-petrol-calc.com lets you enter your real annual kilometres, your local electricity and petrol prices, your expected charging split between home and public, and the specific vehicles you are comparing. It then gives you a year-by-year cost comparison so you can see exactly when, and whether, an EV makes financial sense for your situation.",
      callout: {
        type: "info",
        text: "Australian petrol prices and electricity tariffs vary significantly by state and even by suburb. Using your actual local prices rather than national averages can change the break-even point by a year or more. Our calculator lets you enter your postcode to get more accurate local fuel and electricity costs."
      }
    },
    {
      heading: "The bottom line",
      body: "There is no single answer to whether an EV or a petrol car is cheaper for every Australian driver. The honest answer is that it depends heavily on how you drive. High-kilometre city drivers with home charging are the clearest winners financially. Low-kilometre drivers or those without home charging access need to look more carefully at the numbers before assuming an EV will save them money. The good news is that the tools to work this out are now available and straightforward to use. Put your own situation into the calculator and let the numbers guide your decision rather than relying on anyone else's generalisation."
    }
  ]
},
  {
  slug: "electric-car-depreciation-vs-petrol-car-depreciation-what-th",
  title: "Electric car depreciation vs petrol car depreciation: what the numbers show",
  excerpt: "Depreciation is the biggest hidden cost of car ownership. We break down how electric and petrol cars lose their value over time, and what it means for Australian buyers.",
  date: "November 23, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["depreciation", "electric cars", "petrol cars", "car costs", "Australia", "EV"],
  content: [
    {
      heading: "Why depreciation matters more than you think",
      body: "When most Australians compare the cost of an electric car versus a petrol car, they focus on fuel savings and purchase price. Depreciation rarely gets the attention it deserves, yet it is typically the single largest cost of owning any vehicle. Depreciation is simply the difference between what you paid for your car and what it is worth when you sell it or trade it in. Over a standard five-year ownership period, the average Australian car loses somewhere between 40% and 65% of its original value. That can easily add up to tens of thousands of dollars, dwarfing what you spend on fuel or servicing. Understanding how electric vehicles (EVs) and internal combustion engine (ICE) vehicles depreciate differently can make a real difference to the total cost of ownership calculation."
    },
    {
      heading: "How depreciation is calculated",
      body: "Depreciation is not a fixed fee you pay each month. It is a gradual loss of market value that only becomes real when you decide to sell. The standard way to express it is as a percentage of the original purchase price lost per year, or as a total percentage lost over a set period. For example, if you buy a car for $60,000 and sell it five years later for $30,000, you have lost $30,000 or 50% of its value. That works out to roughly $6,000 per year in depreciation costs. Several factors drive how fast a car depreciates, including brand reputation, mileage, condition, fuel type, running costs, and broader market demand. The tricky part for EVs is that many of these factors are still shifting as the technology matures and the second-hand market develops."
    },
    {
      heading: "What the data shows for petrol cars",
      body: "Petrol cars in Australia have a relatively predictable depreciation pattern because we have decades of resale data to draw on. As a general rule, a new petrol car loses around 15% to 25% of its value in the first year alone, simply by being driven off the lot. By year three, the typical petrol vehicle has lost around 40% of its original value. By year five, that figure climbs to between 50% and 60% for most mainstream models. Premium or luxury petrol vehicles often depreciate faster in percentage terms, while popular utes and SUVs from brands like Toyota tend to hold their value better than average. The used petrol car market in Australia is mature and liquid, which means buyers and sellers have a clear sense of what a vehicle should be worth at any given age and mileage."
    },
    {
      heading: "What the data shows for electric cars",
      body: "EV depreciation in Australia is a more complicated story. In the early years of the EV market, some models depreciated very quickly because buyer confidence was low and the second-hand market was thin. That picture has changed significantly. High-demand EVs, particularly Tesla models, have at times held their value exceptionally well, and in some periods even appreciated due to supply constraints. More recently, as EV supply has caught up and competition has intensified, depreciation rates have started to normalise. As of late 2026, mainstream EVs in Australia are depreciating at rates broadly similar to comparable petrol cars over a five-year period, though there is significant variation by brand and model. One important factor that remains unique to EVs is battery degradation. Buyers in the used market will pay close attention to battery health, so a vehicle with a degraded battery can depreciate more sharply than average.",
      callout: {
        type: "info",
        text: "Battery health reports are becoming a standard part of used EV listings in Australia. If you are buying or selling a second-hand EV, getting an independent battery health check can significantly affect the asking price."
      }
    },
    {
      heading: "Side-by-side comparison: a typical five-year scenario",
      body: "To make this concrete, consider two vehicles purchased new in 2026 for a similar price. The table below uses indicative figures based on current Australian market trends. These are estimates and actual results will vary by model, condition, and location.",
      table: {
        headers: ["", "Petrol SUV ($60,000)", "Electric SUV ($60,000)"],
        rows: [
          ["Value after year 1", "$46,500 (22.5% loss)", "$48,000 (20% loss)"],
          ["Value after year 2", "$39,000 (35% loss)", "$40,800 (32% loss)"],
          ["Value after year 3", "$33,000 (45% loss)", "$34,800 (42% loss)"],
          ["Value after year 4", "$27,600 (54% loss)", "$29,400 (51% loss)"],
          ["Value after year 5", "$24,000 (60% loss)", "$25,800 (57% loss)"],
          ["Total depreciation cost", "$36,000", "$34,200"]
        ]
      }
    },
    {
      heading: "Key factors that affect EV depreciation specifically",
      body: "If you are considering an EV purchase and want to protect your resale value, it helps to understand what buyers in the used market actually care about. The following factors have the biggest influence on how well an EV holds its value:",
      list: [
        "Battery state of health: a battery holding above 80% of original capacity is considered good. Anything lower will attract buyer scrutiny and lower offers.",
        "Brand and model popularity: established brands with strong service networks, like Tesla and BYD, tend to retain value better than newer or less recognised names.",
        "Charging compatibility: vehicles with CCS or NACS charging standards hold value better than those relying on proprietary or less common connectors.",
        "Software and feature support: manufacturers that continue to push over-the-air updates and add features keep older vehicles feeling current, which supports resale value.",
        "Government incentive changes: if state or federal incentives are phased out for certain models or price points, resale values on those vehicles can drop quickly.",
        "Range anxiety perception: models with longer real-world range continue to outperform shorter-range alternatives in the used market."
      ]
    },
    {
      heading: "The total cost of ownership picture",
      body: "Depreciation does not exist in isolation. When you factor in fuel or electricity costs, servicing, insurance, and registration, the total cost of ownership comparison between EVs and petrol cars becomes more nuanced. EVs generally save money on fuel and routine servicing because they have fewer moving parts and no oil changes. Depreciation costs, as the table above suggests, are now broadly similar over five years for comparable models. This means the overall cost advantage of EVs is real, but it comes primarily from lower running costs rather than a dramatic difference in depreciation. For high-kilometre drivers, the fuel saving compounds quickly. For someone doing 10,000 km per year or less, the numbers are closer.",
      callout: {
        type: "tip",
        text: "Use the ev-vs-petrol-calc.com calculator to plug in your own purchase price, annual kilometres, and local electricity and fuel costs. The tool will show you a full five-year cost breakdown including estimated depreciation, so you can compare apples with apples."
      }
    },
    {
      heading: "What this means for Australian buyers in 2026",
      body: "The short answer is that electric car depreciation is no longer the wild card it once was. For most mainstream EV models available in Australia today, you can expect depreciation rates within a few percentage points of a comparable petrol vehicle over a five-year period. The bigger variables are brand, battery health, and how the broader market shifts as more EVs hit the road. If you are buying new and planning to keep the car for five or more years, depreciation is a sunk cost either way, and the running cost savings of an EV are likely to work in your favour. If you are buying used or planning to sell within two to three years, do your homework on the specific model, check battery health, and use a calculator to model the full cost picture before you commit. The numbers are there to guide you. It just takes a few minutes to run them."
    }
  ]
},
  {
  slug: "petrol-car-maintenance-costs-vs-electric-car-maintenance-cos",
  title: "Petrol car maintenance costs vs electric car maintenance costs explained",
  excerpt: "Wondering whether an electric car is cheaper to maintain than a petrol one? We break down the real ongoing costs for Australian drivers so you can make an informed decision.",
  date: "November 30, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["maintenance costs", "electric vehicles", "petrol cars", "EV running costs", "Australia"],
  content: [
    {
      heading: "Why maintenance costs matter as much as the purchase price",
      body: "When most Australians shop for a new car, they focus heavily on the sticker price. But the upfront cost is only part of the story. Maintenance and servicing costs can add up to tens of thousands of dollars over a vehicle's lifetime, so understanding what you are signing up for is just as important as knowing what you are paying at the dealership. This post compares the typical ongoing maintenance costs of petrol cars versus electric vehicles (EVs) in Australia, so you can see the full picture before you decide."
    },
    {
      heading: "What petrol car maintenance actually costs",
      body: "Petrol vehicles have been around for over a century, and that complexity shows up in the servicing bill. A conventional internal combustion engine has hundreds of moving parts that wear out over time and need regular attention. Here is a snapshot of what petrol car owners in Australia typically pay:",
      list: [
        "Routine servicing (oil, filter, spark plugs): $200 to $400 every 10,000 to 15,000 km",
        "Timing belt or chain replacement: $500 to $1,500 every 60,000 to 100,000 km",
        "Transmission fluid and filter: $150 to $400 every 40,000 to 60,000 km",
        "Coolant flush: $100 to $200 every two to three years",
        "Exhaust system repairs: $200 to $1,000+ depending on the issue",
        "Brake pad and rotor replacement: $300 to $700 per axle",
        "Air filter and cabin filter: $50 to $150 per service"
      ]
    },
    {
      heading: "What electric car maintenance actually costs",
      body: "Electric vehicles have far fewer moving parts than petrol cars. There is no combustion engine, no oil to change, no exhaust system, and no multi-speed gearbox in most models. This mechanical simplicity translates directly into lower servicing bills over time. That said, EVs are not entirely maintenance-free. Here is what EV owners in Australia typically pay:",
      list: [
        "Routine inspection (brakes, tyres, fluids): $100 to $200 per year",
        "Brake fluid replacement: $80 to $150 every two years",
        "Cabin air filter: $50 to $100 every couple of years",
        "Tyre rotation and replacement: similar to petrol cars, $600 to $900 for a full set",
        "Windscreen washer fluid: negligible cost",
        "Battery health check: usually included in manufacturer servicing plans",
        "Coolant top-up for battery thermal management: $80 to $150 every few years"
      ]
    },
    {
      heading: "Side-by-side cost comparison",
      body: "To put the numbers in perspective, here is a rough comparison of typical maintenance spending over five years for an average Australian driver covering around 15,000 km per year.",
      table: {
        headers: ["Maintenance item", "Petrol car (5 years)", "Electric car (5 years)"],
        rows: [
          ["Oil and filter changes", "$600 to $1,200", "$0"],
          ["Spark plugs", "$150 to $400", "$0"],
          ["Transmission servicing", "$300 to $800", "$0"],
          ["Brake pads and rotors", "$600 to $1,400", "$200 to $600 (regen braking reduces wear)"],
          ["Timing belt or chain", "$500 to $1,500", "$0"],
          ["General servicing / inspection", "$1,000 to $2,000", "$500 to $1,000"],
          ["Tyres", "$1,200 to $1,800", "$1,200 to $2,000 (EVs are heavier)"],
          ["Estimated 5-year total", "$4,350 to $9,100", "$1,900 to $3,600"]
        ]
      }
    },
    {
      callout: {
        type: "info",
        text: "These figures are estimates based on typical Australian servicing costs in 2026 and will vary depending on your make, model, driving habits, and location. Use our EV vs petrol calculator to plug in your specific numbers and get a personalised comparison."
      }
    },
    {
      heading: "The battery question everyone asks",
      body: "One of the biggest concerns Australians have about EVs is battery replacement. If the battery fails out of warranty, the cost can be significant, ranging from $8,000 to $20,000 or more depending on the vehicle. However, it is worth keeping a few things in mind. Most EV manufacturers now offer battery warranties of eight years or 160,000 km, whichever comes first. Real-world data from brands like Tesla, Nissan, and Hyundai shows that battery degradation is typically quite gradual, with most batteries retaining 80 to 90 per cent capacity after a decade of use. For the vast majority of Australian drivers, battery replacement during the typical ownership period of five to ten years is unlikely."
    },
    {
      heading: "Other factors that affect your running costs",
      body: "Beyond direct servicing costs, there are a few other things to keep in mind when comparing EVs and petrol cars in Australia.",
      list: [
        "Roadside assistance: Both types of vehicles benefit from a roadside assist membership, though EVs have fewer mechanical breakdowns.",
        "Registration: Costs vary by state and are based on vehicle weight and emissions. Some states offer EV registration discounts.",
        "Insurance: EV insurance premiums can be slightly higher due to repair costs, though this gap is narrowing as more repairers get trained.",
        "Home charger installation: A one-off cost of $800 to $2,000, but it reduces reliance on paid public charging.",
        "Software updates: EVs receive over-the-air updates that can add features and fix issues without a workshop visit."
      ]
    },
    {
      heading: "So which is cheaper to maintain?",
      body: "Based on the numbers, electric vehicles are generally cheaper to maintain than petrol cars in Australia. The savings come primarily from eliminated oil changes, reduced brake wear thanks to regenerative braking, and the absence of a complex transmission and exhaust system. Over five years, a typical Australian EV owner could save anywhere from $2,000 to $5,000 in servicing costs compared to a petrol equivalent. Those savings can go a long way toward offsetting the higher upfront purchase price of most EVs. The best way to see how this stacks up for your situation is to run your own numbers.",
      callout: {
        type: "tip",
        text: "Head to our EV vs petrol calculator and enter your current servicing costs, fuel spend, and driving distance. You will get a clear estimate of how long it takes for an EV to pay for itself compared to your existing petrol car."
      }
    }
  ]
},
  {
  slug: "road-tax-and-registration-fees-for-evs-vs-petrol-cars-around",
  title: "Road tax and registration fees for EVs vs petrol cars around the world",
  excerpt: "Wondering how Australia's EV road costs stack up against the rest of the world? We break down registration fees, road user charges and tax policies for electric and petrol vehicles across key countries.",
  date: "December 7, 2026",
  readTime: "7 min read",
  category: "Regulation",
  tags: ["road tax", "registration fees", "EV costs", "petrol cars", "Australia", "road user charges", "electric vehicles", "international comparison"],
  content: [
    {
      heading: "Why road tax for EVs is a hot topic right now",
      body: "Governments around the world are grappling with a tricky problem. As more drivers switch from petrol to electric vehicles, the fuel excise revenue that traditionally funds road maintenance is shrinking fast. Petrol car drivers in most countries pay a hidden road contribution every time they fill up, baked into the price of fuel. EV drivers skip that entirely. So how are different countries closing the gap, and what does it mean for your wallet if you own or are considering an EV in Australia?"
    },
    {
      heading: "How Australia handles EV road costs",
      body: "Australia has taken a fairly direct approach. The federal government introduced a Road User Charge (RUC) for electric and hydrogen vehicles, which came into effect in mid-2023 after a High Court challenge temporarily delayed some state-level schemes. The charge is based on kilometres travelled, and drivers self-report their odometer readings annually when they renew registration. As of late 2026, the federal RUC sits at around 2.8 cents per kilometre for battery electric vehicles and 2.1 cents per kilometre for plug-in hybrids. On top of that, standard registration fees apply just as they do for petrol vehicles, varying by state and territory. New South Wales, Victoria, Queensland and other states each set their own base registration costs, so there is no single national figure. Stamp duty on the purchase price also applies in most states, though several jurisdictions now offer exemptions or concessions for EVs to encourage uptake."
    },
    {
      heading: "A snapshot of road tax policies in other countries",
      body: "It is worth looking at how other nations are handling the same challenge. The approaches vary enormously, from flat annual fees to per-kilometre charges to straight-up tax exemptions for EVs.",
      table: {
        headers: ["Country", "EV road tax approach", "Petrol car comparison"],
        rows: [
          ["Australia", "Federal RUC (~2.8c/km for BEV) plus standard rego", "Fuel excise ~48c/L included at the pump"],
          ["United Kingdom", "EVs exempt from Vehicle Excise Duty until April 2025, now taxed at lowest rate", "Petrol cars pay VED based on CO2 emissions"],
          ["United States", "Varies by state; many states charge annual EV fees of USD $100-$200", "Federal fuel tax ~18.4c/gallon; state taxes vary"],
          ["Norway", "Annual weight-based fee; EVs previously fully exempt, partial charges now apply", "Petrol cars pay CO2-based annual tax"],
          ["Germany", "EVs exempt from motor vehicle tax for 10 years from first registration", "Petrol cars pay tax based on engine size and emissions"],
          ["New Zealand", "RUC per kilometre for EVs; petrol included in fuel levy", "Fuel levy ~70c/L covers road costs"],
          ["Netherlands", "EVs pay reduced road tax (MRB); full rates phased in from 2026", "Petrol cars pay MRB based on weight"],
          ["Singapore", "Annual road tax based on engine power output; EVs calculated on motor power", "Petrol cars pay similarly based on engine power"]
        ]
      }
    },
    {
      heading: "Countries giving EVs a free ride (for now)",
      body: "Several nations have used road tax exemptions as a deliberate tool to accelerate EV adoption. Germany has been one of the most generous, offering a 10-year exemption from motor vehicle tax for new EVs. Norway, long considered the global leader in EV adoption, historically gave electric vehicles a sweeping set of benefits including zero road tax, though it has gradually wound these back as EVs have become mainstream. The Netherlands offered heavily discounted road tax for EVs for years before beginning to phase in fuller rates from 2026 onward. The pattern is consistent: exemptions and discounts are introduced to kick-start the market, then rolled back once EVs reach a critical mass. Australia followed a similar arc, with stamp duty concessions in many states now being wound back as the market matures."
    },
    {
      callout: {
        type: "info",
        text: "In Australia, you can use our EV vs Petrol calculator to factor in your state's current registration costs and the federal Road User Charge when comparing the true annual cost of owning an EV versus a petrol car. These charges can meaningfully affect your break-even point."
      }
    },
    {
      heading: "What Australian EV owners actually pay compared to petrol drivers",
      body: "Let's put some rough numbers together for context. An average Australian driver travels about 13,000 kilometres per year. Here is how the road-related costs compare at a high level for a typical passenger vehicle.",
      list: [
        "Petrol car driver: Pays roughly $624 per year in federal fuel excise alone (based on ~1,300 litres at 48c/L excise), embedded in the fuel price.",
        "BEV driver: Pays roughly $364 per year in federal RUC (13,000km at 2.8c/km), self-reported at rego renewal.",
        "PHEV driver: Pays roughly $273 per year in federal RUC (13,000km at 2.1c/km) plus fuel excise on petrol used.",
        "Registration fees: Broadly similar for both, though some states still offer modest rego discounts for low-emission vehicles.",
        "Stamp duty: Many states have phased out or reduced EV concessions, so purchase costs are increasingly comparable."
      ]
    },
    {
      heading: "The road user charge debate: is it fair?",
      body: "The introduction of per-kilometre charges for EVs has been controversial in Australia. Critics argue that slugging early EV adopters with extra fees discourages the very behaviour the government says it wants to encourage. Supporters say it is simply fair that all road users contribute to road maintenance costs regardless of what powers their vehicle. There is also a practical equity argument: wealthier households are more likely to own EVs, meaning that if EVs were permanently exempt from road contributions, lower-income petrol car owners would effectively be subsidising the roads used by higher-income EV owners. The international trend suggests Australia is not alone in moving toward per-kilometre or usage-based charges for EVs. New Zealand introduced its EV Road User Charge in 2024, and several US states have been rolling out similar systems. The question for Australian policymakers is how to set the rate fairly, keep compliance simple and avoid creating a disincentive to switch away from petrol."
    },
    {
      heading: "Tips for Australian EV buyers thinking about ongoing costs",
      body: "If you are comparing the total cost of ownership between an EV and a petrol car, road-related charges are a piece of the puzzle that is easy to overlook. Here are a few things worth keeping in mind.",
      list: [
        "Check your state's current stamp duty rules before you buy. Concessions vary significantly and change regularly.",
        "Factor in the federal Road User Charge when calculating your annual EV running costs. At 2.8c/km, it adds up for high-kilometre drivers.",
        "If you are a plug-in hybrid driver, remember you pay RUC on electric kilometres and fuel excise on petrol kilometres, so your actual charge depends on how you drive.",
        "Watch for policy changes. Several states have flagged further adjustments to EV fee structures over the next few years.",
        "Use a calculator that includes rego and RUC in its comparison, not just fuel and electricity costs, to get a true apples-to-apples picture."
      ]
    },
    {
      callout: {
        type: "tip",
        text: "Our EV vs Petrol calculator is updated regularly to reflect the latest federal RUC rates and state registration costs. Run your own numbers to see exactly how road charges affect the break-even point for your situation."
      }
    }
  ]
},
  {
  slug: "how-battery-replacement-costs-factor-into-the-long-term-ev-o",
  title: "How battery replacement costs factor into the long-term EV ownership equation",
  excerpt: "Battery replacement is one of the biggest question marks for Australian EV buyers. We break down what it actually costs, how likely you are to need one, and how to factor it into your total ownership sums.",
  date: "December 14, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["battery replacement", "EV costs", "long-term ownership", "Australia", "electric vehicles", "total cost of ownership"],
  content: [
    {
      heading: "The battery question everyone asks",
      body: "If you have ever mentioned buying an electric vehicle to a sceptical friend or family member, the response is almost guaranteed: 'But what about the battery replacement?' It is the go-to concern for anyone who is not yet sold on EVs, and honestly, it is a fair one to raise. A battery pack is the single most expensive component in an electric car, and understanding what a replacement actually costs, and whether you will ever need one, is essential to making an informed decision. This post cuts through the noise so you can run the real numbers for your situation."
    },
    {
      heading: "What does an EV battery replacement actually cost in Australia?",
      body: "Battery replacement costs vary significantly depending on the make, model, and whether you go through an authorised dealer or an independent specialist. As of late 2026, here is a rough guide to what Australians are seeing in the market.",
      table: {
        headers: ["Vehicle", "Battery capacity", "Estimated replacement cost (AUD)"],
        rows: [
          ["Tesla Model 3 (Standard Range)", "60 kWh", "$12,000 - $16,000"],
          ["Tesla Model Y (Long Range)", "75 kWh", "$16,000 - $22,000"],
          ["BYD Atto 3", "60.5 kWh", "$10,000 - $15,000"],
          ["Hyundai IONIQ 6", "77.4 kWh", "$18,000 - $24,000"],
          ["MG ZS EV", "50.3 kWh", "$9,000 - $13,000"],
          ["Kia EV6 (Long Range)", "77.4 kWh", "$18,000 - $25,000"]
        ]
      }
    },
    {
      callout: {
        type: "info",
        text: "These are estimates based on publicly available dealer quotes and community reports as of December 2026. Prices change as battery technology improves and economies of scale kick in. Always get a written quote from your manufacturer or a certified EV specialist before budgeting for a replacement."
      }
    },
    {
      heading: "How likely are you to actually need a replacement?",
      body: "Here is the good news that often gets buried in the battery debate: the vast majority of EV owners never replace their battery pack during the time they own the car. Modern lithium-ion batteries are engineered for durability, and real-world data from high-mileage EVs is increasingly reassuring. Studies tracking Tesla vehicles have found that batteries typically retain around 90% of their original capacity after 250,000 kilometres. For most Australian drivers who cover 15,000 to 20,000 kilometres a year, that represents well over a decade of ownership before capacity loss becomes noticeable enough to affect everyday use. The vehicles most at risk of needing a replacement are those used for rideshare, taxis, or delivery work, where daily kilometres and charging cycles are far above average."
    },
    {
      heading: "What the warranty actually covers",
      body: "Every new EV sold in Australia comes with a manufacturer warranty on the battery pack. While the specifics differ by brand, most cover you for at least eight years or a set kilometre limit, and they guarantee the battery will not fall below a minimum capacity threshold, usually around 70% of original capacity. This is important because it means if your battery degrades faster than expected during the warranty period, the manufacturer must repair or replace it at no cost to you.",
      list: [
        "Tesla: 8 years or 160,000 to 240,000 km (varies by model), minimum 70% capacity retention",
        "BYD: 8 years or 150,000 km, minimum 70% capacity retention",
        "Hyundai and Kia: 8 years or 160,000 km, minimum 70% capacity retention",
        "MG: 10 years or 200,000 km, minimum 70% capacity retention",
        "Polestar: 8 years or 160,000 km, minimum 70% capacity retention",
        "Mitsubishi Outlander PHEV: 8 years or 160,000 km on the battery components"
      ]
    },
    {
      heading: "How to factor battery risk into your long-term cost sums",
      body: "When you are comparing the total cost of owning an EV against a petrol car over, say, 10 years, the honest approach is to assign a probability-weighted cost to battery replacement rather than assuming the worst-case scenario. If there is roughly a 10% chance you will need a replacement outside of warranty over a decade of average driving, the expected cost to include in your calculations is 10% of the replacement price, not the full amount. For example, if replacement costs $15,000, the expected cost to factor in is around $1,500 spread over 10 years, or about $150 per year. That is a very different picture to the 'EVs will cost you $15,000 extra' claim you sometimes see online. You can run these kinds of calculations directly on our cost comparison tool, which lets you model different replacement scenarios alongside your fuel savings, charging costs, and registration expenses."
    },
    {
      callout: {
        type: "tip",
        text: "To reduce your real-world battery degradation, avoid regularly charging to 100% unless you need the full range. Most EV manufacturers recommend keeping daily charging between 20% and 80% for everyday use. This one habit alone can meaningfully extend the life of your battery pack."
      }
    },
    {
      heading: "The falling cost trajectory and what it means for buyers",
      body: "One thing worth keeping in mind is that battery costs have been falling consistently and are expected to continue doing so. The batteries being installed in new EVs today are cheaper to manufacture than those from five years ago, and that trend flows through to replacement costs over time. If you buy an EV today and need a battery replacement in eight or ten years, the replacement cost at that point could be meaningfully lower than current quotes suggest. Some analysts expect battery pack costs to fall by another 30 to 40% by the mid-2030s as solid-state and next-generation chemistries reach commercial production. This is worth factoring into your thinking, though it is sensible to base your budget on today's prices rather than relying on future savings that are not yet guaranteed."
    },
    {
      heading: "The bottom line for Australian buyers",
      body: "Battery replacement is a real cost to understand, but it should not be the reason you rule out an EV. For most Australians driving average distances, the probability of needing an out-of-warranty replacement is low, the warranty protections are strong, and the savings on fuel and servicing typically outweigh the risk over a standard ownership period. The key steps are to check the specific warranty terms for the vehicle you are considering, understand your own annual mileage and how that compares to warranty kilometre caps, and use a proper total cost of ownership calculator rather than just comparing sticker prices. Our calculator at ev-vs-petrol-calc.com lets you plug in your real driving habits, local electricity rates, and petrol costs to get an honest picture of where you stand over one, five, or ten years of ownership."
    }
  ]
},
  {
  slug: "petrol-car-maintenance-costs-vs-electric-car-maintenance-cos",
  title: "Petrol car maintenance costs vs electric car maintenance costs explained",
  excerpt: "Wondering whether an electric car will actually save you money on maintenance? We break down the real ongoing costs of petrol and electric vehicles for Australian drivers.",
  date: "December 21, 2026",
  readTime: "7 min read",
  category: "Tips",
  tags: ["maintenance costs", "electric vehicles", "petrol cars", "running costs", "Australia", "EV savings"],
  content: [
    {
      heading: "Why maintenance costs matter as much as the purchase price",
      body: "When most Australians compare petrol and electric cars, they focus on the sticker price. That is understandable, but it only tells part of the story. The ongoing cost of keeping a car roadworthy can easily add tens of thousands of dollars over a vehicle's life. Understanding where those costs come from, and how they differ between petrol and electric cars, can help you make a smarter decision before you sign anything.",
    },
    {
      heading: "What makes petrol car maintenance so expensive",
      body: "A traditional internal combustion engine is a remarkably complex piece of machinery. It has hundreds of moving parts that wear against each other, heat up, cool down, and gradually degrade. That complexity means more things to service, more things to replace, and more opportunities for something to go wrong. Here are the main ongoing costs petrol car owners typically face:",
      list: [
        "Oil and filter changes every 10,000 to 15,000 km, costing roughly $80 to $250 per service depending on the car",
        "Spark plug replacement every 30,000 to 100,000 km",
        "Timing belt or chain service, often required between 60,000 and 100,000 km and can cost $500 to $1,500",
        "Coolant flushes and top-ups",
        "Air filter, fuel filter, and cabin filter replacements",
        "Transmission fluid changes for automatic vehicles",
        "Exhaust system repairs and catalytic converter maintenance",
        "Brake pad and rotor replacements (more frequent than EVs due to friction braking)",
      ],
    },
    {
      heading: "What electric car maintenance actually looks like",
      body: "Electric vehicles have far fewer moving parts than petrol cars. There is no combustion engine, no gearbox in the traditional sense, no exhaust, and no need for oil. This simplicity translates directly into fewer scheduled services and lower average maintenance bills. That said, EVs are not entirely maintenance-free. Here is what you can expect to spend money on:",
      list: [
        "Tyre rotations and replacements (similar to petrol cars, though heavier EVs may wear tyres faster)",
        "Brake fluid checks and occasional changes",
        "Cabin air filter replacements",
        "Windscreen washer fluid top-ups",
        "Annual safety checks and software updates",
        "Battery health monitoring (usually covered under warranty for 8 to 10 years)",
        "Wiper blade replacements",
      ],
    },
    {
      heading: "Side-by-side cost comparison",
      body: "To give you a clearer picture, here is a rough annual maintenance cost comparison based on a mid-size vehicle driven around 15,000 km per year in Australia. These are estimates and will vary depending on the make, model, and where you get the work done.",
      table: {
        headers: ["Maintenance item", "Petrol car (annual est.)", "Electric car (annual est.)"],
        rows: [
          ["Scheduled servicing", "$300 to $600", "$150 to $300"],
          ["Oil and filter changes", "$100 to $250", "$0"],
          ["Brake system (pads, rotors)", "$200 to $500", "$80 to $200"],
          ["Tyres", "$300 to $600", "$350 to $700"],
          ["Filters (air, fuel, cabin)", "$80 to $200", "$30 to $80"],
          ["Unexpected repairs", "$300 to $1,000+", "$100 to $500"],
          ["Total estimated annual cost", "$1,280 to $3,150", "$710 to $1,780"],
        ],
      },
    },
    {
      callout: {
        type: "info",
        text: "Australian EV owners save an average of $1,000 to $1,500 per year on maintenance compared to petrol car owners, according to estimates from the Electric Vehicle Council. Over a 10-year ownership period, that is a potential saving of $10,000 to $15,000 before you even factor in fuel savings.",
      },
    },
    {
      heading: "The battery question everyone asks",
      body: "One of the biggest concerns Australians raise about electric cars is the battery. What happens when it degrades? Will it cost a fortune to replace? These are fair questions. EV batteries do lose some capacity over time, but modern battery technology has improved significantly. Most manufacturers offer battery warranties of 8 years or 160,000 km, whichever comes first. Real-world data suggests that most EV batteries retain around 80 to 90 per cent of their capacity after 8 years of normal use. If a battery does need replacing outside of warranty, costs have dropped dramatically and are expected to continue falling as the technology matures. For most Australian drivers, battery replacement within a typical 10 to 15 year ownership period is unlikely to be necessary.",
    },
    {
      heading: "Brakes last longer on electric cars, and here is why",
      body: "One often overlooked saving with electric vehicles is on brakes. Most EVs use a system called regenerative braking, where the electric motor slows the car down and converts that energy back into electricity to recharge the battery. Because of this, the physical brake pads and rotors are used much less frequently than in a petrol car. Many EV owners go two to three times longer between brake services, which adds up to a meaningful saving over the years.",
      callout: {
        type: "tip",
        text: "If you are buying a used EV, ask for a battery health report from the dealer or have one performed by a qualified EV technician before you commit. A healthy battery should show at least 80 per cent state of health for a vehicle up to 5 years old.",
      },
    },
    {
      heading: "What to keep in mind when calculating your savings",
      body: "Every driver's situation is different, and the actual savings you see will depend on a few key factors. The make and model of your EV matters, as some have higher servicing costs than others. Where you live affects tyre wear and service centre availability. How you drive, including how often you use fast charging versus home charging, can influence long-term battery health. Use our EV vs petrol calculator at ev-vs-petrol-calc.com to plug in your own numbers and get a personalised estimate based on your driving habits, location, and vehicle choices. It is free, built for Australian conditions, and updated regularly to reflect current fuel and electricity prices.",
      callout: {
        type: "warning",
        text: "Not all mechanics are qualified to service electric vehicles. Always check that your chosen service centre has trained EV technicians, especially for anything beyond basic tyre and brake work. Using an unqualified mechanic could void your warranty.",
      },
    },
  ],
},
  {
  slug: "how-to-factor-in-government-incentives-when-comparing-ev-and",
  title: "How to factor in government incentives when comparing EV and petrol costs",
  excerpt: "Australian governments offer a range of rebates, exemptions and perks that can significantly change the maths when you compare an EV to a petrol car. Here is how to find them and plug them into your cost comparison.",
  date: "December 28, 2026",
  readTime: "7 min read",
  category: "How-to",
  tags: ["EV incentives", "government rebates", "stamp duty exemption", "FBT exemption", "EV calculator", "Australia"],
  content: [
    {
      heading: "Why incentives matter more than most people realise",
      body: "When people sit down to compare the cost of an electric vehicle against a petrol car, they usually look at the sticker price, fuel savings and maybe servicing. What often gets missed is the layer of government incentives sitting underneath all of that. In Australia, those incentives can be worth anywhere from a few hundred dollars to tens of thousands of dollars depending on which state you live in, how you buy the car and whether you use it for work. Ignoring them can make an EV look more expensive than it really is."
    },
    {
      heading: "The main types of incentives available in Australia",
      body: "Australian EV incentives fall into a handful of broad categories. It helps to understand each one before you start crunching numbers.",
      list: [
        "Purchase rebates: A direct reduction in the purchase price, paid by state or territory governments. For example, some states have offered lump-sum cash rebates of $2,000 to $3,500 for new EVs under a certain price cap.",
        "Stamp duty exemptions or reductions: Several states waive or reduce stamp duty on new and used EVs. On a $60,000 car this can be worth $1,500 to $2,500 depending on your state.",
        "Registration discounts: Some states offer reduced annual registration fees for EVs, saving you money every year you own the car.",
        "FBT exemption for employer-provided EVs: If your employer provides an EV through a novated lease or as a company car, it may be fully exempt from Fringe Benefits Tax under federal rules, which can be a very large saving.",
        "Federal luxury car tax threshold: EVs that are fuel-efficient attract a higher LCT threshold, meaning more expensive models escape the tax entirely.",
        "Interest-free or low-rate loans: Some state programs have offered green car loans at below-market interest rates through participating lenders.",
        "Charging infrastructure grants: Smaller programs exist to help households and businesses install charging infrastructure, reducing your setup costs."
      ]
    },
    {
      callout: {
        type: "warning",
        text: "Many state rebate programs have already closed or exhausted their funding pools. Always check the current status directly with your state revenue office or the relevant government website before factoring a rebate into your calculations. Do not assume a scheme that existed last year is still running."
      }
    },
    {
      heading: "How to find the incentives that apply to you",
      body: "Because incentives differ by state and by buyer type, you need to do a small amount of research specific to your situation. Here is a straightforward process to follow.",
      list: [
        "Identify your state or territory and visit its revenue or transport authority website. Search for 'electric vehicle incentives' or 'green vehicle rebate'.",
        "Check the federal government's website for the FBT exemption rules if you are considering a novated lease or a company car arrangement.",
        "Ask your employer's fleet or salary packaging team whether they have set up an approved novated lease arrangement for EVs.",
        "Contact the EV manufacturer or dealer directly. Dealers are usually well across current incentive programs because they affect sales.",
        "Check the Electric Vehicle Council's incentive tracker, which aggregates national and state-level programs in one place.",
        "If you are buying used, check whether any incentives extend to used EVs. Some stamp duty exemptions do, while cash rebates typically do not."
      ]
    },
    {
      heading: "Turning incentives into dollar figures for your comparison",
      body: "Once you know which incentives apply, you need to convert them into a form you can plug into a cost comparison. The basic approach is to subtract one-off upfront incentives from the purchase price, and to annualise ongoing incentives so they are comparable to annual fuel and servicing costs.",
      table: {
        headers: ["Incentive type", "How to apply it in a comparison"],
        rows: [
          ["Cash rebate", "Subtract directly from the EV purchase price before calculating depreciation or monthly repayments"],
          ["Stamp duty exemption", "Calculate what stamp duty would have been and subtract it from the EV's upfront cost"],
          ["Registration discount", "Multiply the annual saving by the number of years you plan to own the car and add it to total EV savings"],
          ["FBT exemption", "Work with your accountant or salary packaging provider to calculate the after-tax value of the arrangement for your income bracket"],
          ["Low-rate loan", "Calculate the difference in total interest paid versus a standard car loan and count that as a saving over the loan term"],
          ["Charging grant", "Subtract the grant value from your home charger installation cost"]
        ]
      }
    },
    {
      heading: "Using our calculator with incentives factored in",
      body: "Our EV vs petrol calculator lets you adjust the upfront purchase price manually, which is the simplest way to account for rebates and stamp duty exemptions. Here is the recommended approach. First, look up the drive-away price for the EV you are considering. Then subtract any cash rebate and any stamp duty saving from that figure. Enter the adjusted number as your EV purchase price in the calculator. For ongoing savings like registration discounts, use the annual savings field if available, or add those savings to the fuel saving estimate. For the FBT exemption, the calculation is more complex and we recommend using a dedicated novated lease calculator alongside ours, since the tax benefit depends heavily on your marginal tax rate and your employer's arrangement."
    },
    {
      callout: {
        type: "tip",
        text: "If you are a business owner or employee considering a novated lease, the FBT exemption for eligible EVs is likely to be the single largest incentive available to you. For someone on a high marginal tax rate, it can be worth more than $10,000 per year. This one factor alone can flip the comparison decisively in favour of an EV, so it is worth getting a proper quote from a salary packaging provider."
      }
    },
    {
      heading: "A realistic example with incentives included",
      body: "To show how this works in practice, consider a buyer in Victoria purchasing a mid-range EV with a drive-away price of $62,000. Without incentives, the upfront cost looks daunting compared to a $42,000 petrol equivalent. But after applying a stamp duty exemption worth approximately $2,480, the EV's effective purchase price drops to $59,520. If the buyer also uses a novated lease and qualifies for the FBT exemption, their after-tax cost of running the EV drops substantially further. Add in fuel savings of roughly $2,000 to $2,500 per year at current electricity prices versus petrol, plus lower servicing costs of perhaps $500 per year, and the total cost of ownership over five years can come out ahead of the petrol car even before the FBT benefit is counted. The point is that the headline sticker price is a poor guide. The real comparison happens after you have layered in all the applicable incentives."
    },
    {
      heading: "Keep an eye on changing rules",
      body: "EV incentive policy in Australia is still evolving. State programs come and go as funding is allocated and exhausted. The federal FBT exemption has already been adjusted once since it was introduced and could change again in future budgets. The best habit is to check the current status of any incentive before you make a purchase decision, and to use a calculator like ours that lets you input your own figures rather than relying on assumptions baked in by the tool. By doing that groundwork, you get a comparison that reflects your actual situation rather than a generalised average."
    }
  ]
},
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAdjacentPosts(slug: string): { prev: BlogPost | null; next: BlogPost | null } {
  const i = BLOG_POSTS.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? BLOG_POSTS[i - 1] : null,
    next: i < BLOG_POSTS.length - 1 ? BLOG_POSTS[i + 1] : null,
  };
}
