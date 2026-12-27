import { resumeUrl } from "@/lib/resume";
import { ScreenViewer } from "@/components/ScreenViewer";
import { ProjectStudy } from "@/components/ProjectStudy";
import ayurCategories from "@/assets/projects/ayuryogams/home.webp";
import ayurReference from "@/assets/projects/ayuryogams/details.webp";
import ayurUses from "@/assets/projects/ayuryogams/add.webp";
import nakshatraSchemes from "@/assets/projects/nakshatra/newarrivals.webp";
import nakshatraPlan from "@/assets/projects/nakshatra/onetimeplan.webp";
import nakshatraGold from "@/assets/projects/nakshatra/paynow.webp";
import nakshatraProducts from "@/assets/projects/nakshatra/offers.webp";
import kandanLogin from "@/assets/projects/kandan/login.webp";
import kandanHome from "@/assets/projects/kandan/home.webp";
import kandanPlans from "@/assets/projects/kandan/plans.webp";
import kandanPayment from "@/assets/projects/kandan/payment.webp";
import cpHome from "@/assets/projects/complipro/Home.webp";
import cpRoleSwitch from "@/assets/projects/complipro/RoleSwitch.webp";
import cpApprovalSystem from "@/assets/projects/complipro/ApprovalSystem.webp";
import cpToolBoxMeet from "@/assets/projects/complipro/ToolBoxMeet.webp";
import { PortfolioHero } from "@/components/PortfolioHero";
import { createFileRoute } from "@tanstack/react-router";
import { AskGowtham } from "@/components/AskGowtham";
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import vaalaiCover from "@/assets/projects/vaalai/intro.webp";
import vaalaiHome from "@/assets/projects/vaalai/home.webp";
import vaalaiSearch from "@/assets/projects/vaalai/search.webp";
import vaalaiFavorites from "@/assets/projects/vaalai/fav.webp";
import vaalaiCart from "@/assets/projects/vaalai/cart.webp";
import vaalaiWebHome from "@/assets/projects/vaalai-web-home.png";
import vaalaiWebProducts from "@/assets/projects/vaalai-web-products.png";
import vaalaiWebSearch from "@/assets/projects/vaalai-web-search.png";
import vaalaiWebDetails from "@/assets/projects/vaalai-web-details.png";
import compliProPlus from "@/assets/projects/compli-pro-plus.jpg";
import ukCover from "@/assets/projects/ukvicas/Intro.webp";
import ukHome from "@/assets/projects/ukvicas/Home.webp";
import ukTimesheet from "@/assets/projects/ukvicas/Timessheet.webp";
import ukLeave from "@/assets/projects/ukvicas/LeaveList.webp";
import ukPayslips from "@/assets/projects/ukvicas/Payslips.webp";
import ayuryogam from "@/assets/projects/ayuryogam.jpg";

import sjHome from "@/assets/projects/shanthi/home.webp";
import sjPlan from "@/assets/projects/shanthi/plan.webp";
import sjPayment from "@/assets/projects/shanthi/ema.webp";
import sjArrivals from "@/assets/projects/shanthi/newarrivals.webp";
import kinwiseKnowledge from "@/assets/projects/kinwise-knowledge.jpg";
import kinwiseHomeScreen from "@/assets/projects/kinwise-home.jpeg";
import kinwiseIntroScreen from "@/assets/projects/kinwise-intro.jpeg";
import kinwiseChatScreen from "@/assets/projects/kinwise-chat.jpeg";
import kinwiseLibraryScreen from "@/assets/projects/kinwise-library.jpeg";
import epilltrackIllustration from "@/assets/projects/epilltrack-illustration.jpg";
import epilltrackHome from "@/assets/projects/Epilltrack-home.jpeg";
import epilltrackMeds from "@/assets/projects/Epilltrack-meds.jpeg";
import epilltrackSeizure from "@/assets/projects/Epilltrack-seizure.jpeg";
import epilltrackHistory from "@/assets/projects/Epilltrack-history.jpeg";
import mendcrewServices from "@/assets/projects/mendcrew-customer-illustration.jpg";
import customerHome from "@/assets/projects/Mendcrew-home-cus.jpeg";
import customerService from "@/assets/projects/Mendcrew-service-cus.jpeg";
import customerBookings from "@/assets/projects/Mendcrew-booking-cus.jpeg";
import customerDetails from "@/assets/projects/Mendcrew-bookdeatils-cus.jpeg";
import technicianHome from "@/assets/projects/Mendcrew-home-tech.jpeg";
import technicianJobs from "@/assets/projects/Mendcrew-jobs-tech.jpeg";
import technicianComplete from "@/assets/projects/Mendcrew-complete-tech.jpeg";
import technicianHistory from "@/assets/projects/Mendcrew-history-tech.jpeg";
import adminBookings from "@/assets/projects/Bookings.png";
import adminAssigned from "@/assets/projects/Assigned.png";
import adminServices from "@/assets/projects/Services.png";
import adminTechnicians from "@/assets/projects/Technicicans.png";

