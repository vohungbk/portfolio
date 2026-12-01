import type { IconType } from 'react-icons'
import {
  SiNextdotjs,
  SiPayloadcms,
  SiPnpm,
  SiPostgresql,
  SiReact,
  SiResend,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiZod,
} from 'react-icons/si'

// Content of the Web CMS case study. Every item comes from the Web CMS repository
// (README, docs/architecture.md, docs/content-editing.md, docs/access.md and the
// source). The demo site is a fictional studio, so nothing here claims client results.

export const WEB_CMS_URL = 'https://web-cms-one.vercel.app/'
export const WEB_CMS_GITHUB = 'https://github.com/vohungbk/web-cms'

export interface CaseStudyImage {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  /** Spans the full gallery row */
  wide?: boolean
}

const shot = (
  file: string,
  caption: string,
  alt: string,
  width = 1440,
  height = 900
): CaseStudyImage => ({
  src: `/images/web-cms/${file}`,
  caption,
  alt,
  width,
  height,
})

export const dashboardImage = shot(
  'cms-dashboard.png',
  'Payload admin dashboard',
  'Payload admin dashboard listing the collections Users, Pages, Posts, Services, Categories, Media, Projects and Contact submissions, and the Site Settings global',
  1440,
  723
)

export const pageBuilderImage = shot(
  'cms-page-builder.png',
  'The Home page in the editor',
  'Page editor in the Payload admin showing the Layout of the Home page as seven blocks: Hero, Rich text, Services list, two Image with text blocks, Testimonials and Featured blog posts',
  1440,
  723
)

export const gallery: CaseStudyImage[] = [
  shot(
    'homepage.png',
    'Homepage: hero, introduction and sections built from blocks',
    'Web CMS demo homepage with the heading "Websites and software products that help your business grow" and a Start a project button'
  ),
  {
    ...shot(
      'responsive-homepage.png',
      'The same page at 1440, 768 and 390 pixels wide. The menu becomes a button on small screens.',
      'The Web CMS homepage shown on a desktop, a tablet and a mobile screen side by side',
      1773,
      658
    ),
    wide: true,
  },
  shot(
    'services.png',
    'Services list, read from the Services collection',
    'Services page of the Web CMS demo site listing the studio services'
  ),
  shot(
    'projects.png',
    'Portfolio list with filters by industry and technology',
    'Projects page of the Web CMS demo site with filter buttons for industry and technology and three project cards'
  ),
  shot(
    'project-detail.png',
    'A project page with summary, technologies and cover image',
    'Project detail page of the Web CMS demo site with a summary, technology tags and a cover image'
  ),
  shot(
    'blog.png',
    'Blog list with cover images and publish dates',
    'Blog page of the Web CMS demo site with article cards showing cover images and publish dates'
  ),
  shot(
    'blog-detail.png',
    'A blog article with title, date, author and cover image',
    'Blog article page of the Web CMS demo site with a title, publish date, author and cover image'
  ),
  shot(
    'contact.png',
    'Contact page with the contact form',
    'Contact page of the Web CMS demo site with a contact form'
  ),
  { ...dashboardImage, caption: 'CMS admin: collections and Site Settings' },
  {
    ...pageBuilderImage,
    caption: 'CMS admin: page builder with reorderable blocks and SEO fields',
  },
]

export const overview = {
  summary:
    'Web CMS is a ready-to-run business website with a content admin built in. Editors change pages, blog posts, services, projects and media in the Payload admin at /admin. They do not need a developer for day-to-day content work.',
  facts: [
    {
      label: 'Who it is for',
      value:
        'Small businesses, agencies and studios that need a fast marketing site, a blog and a portfolio that their own team can edit.',
    },
    {
      label: 'What it solves',
      value:
        'Content changes without code changes, with roles, drafts and SEO fields included.',
    },
    {
      label: 'Why this architecture',
      value:
        'Payload runs inside the same Next.js app. There is one codebase, one deployment and one database. The public site is rendered on the server from the CMS data.',
    },
  ],
  demoNote:
    'The live demo and the screenshots use the Northstar Digital Studio demo content that ships with the repository. The studio, people, clients and results in it are fictional, and the demo images are abstract illustrations drawn by the seed script.',
}

