import { MovingGuide } from './guidesTypes';

export const GUIDES_PART_1: MovingGuide[] = [
  {
    slug: 'estimate-moving-truck-size',
    title: 'How to Estimate Moving Truck Size Accurately by Room Count and Furniture Volume',
    metaTitle: 'How to Estimate Moving Truck Size by Room Count & Volume | TruckSizer',
    metaDescription:
      'Learn how to calculate moving truck size by room count, furniture cubic feet, and an 18% packing buffer so you avoid moving-day overflow.',
    category: 'Sizing & Volume',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    summary:
      'Room count alone often misleads renters. Combine room presets with packed furniture dimensions, box counts, and an 18% packing buffer to pick the right 10ft, 15ft, 20ft, or 26ft truck.',
    relatedCalculatorHref: '/',
    relatedCalculatorLabel: 'Launch 2.5D Truck Size Calculator',
    sections: [
      {
        id: 'why-room-count-fails',
        heading: 'Why Room-Count Rules of Thumb Often Fail on Moving Day',
        paragraphs: [
          'Every rental counter posts a simple chart: 10ft for a studio, 15ft for a two-bedroom apartment, 20ft for a three-bedroom house, and 26ft for a four-bedroom home. In practice, two apartments with the exact same bedroom count can differ by 300 to 400 cubic feet of cargo. A minimalist two-bedroom unit with one Queen bed, a compact loveseat, and 40 boxes fits comfortably inside a 15ft truck. A lived-in two-bedroom unit with a King bed, a second Queen bed, an L-shaped sectional, a solid wood dining table, and 85 boxes will overflow a 15ft truck before the garage or balcony items even reach the ramp.',
          'The second trap is confusing gross interior cubic feet with usable cargo volume. When a rental provider advertises 764 cubic feet on a 15ft truck, that figure is calculated by multiplying bare interior length, width, and height. Real furniture does not compress into solid cubes. Mattresses leave narrow gaps along side rails, dining chairs have open voids around their legs, and ratchet straps need clearance at the walls. Professional moving crews plan around 82% usable efficiency, reserving an 18% packing buffer for dead air and protective padding.',
        ],
      },
      {
        id: 'room-by-room-volume-table',
        heading: 'Baseline Volume Benchmarks by Room Type and Household Density',
        paragraphs: [
          'To build a reliable estimate without measuring every coffee mug, start with room-by-room cubic footage benchmarks and then adjust for your specific large furniture pieces. A standard Queen mattress and box spring stood on edge occupy roughly 55 cubic feet. A 3-seat sofa stood vertically against the front bulkhead takes around 56 cubic feet. A 6-drawer dresser occupies about 24 cubic feet, while standard medium moving boxes (18 inches by 18 inches by 16 inches) take 3.0 cubic feet each.',
          'In addition to furniture, household density drives box volume. Minimalist movers average roughly 0.8x the standard box count, whereas long-term residents with hobbies, books, and kitchen appliances average 1.35x. A two-bedroom apartment with two occupants typically requires 55 to 75 boxes, adding 165 to 230 cubic feet on top of furniture.',
        ],
        table: {
          headers: ['Dwelling Type', 'Typical Cargo Volume', 'Typical Box Count', 'Recommended Truck', 'Usable Cap. (82%)'],
          rows: [
            ['Studio / Efficiency', '280 to 380 cu ft', '25 to 40 boxes', '10ft Truck', '329 cu ft'],
            ['1-Bedroom Apartment', '500 to 640 cu ft', '45 to 65 boxes', '15ft Truck', '626 cu ft'],
            ['2-Bedroom Apartment', '680 to 880 cu ft', '65 to 90 boxes', '15ft or 20ft Truck', '626 / 833 cu ft'],
            ['2-Bedroom House (Garage)', '820 to 960 cu ft', '75 to 100 boxes', '20ft Truck', '833 cu ft'],
            ['3-Bedroom House', '1,050 to 1,350 cu ft', '90 to 130 boxes', '20ft or 26ft Truck', '833 / 1,379 cu ft'],
            ['4-Bedroom House', '1,350 to 1,680 cu ft', '130 to 180 boxes', '26ft Truck', '1,379 cu ft'],
          ],
        },
      },
      {
        id: 'three-step-volume-audit',
        heading: 'Three-Step Method to Audit Your Inventory Before Booking',
        paragraphs: [
          'Before locking in a truck reservation, walk through your home with a tape measure and a notepad for fifteen minutes. Measuring the largest anchor pieces first eliminates 90% of sizing errors.',
        ],
        bullets: [
          'Measure your three longest and widest items: Typically your sofa, primary mattress set, and dining table or desk. Verify they clear both the rear roll-up door opening (69 to 86 inches tall depending on truck class) and the interior deck length.',
          'Count major appliances and outdoor equipment separately: Washers, dryers, upright freezers, patio sets, grills, and lawnmowers eat up floor footprint quickly because you cannot stack heavy furniture on top of them.',
          'Calculate box volume using realistic multipliers: Use ((Bedrooms x 20) + (Occupants x 10)) multiplied by 0.8 for minimalist, 1.0 for standard, or 1.35 for heavy storage households.',
          'Check total weight against payload limits: Heavy book collections, vinyl records, gym plates, and solid oak dressers can push a 10ft truck (2,810 lb limit) or 20ft truck (5,700 lb limit) close to maximum payload even when floor space remains.',
        ],
      },
      {
        id: 'when-to-size-up',
        heading: 'When to Upgrade One Truck Size Immediately',
        paragraphs: [
          'If your calculated inventory crosses 71% of usable truck capacity, you are entering the tight-fit zone. At 71% to 85% fill, everything fits only if you disassemble bed frames, stand sofas vertically on end, use Mom\'s Attic for wardrobe boxes, and stack cartons floor to ceiling without leaving wasted voids.',
          'Crossing 85% usable capacity is a clear signal to size up. On local moves, the daily base-rate gap between adjacent truck sizes (such as 15ft to 20ft) is usually $10 to $20. Paying for a second local trip at $0.99 per mile plus two extra hours of elevator or helper time almost always costs more than reserving the larger truck upfront.',
        ],
        checklist: [
          'Confirmed usable truck capacity stays below 75% after applying the 18% packing buffer.',
          'Verified longest sofa or headboard clears the rear roll-up door height.',
          'Counted garage, balcony, storage unit, and basement items separately from room counts.',
          'Checked total cargo weight in pounds against the truck maximum payload rating.',
          'Verified driveway, street parking, and overhead tree clearance for the selected truck length.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is it better to get a moving truck that is slightly too big or too small?',
        answer:
          'Slightly too big is almost always cheaper and safer. A small amount of extra floor space lets you load faster and strap cargo securely without crushing boxes, whereas a truck that is too small forces a costly second trip.',
      },
      {
        question: 'How much space do 50 moving boxes take in a truck?',
        answer:
          'Fifty mixed moving boxes (small, medium, large, and a few wardrobe boxes) typically occupy 165 to 195 cubic feet once stacked in tight vertical tiers.',
      },
    ],
  },

  {
    slug: 'uhaul-vs-penske-vs-budget-dimensions-fees',
    title: 'U-Haul vs Penske vs Budget: Interior Dimensions, Ramp Heights, and Hidden Rental Fees Compared',
    metaTitle: 'U-Haul vs Penske vs Budget Dimensions, Ramps & Fees | TruckSizer',
    metaDescription:
      'Compare U-Haul, Penske, and Budget moving truck interior dimensions, deck heights, Mom\'s Attic storage, mileage rates, and hidden rental fees.',
    category: 'Fleet Comparison',
    readTime: '8 min read',
    publishedDate: 'December 2026',
    summary:
      'A 15ft U-Haul and a 16ft Penske or Budget truck look similar in photos, but deck heights, cabover shelves, wheel wells, and fee structures differ sharply.',
    relatedCalculatorHref: '/compare/15ft-truck-brands',
    relatedCalculatorLabel: 'Compare 15ft & 16ft Brand Specs',
    sections: [
      {
        id: 'chassis-and-dimensions',
        heading: 'Why 15ft U-Haul vs 16ft Penske and Budget Are Not Identical',
        paragraphs: [
          'Renters often assume a 15ft U-Haul and a 16ft Penske or Budget truck hold the exact same load. In reality, the three fleets build on different chassis designs. U-Haul engineers proprietary low-deck bodies (such as its 15ft and 20ft trucks) that sit roughly 29 to 30 inches off the ground, eliminating steep ramp angles and adding a 36-inch-deep Mom\'s Attic shelf over the cab. That overhead shelf contributes roughly 48 cubic feet of dedicated space for light boxes and wardrobe cartons.',
          'Penske and Budget rely heavily on commercial medium-duty truck chassis (such as Ford E-450 or Freightliner/Isuzu platforms) for their 16ft and 26ft boxes. Their 16ft boxes sit higher off the pavement at 33 to 35 inches and typically omit the cabover Mom\'s Attic shelf, instead offering a flat commercial box with slightly newer automatic transmissions, cruise control, and higher payload margins on select units.',
        ],
        table: {
          headers: ['Fleet Model', 'Interior Box (L x W x H)', 'Gross / Usable Cu Ft', 'Deck Height', 'Mom\'s Attic'],
          rows: [
            ['U-Haul 10ft', '119" x 76" x 74"', '402 / 329 cu ft', '~24" to 27" (no ramp)', 'No'],
            ['Penske 12ft', '144" x 77" x 73"', '450 / 369 cu ft', '~28" to 31" (no ramp)', 'No'],
            ['U-Haul 15ft', '180" x 92" x 86"', '764 / 626 cu ft', '~29" (pull-out ramp)', 'Yes (48 cu ft)'],
            ['Penske 16ft', '192" x 91" x 78"', '800 / 656 cu ft', '~35" (pull-out ramp)', 'No'],
            ['Budget 16ft', '190" x 91" x 85"', '849 / 696 cu ft', '~33" (pull-out ramp)', 'Limited / Varies'],
            ['U-Haul 20ft', '240" x 92" x 86"', '1,016 / 833 cu ft', '~30" (pull-out ramp)', 'Yes (48 cu ft)'],
            ['U-Haul 26ft', '312" x 98" x 99"', '1,682 / 1,379 cu ft', '~36" (pull-out ramp)', 'Yes (55 cu ft)'],
          ],
        },
      },
      {
        id: 'ramp-height-and-wheel-wells',
        heading: 'Ramp Angles, Wheel Wells, and Side-Door Access',
        paragraphs: [
          'Deck height directly affects physical fatigue and safety. A 6-inch difference in deck height between a 29-inch U-Haul 15ft and a 35-inch Penske 16ft steepens the pull-out ramp slope, which matters when rolling a 300-pound refrigerator or heavy wooden dresser up into the truck. On the other hand, commercial 16ft and 26ft chassis often align more cleanly with residential apartment loading docks.',
          'Check interior wheel-well layout before loading wide furniture. U-Haul\'s low-deck 15ft and 20ft boxes keep wheel-well protrusions relatively compact, while some commercial 12ft and 16ft boxes place the floor entirely above the rear tires for a completely flat wall-to-wall deck. Budget also equips select 16ft trucks with a curbside roll-up or swing side door, letting helpers load boxes from the sidewalk while large furniture moves through the rear.',
        ],
      },
      {
        id: 'hidden-fees-breakdown',
        heading: 'Hidden Rental Fees, Mileage Traps, and Deposit Policies',
        paragraphs: [
          'The advertised daily rate is only the starting line. Before comparing total quotes across U-Haul, Penske, and Budget, inspect every line item that appears at checkout and return:',
        ],
        bullets: [
          'In-town mileage charges: Local rates typically range from $0.69 to $1.19 per mile. A 60-mile round trip can triple a $29.95 daily base rate before fuel.',
          'Environmental & tax surcharges: Expect state sales tax, local rental vehicle surcharges, and $1 to $5 environmental fees per contract.',
          'Damage waivers (CDW / SafeMove): Optional coverage runs $15 to $45 per day. Standard personal auto insurance policies and most credit card rental protections exclude commercial-box moving trucks over 10,000 lbs GVWR.',
          'Fuel replacement penalties: Returning a truck even one-eighth of a tank below the pickup mark triggers per-gallon refueling surcharges well above local gas station prices.',
          'Equipment add-ons: Furniture pads ($10 to $20 per dozen) and utility or appliance dollies ($7 to $15 each) add up if booked separately at the counter.',
          'Late return & cleaning fees: Returning a truck past the contract timestamp often triggers a full extra day charge, and leaving cardboard debris inside the box can incur a sweeping fee.',
        ],
      },
      {
        id: 'provider-selection-checklist',
        heading: 'Which Provider Fits Your Route Best?',
        paragraphs: [
          'For short local in-town moves under 30 miles, U-Haul generally offers the densest neighborhood pickup network and lowest entry base rate on 10ft and 15ft trucks. For long-distance one-way interstate moves, Penske and Budget frequently run percentage promos (such as AAA, military, or online early-booking discounts) and include unlimited mileage on one-way contracts, plus Penske guarantees truck availability more consistently on peak end-of-month dates.',
        ],
        checklist: [
          'Compare total out-the-door quotes (base + estimated miles + taxes + damage waiver), not just the headline daily price.',
          'Photograph the fuel gauge, odometer, and all four corners of the truck box before pulling out of the lot.',
          'Verify whether your personal auto insurer covers a 15ft, 20ft, or 26ft box truck before declining the rental damage waiver.',
          'Confirm one-way drop-off location hours and after-hours key drop rules in advance.',
        ],
      },
    ],
    faq: [
      {
        question: 'Does U-Haul, Penske, or Budget have the biggest 15ft/16ft moving truck?',
        answer:
          'Budget 16ft (849 gross cu ft) and Penske 16ft (800 gross cu ft) have slightly larger main boxes than U-Haul 15ft (764 gross cu ft), though U-Haul includes a 48 cu ft Mom\'s Attic shelf and a lower 29-inch loading deck.',
      },
      {
        question: 'Does my credit card insurance cover a rental moving truck?',
        answer:
          'Almost never. Credit card rental car benefits and most personal auto policies exclude cargo vans and box trucks above 10,000 lbs GVWR. Check with your insurer before declining coverage.',
      },
    ],
  },

  {
    slug: 'how-to-load-a-moving-truck',
    title: 'How to Load a Moving Truck to Protect Fragile Furniture and Maximize Vertical Cubic Feet',
    metaTitle: 'How to Load a Moving Truck: 4-Phase Vertical Stacking Guide | TruckSizer',
    metaDescription:
      'Step-by-step guide to loading a moving truck: weight distribution, strapping mattresses, protecting fragile wood furniture, and building floor-to-ceiling box tiers.',
    category: 'Loading & Packing',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    summary:
      'Maximizing an 86-inch or 99-inch ceiling without crushing furniture requires a strict 4-phase loading order, proper padding, and axle weight balance.',
    relatedCalculatorHref: '/how-to-pack/moving-truck',
    relatedCalculatorLabel: 'View 4-Phase Packing Sequence',
    sections: [
      {
        id: 'golden-rules-of-loading',
        heading: 'The Three Non-Negotiable Rules of Truck Loading',
        paragraphs: [
          'Most moving-day damage happens inside the cargo box during transit, not while carrying furniture down stairs. Unpadded wood rubs raw against neighboring frames at every pothole, and poorly stacked boxes collapse sideways on highway curves. Three mechanical rules prevent almost all transit damage and wasted space.',
          'First, pack in vertical walls from floor to ceiling rather than spreading items out in a single waist-high layer across the floor. Second, keep roughly 60% of your total weight ahead of the rear axle and balanced evenly from left to right. Third, lock every finished tier to the truck\'s wooden side rub rails using ratchet straps or non-stretch rope before starting the next wall.',
        ],
      },
      {
        id: 'four-phase-loading-order',
        heading: 'The 4-Phase Commercial Loading Sequence',
        paragraphs: [
          'Professional movers load by shape and structural strength rather than room by room. Follow this exact sequence so heavy anchor pieces form a flat, protected foundation for fragile goods.',
        ],
        table: {
          headers: ['Phase', 'Cargo Zone', 'Items Loaded', 'Protection & Strapping Rule'],
          rows: [
            ['Phase 1', 'Left Side Wall Rail', 'Mattresses, box springs, tabletops, mirrors', 'Stand on edge; pad wood; strap to rub rail'],
            ['Phase 2', 'Front Cab Bulkhead', '3-seat sofas, appliances, heavy dressers', 'Stand sofas vertically; dressers flat on deck'],
            ['Phase 3', 'Center Vertical Tiers', 'Small, medium, and large moving boxes', 'Heavy boxes on floor; light cartons to ceiling'],
            ['Phase 4', 'Mom\'s Attic & Rear', 'Wardrobe boxes, TVs, lamps, patio gear', 'Light fragile items overhead; outdoor gear last'],
          ],
        },
      },
      {
        id: 'protecting-fragile-furniture',
        heading: 'How to Wrap and Orient Fragile Wood, Glass, and Upholstered Pieces',
        paragraphs: [
          'Bare furniture touching bare wood or neighboring cardboard will scratch within ten miles. Wrap every wooden dresser, dining table, and nightstand completely in quilted moving blankets secured with stretch wrap before carrying it up the ramp. Never apply packing tape directly to finished wood or leather upholstery, because adhesive strips peel lacquer and stain fabric.',
        ],
        bullets: [
          'Dressers and chests: Keep drawers inside to preserve structural rigidity, remove fragile glass knobs, and wrap the outside with stretch film so drawers stay shut.',
          'Dining tables: Unbolt the legs, bundle them in a blanket with the hardware taped in a labeled bag underneath the tabletop, and stand the padded tabletop on edge along the side wall.',
          'Sofas and loveseats: Wrap upholstery in plastic sofa covers or heavy stretch wrap before standing vertically on one padded armrest against the front bulkhead.',
          'Glass tabletops and large mirrors: Sandwich them between two sheets of heavy cardboard (a mirror box) and wedge them upright between a mattress and the side wall, never laid flat.',
          'Televisions: Pack flat-screen TVs upright inside a double-walled TV carton with corner foam, placed between padded mattresses or strapped upright in Mom\'s Attic.',
        ],
      },
      {
        id: 'building-box-tiers',
        heading: 'Building Tight Floor-to-Ceiling Box Walls Without Crushing Cartons',
        paragraphs: [
          'When you reach the box-loading phase, avoid mixing floppy grocery store boxes with uniform moving cartons. Uniform 1.5, 3.0, and 4.5 cubic foot boxes lock together like bricks, eliminating vertical gaps. Always fill every box completely to the top flaps using crumpled packing paper or linens so the lid cannot cave in when another carton sits on top.',
          'Place the heaviest 1.5 cu ft book and dish boxes directly on the cargo floor, stack 3.0 cu ft medium boxes in the middle layer, and put 4.5 cu ft lightweight bedding and pillow boxes near the ceiling. Fill narrow crevices near the top with soft duffel bags or rolled rugs, then cinch a ratchet strap across the face of the wall before starting the next row.',
        ],
        checklist: [
          'Loaded 60% of heavy weight forward of the rear axle.',
          'Wrapped all finished wood surfaces in moving pads secured with stretch film.',
          'Stood mattresses, tabletops, and glass mirror boxes upright on edge, never flat.',
          'Filled all box tops flush with packing paper so cartons do not collapse under stacking.',
          'Strapped every 4-to-5-foot cargo wall to the interior wooden rub rails.',
        ],
      },
    ],
    faq: [
      {
        question: 'Should you stand a sofa on its end in a moving truck?',
        answer:
          'Yes, provided the sofa is wrapped in moving blankets or a sofa cover and supported against the front bulkhead. Standing a 3-seat sofa vertically saves 15 to 20 square feet of floor space.',
      },
      {
        question: 'Can you stack boxes on top of a refrigerator or dresser?',
        answer:
          'You can stack lightweight, padded boxes on top of a solid wood dresser if it is covered with a moving blanket, but avoid stacking heavy cartons on top of appliances or upholstered sofas.',
      },
    ],
  },
];