const homeUrl = import.meta.env.VITE_SITE_URL
  ? new URL("/", import.meta.env.VITE_SITE_URL).href
  : "/";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Gowtham A | Senior React Native Developer Portfolio" },
      {
        name: "description",
        content:
          "Gowtham A, Senior React Native Developer in Tamil Nadu, India. Building Android and iOS apps. Explore projects, experience, skills and resume.",
      },
      { property: "og:title", content: "Gowtham A | Senior React Native Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Building Android and iOS apps with React Native and TypeScript. Explore Gowtham A's projects, professional experience and resume.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: homeUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Gowtham A | Senior React Native Developer Portfolio" },
      {
        name: "twitter:description",
        content:
          "Senior React Native Developer. Android and iOS projects, skills, experience and resume.",
      },
    ],
    links: [{ rel: "canonical", href: homeUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": homeUrl + "#profile",
          url: homeUrl,
          name: "Gowtham A — Senior React Native Developer",
          mainEntity: {
            "@type": "Person",
            "@id": homeUrl + "#gowtham",
            name: "Gowtham A",
            url: homeUrl,
            jobTitle: "Senior React Native Developer",
            description:
              "React Native developer building cross-platform Android and iOS applications.",
            email: "agowtham.work@gmail.com",
            telephone: "+917812889643",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Kanyakumari",
              addressRegion: "Tamil Nadu",
              addressCountry: "IN",
            },
            sameAs: [
              "https://www.linkedin.com/in/gowtham-a-4233961a5",
              "https://github.com/gowthamwork-hub",
            ],
            knowsAbout: [
              "React Native",
              "TypeScript",
              "JavaScript",
              "Redux Toolkit",
              "GraphQL",
              "Android",
              "iOS",
            ],
          },
        }),
      },
    ],
  }),
  component: Portfolio,
});

