/**
 * Active job postings.
 * The official site lists no individual openings, only a general "We're Hiring" call,
 * so this list is empty and the careers page shows a general application instead of
 * invented vacancies. Add real postings here (or via the admin dashboard once connected).
 */
export type Job = { slug: string; title: string; location: string; department: string; type: "Full-Time" | "Part-Time" | "Seasonal"; summary: string; posted: string };

export const jobs: Job[] = [];
