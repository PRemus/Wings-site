export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  sourceUrl?: string;
  approvedForPublication: boolean;
};

// Add only real feedback with the author's permission. Empty means no section.
export const testimonials: Testimonial[] = [];