const projects = [
  {
    category: "Kmine Info Solutions · 2024 — Now",
    categoryClass: "text-accent",
    title: "CompliPro Plus",
    study: {
      role: "Senior React Native Developer at Kmine Info Solutions. I worked on mobile permit workflows and hazard tracking for construction teams.",
      problem:
        "A supervisor needs to know which permits are active. A manager reviewing the same work needs the approval history. A single status label cannot answer both questions.",
      approach:
        "The dashboard shows active projects and permits. A role selector changes the working context. Inside a permit, the approval timeline separates the approval decision from the report status, so an approved permit can still show a closed report.",
      result:
        "The Android and iOS releases bring permit review, role switching and toolbox meeting records into one mobile app.",
      stack: ["React Native", "TypeScript", "Redux Toolkit", "REST APIs"],
      steps: [
        {
          title: "Supervisor dashboard",
          image: cpHome,
          text: "Project and permit counts give supervisors a starting point for the day.",
        },
        {
          title: "Role selection",
          image: cpRoleSwitch,
          text: "The menu shows the current role before the user switches.",
        },
        {
          title: "Permit history",
          image: cpApprovalSystem,
          text: "Reviewers can trace a submission and distinguish active approvals from rejected ones.",
        },
        {
          title: "Toolbox meetings",
          image: cpToolBoxMeet,
          text: "Each meeting record connects the contractor and project to a work period.",
        },
      ],
    },
    galleryDescription:
      "Explore the dashboard, role switching, permit approvals and toolbox meeting attendance.",
    portrait: true,
    screenshots: [
      { title: "Dashboard with active projects and permits", image: cpHome },
      { title: "Switching user roles", image: cpRoleSwitch },
      { title: "Permit-to-work approval history", image: cpApprovalSystem },
      { title: "Toolbox meeting attendance", image: cpToolBoxMeet },
    ],
    description:
      "Digitized construction permit workflows — 40% faster processing, 35% better safety compliance with real-time hazard tracking.",
    image: compliProPlus,
    link: "https://play.google.com/store/apps/details?id=com.puretechmobileapp&hl=en_IN",
    linkLabel: "View on Google Play",
    link2: "https://apps.apple.com/in/app/complipro-plus/id6743641749",
    linkLabel2: "View on App Store",
  },

  {
    category: "Kmine Info Solutions · Compliance",
    categoryClass: "text-lime",
    title: "UKVICAS",
    description:
      "UKVI compliance app — secure document handling, compliance tracking and reporting for visa requirements.",
    image: ukCover,
    portrait: true,
    galleryDescription:
      "Track document expiry dates, record working hours, check leave balances and download payslips.",
    screenshots: [
      { title: "Document expiry dashboard", image: ukHome },
      { title: "Employee timesheet", image: ukTimesheet },
      { title: "Annual leave balance", image: ukLeave },
      { title: "Monthly payslips", image: ukPayslips },
    ],
    link: "https://play.google.com/store/apps/details?id=com.kmine.ukvicas&hl=en_IN",
    linkLabel: "View on Google Play",
    link2: "https://apps.apple.com/in/app/ukvicas/id6747274310",
    linkLabel2: "View on App Store",
  },

  {
    category: "Kmine Info Solutions · Recent",
    categoryClass: "text-glow-indigo",
    title: "Vaalai",
    description:
      "Online grocery shopping app — discover products, weekly offers, secure checkout and quick delivery.",
    image: vaalaiCover,
    portrait: true,
    coverPosition: "object-[center_27%]",
    galleryDescription:
      "Browse weekly offers, filter groceries, save favorites and review savings in the cart.",
    screenshots: [
      { title: "Home and weekly offers", image: vaalaiHome },
      { title: "Product search and filters", image: vaalaiSearch },
      { title: "Saved favorites", image: vaalaiFavorites },
      { title: "Shopping cart and savings", image: vaalaiCart },
    ],
    link: "https://play.google.com/store/apps/details?id=com.vaalai.app&hl=en_IN",
    linkLabel: "View on Google Play",
  },
  {
    category: "React.js · Web app",
    categoryClass: "text-accent",
    title: "Vaalai Web App",
    galleryDescription: "Explore the grocery storefront, catalogue, search and product details.",
    description:
      "React.js grocery storefront — browse categories, filter products, search the catalogue and explore product details with cart and buy-now options.",
    image: vaalaiWebHome,
    link: "https://vaalai.com",
    linkLabel: "Visit website",
    screenshots: [
      { title: "Home", image: vaalaiWebHome },
      { title: "Product catalogue", image: vaalaiWebProducts },
      { title: "Search & categories", image: vaalaiWebSearch },
      { title: "Product details", image: vaalaiWebDetails },
    ],
  },
  {
    category: "Atts Technologies · 2023 — 2024",
    categoryClass: "text-glow-magenta",
    title: "Jewellery Chit-Fund Platform",
    study: {
      role: "React Native Developer at Atts Technologies. I built a reusable savings module and published Android and iOS builds for three jewellery clients.",
      problem:
        "Each jeweller offered different savings plans under its own brand. Customers still needed the same basic tasks across all three apps, from checking metal rates to reviewing payments.",
      approach:
        "I grouped savings plans, gold and silver rates, EMA payments and wallet features into a reusable module. The client screens show where the experience varies, including weekly contributions, payment verification and savings by weight.",
      result:
        "CSJ Shanthi Jewellery, Sri Kandan Thangamalihai and Nakshatra Jewellers each shipped on both stores, for six listings built around the shared module.",
      stack: ["React Native", "Redux Toolkit", "REST APIs", "Jest", "CI/CD"],
      steps: [
        {
          title: "Shanthi · Plan selection",
          image: sjPlan,
          text: "Customers can compare weekly and monthly plans by duration and contribution.",
        },
        {
          title: "Shanthi · EMA payments",
          image: sjPayment,
          text: "The selected plan shows the allowed range and the total before payment.",
        },
        {
          title: "Kandan · Verification",
          image: kandanPayment,
          text: "The receipt separates the paid amount from the pending verification status.",
        },
        {
          title: "Nakshatra · Digi Gold",
          image: nakshatraGold,
          text: "The form displays the relationship between a rupee amount and gold weight.",
        },
      ],
    },
    description:
      "Reusable chit-fund module — savings schemes, live gold & silver rates, EMA payments and wallet — built once and live for CSJ Shanthi Jewellery, Sri Kandan Thangamalihai and Nakshatra Jewellers.",
    image: sjHome,
    portrait: true,
    galleryTitle: "Shanthi Jewellery",
    screenshotWidth: 1294,
    galleryDescription:
      "Check gold and silver rates, compare savings plans, make EMA payments and browse new jewellery.",
    screenshots: [
      { title: "Home and live metal rates", image: sjHome },
      { title: "Gold savings plans", image: sjPlan },
      { title: "EMA payment", image: sjPayment },
      { title: "New arrivals", image: sjArrivals },
    ],
    apps: [
      {
        name: "CSJ Shanthi Jewellery",
        play: "https://play.google.com/store/apps/details?id=com.santhi_jewellery&hl=en_IN",
        ios: "https://apps.apple.com/in/app/shanthi-jewellery/id6499209158",
      },
      {
        name: "Sri Kandan Thangamalihai",
        screenWidth: 360,
        screenHeight: 800,
        galleryDescription:
          "Sign in, check gold and silver rates, compare savings plans and track payment status.",
        screenshots: [
          { title: "Customer login", image: kandanLogin },
          { title: "Dashboard and metal rates", image: kandanHome },
          { title: "Savings plans", image: kandanPlans },
          { title: "Payment awaiting verification", image: kandanPayment },
        ],
        play: "https://play.google.com/store/apps/details?id=com.kandhanjewellery&hl=en_IN",
        ios: "https://apps.apple.com/in/app/sri-kandan-thangamalihai/id6504343018",
      },
      {
        name: "Nakshatra Jewellers",
        galleryDescription:
          "Browse new schemes, review the Golden One-Time Plan, convert rupees to grams in Digi Gold and explore the jewellery catalogue.",
        screenWidth: 1280,
        screenHeight: 2856,
        screenshots: [
          { title: "New schemes", image: nakshatraSchemes },
          { title: "Golden One-Time Plan", image: nakshatraPlan },
          { title: "Digi Gold conversion and payment", image: nakshatraGold },
          { title: "Jewellery catalogue", image: nakshatraProducts },
        ],
        play: "https://play.google.com/store/apps/details?id=com.nakshatra.app&hl=en_IN",
        ios: "https://apps.apple.com/in/app/nakshatra-jewellers-ooty/id6502396199",
      },
    ],
  },

  {
    category: "Aspro Technologies · 2021 — 2023",
    categoryClass: "text-glow-magenta",
    title: "Ayuryogams",
    description:
      "Classical Ayurvedic formulations app — formulations from multiple classical texts with their use and clinical application in modern practice.",
    image: ayuryogam,
    portrait: true,
    screenshotWidth: 716,
    screenshotHeight: 1600,
    galleryDescription:
      "Browse Ayurvedic formulations by category, read the Sanskrit source text and review traditional uses.",
    screenshots: [
      { title: "Formulation categories", image: ayurCategories },
      { title: "Classical Sanskrit reference", image: ayurReference },
      { title: "Traditional uses (Rogaghna)", image: ayurUses },
    ],
    link: "https://play.google.com/store/apps/details?id=com.ayuryogam&hl=en_IN",
    linkLabel: "View on Google Play",
  },
];

