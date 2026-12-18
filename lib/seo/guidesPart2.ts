import { MovingGuide } from './guidesTypes';

export const GUIDES_PART_2: MovingGuide[] = [
  {
    slug: 'moving-truck-clearance-mistakes',
    title: 'Common Moving Truck Clearance Mistakes: Low Bridges, Parking Garages, and Apartment Driveways',
    metaTitle: 'Moving Truck Clearance Mistakes: Bridges, Garages & Driveways | TruckSizer',
    metaDescription:
      'Avoid costly overhead roof damage and stuck trucks. Learn exterior heights for 10ft to 26ft trucks, low-bridge rules, garage traps, and driveway turning clearances.',
    category: 'Safety & Clearances',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    summary:
      'Standard rental damage waivers exclude overhead roof strikes. Know your truck exterior height, turning radius, and driveway slope before driving off the lot.',
    relatedCalculatorHref: '/dimensions/20ft-uhaul-specs',
    relatedCalculatorLabel: 'Inspect 20ft Interior & Exterior Specs',
    sections: [
      {
        id: 'overhead-exclusion-trap',
        heading: 'The Costliest Mistake: Why Rental Insurance Excludes Overhead Hits',
        paragraphs: [
          'Every year, thousands of DIY movers peel back the aluminum roof of a rental box truck on a fast-food drive-through canopy, apartment carport, or low parkway bridge. What catches almost every renter off guard is that standard rental damage waivers (including SafeMove and most commercial CDWs) explicitly exclude overhead roof and upper-corner impact damage. A single roof strike can leave the renter personally liable for $8,000 to $25,000 in box replacement and tow charges.',
          'Before putting the truck in drive, read the yellow clearance sticker mounted on the upper windshield or dashboard. Add at least 6 inches of safety margin to that printed height to account for uneven pavement, steep driveway transitions, and bouncing suspension over speed bumps.',
        ],
        table: {
          headers: ['Truck Class', 'Typical Exterior Height', 'Minimum Safe Clearance', 'Bumper-to-Bumper Length'],
          rows: [
            ['10ft Cargo Truck', '8 ft 6 in to 9 ft 2 in', '10 ft 0 in', '~18 to 19 ft'],
            ['12ft Box Truck', '9 ft 6 in to 10 ft 3 in', '11 ft 0 in', '~20 to 21 ft'],
            ['15ft / 16ft Truck', '10 ft 6 in to 11 ft 3 in', '12 ft 0 in', '~22 to 24 ft'],
            ['20ft Truck', '10 ft 9 in to 11 ft 6 in', '12 ft 6 in', '~27 to 28 ft'],
            ['26ft Commercial Truck', '12 ft 0 in to 13 ft 0 in', '13 ft 6 in', '~33 to 35 ft'],
          ],
        },
      },
      {
        id: 'parking-garages-and-bridges',
        heading: 'Parking Garages, Parkways, and Drive-Through Traps',
        paragraphs: [
          'Most urban apartment parking garages have maximum overhead clearances between 6 feet 8 inches and 8 feet 2 inches. Even the smallest 10ft box truck (typically 8.5 to 9+ feet tall) will strike overhead concrete beams, sprinkler pipes, or hanging clearance bars on the very first ramp. Never enter a covered parking structure with a box truck under any circumstance; park on the street or in an uncovered surface loading zone and use a rolling hand truck to reach the elevator.',
          'On the highway, remember that consumer GPS apps like Google Maps and Apple Maps route for passenger cars, not commercial-height box trucks. Historic East Coast parkways (especially around New York City, Long Island, New Jersey, and Boston) forbid trucks entirely and feature stone arch bridges as low as 9 to 10 feet. Watch every yellow clearance sign, stay in the center or right lane under arched bridges where the arch is highest, and never follow a sedan blindly under an overpass.',
        ],
      },
      {
        id: 'apartment-driveways-and-trees',
        heading: 'Apartment Driveways, Steep Aprons, and Low Tree Branches',
        paragraphs: [
          'Overhead hazards are not limited to concrete bridges. Residential neighborhoods and older apartment complexes often have mature oak or maple branches hanging 10 to 11 feet above the curb, plus low-slung cable and fiber drop lines crossing driveways. Have a passenger walk beside the truck or watch the passenger-side upper mirror whenever pulling along a tree-lined curb.',
          'Steep driveway aprons pose a different threat at the rear bumper. A 20ft or 26ft truck has a long rear overhang behind the rear axle. Driving diagonally across a steep gutter or backing uphill onto a sharp incline can jam the rear step bumper or ramp frame directly into the asphalt, bending the roll-up door track so it refuses to close after you finish loading.',
        ],
        bullets: [
          'Use a ground spotter every single time you reverse: box trucks have no center rearview mirror and wide blind spots directly behind the tailgate.',
          'Check tail swing before turning: the rear corner of a 26ft truck swings outward by 2 to 3 feet during a sharp 90-degree turn next to parked cars or bollards.',
          'Leave 12 feet behind the truck for the pull-out ramp: backing within 3 feet of a garage door makes it impossible to extend an 8-to-10-foot aluminum ramp.',
          'Avoid gas station canopies with low clearance tags: pull up to the outer diesel or high-roof island rather than squeezing under a standard 10-foot car canopy.',
        ],
      },
      {
        id: 'pre-drive-clearance-checklist',
        heading: 'Pre-Drive Clearance & Parking Checklist',
        paragraphs: [
          'Take two minutes at pickup and before entering any unfamiliar street to verify your exact dimensions and parking plan. Prevention takes seconds; roof repairs take months of insurance disputes.',
        ],
        checklist: [
          'Read and memorized the exact exterior height printed on the cab dashboard sticker.',
          'Mapped the route to avoid parkways, covered garages, and known low-clearance underpasses.',
          'Confirmed with apartment management where street or surface-lot loading is permitted.',
          'Verified overhead tree limbs and utility wires clear at least 12.5 feet along the curb.',
          'Assigned one ground spotter outside the cab whenever backing up near structures or vehicles.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can a 10ft U-Haul fit in an apartment parking garage?',
        answer:
          'No. A 10ft U-Haul truck stands roughly 8 ft 6 in to 9 ft tall, while most residential parking garages clear only 6 ft 8 in to 8 ft 2 in. Always load from an uncovered street curb or surface zone.',
      },
      {
        question: 'Does U-Haul SafeMove or Penske damage waiver cover hitting a low bridge?',
        answer:
          'Standard rental damage waivers exclude overhead roof and upper-box collisions. Check your specific contract terms, because roof impacts are almost always the renter\'s financial responsibility.',
      },
    ],
  },

  {
    slug: 'apartment-move-out-packing-checklist',
    title: 'Apartment Move-Out Packing Checklist and Box Count Estimator Guide',
    metaTitle: 'Apartment Move-Out Packing Checklist & Box Estimator | TruckSizer',
    metaDescription:
      'Complete apartment move-out packing timeline, exact box count formula by bedroom and occupant, supply checklist, and lease deposit protection steps.',
    category: 'Packing & Checklists',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    summary:
      'Avoid running out of boxes on moving eve. Estimate exact small, medium, large, and wardrobe box counts and follow a 3-week apartment move-out timeline.',
    relatedCalculatorHref: '/truck-size/1-bedroom-apartment',
    relatedCalculatorLabel: 'Calculate Boxes & Truck Size',
    sections: [
      {
        id: 'box-count-formula',
        heading: 'How to Estimate Exact Moving Box Counts Without Overbuying',
        paragraphs: [
          'Buying too few boxes forces chaotic trash-bag packing at midnight before the truck arrives, while buying 40 extra cartons wastes $100+ and clutters your hallway. TruckSizer estimates total cartons using a simple formula calibrated to real household volume: ((Bedrooms x 20) + (Occupants x 10)) multiplied by your packing density factor (0.8 for minimalist, 1.0 for standard, and 1.35 for heavy collectors).',
          'For example, a standard 2-bedroom apartment with 2 occupants works out to ((2 x 20) + (2 x 10)) x 1.0 = 60 total boxes. Splitting those 60 boxes into 30% small (18 boxes), 45% medium (27 boxes), 15% large (9 boxes), plus 4 wardrobe boxes ensures heavy books stay liftable while light pillows and coats fill larger cartons cleanly.',
        ],
        table: {
          headers: ['Box Type', 'Standard Size', 'Volume', 'Best Contents', 'Share of Total'],
          rows: [
            ['Small Book Box', '16" x 12" x 12"', '1.5 cu ft', 'Books, canned food, tools, dishes, records', '30%'],
            ['Medium Utility Box', '18" x 18" x 16"', '3.0 cu ft', 'Pots, pans, small appliances, toys, folded clothes', '45%'],
            ['Large Linen Box', '18" x 18" x 24"', '4.5 cu ft', 'Bedding, towels, pillows, lampshades, coats', '15%'],
            ['Wardrobe Box', '24" x 24" x 48"', '16.0 cu ft', 'Hanging suits, dresses, coats, tall brooms', '2 per bedroom (min 2)'],
          ],
        },
      },
      {
        id: 'essential-packing-supplies',
        heading: 'Packing Supplies You Actually Need (And What to Skip)',
        paragraphs: [
          'Uniform corrugated moving boxes stack cleanly to the ceiling of an 86-inch truck. Odd-sized grocery produce boxes, open laundry baskets, and plastic totes with flared rims waste 15% to 25% of vertical cubic space and collapse when stacked four high.',
        ],
        bullets: [
          'Packing tape: Plan 1 roll of 2-inch acrylic or hot-melt tape per 15 boxes (3 to 5 rolls for most apartments) plus one handheld tape gun.',
          'Unprinted packing paper: 10 to 20 lbs of clean newsprint wraps plates, glasses, and bowls without leaving ink smudges like old newspapers.',
          '80-gauge stretch wrap: One 18-inch roll with handles locks dresser drawers shut, bundles table legs, and keeps quilted moving blankets tight.',
          'Permanent markers & color tape: Label two adjacent sides (not just the top) with destination room and fragility so helpers can read stacked tiers inside the truck.',
        ],
      },
      {
        id: 'three-week-move-out-timeline',
        heading: 'Three-Week Apartment Move-Out Packing Timeline',
        paragraphs: [
          'Breaking apartment packing into three focused phases keeps daily life functional while protecting your security deposit from rushed wall scuffs.',
        ],
        checklist: [
          '21 days out: Submit written move-out notice, reserve the apartment freight elevator or loading dock, and confirm truck parking rules.',
          '14 days out: Pack out-of-season clothes, books, decor, and spare closet items into labeled small and medium boxes.',
          '7 days out: Disassemble guest beds or unused shelving, tape hardware bags directly to frames, and confirm utility transfer dates.',
          '2 days out: Defrost freezer if moving appliances, pack kitchenware except one set of daily utensils, and stage sealed boxes near the entry.',
          'Moving morning: Load wardrobe boxes with hanging clothes, pack an open-first overnight bag (chargers, toiletries, lease keys, tool kit), and photograph empty rooms for deposit proof.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many boxes do I need for a 1-bedroom apartment?',
        answer:
          'A standard 1-bedroom apartment with 1 to 2 occupants typically requires 35 to 50 total boxes: roughly 12 small, 20 medium, 6 large, and 2 to 4 wardrobe boxes.',
      },
      {
        question: 'Why should heavy items go in small boxes instead of large boxes?',
        answer:
          'Packing books or dishes into a 4.5 cu ft large box can make it weigh over 70 lbs, which tears cardboard bottoms and strains backs. Keep heavy dense items in 1.5 cu ft small boxes under 35 to 40 lbs.',
      },
    ],
  },

  {
    slug: 'local-vs-long-distance-truck-rental-costs',
    title: 'Local vs Long-Distance Truck Rental Cost Breakdown and Mileage Trap Avoidance',
    metaTitle: 'Local vs Long-Distance Truck Rental Costs & Mileage Traps | TruckSizer',
    metaDescription:
      'Understand local per-mile fees vs one-way flat rates, fuel math, weekend peak surcharges, and how to avoid paying for an avoidable second trip.',
    category: 'Pricing & Budgets',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    summary:
      'Why a "$19.95" local truck often costs $140+ after mileage and fuel, and how one-way long-distance quotes bundle days, miles, and seasonal demand.',
    relatedCalculatorHref: '/compare/10ft-vs-15ft',
    relatedCalculatorLabel: 'Compare 10ft vs 15ft Rental Economics',
    sections: [
      {
        id: 'local-in-town-math',
        heading: 'How Local In-Town Truck Pricing Actually Works',
        paragraphs: [
          'The famous "$19.95" or "$29.95" banner printed on rental trucks applies only to the base 24-hour local rental fee before mileage, taxes, fuel, or equipment. On an in-town round-trip rental (returning the truck to the exact same pickup lot), U-Haul, Penske, and Budget charge a per-mile rate that typically falls between $0.69 and $1.19 per mile, rising slightly on weekends.',
          'Consider a realistic 40-mile local move in a 15ft truck at $29.95 base plus $0.99 per mile: $29.95 base + $39.60 mileage + ~$22 fuel (at 8 to 9 MPG) + ~$15 basic damage waiver + taxes totals roughly $115 to $125. If you underestimate your furniture volume and rent a 10ft truck that forces a second 40-mile round trip, your mileage and fuel charges double immediately, costing more than upgrading to a 15ft or 20ft truck on the first pass.',
        ],
        table: {
          headers: ['Cost Component', 'Local Round-Trip Rental', 'One-Way Long-Distance Rental'],
          rows: [
            ['Base Rate Structure', 'Low daily rate ($19.95 to $49.95)', 'Flat multi-day package (typically 3 to 7 days)'],
            ['Mileage Billing', '$0.69 to $1.19 per mile driven', 'Fixed mile allowance included (or unlimited on Penske)'],
            ['Fuel Cost Estimate', '$15 to $60 depending on local miles', '$250 to $700+ depending on distance and MPG'],
            ['Peak Pricing Drivers', 'Fridays, Saturdays, end-of-month', 'Summer months (May to Aug) & high-outbound cities'],
            ['Biggest Cost Trap', 'Renting too small & making 2 trips', 'Returning late ($40-$100+/day) or missing fuel mark'],
          ],
        },
      },
      {
        id: 'one-way-long-distance-math',
        heading: 'Long-Distance One-Way Quotes: Seasonality and Fuel Math',
        paragraphs: [
          'One-way interstate rentals operate on supply-and-demand fleet balancing rather than fixed daily rates. Moving a 20ft truck out of a high-demand outbound market in late June or August can cost two to three times as much as moving the exact same truck along the reverse route in November. Quotes include a set number of travel days and a generous mileage allowance (or unlimited miles with Penske) calculated from pickup ZIP to drop-off ZIP.',
          'Fuel is the second largest line item on a cross-country move. A loaded 15ft or 20ft gas truck averages 8 to 10 MPG, while a loaded 26ft gas truck averages 6 to 8 MPG. Over a 1,200-mile move at $3.60 per gallon, a 26ft truck averaging 7 MPG burns roughly 171 gallons of fuel, adding about $615 directly to your moving budget.',
        ],
      },
      {
        id: 'five-mileage-and-fee-traps',
        heading: 'Five Mileage and Fee Traps to Avoid Before Signing',
        paragraphs: [
          'Inspecting your contract and pickup route carefully saves $75 to $300 on most moves without sacrificing truck size or reliability.',
        ],
        bullets: [
          'Trap 1 - Choosing a distant pickup lot: On local per-mile rentals, picking up a truck 15 miles away adds 30 round-trip deadhead miles ($30+) before you load a single box.',
          'Trap 2 - Skipping the pre-trip fuel photo: Rental gauges often sit slightly below Full (such as 3/4 or 5/8). Photograph the exact needle position with the odometer visible so you only pay to replace what you burn.',
          'Trap 3 - Under-sizing to save $15 on base rate: One extra round trip across town adds mileage, fuel, and helper hours that dwarf the small jump from a 10ft to 15ft or 15ft to 20ft truck.',
          'Trap 4 - End-of-month weekend pickups: Shifting your pickup from Saturday the 30th to Tuesday the 3rd often cuts one-way quotes by 15% to 30% and improves truck availability.',
          'Trap 5 - Unreturned equipment counts: Count your rented furniture pads and dollies before locking the rear door at drop-off; missing pads are billed at full replacement cost.',
        ],
      },
      {
        id: 'budget-verification-checklist',
        heading: 'Total Trip Cost Verification Checklist',
        paragraphs: [
          'Before clicking reserve on any rental site, run your inventory through TruckSizer and total these five real-world cost buckets side by side.',
        ],
        checklist: [
          'Verified truck size fits 100% of inventory below 85% usable capacity to guarantee a single trip.',
          'Calculated total local miles (pickup lot -> origin -> destination -> drop-off lot) multiplied by per-mile fee.',
          'Estimated fuel cost using 10 MPG (10ft), 8-9 MPG (15ft/20ft), or 7 MPG (26ft).',
          'Included damage waiver and dolly/blanket bundle fees in your comparison.',
          'Confirmed drop-off lot hours and after-hours return instructions.',
        ],
      },
    ],
    faq: [
      {
        question: 'Why does a $19.95 moving truck cost over $100 for a local move?',
        answer:
          'The $19.95 figure covers only the base 24-hour truck fee. Per-mile charges ($0.69 to $1.19/mile), fuel replacement, taxes, and optional damage waivers make up the rest of the final bill.',
      },
      {
        question: 'Is it cheaper to rent a moving truck one-way or round-trip?',
        answer:
          'Round-trip local rentals are cheaper for moves under roughly 50 to 75 miles. Beyond 100 miles, a one-way rental with bundled mileage usually costs less than paying per-mile fees both ways.',
      },
    ],
  },
];
