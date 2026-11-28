/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — this is the only file you need to touch to update
 *  the site. Change text, add workshops, testimonials, links…
 *  Save, commit, push → Vercel redeploys automatically.
 *
 *  Tips
 *  • Leave a field as "" (empty) to hide it on the site.
 *  • Items in lists show in the order you write them.
 *  • Images go in /public/images and are referenced as "/images/…".
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Badrinarayanan Srinivasan",
  shortName: "Badri",
  monogram: "BN",
  location: "Bangalore, Karnataka, India",

  // Small line above the big headline
  eyebrow: ["AI Engineer", "Public Speaker", "Content Creator"],

  // The big headline in the hero (each string is one line)
  headline: ["AI Engineer &", "Public Speaker"],

  // Typed out in the terminal-style line under the headline
  terminalLines: [
    "teach --ai workshops --for universities",
    "speak --at toastmasters-international",
    "create --content linkedin instagram",
    "launch --podcast youtube --soon",
  ],

  // Handwritten note next to the photo
  handNote: "the human behind the AI",

  headshot: "/images/headshot.webp",
  headshotMono: "/images/headshot-bw.webp",

  // ── THE SELLING POINT ─────────────────────────────────────
  whoIAm: {
    title: "Who I am",
    paragraphs: [
      "I'm Badrinarayanan Srinivasan, an AI engineer based in Bangalore who loves making complex AI feel simple, practical and exciting.",
      "I build with AI by day, and I'm just as passionate about explaining it: on stage as a public speaker at Toastmasters International, in university classrooms through hands-on workshops, and online as a content creator on LinkedIn and Instagram.",
    ],
  },

  whatImDoing: {
    title: "What I'm doing now",
    items: [
      {
        icon: "cpu",
        title: "Building as an AI Engineer",
        text: "Designing and shipping AI-powered systems, and staying hands-on with the latest models and tooling.",
      },
      {
        icon: "school",
        title: "Running AI workshops for universities",
        text: "Hands-on sessions that take students from curiosity to building. Most recently at Kristu Jayanti College, Bangalore, with great feedback from students.",
      },
      {
        icon: "mic",
        title: "Public speaking at Toastmasters",
        text: "Sharpening how ideas land with an audience, one speech at a time, at Toastmasters International.",
      },
      {
        icon: "pen",
        title: "Creating content on LinkedIn & Instagram",
        text: "Breaking down AI concepts, tools and trends into posts anyone can learn from.",
      },
      {
        icon: "podcast",
        title: "Stepping up to YouTube as a podcaster",
        text: "A podcast on AI and the people building with it, coming soon to my YouTube channel.",
        badge: "Coming soon",
      },
    ],
  },

  // ── WORKSHOPS ─────────────────────────────────────────────
  workshops: {
    intro:
      "I run practical, hands-on AI workshops for universities and colleges, designed to take students from curiosity to actually building with AI.",
    // Workshop topics shown as chips. Edit to match what you actually teach.
    topics: [
      "Generative AI & LLM fundamentals",
      "Prompt engineering that actually works",
      "Building AI agents & apps",
      "Careers in AI engineering",
    ],
    past: [
      {
        name: "Kristu Jayanti College",
        place: "Bangalore",
        date: "2026", // e.g. "Nov 2026"
        summary: "AI workshop for students. Received great feedback from the students.",
        image: "", // e.g. "/images/kristu-jayanti.jpg"
      },
    ],
  },

  // Student / organiser feedback. Add real quotes here — leave the list
  // empty ([]) to hide the section.
  testimonials: [
    // {
    //   quote: "The workshop made AI finally click for me!",
    //   name: "Student name",
    //   role: "B.Sc Computer Science, Kristu Jayanti College",
    // },
  ] as { quote: string; name: string; role: string }[],

  // ── EDUCATION ─────────────────────────────────────────────
  // Newest first. Add more entries in the same shape.
  education: [
    {
      degree: "Master's in Artificial Intelligence & Machine Learning",
      school: "Christ University, Bangalore",
      years: "2023 – 2025",
      note: "",
    },
  ],

  // ── CONTACT & SOCIALS ─────────────────────────────────────
  contact: {
    email: "badrisrp3836@gmail.com",
    ctaTitle: "Let's bring AI to your campus",
    ctaText:
      "Want an AI workshop, a talk, or a podcast guest? Drop me an email and I'll get back to you.",
  },

  socials: {
    linkedin: "https://www.linkedin.com/in/badrinarayanan-srinivasan-43629522a/",
    youtube: "https://www.youtube.com/@badrinarayanans355",
    instagram: "", // TODO: e.g. "https://www.instagram.com/yourhandle"
    github: "",
    x: "",
  },

  seo: {
    title: "Badrinarayanan Srinivasan · AI Engineer & Public Speaker",
    description:
      "AI engineer, public speaker at Toastmasters International, content creator and university AI workshop host based in Bangalore.",
    // Your live site address (used for link previews on LinkedIn, WhatsApp, X…)
    siteUrl: "https://badrinarayanan17.github.io/personal-portfolio",
  },
};

export type Profile = typeof profile;
