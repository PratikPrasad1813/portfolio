/* ------------------------------------------------------------------
   Everything you read on the site lives in this one file.
   Change the text, save, refresh. No build step.
------------------------------------------------------------------- */
const film = id => `https://www.youtube.com/watch?v=${id}`;
const CHANNEL = "https://www.youtube.com/@PratikPrasadOfficial";
const GITHUB = "https://github.com/PratikPrasad1813";
const ARTSTATION = "https://www.artstation.com/vura3dofficial";
const FOLIO = "https://folio-management-studio.vercel.app";
const CHRONICLE = "https://chronicle-of-bharat.vercel.app";

window.PORTFOLIO = {
  name: "Pratik",                                    // the giant word in the hero
  fullName: "Pratik Prasad",                         // used in the browser tab title
  role: "Student developer, 3D artist",
  docTitle: "Pratik Prasad — student developer and 3D artist",
  startAltitude: 3800,                               // metres shown on the altimeter at the top of the page

  about: {
    label: "About me",
    headline: ["Class 10 by day.", "builder by night."],
    body:
      "I'm Pratik, a class 10 student who builds software and 3D worlds between school and homework. " +
      "I made Folio, a workspace for projects, tasks and ideas, and Chronicle of Bharat, an interactive study of Indian history. " +
      "I also light and render short films in Unreal Engine and Blender as Vura3D. " +
      "Everything goes up in public, the ones that land and the ones that don't.",
    cta: "See what I've made",
  },

  work: {
    title: "Selected work.",
    blurb: "Two apps and two films. Each card opens the thing itself.",
    // image: a 4:3 picture in assets/work/. Any shape works, it is cropped to 4:3.
    // youtube: "VIDEO_ID" does the link and the still for you - one line per film.
    // Neither one? Set cover to "dashboard", "terminal", "notes" or "reel" for a
    // drawn placeholder.
    projects: [
      { title: "Folio", kind: "Web app, Next.js 16", note: "live, open source", href: FOLIO,
        text: "A calm home for projects, tasks and ideas, with an AI that runs on your own key.",
        image: "assets/work/folio.jpg", accent: "#a89ae9" },
      { title: "Chronicle of Bharat", kind: "Web app, HTML/CSS/JS", note: "live, interactive", href: CHRONICLE,
        text: "A history of India in four currents — Ancient, Medieval, Colonial and Post-Independence — with a timeline, atlas and quiz.",
        image: "assets/work/chronicle-of-bharat.jpg", accent: "#c45a28" },
      { title: "Nobody Waited", kind: "Unreal Engine 5.4 film", note: "short film", href: film("bTWD_XyEKlA"),
        text: "A grey afternoon, an empty porch, and someone walking up to it.",
        image: "assets/work/nobody-waited.jpg", accent: "#93a9c7" },
      { title: "Legacy", kind: "Unreal Engine and Blender", note: "short film", href: film("vSqPs3Lv7ns"),
        text: "Finishing the unfinished, in one golden-hour shot.",
        image: "assets/work/legacy.jpg", accent: "#f3a850" },
    ],
  },

  experience: {
    label: "How I got here",
    title: "The journey.",
    items: [
      {
        when: "2026 – Present",
        title: "Chronicle of Bharat",
        org: "Solo developer",
        summary: "An interactive history of India across four chronicles — Ancient, Medieval, Colonial and Post-Independence — plus a Rajasthan deep study, 13 thematic modules, cross-era timeline, atlas, flashcards, revision notes and a timed quiz.",
        stack: ["HTML", "CSS", "JavaScript", "Vercel"],
      },
      {
        when: "2026 – Present",
        title: "Folio, built and shipped",
        org: "Solo developer",
        summary: "A full workspace app: projects, tasks, an idea board, encrypted two-way Google Calendar sync and a bring-your-own-key AI. Live, and the source is public.",
        stack: ["Next.js 16", "PostgreSQL", "Drizzle ORM", "TypeScript"],
      },
      {
        when: "2026 – Present",
        title: "Vura3D on YouTube",
        org: "Cinematic shorts",
        summary: "Short films written, lit and rendered in Unreal Engine and Blender, then posted along with the process behind them.",
        stack: ["Unreal Engine 5.4", "Blender", "DaVinci Resolve"],
      },
      {
        when: "2026 – Present",
        title: "Building in public",
        org: "GitHub and ArtStation",
        summary: "Repos, renders and half-finished experiments go up as they happen. The messy versions included.",
        stack: ["Git", "Python", "ArtStation"],
      },
      {
        when: "2026 – 2027",
        title: "Class 10",
        org: "School, India",
        summary: "Homework first, the fun stuff after. Most of what I know about code and 3D came from the hours after the last bell.",
        stack: ["Maths", "Science", "Python"],
      },
    ],
  },

  contact: {
    label: "Get in touch",
    headline: ["Let's build", "something unreal"],
    // Add an email and the big link becomes your address, with a copy button.
    // While it's empty, the big link is the one below.
    email: "",
    primary: { label: "Message me on YouTube", href: CHANNEL },
    links: [
      { label: "YouTube", href: CHANNEL },
      { label: "GitHub", href: GITHUB },
      { label: "ArtStation", href: ARTSTATION },
      { label: "Folio", href: FOLIO },
      { label: "Chronicle of Bharat", href: CHRONICLE },
    ],
  },

  // Make the character look like you.
  character: {
    skin: "#db9f74",
    eyes: "#f7a93b",
    hair: "#15171c",
    hoodie: "#7c6cf5",
    hoodieShade: "#6250d6",
    pants: "#242a3a",
    shoes: "#f6f3ee",
    cream: "#fff6e2",
  },
};
