export const profile = {
  name: 'Carl James Avenido',
  first: 'Carl James',
  last: 'Avenido',
  role: 'Web Developer',
  location: 'Talisay City, Cebu, Philippines',
  timeZone: 'Asia/Manila',
  email: 'carljamesabay@gmail.com',
  availability: 'Open to Web & System Developer roles',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Carl-Codes0' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/avenido-carl-james-7bba30310/' },
  ],
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
] as const;

export const expertise = [
  {
    title: 'Backend',
    note: 'Where the rules, data and money live.',
    skills: [
      ['PHP', 'The language behind my Laravel and WordPress work.'],
      ['Laravel', 'Full-stack applications with public, member and admin areas.'],
      ['MySQL', 'Relational data for bookings, users, payments and content.'],
      ['Auth', 'Sign-in, verified accounts and role-protected areas.'],
      ['Payments', 'Gateway integration, including PayMongo checkout.'],
      ['CRUD', 'Admin dashboards that let people manage their own data.'],
    ],
  },
  {
    title: 'Frontend',
    note: 'What people see, touch and wait for.',
    skills: [
      ['HTML5', 'Clean, semantic page structure.'],
      ['CSS3', 'Layouts and custom properties that stay consistent.'],
      ['JavaScript', 'Interaction without getting in the way.'],
      ['Tailwind', 'Tailwind CSS for fast, systematic styling.'],
      ['Responsive', 'Layouts that are designed for phones too, not squeezed onto them.'],
    ],
  },
  {
    title: 'Commerce & CMS',
    note: 'Sites that clients can run themselves.',
    skills: [
      ['Shopify', 'Storefront builds and theme customization.'],
      ['Liquid', 'Custom sections on top of themes such as Dawn.'],
      ['WordPress', 'Client sites: updates, plugins and troubleshooting.'],
      ['Divi', 'Page building with custom styling.'],
      ['Elementor', 'Responsive landing pages and layouts.'],
      ['GoHighLevel', 'Client marketing and lead capture.'],
    ],
  },
  {
    title: 'Design & Tools',
    note: 'The work around the code.',
    skills: [
      ['Figma', 'Interfaces and layouts planned before development.'],
      ['UI/UX', 'Clear flows for real users.'],
      ['SEO', 'Headings, structure and metadata that search engines read.'],
      ['Git', 'Version control with Git and GitHub.'],
      ['Debugging', 'Tracing web and system issues to their cause.'],
      ['C', 'Programming fundamentals from my coursework.'],
    ],
  },
] as const;

export const principles = [
  ['Understand the user', 'Before layouts or code, I work out who is using this and what they came to do.'],
  ['Design before building', 'I plan interfaces in Figma so structure problems surface while they are cheap to fix.'],
  ['Keep code maintainable', 'Clear naming and conventional framework patterns, so the next change is not a rescue mission.'],
  ['Every screen counts', 'Responsive from the start. A layout that only works on my monitor is not finished.'],
  ['Protect what matters', 'Authentication, validated input and secrets kept on the server, especially around payments.'],
  ['Fast and findable', 'Optimized pages with clean headings and metadata, so people can find them and stay.'],
  ['Sweat the details', 'Debugging, edge cases and spacing. The last few percent is what people notice.'],
] as const;
