/**
 * Sections of the Videos page, in the order they are shown. Every walkthrough
 * must name one of these in its `section`, or the build fails.
 */
export const VIDEO_SECTIONS = [
  { id: 'getting-started', title: 'Getting started' },
  { id: 'listings-and-calendar', title: 'Listings, calendar and pricing' },
  { id: 'reservations-and-guests', title: 'Reservations and guests' },
  { id: 'ai-co-host', title: 'AI Co-Host' },
  { id: 'direct-bookings', title: 'Direct bookings and services' },
  { id: 'payments', title: 'Payments and finance' },
  { id: 'team-and-owners', title: 'Team and owners' },
  { id: 'settings', title: 'Settings and integrations' },
] as const;

export const VIDEO_SECTION_IDS = VIDEO_SECTIONS.map((section) => section.id);
