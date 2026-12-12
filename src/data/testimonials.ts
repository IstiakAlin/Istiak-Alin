export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  portraitSrc?: string;
}

// Per authenticity guidelines, this list remains empty until verified,
// permission-granted testimonials are added. When empty, the section hides gracefully.
export const TESTIMONIALS: TestimonialItem[] = [];
