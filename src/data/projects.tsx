import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
// Spline has no thesvg entry — keep the Three.js mark as its stand-in.
import { SiThreedotjs } from "react-icons/si";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  // Not in the thesvg registry — keep the existing custom logo.
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  // Not in the thesvg registry — keep the Three.js stand-in.
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  // React Native reuses the React mark.
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  // Not in the thesvg registry — keep the text marks.
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🎈</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  // React Flow ships under the xyflow brand.
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  // "Satori / sharp" — uses the sharp mark.
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  // Vercel AI SDK uses the Vercel mark.
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  // Not in the thesvg registry — keep the text marks.
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "fixit",
    category: "Full Stack",
    title: "FixIt — Full-Stack Home Maintenance Marketplace",
    src: "/assets/projects-screenshots/fixit/thumbnail.png",
    screenshots: ["cover.png", "customer.png", "handyman.png", "login.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.mongo,
      ],
    },
    live: "",
    github: "https://github.com/mohamed541999/FIX---it-Full-Stack",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl md:text-2xl text-center mb-6">
            FixIt — Full-Stack Home Maintenance Marketplace
          </TypographyP>
          <TypographyP className="font-mono mb-6">
            FixIt is a full-stack marketplace connecting customers with verified handymen through a complete service workflow. The platform includes role-based authentication, admin approval, service request management, notifications, reviews, dashboards, and image uploads.
          </TypographyP>

          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Authentication</TypographyH3>
          <p className="font-mono mb-2">
            JWT authentication with Customer, Handyman and Admin roles.
          </p>
          <SlideShow images={[`${BASE_PATH}/fixit/login.png`]} />

          <TypographyH3 className="my-4 mt-8">Service Workflow</TypographyH3>
          <p className="font-mono mb-2">
            Customers create requests. Handymen accept, start and complete jobs.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/fixit/customer.png`,
              `${BASE_PATH}/fixit/handyman.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Admin Dashboard</TypographyH3>
          <p className="font-mono mb-2">
            Manage users, categories and complaints.
          </p>
          <SlideShow images={[`${BASE_PATH}/fixit/cover.png`]} />

          <TypographyH3 className="my-4 mt-8">Reviews & Notifications</TypographyH3>
          <p className="font-mono mb-2">
            Ratings, reviews and notification system.
          </p>
          <SlideShow images={[`${BASE_PATH}/fixit/customer.png`]} />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <div className="flex flex-wrap gap-2 font-mono text-sm mt-3 mb-6">
            {[
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "Express",
              "MongoDB",
              "JWT",
              "React Query",
              "Zustand",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Full Stack",
    title: "Interactive 3D Portfolio Website",
    src: "/assets/projects-screenshots/portfolio/projects.png",
    screenshots: [
      "projects.png",
      "skills.png",
      "about.png",
      "contact.png"
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.gsap,
        PROJECT_SKILLS.motion,
      ],
      backend: [],
    },
    live: "",
    github: "https://github.com/mohamed541999/portofoli-3d",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl md:text-2xl text-center mb-6">
            Interactive 3D Portfolio Website
          </TypographyP>
          <TypographyP className="font-mono mb-6">
            Designed and developed a modern interactive 3D portfolio website to showcase my projects, technical skills, and professional experience. The website features smooth animations, responsive layouts, reusable components, and a modern user experience built with the latest frontend technologies.
          </TypographyP>

          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Interactive Home Experience</TypographyH3>
          <p className="font-mono mb-2">
            The landing page introduces visitors through an immersive hero section featuring modern animations, interactive UI elements, and smooth page transitions that create an engaging first impression.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/projects.png`]} />

          <TypographyH3 className="my-4 mt-8">Skills Showcase</TypographyH3>
          <p className="font-mono mb-2">
            The skills section presents technologies, frameworks, and tools using a clean responsive layout with animated cards, providing visitors with a quick overview of technical expertise.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/skills.png`]} />

          <TypographyH3 className="my-4 mt-8">About Me</TypographyH3>
          <p className="font-mono mb-2">
            The About section highlights my background, development journey, and passion for building scalable web applications while maintaining a clean and professional presentation.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/about.png`]} />

          <TypographyH3 className="my-4 mt-8">Contact & Communication</TypographyH3>
          <p className="font-mono mb-2">
            Visitors can easily get in touch using a responsive contact section integrated into the website, designed for simplicity and accessibility across all devices.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/contact.png`]} />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <div className="flex flex-wrap gap-2 font-mono text-sm mt-3 mb-6">
            {[
              "TypeScript",
              "Next.js",
              "React",
              "Tailwind CSS",
              "GSAP",
              "Motion"
            ].map((tech) => (
              <span
                key={tech}
                className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      );
    },
  },
];

export default projects;
