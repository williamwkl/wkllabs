export interface ServiceProof {
  kicker: string
  title: string
  result: string
  /** Screenshot of the work; omitted when no shareable image exists. */
  image?: { src: string; alt: string; width: number; height: number; note?: string }
  /** Illustration to draw when the client's files cannot be shown. */
  art?: "import" | "workbook"
  href?: string
  hrefLabel?: string
  caseStudyHref?: string
}

export interface Service {
  slug: string
  index: string
  name: string
  summary: string
  accent: string
  bullets: string[]
  proofs: ServiceProof[]
}

export const services: Service[] = [
  {
    slug: "apps",
    index: "01",
    name: "Web and mobile applications",
    summary: "Apps that give your customers and team one reliable place to work, on the web and on their phones.",
    accent: "var(--accent-nabbee)",
    bullets: ["iOS, Android, and web", "App Store and Google Play publishing", "Customer accounts and admin dashboards", "Development, launch, and maintenance"],
    proofs: [
      {
        kicker: "Our product",
        title: "Nabbee",
        result: "A live booking product with deposits, a web dashboard, and iOS and Android apps.",
        image: {
          src: "/products/nabbee.webp",
          alt: "Nabbee homepage with the headline Your business, fully booked",
          width: 1120,
          height: 700,
        },
        href: "https://nabbee.app",
        hrefLabel: "nabbee.app",
        caseStudyHref: "/case-studies/nabbee",
      },
    ],
  },
  {
    slug: "websites",
    index: "02",
    name: "Websites",
    summary: "Fast, professional websites and online platforms, from company sites to full marketplaces.",
    accent: "var(--accent-spell)",
    bullets: ["Mobile-first design", "Search-optimized pages", "Accounts, listings, and databases where required"],
    proofs: [
      {
        kicker: "Client project",
        title: "Gama Studios",
        result: "A studio rental website with rates, a gallery, and a live availability calendar for each stage.",
        image: {
          src: "/clients/gamastudios.webp",
          alt: "Gama Studios homepage with the headline Built for production",
          width: 1120,
          height: 700,
        },
        href: "https://gamastudiosmanila.com",
        hrefLabel: "gamastudiosmanila.com",
      },
      {
        kicker: "Client project",
        title: "ConCon's Attic",
        result: "An online shop with categories, search, sorting, and a sold section.",
        image: {
          src: "/clients/conconsattic.webp",
          alt: "ConCon's Attic shop homepage with the headline Vintage finds from Auntie ConCon's home",
          width: 1120,
          height: 700,
        },
        href: "https://conconsattic.com",
        hrefLabel: "conconsattic.com",
      },
      {
        kicker: "Our product",
        title: "Spell Collector",
        result: "A live marketplace built with Next.js, TypeScript, and PostgreSQL, with listings from real shops.",
        image: {
          src: "/products/spellcollector.webp",
          alt: "Spell Collector marketplace homepage with the headline Where collectors buy and sell",
          width: 1120,
          height: 700,
        },
        href: "https://spellcollector.com",
        hrefLabel: "spellcollector.com",
      },
    ],
  },
  {
    slug: "spreadsheet-workflow-automation",
    index: "03",
    name: "Google Apps Script & Automation",
    summary: "Replace repetitive spreadsheet work with scripts that run on a schedule or on demand.",
    accent: "var(--accent-automation)",
    bullets: ["Scheduled imports and auto-filled reports", "Emails, PDFs, and sheet-to-sheet sync", "Deployed in your own account"],
    proofs: [
      {
        kicker: "Client project",
        title: "Yardi report automation",
        result: "Built for a real estate investment firm. Yardi exports saved to a Google Drive folder are imported every Monday, checked for problems, and added to the property dashboard shown below.",
        art: "import",
      },
      {
        kicker: "Client project",
        title: "Dispatch and audit workbooks",
        result: "Workbooks now sort work orders and flag overdue jobs. The client engaged us again for further automation.",
        art: "workbook",
      },
    ],
  },
  {
    slug: "automated-reporting-dashboards",
    index: "04",
    name: "Reporting Dashboards",
    summary: "Track key metrics in one Google Sheets or Excel dashboard that updates automatically.",
    accent: "var(--accent-dashboards)",
    bullets: ["Combines reports, analytics, and listing data", "Flags data discrepancies", "Includes documentation for your team"],
    proofs: [
      {
        kicker: "Client project",
        title: "Property performance dashboard",
        result: "The dashboard now imports property reports plus website and Google listing data on a schedule.",
        image: {
          src: "/samples/property-dashboard.png",
          alt: "Property performance dashboard showing occupancy, leased percent, leads and delinquency",
          width: 1220,
          height: 1180,
          note: "Shown with demonstration data",
        },
      },
    ],
  },
]

export const reviews = [
  {
    quote:
      "William was amazing. We would hire him again when needed. He was very quick to communicate, created instructional documents for us, and left us knowledgeable about how to handle things in the future. He created an amazing dashboard and made all the changes we asked for. Thank you, William. Any company hiring you will be lucky to have you!",
    source: "Client, real estate dashboard project",
  },
  {
    quote:
      "Great experience! He built a few automations that helped streamline our processes and improve our overall workflow. He was responsive, easy to work with, and took the time to understand what our business needed. We're very happy with the results and would definitely recommend him!",
    source: "Client, Excel automation project",
  },
]

export const upworkProfileUrl = "https://www.upwork.com/freelancers/~01961c54d09ec1757d"
