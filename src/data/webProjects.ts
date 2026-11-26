// Web projects shown on the Projects page (Web Development filter) as browser-frame cards.
// Bills On Solar and Standout Growth were built by Harry (Harrison Ndeke), Keffini's development partner.
// A project with `page` links to its case study on this site (e.g. mDarasa's before/after) instead of the live site.
export interface WebProject {
  slug: string
  title: string
  client: string
  year: string
  image: string
  url: string
  summary: string
  features: string[]
  builtBy?: string
  /** Internal case-study route; when set, the card opens it instead of the live site. */
  page?: string
  /** object-position for the card image (default: top). */
  imagePosition?: string
}

export const WEB_PROJECTS: WebProject[] = [
  {
    slug: 'mdarasa',
    title: 'mDarasa',
    client: 'Website redesign · Online accounting college',
    year: '2026',
    image: '/images/mdarasa/cover.jpg',
    imagePosition: 'center 30%',
    url: 'https://mdarasa.com',
    page: '/projects/mdarasa',
    summary:
      'A full redesign for one of Kenya’s online accounting colleges, from a template homepage to a branded experience. See the before and after.',
    features: ['100% redesign', 'Web design', 'Animated preloader & hero', 'Smooth scroll'],
  },
  {
    slug: 'bills-on-solar',
    title: 'Bills On Solar',
    client: 'Corporate & e-commerce website',
    year: '2025',
    image: '/images/web/bills-on-solar.jpg',
    url: 'https://billsonsolar.com',
    summary:
      'Corporate and e-commerce site for a Kenyan solar provider: a product catalogue with cart and wishlist, installation services, projects, a blog, partner logos, a quote form and an AI assistant.',
    features: ['Product catalogue', 'Cart & wishlist', 'Quote form', 'AI assistant', 'Blog'],
    builtBy: 'Harry',
  },
  {
    slug: 'standout-growth',
    title: 'Standout Growth',
    client: 'Personal brand coaching website',
    year: '2025',
    image: '/images/web/standout-growth.jpg',
    url: 'https://standout4growth.com',
    summary:
      'Coaching and personal-branding site for Alice Ngatia: a quiz and toolkit funnel, course sales with a cart, testimonials, a blog and a newsletter sign-up.',
    features: ['Quiz & toolkit funnel', 'Course sales', 'Testimonials', 'Newsletter'],
    builtBy: 'Harry',
  },
]
