export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  checklist?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface MovingGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  summary: string;
  sections: GuideSection[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
  relatedCalculatorHref: string;
  relatedCalculatorLabel: string;
}
