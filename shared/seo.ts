// SITE_URL is the live production domain (it serves this portfolio).
export const SITE_URL = 'https://hungvo.vercel.app'
export const SITE_NAME = 'Hung Vo'
export const TITLE = 'Hung Vo | Full-Stack Developer - Next.js, React & NestJS'
export const DESCRIPTION =
  'Full-Stack Developer with 7+ years of experience building SaaS platforms, business applications, and e-commerce solutions using Next.js, React, TypeScript, and NestJS.'
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: 'Hung Vo, Full-Stack Developer. Next.js, React, TypeScript and NestJS.',
}

export interface PageSeo {
  title: string
  description: string
  path: string
}

const projectPages: Record<string, PageSeo> = {
  '/projects/web-cms': {
    title: 'Web CMS | Case Study | Hung Vo',
    description:
      'Web CMS is a CMS-powered business website built with Next.js, Payload CMS and PostgreSQL, with a block-based page builder and an admin for Administrators and Editors.',
    path: '/projects/web-cms',
  },
}

// Meta tags per route. Unknown routes, including the home page, use the site defaults.
export const getPageSeo = (pathname: string): PageSeo =>
  projectPages[pathname] ?? {
    title: TITLE,
    description: DESCRIPTION,
    path: '/',
  }