export const keyFeatures: { title: string; text: string }[] = [
  {
    title: 'Dynamic CMS pages',
    text: 'Pages by slug, with a menu, sitemap.xml and robots.txt.',
  },
  {
    title: 'Block-based page builder',
    text: 'Hero, rich text, image with text, services list, featured posts, call to action, testimonials, skills, experience and contact details.',
  },
  {
    title: 'Blog',
    text: 'Posts with categories, cover image, author name and publish date.',
  },
  {
    title: 'Services and projects',
    text: 'Separate collections. Projects have categories, technologies, a gallery and results, and the project list can be filtered.',
  },
  {
    title: 'Media library',
    text: 'Images with alt text. Files go to Vercel Blob when a token is set, and to local disk otherwise.',
  },
  {
    title: 'SEO fields',
    text: 'Title, description and image on pages, posts and projects, with defaults in Site Settings.',
  },
  {
    title: 'Roles',
    text: 'Administrator and Editor. An Editor manages content and media. Only an Administrator manages users, Site Settings and contact messages.',
  },
  {
    title: 'Draft and publish',
    text: 'For pages, posts and projects. Only published content is public.',
  },
  {
    title: 'Contact form',
    text: 'Server validation, a honeypot, rate limiting and a stored message. Email delivery through Resend is optional.',
  },
  {
    title: 'Responsive frontend',
    text: 'Built in Tailwind CSS with design tokens.',
  },
]

export const architecture = {
  intro:
    'Payload CMS is not a separate service. It runs inside the Next.js application, so the public site, the admin and the API share one deployment.',
  inApp: [
    'Public pages in the Next.js App Router, rendered on the server with React Server Components',
    'The Payload admin UI at /admin and the Payload REST API at /api',
    'Collections, access rules, drafts and hooks',
    'The contact form handler, a server action',
  ],
  external: [
    { name: 'PostgreSQL (Neon)', role: 'Stores all content' },
    { name: 'Vercel Blob', role: 'Stores uploaded media' },
    { name: 'Resend', role: 'Sends contact emails, optional' },
    { name: 'Vercel', role: 'Hosts the app' },
  ],
  flows: [
    {
      title: 'Public request',
      text: 'The Next.js App Router renders a page on the server. The page reads published content through the Payload Local API, which queries PostgreSQL directly, without an HTTP hop. Only published content is public.',
    },
    {
      title: 'Content management',
      text: 'An Editor or Administrator signs in at /admin and gets an HTTP-only session cookie. Access rules check the role on every request. Pages, posts and projects support drafts, and a record is public when it is published.',
    },
    {
      title: 'Database changes',
      text: 'Content lives in PostgreSQL through the Payload Postgres adapter. The schema changes only through committed migrations, and automatic schema push is off.',
    },
    {
      title: 'Media',
      text: 'An editor uploads an image in the Media collection. Public pages request images through the Next.js image optimizer. Only image files are readable without signing in.',
    },
    {
      title: 'Contact form',
      text: 'The form posts to a server action. The server validates the input with Zod, rejects honeypot hits, applies a rate limit, then stores the message, sends it by email, or both.',
    },
  ],
  practices: [
    'One file reads environment variables and checks them with Zod at startup',
    'Every collection defines access rules, so a new collection cannot go live without a decision',
    'Unit tests with Vitest and end-to-end tests with Playwright',
  ],
}

