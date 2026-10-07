// All invitation content lives here. Edit freely — no text is hard-coded in components.
import moment1 from "@/assets/moment-1.jpg";
import moment2 from "@/assets/moment-2.jpg";
import moment3 from "@/assets/moment-3.jpg";

export type WeddingEvent = {
  id: string;
  title: string;
  start: string; // ISO with offset, e.g. 2026-12-18T17:00:00+05:30
  end: string;
  venue: string;
  address: string;
  mapsUrl: string;
  note?: string;
};

export const wedding = {
  timezone: "Asia/Kolkata",
  tagline: "We invite you to our wedding",
  monogram: { bride: "A", groom: "R" },
  splash: { prompt: "Tap to open the invitation", subtitle: "A celebration of love" },
  bride: {
    name: "Aaliya",
    fullName: "Aaliya Rahman",
    parentsLabel: "Daughter of",
    parents: "Mr. Imran Rahman & Mrs. Sana Rahman",
    portrait: "" as string, // e.g. "/assets/bride.webp"
  },
  groom: {
    name: "Rehan",
    fullName: "Rehan Siddiqui",
    parentsLabel: "Son of",
    parents: "Mr. Faisal Siddiqui & Mrs. Nadia Siddiqui",
    portrait: "" as string,
  },
  mainDate: "2026-12-19T18:00:00+05:30",
  countdown: {
    before: "Celebration begins in",
    dayOf: "Today is the day",
    after: "Thank you for celebrating with us",
    units: ["Days", "Hours", "Minutes", "Seconds"],
  },
  sections: {
    families: { eyebrow: "With the blessings of", title: "Our Families" },
    events: { eyebrow: "Join us for", title: "The Celebrations" },
    gallery: { eyebrow: "A few frames", title: "Our Moments" },
    rsvp: { eyebrow: "Kindly respond", title: "RSVP", deadline: "Please reply by 30 November 2026" },
    contact: { eyebrow: "For any queries", title: "Get in Touch" },
  },
  events: [
    {
      id: "nikkah",
      title: "Nikkah",
      start: "2026-12-18T17:00:00+05:30",
      end: "2026-12-18T20:00:00+05:30",
      venue: "The Rose Pavilion",
      address: "12 Garden Road, Bandra West, Mumbai",
      mapsUrl: "https://maps.google.com/?q=Bandra+West+Mumbai",
      note: "Traditional attire",
    },
    {
      id: "wedding",
      title: "Wedding",
      start: "2026-12-19T18:00:00+05:30",
      end: "2026-12-19T23:00:00+05:30",
      venue: "Taj Lands End — Garden Lawn",
      address: "Bandstand, Bandra West, Mumbai",
      mapsUrl: "https://maps.google.com/?q=Taj+Lands+End+Mumbai",
      note: "Formal evening wear",
    },
    {
      id: "reception",
      title: "Reception",
      start: "2026-12-20T19:30:00+05:30",
      end: "2026-12-20T23:30:00+05:30",
      venue: "The Grand Ballroom",
      address: "Nariman Point, Mumbai",
      mapsUrl: "https://maps.google.com/?q=Nariman+Point+Mumbai",
    },
  ] as WeddingEvent[],
  gallery: [
    { src: moment1, alt: "The couple walking hand in hand through a garden at sunset" },
    { src: moment2, alt: "Candlelit reception table with blush peonies" },
    { src: moment3, alt: "Two gold rings resting on peony petals" },
  ],
  contacts: [
    { name: "Imran Rahman", role: "Bride's family", phone: "+919800000001" },
    { name: "Faisal Siddiqui", role: "Groom's family", phone: "+919800000002" },
  ],
  closing: {
    message: "Your presence is the greatest gift. We can't wait to celebrate with you.",
    signoff: "With love",
    share: "Share invitation",
  },
  features: { gallery: true, rsvp: true, music: true, video: false },
  media: {
    music: "/assets/music.mp3", // drop your track in /public/assets/music.mp3
    video: "/assets/hero.mp4",
    videoPoster: "",
  },
  dock: { events: "Events", contact: "Contact", save: "Save", location: "Location" },
  rsvpCopy: {
    name: "Your name",
    guests: "Number of guests",
    attending: "Will you attend?",
    yes: "Joyfully accept",
    no: "Regretfully decline",
    message: "A note for the couple (optional)",
    submit: "Send RSVP",
    success: "Thank you! Your response has been received.",
  },
  site: {
    title: "Aaliya & Rehan — Wedding Invitation",
    description: "You are warmly invited to celebrate the wedding of Aaliya & Rehan, 19 December 2026, Mumbai.",
  },
};

export type Wedding = typeof wedding;
