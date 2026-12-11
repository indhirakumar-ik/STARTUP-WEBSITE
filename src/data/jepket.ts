import type { NavLink, Principle, ProcessStep, Service, WorkItem } from '../types/jepket'

/**
 * EDITABLE CONTENT
 * ----------------
 * The contact address below is deliberately a reserved `.example` address.
 * Replace it with the real JEPKET inbox before launch.
 */
export const site = {
  name: 'JEPKET',
  eyebrow: 'Software studio for web, apps, SaaS & growth',
  headline: {
    before: 'Digital products, designed to ',
    accent: 'move business forward.',
  },
  summary:
    'JEPKET designs and builds websites, applications, and SaaS products — with digital marketing that helps the right people find them.',
  supporting: 'One team, from first sketch to shipped product.',
  email: 'jepketprivatelimited@gmail.com',
  emailNote: 'Address: 2nd Floor, Arjun IT Park, Arjun College of Technology,Negamam Road, Thamaraikulam, Pollachi, Coimbatore- 642109',
  emailSubject: 'Project enquiry for JEPKET',
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavLink[],
  capabilities: ['Web design', 'Applications', 'SaaS', 'Digital marketing'],
  services: [
    {
      id: 'web',
      index: '01',
      title: 'Web Design & Development',
      description:
        'Websites that make the product feel as considered as it is. From marketing sites to content platforms, we design and build responsive, accessible experiences with a clear point of view.',
      bullets: ['Marketing sites', 'Content platforms', 'Design systems'],
      image: '/images/service-web.webp',
      alt: 'Illustrative editorial website on a desktop browser beside a matching mobile screen.',
      tone: 'blue',
    },
    {
      id: 'applications',
      index: '02',
      title: 'Application Development',
      description:
        'Applications that turn a workflow into a product. Interface, data, and the logic behind them are designed and built together, so the experience holds up beyond the first screen.',
      bullets: ['Web applications', 'Mobile-ready interfaces', 'Workflow tools'],
      image: '/images/service-app.webp',
      alt: 'Illustrative smartphone and tablet showing abstract application interface blocks.',
      tone: 'violet',
    },
    {
      id: 'saas',
      index: '03',
      title: 'SaaS Development',
      description:
        'From first release to a platform. We shape and build SaaS product surfaces, dashboards, accounts, and the foundations needed to grow without rebuilding the product around every new feature.',
      bullets: ['Product surfaces', 'Dashboards & accounts', 'Platform foundations'],
      image: '/images/service-saas.webp',
      alt: 'Illustrative SaaS analytics dashboard with abstract charts and data cards.',
      tone: 'blue',
    },
    {
      id: 'marketing',
      index: '04',
      title: 'Digital Marketing',
      description:
        'Campaigns, content, and landing experiences that help the right people find and understand the product. We connect the story, the assets, and the measurement around it.',
      bullets: ['Campaign landing pages', 'Content & email', 'Measurement setup'],
      image: '/images/service-marketing.webp',
      alt: 'Illustrative campaign composition with abstract content cards, a funnel, and a rising chart.',
      tone: 'violet',
    },
  ] satisfies Service[],
  work: [
    {
      id: 'editorial-platform',
      title: 'Editorial Platform',
      category: 'Website concept',
      summary: 'A content-led site built around a strong editorial rhythm.',
      description:
        'A website concept exploring how a publication could pair a bold feature area with a modular article system. The layout is designed to stay readable as the content grows.',
      explores: [
        'Editorial hierarchy and feature areas',
        'A modular article-card system',
        'Responsive typography and spacing',
      ],
      tags: ['Web design', 'Design system', 'Front-end'],
      image: '/images/work-web.webp',
      alt: 'Illustrative editorial website concept with an oversized feature panel and content cards.',
      layout: 'wide',
    },
    {
      id: 'field-app',
      title: 'Field App',
      category: 'Application concept',
      summary: 'A mobile companion for capturing and organising ideas in the field.',
      description:
        'An app concept for a simple capture-and-sort workflow. The interface keeps the primary action close while leaving room for context, lists, and location-led notes.',
      explores: [
        'A single primary capture action',
        'Map and list views of the same content',
        'Compact mobile navigation',
      ],
      tags: ['Product design', 'Mobile UI', 'Prototyping'],
      image: '/images/work-app.webp',
      alt: 'Illustrative mobile app concept on two phones with an abstract map and content list.',
      layout: 'narrow',
    },
    {
      id: 'signal-workspace',
      title: 'Signal Workspace',
      category: 'SaaS concept',
      summary: 'An analytics workspace built around clarity rather than noise.',
      description:
        'A SaaS concept for teams that need a calmer view of product activity. The workspace uses a clear hierarchy, restrained charts, and a consistent set of data surfaces.',
      explores: [
        'A focused analytics navigation model',
        'Reusable chart and data-card patterns',
        'A calm hierarchy for dense information',
      ],
      tags: ['SaaS', 'Dashboard', 'Design system'],
      image: '/images/work-saas.webp',
      alt: 'Illustrative SaaS workspace concept with abstract charts, data rows, and sidebar navigation.',
      layout: 'full',
    },
  ] satisfies WorkItem[],
  process: [
    {
      id: 'discover',
      number: '01',
      title: 'Discover',
      description:
        'Align on the product, the audience, and the smallest meaningful release.',
      points: ['Goals and constraints', 'Audience and jobs', 'Scope and success signals'],
      visual: 'discover',
    },
    {
      id: 'design',
      number: '02',
      title: 'Design',
      description:
        'Shape the flows, interface, and system before production code.',
      points: ['User flows', 'Interface and states', 'Design system foundations'],
      visual: 'design',
    },
    {
      id: 'build',
      number: '03',
      title: 'Build',
      description:
        'Develop the front end, application logic, and integrations in reviewable stages.',
      points: ['Responsive front end', 'Application logic', 'Integrations and handoff'],
      visual: 'build',
    },
    {
      id: 'launch',
      number: '04',
      title: 'Launch & Improve',
      description:
        'Ship, observe how the product behaves, and refine the next iteration.',
      points: ['Release support', 'Analytics and feedback', 'Iteration backlog'],
      visual: 'launch',
    },
  ] satisfies ProcessStep[],
  principles: [
    {
      number: '01',
      title: 'One product thread',
      description:
        'Strategy, design, engineering, and launch support stay connected instead of moving between disconnected teams.',
    },
    {
      number: '02',
      title: 'Design that respects the build',
      description:
        'Interfaces are shaped around real components, states, and the way the product actually behaves.',
    },
    {
      number: '03',
      title: 'SaaS from the start',
      description:
        'Accounts, dashboards, admin surfaces, and data flows can be planned as part of the product, not bolted on later.',
    },
    {
      number: '04',
      title: 'A visible next step',
      description:
        'Each stage has a defined output and a clear next decision, so progress stays legible from one week to the next.',
    },
  ] satisfies Principle[],
} as const

