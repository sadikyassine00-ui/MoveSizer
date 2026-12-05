export interface MetaTitleDescription {
  title: string;
  description: string;
}

/**
 * Brand-flanking truck dimensions title & description (e.g. U-Haul 20', Penske 16', Budget 12').
 * Designed to avoid giving away the raw dimensions in the SERP snippet while promising
 * fit guidance, layout, and clearances.
 */
export function brandDimensionsMeta(
  brand: string,
  sizeLabel: string,
  dwellingLabel: string
): MetaTitleDescription {
  const candidates = [
    `${brand} ${sizeLabel} Truck: What Fits, Interior Layout & Clearances`,
    `${brand} ${sizeLabel} Dimensions: What Fits & Interior Clearances`,
    `${brand} ${sizeLabel} Truck: Interior Fit, Layout & Clearances`,
    `${brand} ${sizeLabel} Truck Dimensions & What Fits`,
  ];
  const title = candidates.find((t) => t.length <= 59) ?? candidates[candidates.length - 1];

  const descCandidates = [
    `See what actually fits inside a ${brand} ${sizeLabel} truck (${dwellingLabel}). Check door clearance, Mom's Attic space, wheel-well width, and a 2.5D load plan.`,
    `See what fits inside a ${brand} ${sizeLabel} truck (${dwellingLabel}). Door clearance, wheel-well width, and a 2.5D visual load plan.`,
    `See what fits inside a ${brand} ${sizeLabel} truck. Door clearance, usable space, and a 2.5D visual load plan.`,
  ];
  const description = descCandidates.find((d) => d.length <= 154) ?? descCandidates[descCandidates.length - 1];

  return { title, description };
}

/**
 * Generic truck dimensions title & description (e.g. 10ft, 15ft, 20ft, 26ft, Box Truck).
 */
export function genericDimensionsMeta(sizeLabel: string): MetaTitleDescription {
  const candidates = [
    `${sizeLabel} Box Truck: What Fits, Interior Layout & Clearances`,
    `${sizeLabel} Truck: What Fits, Interior Layout & Clearances`,
    `${sizeLabel} Truck: Interior Fit, Layout & Clearances`,
    `${sizeLabel} Dimensions: Usable Space & Fit Guide`,
  ];
  const title = candidates.find((t) => t.length <= 59) ?? candidates[candidates.length - 1];

  const descCandidates = [
    `See what actually fits in a ${sizeLabel} moving truck. Check usable floor deck space, door opening clearance, wheel-well width, and a 2.5D visual load plan.`,
    `See what fits in a ${sizeLabel} moving truck. Usable floor deck space, door clearance, wheel-well width, and a 2.5D load plan.`,
    `See what fits in a ${sizeLabel} truck. Usable floor space, door clearance, and a 2.5D visual load plan.`,
  ];
  const description = descCandidates.find((d) => d.length <= 154) ?? descCandidates[descCandidates.length - 1];

  return { title, description };
}

/**
 * Will-it-fit page title & description.
 */
export function fitMeta(itemName: string, truckLabel: string): MetaTitleDescription {
  const candidates = [
    `Will a ${itemName} Fit in a ${truckLabel}? Angles & Clearance`,
    `Will a ${itemName} Fit in a ${truckLabel}? (Fit & Angles)`,
    `Will a ${itemName} Fit a ${truckLabel}? (Fit Check)`,
    `${itemName} in a ${truckLabel}: Will It Fit?`,
  ];
  const title = candidates.find((t) => t.length <= 59) ?? candidates[candidates.length - 1];

  const descCandidates = [
    `Check if a ${itemName} fits inside a ${truckLabel} without getting stuck. Exact door clearance, diagonal angles, and 2.5D loading orientation.`,
    `Check if a ${itemName} fits in a ${truckLabel}. Exact door clearance, diagonal angles, and 2.5D loading orientation.`,
  ];
  const description = descCandidates.find((d) => d.length <= 154) ?? descCandidates[descCandidates.length - 1];

  return { title, description };
}