export const adminDashboard = {
  intro:
    'Editors work in the Payload admin at /admin. The dashboard lists every collection and the Site Settings global.',
  collections: [
    'Users',
    'Pages',
    'Posts',
    'Services',
    'Categories',
    'Media',
    'Projects',
    'Contact submissions',
  ],
  points: [
    {
      title: 'Two roles',
      text: 'An Administrator can do everything. An Editor manages pages, posts, services, categories and media, and cannot open Site Settings, contact messages or the user list.',
    },
    {
      title: 'Checked on the server',
      text: 'Access rules run on every request. A visitor cannot create or change content, and the last Administrator cannot be deleted or demoted in the CMS.',
    },
    {
      title: 'Draft and publish',
      text: 'Save Draft keeps work private and Publish makes it public. Preview opens the last saved draft in the public layout.',
    },
    {
      title: 'Safe editing',
      text: 'Delete asks for confirmation. Another administrator who opens an item you are editing sees it read-only until you are idle for 5 minutes.',
    },
  ],
}

export const pageBuilder = {
  intro:
    'A page layout is a list of blocks. Editors add a block, fill it in, and drag the handle to reorder. A page can have up to 30 blocks, and required fields must be filled before a page can be published.',
  blocks: [
    { name: 'Hero', use: 'Page heading, subheading and a button' },
    { name: 'Rich text', use: 'Formatted text' },
    { name: 'Image with text', use: 'A picture next to a heading and text' },
    { name: 'Services list', use: 'All services or featured services' },
    { name: 'Featured blog posts', use: 'The latest 3 published posts' },
    { name: 'Call to action', use: 'A short message and a button' },
    { name: 'Testimonials', use: 'Quotes with name, role and optional photo' },
    { name: 'Skills', use: 'Skills in named groups, for the Profile page' },
    { name: 'Experience', use: 'Work history, for the Profile page' },
    { name: 'Contact details', use: 'Email and phone from Site Settings' },
  ],
  seo: 'Pages, posts and projects have optional SEO title (up to 60 characters), description (up to 160) and image. An empty field uses the default from Site Settings.',
}

export interface CaseStudyTech {
  name: string
  Icon?: IconType
  color?: string
  detail: string
}

// Versions come from the repository package.json
export const techStack: { group: string; items: CaseStudyTech[] }[] = [
  {
    group: 'Frontend',
    items: [
      {
        name: 'Next.js 16',
        Icon: SiNextdotjs,
        color: '#FFFFFF',
        detail: 'App Router, React Server Components',
      },
      { name: 'React 19', Icon: SiReact, color: '#61DAFB', detail: 'UI' },
      {
        name: 'TypeScript',
        Icon: SiTypescript,
        color: '#3178C6',
        detail: 'Strict typing across the app',
      },
      {
        name: 'Tailwind CSS 4',
        Icon: SiTailwindcss,
        color: '#06B6D4',
        detail: 'Styling with design tokens',
      },
    ],
  },
  {
    group: 'CMS and data',
    items: [
      {
        name: 'Payload CMS 3',
        Icon: SiPayloadcms,
        color: '#FFFFFF',
        detail: 'Admin, collections and access rules, with the Lexical editor',
      },
      {
        name: 'PostgreSQL',
        Icon: SiPostgresql,
        color: '#4169E1',
        detail: 'Hosted on Neon, with committed migrations',
      },
      {
        name: 'Zod 4',
        Icon: SiZod,
        color: '#3E67B1',
        detail: 'Environment and form validation',
      },
    ],
  },
  {
    group: 'Services and hosting',
    items: [
      {
        name: 'Vercel',
        Icon: SiVercel,
        color: '#FFFFFF',
        detail: 'Hosting, with a preview for each pull request',
      },
      {
        name: 'Vercel Blob',
        detail: 'Uploaded media',
      },
      {
        name: 'Resend',
        Icon: SiResend,
        color: '#FFFFFF',
        detail: 'Contact email, optional',
      },
    ],
  },
  {
    group: 'Quality and tooling',
    items: [
      {
        name: 'Vitest',
        Icon: SiVitest,
        color: '#6E9F18',
        detail: 'Unit tests',
      },
      { name: 'Playwright', detail: 'End-to-end tests' },
      {
        name: 'pnpm',
        Icon: SiPnpm,
        color: '#F69220',
        detail: 'Package manager',
      },
    ],
  },
]
