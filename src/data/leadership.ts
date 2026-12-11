/**
 * Leadership profiles.
 * The official website does not publish executive names, titles or biographies.
 * Add entries ONLY with information approved by the company. While empty, the page
 * shows a typographic founders layout instead of invented profiles.
 */
export type Leader = { name: string; title: string; bio: string; photo?: string };

export const leaders: Leader[] = [];