export const legalContent = {
  privacy: {
    title: 'Privacy',
    intro:
      'This is a starter privacy notice for the JEPKET website. Replace it with reviewed legal copy before launch.',
    sections: [
      {
        heading: 'What this website collects',
        body: [
          'This site does not include a contact form, analytics script, advertising pixel, or third-party embed by default.',
          'The hosting provider may process routine technical request data, such as the requested page, browser type, and approximate request time, in order to serve and protect the site.',
        ],
      },
      {
        heading: 'Email correspondence',
        body: [
          'If you choose to email JEPKET, the information you include in your message is received by the recipient and used to respond to your enquiry.',
          'The demo address shown on this site is a placeholder and is not a live inbox.',
        ],
      },
      {
        heading: 'Third-party services',
        body: [
          'Fonts are served from this website rather than a third-party font service. If hosting, analytics, or other tools are added later, this notice should be updated to describe them.',
        ],
      },
      {
        heading: 'Your choices',
        body: [
          'You can ask about the information you have sent by contacting JEPKET at the address published on the site once it is configured.',
          'This starter page does not create a legal obligation on its own; it is a place to put reviewed policy text.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms',
    intro:
      'These are starter website terms for JEPKET. Replace them with reviewed legal copy before launch.',
    sections: [
      {
        heading: 'Using this website',
        body: [
          'The content on this website is provided for general information about JEPKET and its services.',
          'You agree not to misuse the website or attempt to interfere with its normal operation.',
        ],
      },
      {
        heading: 'Content and intellectual property',
        body: [
          'Unless otherwise stated, the site design, copy, illustrations, and other materials are owned by or licensed to JEPKET.',
          'You may view the site for personal or business evaluation. You may not republish or sell its content without permission.',
        ],
      },
      {
        heading: 'Sample concepts',
        body: [
          'The projects shown in the Selected Work section are illustrative sample concepts. They are not presented as client engagements, live products, or verified results.',
        ],
      },
      {
        heading: 'No warranties',
        body: [
          'The website is provided as-is. JEPKET does not guarantee that the site will be uninterrupted, error-free, or suitable for a particular purpose.',
          'These placeholder terms should be replaced with terms reviewed for the final business and jurisdiction.',
        ],
      },
    ],
  },
} as const
