/**
 * Services and portfolio content. Edit copy here; the pages read from it.
 */

export type Service = {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "websites",
    title: "Websites",
    summary:
      "Fast, well-built marketing sites and web apps that look the part and are easy to update. Designed around what you sell and who you sell it to.",
    deliverables: ["Design and development", "Next.js and headless CMS", "SEO and performance", "Hosting and care plans"],
  },
  {
    id: "software",
    title: "Software",
    summary:
      "Custom internal tools, dashboards and platforms that replace spreadsheets and stitched-together apps with one system your team actually wants to use.",
    deliverables: ["Admin panels and portals", "Databases and APIs", "Role-based access", "Integrations"],
  },
  {
    id: "ai-automation",
    title: "AI automation",
    summary:
      "Practical automation for repetitive work: lead research, document handling, support replies and reporting, with people kept in control of the output.",
    deliverables: ["Workflow automation", "LLM-powered assistants", "Data extraction", "CRM and email pipelines"],
  },
  {
    id: "products",
    title: "Products",
    summary:
      "Our own small products, built and shipped in-house. The same standards we apply to client work, tested in public.",
    deliverables: ["Browser apps", "On-device ML", "Rapid prototyping"],
  },
];

export type Project = {
  slug: string;
  client: string;
  /** Short name used on cards. */
  name: string;
  title: string;
  category: "Website" | "Software" | "Product";
  year: string;
  status?: "In progress" | "Live";
  summary: string;
  scope: string[];
  /** Background of the project tile. */
  tint: string;
  /** Text colour that reads on the tint. */
  tone: "light" | "dark";
  image: { src: string; alt: string };
  href?: string;
  /** Where the project's own page lives (defaults to /work/<slug>). */
  page?: string;
  /** Long-form content for the project page. */
  brief?: string;
  highlights?: { title: string; text: string }[];
  gallery?: { src: string; alt: string; mobile?: boolean }[];
  stack?: string[];
};

