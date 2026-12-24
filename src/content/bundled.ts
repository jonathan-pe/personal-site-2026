import type { Job, Project } from "./types";

// Shown until the same content is published in Sanity, and when
// CONTENT_SOURCE=bundled. Edit content in the Studio, not here.

export const bundledJobs: Job[] = [
  {
    slug: "epic-games",
    company: "Epic Games",
    role: "Senior Web Engineer",
    startDate: "2025-09-01",
    endDate: null,
    frontendShare: 60,
    summary: null,
    highlights: [
      "Leading React development for the Self Publishing Tool",
      "Built a Node.js service that connects to internal APIs",
      "Reusable UI components used across several internal tools",
      "Unit and end-to-end tests with Jest"
    ],
    challenges: [],
    learnings: [],
    tech: [
      "React",
      "TypeScript",
      "Jest",
      "Node.js",
      "HTML",
      "CSS",
      "styled-components",
      "AI"
    ],
    seo: null
  },
  {
    slug: "meta",
    company: "Meta",
    role: "Senior Frontend Software Engineer",
    startDate: "2024-07-01",
    endDate: "2025-09-01",
    frontendShare: 95,
    summary: null,
    highlights: [
      "Led React development for Infrastructure and Data Center tools",
      "Drove a scalable data visualization dashboard with TPMs and backend teams",
      "Reusable UI components adopted by three internal tools",
      "Helped onboard and mentor teammates, including backend-heavy ones",
      "End-to-end tests with Jest"
    ],
    challenges: [],
    learnings: [],
    tech: [
      "React",
      "TypeScript",
      "Jest",
      "GraphQL",
      "HTML",
      "CSS"
    ],
    seo: null
  },
  {
    slug: "apple",
    company: "Apple",
    role: "Senior Frontend Software Engineer",
    startDate: "2023-02-01",
    endDate: "2024-02-01",
    frontendShare: 90,
    summary: "I led React development for internal machine learning tools, where the hard part was showing huge logs without slowing down.",
    highlights: [
      "Built log views for 100K+ lines, cutting render time from seconds to milliseconds",
      "Made interactive charts for ML logs and system outputs",
      "Designed GraphQL APIs with Hasura and REST services with Node.js",
      "Created a UI component library that reduced duplicate work"
    ],
    challenges: [
      "Keeping filtering and rendering fast on very large datasets",
      "Improving the experience within strict security and compliance rules",
      "Adding features at scale without piling up tech debt"
    ],
    learnings: [],
    tech: [
      "React",
      "JavaScript",
      "GraphQL",
      "Hasura",
      "Node.js",
      "LESS/SCSS",
      "ant-design",
      "HTML",
      "CSS"
    ],
    seo: null
  },
  {
    slug: "reputation",
    company: "Reputation",
    role: "Frontend Software Engineer",
    startDate: "2021-11-01",
    endDate: "2022-10-01",
    frontendShare: 100,
    summary: null,
    highlights: [
      "Led React development of new Social platform features",
      "Integrated TikTok, Twitter, Google, Meta and LinkedIn APIs",
      "Refactored the front-end foundations to speed up development"
    ],
    challenges: [],
    learnings: [],
    tech: [
      "React",
      "Angular",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    seo: null
  },
  {
    slug: "dolby-io",
    company: "Dolby.io",
    role: "Full Stack Software Engineer",
    startDate: "2020-08-01",
    endDate: "2021-10-01",
    frontendShare: 75,
    summary: null,
    highlights: [
      "New product pages in React, Redux and styled-components",
      "Made existing pages responsive",
      "Node.js microservice for third-party integrations"
    ],
    challenges: [],
    learnings: [],
    tech: [
      "React",
      "Redux",
      "styled-components",
      "Node.js",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    seo: null
  },
  {
    slug: "stratim",
    company: "STRATIM",
    role: "Full Stack Software Engineer",
    startDate: "2019-01-01",
    endDate: "2020-03-01",
    frontendShare: 40,
    summary: null,
    highlights: [
      "iOS features that almost doubled the user base",
      "Led the move from Vue.js and native iOS to React and React Native",
      "Automated iOS releases with fastlane",
      "Java backend services and REST endpoints for the mobile app"
    ],
    challenges: [],
    learnings: [],
    tech: [
      "Java",
      "Swift",
      "React",
      "React Native",
      "Vue.js",
      "iOS",
      "HTML",
      "CSS"
    ],
    seo: null
  },
  {
    slug: "gliffy",
    company: "Gliffy",
    role: "Full Stack Software Engineer",
    startDate: "2017-07-01",
    endDate: "2019-01-01",
    frontendShare: 50,
    summary: null,
    highlights: [
      "Node.js microservices and Ember.js interfaces",
      "New web app pages built with UX and design",
      "Better scalability through a suite of microservices"
    ],
    challenges: [],
    learnings: [],
    tech: [
      "Ember.js",
      "JavaScript",
      "Node.js",
      "LESS/SCSS",
      "HTML",
      "CSS"
    ],
    seo: null
  }
];

export const bundledProjects: Project[] = [
  {
    slug: "pulse",
    title: "Pulse",
    summary: "Pick game outcomes on real sportsbook odds, earn points and build streaks. No real money, no gambling.",
    status: "in-development",
    liveUrl: "https://playpulse.co",
    repositories: [
      {
        name: "Pulse",
        url: "https://github.com/jonathan-pe/pulse"
      }
    ],
    images: [],
    features: [
      "Integrated real-time sportsbook odds API",
      "Developed secure user authentication system",
      "Shipped responsive Next.js + TypeScript UI",
      "Built type-safe GraphQL API with Prisma",
      "Structured relational data in PostgreSQL"
    ],
    challenges: [
      "Designing fair yet engaging game mechanics",
      "Navigating legal compliance in game design",
      "Implementing scalable, secure authentication",
      "Architecting for easy future feature expansion"
    ],
    learnings: [
      "Structured game logic improves long-term scalability",
      "Effective caching strategies are critical for live data",
      "Well-designed incentives drive consistent engagement",
      "Authentication systems require robust configuration",
      "PostgreSQL + Prisma enables clean, maintainable schemas",
      "Code-first GraphQL accelerates iteration and refactoring"
    ],
    tech: [
      "React",
      "Vite",
      "TypeScript",
      "TanStack Router",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Zustand",
      "Tailwind CSS",
      "shadcn",
      "Zod",
      "Clerk"
    ],
    seo: null
  },
  {
    slug: "5-oclock-somewhere",
    title: "It's 5 O'Clock Somewhere",
    summary: "Finds where it's 5:00pm right now and suggests a local drink.",
    status: "live",
    liveUrl: "https://www.5oclock.club",
    repositories: [
      {
        name: "It's 5 O'Clock Somewhere",
        url: "https://github.com/jonathan-pe/5oclocksomewhere"
      }
    ],
    images: [],
    features: [
      "Real-time timezone calculations",
      "Location-based beverage suggestions",
      "Interactive world map interface"
    ],
    challenges: [
      "Handling complex timezone logic",
      "Creating intuitive user interface",
      "Integrating location APIs"
    ],
    learnings: [
      "UI/UX design principles",
      "Working with date/time libraries",
      "API integration patterns"
    ],
    tech: [
      "React",
      "Vite",
      "shadcn",
      "TypeScript",
      "Tailwind CSS"
    ],
    seo: null
  },
  {
    slug: "kinshipr",
    title: "kinshipr",
    summary: "Plan events with friends and relive them through shared photos.",
    status: "in-development",
    liveUrl: null,
    repositories: [
      {
        name: "kinshipr Web App",
        url: "https://github.com/jonathan-pe/kinshipr"
      },
      {
        name: "kinshipr Mobile App",
        url: "https://github.com/jonathan-pe/kinshipr-mobile"
      }
    ],
    images: [],
    features: [
      "User authentication and profiles",
      "Friend network management",
      "Event creation and details",
      "RSVP tracking",
      "Secure data storage",
      "Type-safe API validation"
    ],
    challenges: [
      "Balancing rapid iteration speed with long-term maintainability",
      "Designing a scalable backend architecture while keeping the MVP lightweight",
      "Implementing authentication flows that work seamlessly across web and planned mobile platforms",
      "Structuring MongoDB schemas to support both current features and future expansions",
      "Managing complex state synchronization between client UI and backend API responses"
    ],
    learnings: [
      "Refined skills in designing flexible, future-proof data models",
      "Gained deeper expertise in architecting scalable Node.js and MongoDB backends",
      "Learned how to integrate Clerk authentication into a custom backend for more control",
      "Improved proficiency in state management patterns for multi-platform applications",
      "Adopted a development mindset that balances speed with clean, maintainable code"
    ],
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Router",
      "Zustand",
      "Tailwind CSS",
      "React Native",
      "shadcn",
      "Node.js",
      "Express",
      "MongoDB",
      "Zod",
      "Clerk"
    ],
    seo: null
  },
  {
    slug: "personal-site-2025",
    title: "Personal Website",
    summary: "My 2025 site. Built to practice, learn and show the work.",
    status: "live",
    liveUrl: "https://jonathanpe.com",
    repositories: [
      {
        name: "Personal Site 2025",
        url: "https://github.com/jonathan-pe/personal-site-2025"
      }
    ],
    images: [],
    features: [
      "AI-powered chatbot for interactive portfolio exploration",
      "Responsive design with dark/light mode",
      "Smooth animations with Framer Motion",
      "Type-safe routing with TanStack Router",
      "Modern component system with shadcn and Tailwind CSS",
      "Built with AI to enhance development efficiency"
    ],
    challenges: [
      "Integrating AI-powered features on the frontend",
      "Creating a flexible component system",
      "Implementing performant animations",
      "Optimizing for both desktop and mobile"
    ],
    learnings: [
      "Animation techniques",
      "Advanced TypeScript patterns",
      "Modern React development practices",
      "Design system implementation"
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "shadcn",
      "Vercel AI SDK"
    ],
    seo: null
  }
];
