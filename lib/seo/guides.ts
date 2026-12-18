import { MovingGuide } from './guidesTypes';
import { GUIDES_PART_1 } from './guidesPart1';
import { GUIDES_PART_2 } from './guidesPart2';

export type { GuideSection, MovingGuide } from './guidesTypes';

export const MOVING_GUIDES: MovingGuide[] = [...GUIDES_PART_1, ...GUIDES_PART_2];

export function getGuideBySlug(slug: string): MovingGuide | undefined {
  return MOVING_GUIDES.find((g) => g.slug === slug);
}

export function getAllGuideSlugs(): string[] {
  return MOVING_GUIDES.map((g) => g.slug);
}