export const projects: Project[] = [
  {
    slug: "chembridge-lms",
    client: "Chembridge",
    name: "Chembridge LMS",
    title: "A learning management system for a chemistry academy",
    category: "Software",
    year: "2026",
    status: "Live",
    summary:
      "The platform Sir Faizan Saleem's academy runs on: live classes, recordings, notes, past papers, tests, fees and a portal for parents, in one system.",
    scope: ["Student, staff and parent portals", "Tests and past papers", "Zoom classes and attendance", "Fees and online payments"],
    tint: "#0b3a28",
    tone: "light",
    image: { src: "/work/lms/login.jpg", alt: "The Chembridge LMS sign-in screen: a molecule on deep green beside a Welcome back form" },
    href: "https://lms.chembridge.org",
    page: "/work/chembridge-lms",
  },
  {
    slug: "stealth-performance-co",
    client: "Stealth Performance Co",
    name: "Stealth Performance Co",
    title: "Website for an Orlando performance and tuning shop",
    category: "Website",
    year: "2026",
    status: "In progress",
    summary:
      "A full website for a tuning, repair, PPF and wrap shop: video-led hero, service packages, a build configurator, comparisons and online booking.",
    scope: ["Design and build", "Booking flow", "Packages and build pages", "Local SEO"],
    tint: "#111412",
    tone: "light",
    image: { src: "/work/stealth-performance.png", alt: "Stealth Performance Co homepage: a dark workshop full of performance cars with the headline Stealth by name, fast by nature" },
    href: "https://stealthperformanceco.com",
    brief:
      "Stealth Performance Co tunes, repairs, wraps and protects European, exotic and American cars in Orlando. They needed a site that feels as premium as the cars in the workshop, and that turns a visitor into a booked appointment without a phone call.",
    highlights: [
      { title: "Build configurator", text: "Pick a make, model, year and variant, choose a stage, and see what the package includes and costs as you go. The link in the address bar saves the build." },
      { title: "Pages for every car", text: "Tuning pages generated per make, model, generation and variant, so the shop shows up for the exact car someone is searching for." },
      { title: "Online booking", text: "A booking flow that collects the car, the service and a time, and lands in the shop's lead inbox instead of a voicemail." },
      { title: "Their own admin", text: "Leads, blog posts, FAQs and the car catalogue are all editable by the team, without a developer." },
    ],
    gallery: [
      { src: "/work/stealth/build.jpg", alt: "The Stealth build configurator: Spec it before you book" },
      { src: "/work/stealth/services.jpg", alt: "Stealth services page: Tuned, serviced and protected" },
      { src: "/work/stealth/mobile.jpg", alt: "Stealth homepage on a phone", mobile: true },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
  },
  {
    slug: "chembridge-website",
    client: "Chembridge",
    name: "Chembridge.org",
    title: "Website for a chemistry academy",
    category: "Website",
    year: "2026",
    status: "Live",
    summary:
      "The public face of Chembridge: course pages, resources, a forum and a blog, with an interactive periodic-table hero and a direct path into the LMS.",
    scope: ["Brand and design system", "Course and resource pages", "Interactive 3D hero", "LMS integration"],
    tint: "#e8c547",
    tone: "dark",
    image: { src: "/work/chembridge.png", alt: "Chembridge homepage: Chemistry you can see, with a sphere of periodic table elements" },
    href: "https://chembridge.org",
    brief:
      "Chembridge is Sir Faizan Saleem's O Level, IGCSE, AS and A2 chemistry academy. The website is where students and parents meet it first, so it had to explain the courses clearly, feel unmistakably like chemistry, and hand enrolled students straight to the LMS.",
    highlights: [
      { title: "Chemistry you can see", text: "A 3D sphere of periodic-table elements in the hero, built in Three.js and tuned to stay smooth on mid-range phones." },
      { title: "Courses by level", text: "Students pick O Level / IGCSE, AS or A2 and see the right courses, timings and fees for their level." },
      { title: "A community", text: "A forum where students ask questions and learn from each other and from teachers, plus a blog and free resources." },
      { title: "One brand, two products", text: "A design system shared with the LMS, so moving from the website into a class feels like the same place." },
    ],
    gallery: [
      { src: "/work/chembridge-site/courses.jpg", alt: "Chembridge courses page: Find your chemistry" },
      { src: "/work/chembridge-site/forum.jpg", alt: "Chembridge forum: Chembridge community" },
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "Supabase", "Vercel"],
  },
  {
    slug: "cursed-hamster",
    client: "AJ Toolbox",
    name: "Cursed Hamster",
    title: "Cursed Hamster",
    category: "Product",
    year: "2026",
    status: "Live",
    summary:
      "Our own product: a webcam toy that reads your hand gestures and answers with a hamster meme in real time. Hand tracking runs entirely in the browser.",
    scope: ["Product design", "On-device ML", "Real-time video"],
    tint: "#ff7ab8",
    tone: "dark",
    image: { src: "/thumbnails/cursed-hamster.webp", alt: "Cursed Hamster: hamster meme pictures on a pink background" },
    href: "/cursed-hamster",
    brief:
      "A small, silly product we built to push on-device machine learning in the browser. Show the camera a gesture and a matching hamster meme answers instantly. Nothing is uploaded: the video never leaves your device.",
    highlights: [
      { title: "On-device hand tracking", text: "Gesture recognition runs locally in the browser, in real time, with no server and no upload." },
      { title: "Twenty hamsters", text: "Each gesture maps to its own hamster, with instant feedback so it feels like the hamster is copying you." },
      { title: "Free, no sign-up", text: "Open the page, allow the camera, play. Built to be shared." },
    ],
    stack: ["Next.js", "TypeScript", "On-device ML", "Vercel"],
  },
];

export const projectPage = (p: Project) => p.page ?? `/work/${p.slug}`;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const process = [
  { title: "Discover", text: "A short call to understand the business, the goal and the constraints. You get a written scope and a fixed quote." },
  { title: "Design", text: "Structure and visuals agreed before code. You see real screens, not mood boards." },
  { title: "Build", text: "Weekly progress on a live preview link. Changes are cheap here, so we make them here." },
  { title: "Launch and support", text: "Deployment, handover and training, then ongoing care if you want it." },
];
