/**
 * GDG Club Events Data
 * --------------------
 * To add a new event, simply append an object to EVENTS_DATA following the schema below.
 * No UI or HTML changes are required.
 *
 * Schema:
 * - id: string (unique identifier)
 * - title: string
 * - poster: string (image URL or local path)
 * - dateTime: string (e.g. "Oct 24, 2026 • 5:00 PM – 7:30 PM")
 * - venue: string
 * - description: string (short summary)
 * - category: string (e.g. "Workshop", "Hackathon", "Tech Talk", "Study Jam")
 * - registrationUrl: string (URL for registration or recap)
 * - status: "Upcoming" | "Completed"
 */
const EVENTS_DATA = [
  {
    id: "cloud-study-jam-2026",
    title: "Cloud Study Jam: Mushroom Kingdom",
    poster: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    dateTime: "Jan 18, 2027 • 4:00 PM – 6:30 PM",
    venue: "Innovation Lab, Block B",
    description:
      "Power up your Google Cloud skills with hands-on labs covering Kubernetes, Cloud Run, and AI APIs. Earn skill badges and exclusive GDG swag!",
    category: "Study Jam",
    registrationUrl: "https://gdg.community.dev/",
    status: "Upcoming"
  },
  {
    id: "devfest-campus-hackathon",
    title: "DevFest Mini Hackathon: Warp Pipe",
    poster: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    dateTime: "Feb 07, 2027 • 9:00 AM – 6:00 PM",
    venue: "Main Auditorium, Central Hall",
    description:
      "Team up for an 8-hour build sprint using Gemini, Firebase, and Flutter. Ship a working prototype and pitch to industry mentors for prizes.",
    category: "Hackathon",
    registrationUrl: "https://gdg.community.dev/",
    status: "Upcoming"
  },
  {
    id: "flutter-ui-workshop",
    title: "Flutter Quest: Pixel-Perfect UI",
    poster: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    dateTime: "Feb 22, 2027 • 3:30 PM – 5:30 PM",
    venue: "Seminar Room 204",
    description:
      "Learn how to craft responsive, animated cross-platform apps in Flutter. We will build a retro arcade companion app from scratch.",
    category: "Workshop",
    registrationUrl: "https://gdg.community.dev/",
    status: "Upcoming"
  },
  {
    id: "gemini-ai-tech-talk",
    title: "Building AI Agents with Gemini",
    poster: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&w=900&q=80",
    dateTime: "Nov 14, 2026 • 5:00 PM – 6:30 PM",
    venue: "CS Seminar Hall",
    description:
      "An interactive tech talk exploring function calling, multimodal prompts, and real-world agent architectures powered by the Gemini API.",
    category: "Tech Talk",
    registrationUrl: "https://gdg.community.dev/",
    status: "Completed"
  },
  {
    id: "web-vitals-bootcamp",
    title: "Speedrun: Core Web Vitals",
    poster: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    dateTime: "Oct 05, 2026 • 2:00 PM – 4:30 PM",
    venue: "Online / YouTube Live",
    description:
      "Optimize LCP, INP, and CLS like a pro. We audited live student portfolios and shaved seconds off page load times.",
    category: "Workshop",
    registrationUrl: "https://gdg.community.dev/",
    status: "Completed"
  },
  {
    id: "git-github-kickoff",
    title: "Open Source 1-UP: Git & GitHub",
    poster: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    dateTime: "Sep 19, 2026 • 4:00 PM – 6:00 PM",
    venue: "Lab 101, Tech Wing",
    description:
      "Kickstarted the semester by mastering branches, pull requests, and merge conflicts—helping 120+ students make their first open-source PR.",
    category: "Study Jam",
    registrationUrl: "https://gdg.community.dev/",
    status: "Completed"
  }
];