const personalProjects = [
  {
    title: "MendCrew",
    study: {
      role: "Personal full-stack project. I built the customer and technician apps, the web admin dashboard and the backend API.",
      problem:
        "A home service booking passes through three people. The customer needs to follow a request, an administrator needs to assign it and a technician needs to complete the job.",
      approach:
        "I split the interfaces by role. React Native and Expo power the mobile apps. The web dashboard handles bookings, services and assignments. A NestJS REST API connects the interfaces to PostgreSQL through Prisma.",
      result:
        "The project spans four repositories. Together they cover service selection, booking, technician assignment and completion. The source links below show each part separately.",
      stack: ["React Native", "Expo", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
      steps: [
        {
          title: "Customer · Choose a service",
          image: customerService,
          text: "The service detail screen gives customers a place to start a booking.",
        },
        {
          title: "Admin · Assign the booking",
          image: adminAssigned,
          text: "The dashboard connects a booking to a technician.",
        },
        {
          title: "Technician · Complete the job",
          image: technicianComplete,
          text: "The technician records completion from the mobile app.",
        },
        {
          title: "Customer · Track the request",
          image: customerDetails,
          text: "Customers can return to an individual booking to review its details.",
        },
      ],
    },
    subtitle: "Home services, end to end.",
    image: mendcrewServices,
    description:
      "A home-service platform for discovering local services, booking trusted technicians and tracking service requests — with dedicated customer and technician apps, an admin dashboard and a REST API.",
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    repositories: [
      { name: "Customer app", url: "https://github.com/gowthamwork-hub/mendcrew-customer-app" },
      { name: "Technician app", url: "https://github.com/gowthamwork-hub/mendcrew-technician-app" },
      {
        name: "Admin dashboard",
        url: "https://github.com/gowthamwork-hub/mendcrew-admin-dashboard",
      },
      { name: "Backend API", url: "https://github.com/gowthamwork-hub/mendcrew-backend" },
    ],
  },
  {
    title: "Kinwise",
    subtitle: "Private household knowledge.",
    image: kinwiseKnowledge,
    screenshots: [
      { image: kinwiseHomeScreen, title: "Home" },
      { image: kinwiseIntroScreen, title: "Welcome" },
      { image: kinwiseChatScreen, title: "AI chat" },
      { image: kinwiseLibraryScreen, title: "Document library" },
    ],
    description:
      "A private household knowledge app with AI chat and citations, PDF management, private document search and household device access — built with a self-hosted backend.",
    stack: ["React Native", "Expo", "TypeScript", "FastAPI", "Ollama"],
    repositories: [
      { name: "Mobile app", url: "https://github.com/gowthamwork-hub/kinwise-mobile" },
      { name: "Self-hosted backend", url: "https://github.com/gowthamwork-hub/kinwise-backend" },
    ],
  },
  {
    title: "EpillTrack",
    subtitle: "Medication schedules. A personal seizure journal.",
    image: epilltrackIllustration,
    description:
      "A personal health-tracking app for organizing medication schedules, recording seizure events and reviewing history — bringing daily routines and journal entries together in one place.",
    stack: [],
    repositories: [],
    screenshots: [
      { image: epilltrackHome, title: "Home" },
      { image: epilltrackMeds, title: "Medications" },
      { image: epilltrackSeizure, title: "Seizure journal" },
      { image: epilltrackHistory, title: "History" },
    ],
  },
];

const skills = [
  {
    name: "React Native (CLI)",
    level: "95%",
    barClass: "bg-gradient-to-r from-accent to-glow-indigo",
  },
  {
    name: "TypeScript & JavaScript",
    level: "92%",
    barClass: "bg-gradient-to-r from-glow-indigo to-accent",
  },
  { name: "Redux Toolkit", level: "90%", barClass: "bg-gradient-to-r from-glow-magenta to-accent" },
  {
    name: "REST APIs & Testing (Jest)",
    level: "88%",
    barClass: "bg-gradient-to-r from-lime to-accent",
  },
];

const tools = [
  "Android",
  "iOS",
  "React Navigation",
  "Git",
  "Android Studio",
  "Xcode",
  "Expo CLI",
  "GraphQL",
  "CI/CD",
  "Agile",
  "Performance Tuning",
];

const experience = [
  {
    role: "Senior React Native Developer",
    company: "Kmine Info Solutions",
    period: "2024 — Now",
    milestones: [
      "CompliPro Plus — digitized construction permit workflows: 40% faster processing and 35% better safety compliance with real-time hazard tracking.",
      "UKVICAS — UKVI compliance app with secure document handling, compliance tracking and reporting.",
      "Vaalai — online grocery shopping app with weekly offers, secure checkout and quick delivery.",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "REST APIs",
      "App Store & Play publishing",
    ],
  },
  {
    role: "React Native Developer",
    company: "Atts Technologies",
    period: "2023 — 2024",
    milestones: [
      "Built a reusable chit-fund module — savings schemes, live gold & silver rates, EMA payments and wallet.",
      "Shipped the module across three live clients: CSJ Shanthi Jewellery, Sri Kandan Thangamalihai and Nakshatra Jewellers.",
      "Published Android and iOS builds for the full client line-up.",
    ],
    stack: ["React Native", "Redux Toolkit", "REST APIs", "Jest", "CI/CD"],
  },
  {
    role: "React Native Developer",
    company: "Aspro Technologies",
    period: "2021 — 2023",
    milestones: [
      "Ayuryogams — classical Ayurvedic formulations app with formulations from multiple classical texts and their use in modern practice.",
      "Modernized legacy codebases, improving app performance and stability.",
    ],
    stack: ["React Native", "JavaScript", "App modernization", "Performance tuning"],
  },
];

const services = [
  {
    title: "App development",
    description:
      "Cross-platform Android & iOS apps from one React Native codebase — fast and pixel-precise.",
  },
  {
    title: "App Store publishing",
    description:
      "Releases, CI/CD and store management — your app live on both Google Play and the App Store.",
  },
  {
    title: "Performance tuning",
    description: "Faster launches, fluid interactions and stable apps — measured, not guessed.",
  },
  {
    title: "Legacy modernization",
    description:
      "Upgrading existing apps to current React Native — cleaner, faster and easier to ship.",
  },
];

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Personal", href: "#personal-projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Portfolio() {
  return (
    <div className="portfolio relative min-h-screen overflow-hidden bg-background font-body text-foreground antialiased">
      {/* Nav */}
      <header className="relative z-20 mx-auto max-w-7xl px-6 pt-6">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between gap-3 border-b pb-5"
        >
          <a href="#" className="font-display text-lg font-bold tracking-tight">
            <span className="mr-2 rounded-lg bg-accent px-2 py-1 text-accent-foreground">GA</span>{" "}
            Gowtham A
          </a>
          <ul className="hidden items-center gap-6 text-sm text-foreground/70 lg:flex lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.label} className={link.href === "#contact" ? "hidden" : undefined}>
                <a href={link.href} className="transition hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contact"
              className="hidden rounded-full border border-accent/40 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/10 sm:block"
            >
              Get in touch
            </a>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="rounded-lg border border-foreground/20 px-3 py-2 text-xs font-semibold text-foreground lg:hidden"
                >
                  Menu
                </button>
              </DialogTrigger>
              <DialogContent className="max-h-[90dvh] overflow-y-auto w-[calc(100%-2rem)] rounded-2xl p-6">
                <DialogHeader>
                  <DialogTitle>Explore portfolio</DialogTitle>
                  <DialogDescription>
                    Jump to my work, experience, and contact details.
                  </DialogDescription>
                </DialogHeader>
                <nav aria-label="Phone navigation" className="grid gap-2">
                  {navLinks.map((link) => (
                    <DialogClose key={link.href} asChild>
                      <a
                        href={link.href}
                        className="rounded-xl border bg-foreground/5 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        {link.label}
                      </a>
                    </DialogClose>
                  ))}
                </nav>
              </DialogContent>
            </Dialog>
          </div>
        </nav>
      </header>

      <PortfolioHero />

      {/* Projects */}
      <section id="work" className="relative z-20 mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Selected work
          </h2>
          <span className="hidden text-sm text-foreground/65 md:block">2021 — Now</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border bg-foreground/5 backdrop-blur-md transition hover:border-accent/40"
            >
              {"screenshots" in project && project.screenshots ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Explore ${project.galleryTitle ?? project.title}`}
                      className="relative w-full text-left focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <img
                        src={project.image}
                        alt=""
                        width={1511}
                        height={722}
                        loading="lazy"
                        className={`aspect-[4/3] w-full object-cover ${project.coverPosition ?? "object-top"}`}
                      />
                      <span className="absolute bottom-4 right-4 rounded-full border bg-background/90 px-3 py-1.5 text-xs font-semibold text-accent">
                        Explore {project.screenshots.length} screens →
                      </span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[90vh] w-[calc(100vw-2rem)] max-w-5xl overflow-y-auto rounded-2xl">
                    <DialogHeader>
                      <DialogTitle className="font-display text-3xl">
                        Explore {project.galleryTitle ?? project.title}
                      </DialogTitle>
                      <DialogDescription>{project.galleryDescription}</DialogDescription>
                    </DialogHeader>
                    <div
                      className={
                        project.portrait
                          ? project.screenshots.length === 3
                            ? "grid gap-4 sm:grid-cols-3"
                            : "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                          : "grid gap-4 sm:grid-cols-2"
                      }
                    >
                      {project.screenshots.map((screen, screenIndex, screens) => (
                        <figure
                          key={screen.title}
                          className="overflow-hidden rounded-xl border bg-background"
                        >
                          <ScreenViewer screens={screens} start={screenIndex}>
                            <img
                              src={screen.image}
                              alt={`${project.galleryTitle ?? project.title} — ${screen.title} screenshot`}
                              width={project.portrait ? (project.screenshotWidth ?? 1620) : 1511}
                              height={project.portrait ? (project.screenshotHeight ?? 2880) : 722}
                              loading="lazy"
                              className={
                                project.portrait
                                  ? "w-full h-auto"
                                  : "aspect-[2/1] w-full object-contain"
                              }
                            />
                          </ScreenViewer>
                          <figcaption className="border-t px-3 py-2 text-xs font-medium text-foreground/70">
                            {screen.title}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                    <a
                      href={project.apps?.[0]?.play ?? project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      {project.linkLabel ?? "View on Google Play"} ↗
                    </a>
                  </DialogContent>
                </Dialog>
              ) : (
                <img
                  src={project.image}
                  alt={`${project.title} app screenshot`}
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
              <div className="p-5">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-widest ${project.categoryClass}`}
                >
                  {project.category}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
                <p className="mt-1.5 text-sm text-foreground/50">{project.description}</p>
                <ProjectStudy project={project} />
                {"apps" in project && project.apps && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="mt-3 min-h-11 px-2 text-xs font-semibold text-accent hover:underline"
                      >
                        Explore {project.apps.length} apps →
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-lg overflow-y-auto rounded-2xl">
                      <DialogHeader>
                        <DialogTitle>Jewellery apps</DialogTitle>
                        <DialogDescription>
                          Preview each app or open its store listing.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid divide-y divide-foreground/10">
                        {project.apps.map((app) => (
                          <div key={app.name} className="min-w-0 py-3">
                            <p className="text-sm font-semibold text-foreground/70">{app.name}</p>
                            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                              <a
                                href={app.play}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 min-h-10 text-xs font-semibold text-accent transition hover:underline"
                              >
                                Google Play →
                              </a>
                              <a
                                href={app.ios}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 min-h-10 text-xs font-semibold text-accent transition hover:underline"
                              >
                                App Store →
                              </a>

                              <Dialog>
                                <DialogTrigger asChild>
                                  <button
                                    type="button"
                                    aria-label={`Explore ${app.name}`}
                                    className="min-h-10 cursor-pointer rounded-lg border border-accent/40 px-2 text-xs font-semibold text-accent hover:bg-accent/10"
                                  >
                                    View {(app.screenshots ?? project.screenshots).length} screens
                                  </button>
                                </DialogTrigger>
                                <DialogContent className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-5xl overflow-y-auto rounded-2xl">
                                  <DialogHeader>
                                    <DialogTitle className="pr-5 font-display text-2xl">
                                      {app.name}
                                    </DialogTitle>
                                    <DialogDescription>
                                      {app.galleryDescription ?? project.galleryDescription}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {(app.screenshots ?? project.screenshots).map(
                                      (screen, screenIndex, screens) => (
                                        <figure
                                          key={screen.title}
                                          className="overflow-hidden rounded-xl border"
                                        >
                                          <ScreenViewer screens={screens} start={screenIndex}>
                                            <img
                                              src={screen.image}
                                              alt={`${app.name} — ${screen.title}`}
                                              width={app.screenWidth ?? project.screenshotWidth}
                                              height={app.screenHeight ?? project.screenshotHeight}
                                              className="h-auto w-full"
                                            />
                                          </ScreenViewer>
                                          <figcaption className="px-3 py-2 text-xs">
                                            {screen.title}
                                          </figcaption>
                                        </figure>
                                      ),
                                    )}
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
                {"link" in project && project.link && !("apps" in project) && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition hover:underline"
                    >
                      {"linkLabel" in project ? project.linkLabel : "View app"} →
                    </a>
                    {"link2" in project && project.link2 && (
                      <a
                        href={project.link2}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition hover:underline"
                      >
                        {"linkLabel2" in project ? project.linkLabel2 : "View app"} →
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Professional Experience */}
      <section id="experience" className="relative z-20 mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Professional experience
          </h2>
          <span className="hidden text-sm text-foreground/65 md:block">2021 — Now</span>
        </div>
        <div className="relative">
          <div className="absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-glow-indigo to-transparent" />
          <ol className="space-y-6">
            {experience.map((job) => (
              <li key={job.company} className="relative pl-10">
                <span className="absolute left-0 top-8 size-[15px] rounded-full border-2 border-accent bg-background shadow-[0_0_14px_2px] shadow-accent/60" />
                <div className="glass-panel rounded-2xl border p-6 transition hover:border-accent/40 md:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight">{job.role}</h3>
                      <p className="mt-1 text-sm font-semibold text-accent">{job.company}</p>
                    </div>
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground/60">
                    {job.milestones.map((milestone) => (
                      <li key={milestone} className="flex gap-3">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-glow-indigo" />
                        {milestone}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.stack.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-foreground/10 bg-foreground/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-foreground/50"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Personal Projects */}
      <section
        id="personal-projects"
        aria-labelledby="personal-projects-title"
        className="relative z-20 mx-auto max-w-7xl scroll-mt-6 px-6 py-16"
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-lime">
              Personal projects
            </p>
            <h2
              id="personal-projects-title"
              className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl"
            >
              Independent apps
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-foreground/60">
              Mobile, web and backend products — explore app screenshots and available source code.
            </p>
          </div>
          <a
            href="https://github.com/gowthamwork-hub?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border bg-foreground/5 px-4 py-2.5 text-sm font-semibold text-foreground/80 transition hover:border-accent/40 hover:bg-foreground/10"
          >
            All repositories <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-6">
          {personalProjects.map((project, index) => (
            <article
              key={project.title}
              className="glass-panel flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border transition hover:border-accent/40 sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
            >
              {project.title === "MendCrew" ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label="Explore MendCrew project"
                      className="group relative w-full text-left focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <img
                        src={project.image}
                        alt="MendCrew illustrated project banner"
                        width={1200}
                        height={675}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <span className="absolute bottom-4 right-4 rounded-full border border-foreground/20 bg-background/90 px-4 py-2 text-sm font-semibold text-foreground transition group-hover:text-accent">
                        Explore 3 apps →
                      </span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-3xl border p-6 sm:p-8">
                    <DialogHeader>
                      <DialogTitle className="font-display text-3xl">Explore MendCrew</DialogTitle>
                      <DialogDescription>
                        One home-service platform. Three dedicated applications.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="mt-3 grid gap-3">
                      {[
                        {
                          title: "Customer App",
                          description:
                            "Discover home services, book a technician and track your requests.",
                          repository: "mendcrew-customer-app",
                          number: "01",
                          screenshots: [
                            { image: customerHome, title: "Home" },
                            { image: customerService, title: "Service details" },
                            { image: customerBookings, title: "My bookings" },
                            { image: customerDetails, title: "Booking details" },
                          ],
                        },
                        {
                          title: "Technician App",
                          description:
                            "The dedicated mobile app for technicians delivering home services.",
                          repository: "mendcrew-technician-app",
                          number: "02",
                          screenshots: [
                            { image: technicianHome, title: "Home" },
                            { image: technicianJobs, title: "My jobs" },
                            { image: technicianComplete, title: "Complete job" },
                            { image: technicianHistory, title: "Job history" },
                          ],
                        },
                        {
                          title: "Web App Admin Panel",
                          description: "The web dashboard for administering the MendCrew platform.",
                          repository: "mendcrew-admin-dashboard",
                          number: "03",
                          screenshots: [
                            { image: adminBookings, title: "Bookings" },
                            { image: adminAssigned, title: "Booking assignment" },
                            { image: adminServices, title: "Services" },
                            { image: adminTechnicians, title: "Technicians" },
                          ],
                        },
                      ].map((app) => (
                        <article
                          key={app.repository}
                          aria-label={app.title}
                          className="rounded-2xl border bg-foreground/5 p-4 sm:p-5"
                        >
                          <span className="text-xs font-semibold text-accent">{app.number}</span>
                          <h3 className="mt-2 font-display text-xl font-bold">{app.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                            {app.description}
                          </p>
                          <div
                            className={`mt-5 grid grid-cols-2 gap-3 ${app.repository === "mendcrew-admin-dashboard" ? "" : "sm:grid-cols-4"}`}
                          >
                            {app.screenshots.map((screen, screenIndex, screens) => (
                              <figure
                                key={screen.title}
                                className="overflow-hidden rounded-xl border bg-background"
                              >
                                <ScreenViewer screens={screens} start={screenIndex}>
                                  <img
                                    src={screen.image}
                                    alt={`MendCrew ${app.title} — ${screen.title} screenshot`}
                                    width={
                                      app.repository === "mendcrew-admin-dashboard" ? 1440 : 720
                                    }
                                    height={
                                      app.repository === "mendcrew-admin-dashboard" ? 768 : 1600
                                    }
                                    loading="lazy"
                                    className="h-auto w-full object-contain"
                                  />
                                </ScreenViewer>
                                <figcaption className="border-t px-3 py-2 text-xs font-medium text-foreground/70">
                                  {screen.title}
                                </figcaption>
                              </figure>
                            ))}
                          </div>
                          <a
                            href={`https://github.com/gowthamwork-hub/${app.repository}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View MendCrew ${app.title} on GitHub`}
                            className="mt-5 inline-block text-xs font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            View source on GitHub ↗
                          </a>
                        </article>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              ) : (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Explore ${project.title} project`}
                      className="group relative w-full text-left focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} illustrated project banner`}
                        width={1200}
                        height={675}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <span className="absolute bottom-4 right-4 rounded-full border border-foreground/20 bg-background/90 px-4 py-2 text-sm font-semibold text-foreground transition group-hover:text-accent">
                        Explore app →
                      </span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-3xl border p-6 sm:p-8">
                    <DialogHeader>
                      <DialogTitle className="font-display text-3xl">
                        Explore {project.title}
                      </DialogTitle>
                      <DialogDescription>
                        {project.subtitle} Explore the app in four screens.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {project.screenshots?.map((screen, screenIndex, screens) => (
                        <figure
                          key={screen.title}
                          className="overflow-hidden rounded-xl border bg-background"
                        >
                          <ScreenViewer screens={screens} start={screenIndex}>
                            <img
                              src={screen.image}
                              alt={`${project.title} — ${screen.title} screenshot`}
                              width={720}
                              height={1600}
                              loading="lazy"
                              className="h-auto w-full object-contain"
                            />
                          </ScreenViewer>
                          <figcaption className="border-t px-3 py-2 text-xs font-medium text-foreground/70">
                            {screen.title}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {project.repositories.map((repository) => (
                        <a
                          key={repository.name}
                          href={repository.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.title} ${repository.name} on GitHub`}
                          className="text-xs font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          {repository.name} on GitHub ↗
                        </a>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              )}
              <div className="flex flex-col p-4 min-[400px]:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                      Personal project
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-foreground/50">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="font-display text-3xl font-bold leading-none text-foreground/10 xl:text-5xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-6 text-[15px] leading-relaxed text-foreground/60">
                  {project.description}
                </p>

                {project.stack.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1.5 text-[11px] font-medium text-foreground/60"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {project.screenshots?.map((screen, i, screens) => (
                      <ScreenViewer key={screen.title} screens={screens} start={i}>
                        <img
                          className="w-full rounded-lg border"
                          loading="lazy"
                          src={screen.image}
                          alt={screen.title}
                        />
                      </ScreenViewer>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-x-3">
                  <ProjectStudy project={project} />
                  {project.repositories.length > 0 && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <button
                          type="button"
                          className="mt-4 min-h-11 text-sm font-semibold text-accent hover:underline"
                        >
                          Explore source →
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[90dvh] w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl">
                        <DialogHeader>
                          <DialogTitle>{project.title} source code</DialogTitle>
                          <DialogDescription>
                            Choose a repository to open on GitHub.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {project.repositories.map((repository) => (
                            <a
                              key={repository.url}
                              href={repository.url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`View ${project.title} ${repository.name} on GitHub`}
                              className="flex items-center justify-between gap-3 rounded-xl border bg-foreground/5 px-4 py-3 text-sm font-semibold text-foreground/75 transition hover:border-accent/40 hover:text-accent"
                            >
                              {repository.name}
                              <span aria-hidden="true">↗</span>
                            </a>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-20 mx-auto max-w-7xl px-6 py-16">
        <div className="glass-panel grid gap-8 rounded-3xl border p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">About</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
              Fast, user-focused mobile products.
            </h2>
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-foreground/60">
            <p>
              React Native developer building cross-platform apps for Android and iOS. Skilled in
              React Native CLI, TypeScript, REST APIs and UI/UX enhancements.
            </p>
            <p>
              Experienced in Agile, CI/CD and performance tuning, with a record of shipping apps
              that increase engagement, compliance and operational efficiency. MCA from Hindusthan
              College of Arts and Science, Coimbatore.
            </p>
            <p>
              Beyond coding, I mentor junior developers, own releases end to end and manage
              app-store publishing across the companies I work with — taking features from design to
              live on both Android and iOS.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-20 mx-auto max-w-7xl px-6 py-16">
        <div className="glass-panel rounded-3xl border p-8 md:p-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Services
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
                What I can do for you.
              </h2>
            </div>
            <span className="hidden text-sm text-foreground/65 md:block">
              Android · iOS · End to end
            </span>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-foreground/10 bg-foreground/5 p-5 transition hover:border-accent/40"
              >
                <h3 className="font-display text-base font-bold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/50">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-20 mx-auto max-w-7xl px-6 py-16">
        <div className="glass-panel rounded-3xl border p-8 md:p-12">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            What I build with
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-foreground/65">{skill.level}</span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className={`anim-skill-shimmer absolute inset-y-0 left-0 w-1/3 rounded-full ${skill.barClass}`}
                  />
                  <div
                    className={`h-full rounded-full ${skill.barClass}`}
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-2.5">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border bg-foreground/5 px-3.5 py-1.5 text-xs text-foreground/70"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-20 mx-auto max-w-7xl px-6 pb-20 py-20">
        <div className="glass-panel relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 via-glow-magenta/5 to-glow-magenta/10 p-4 text-center sm:p-10 md:p-16">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
            Let's build something{" "}
            <span className="bg-gradient-to-r from-accent to-lime bg-clip-text text-transparent">
              fast.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-foreground/60">
            Have a mobile product in mind? I'm open to senior roles and select freelance
            collaborations.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:agowtham.work@gmail.com"
              className="max-w-full [overflow-wrap:anywhere] rounded-xl bg-accent px-3 sm:px-7 py-3.5 text-sm font-bold text-primary-foreground transition hover:bg-accent/80"
            >
              agowtham.work@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/gowtham-a-4233961a5"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl border bg-foreground/5 px-4 sm:px-7 py-3.5 text-sm font-semibold text-foreground/80 transition hover:bg-foreground/10"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/gowthamwork-hub"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl border bg-foreground/5 px-4 sm:px-7 py-3.5 text-sm font-semibold text-foreground/80 transition hover:bg-foreground/10"
            >
              GitHub
            </a>
            <a
              href="tel:+917812889643"
              className="inline-flex rounded-xl border bg-foreground/5 px-4 sm:px-7 py-3.5 text-sm font-semibold text-foreground/80 transition hover:bg-foreground/10"
            >
              +91 78128 89643
            </a>
            <div>
              <a
                href={resumeUrl}
                download
                className="inline-flex rounded-xl border bg-foreground/5 px-4 sm:px-7 py-3.5 text-sm font-semibold text-foreground/80 transition hover:bg-foreground/10"
              >
                Download resume ↓
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 pb-14 text-center text-xs text-foreground/60">
          © 2026 Gowtham A — Senior React Native Developer.
        </p>
      </section>
      <AskGowtham />
    </div>
  );
}

export default Portfolio;
