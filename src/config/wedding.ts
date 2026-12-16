// All invitation content lives here. Edit freely — no text is hard-coded in components.
// import moment1 from "@/assets/moment-1.jpg";
import moment1 from "@/assets/wedding-card.png";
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

export type WeddingPerson = {
  name: string;
  fullName: string;
  title?: string;
  parentsLabel: string;
  parents: string;
  address: string;
  grandparents: string;
  portrait: string;
};

export function personName(person: Pick<WeddingPerson, "name" | "title">) {
  return [person.title?.trim(), person.name].filter(Boolean).join(" ");
}

export const wedding = {
  timezone: "Asia/Kolkata",
  tagline: "Together with their families",
  invocation: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  invitation: "With great pleasure we invite you and your family to share in the happiness of our wedding ceremony of our beloved son",
  familyLabels: { groom: "The Groom", bride: "The Bride" },
  monogram: { groom: "F", bride: "F" },
  splash: { prompt: "Tap to open the invitation", subtitle: "A celebration of love" },
  bride: {
    name: "Femina",
    fullName: "Femina",
    title: "",
    parentsLabel: "Daughter of",
    parents: "Mr. Sakeer Hussain & Mrs. Khadeeja",
    address: "Thottasseri House, Muthuparamba, Kondotty",
    grandparents: "",
    portrait: "" as string, // e.g. "/assets/bride.webp"
  } satisfies WeddingPerson,
  groom: {
    name: "Fawaz",
    fullName: "Fawaz",
    title: "",
    parentsLabel: "Son of",
    parents: "Mr. Abdul Nasar K & Mrs. Safiya",
    address: "Areekkatt House, Chathrathodi, Parambil Peedika",
    grandparents: "Grand s/o Late Muhammed Kutty .K",
    portrait: "" as string,
  } satisfies WeddingPerson,
  mainDate: "2026-12-19T16:00:00+05:30",
  secondaryDate: "1448 Rajab —10",
  countdown: {
    before: "Celebration begins in",
    dayOf: "Today is the day",
    after: "Thank you for celebrating with us",
    units: ["Days", "Hours", "Minutes", "Seconds"],
  },
  sections: {
    families: { eyebrow: "With the blessings of", title: "Our Families" },
    events: { eyebrow: "Join us for", title: "Nikkah Ceremony" },
    gallery: { eyebrow: "A few frames", title: "Our Moments" },
    rsvp: { eyebrow: "Kindly respond", title: "RSVP", deadline: "" },
    contact: { eyebrow: "For any queries", title: "Get in Touch" },
  },
  events: [
    {
      id: "nikkah",
      title: "Nikkah Ceremony",
      start: "2026-12-19T16:00:00+05:30",
      end: "2026-12-19T21:00:00+05:30",
      venue: "Palace.ry Resorts",
      address: "Vazhakkad",
      // mapsUrl: "https://www.google.com/maps/search/?api=1&query=Palace.ry+Resorts+Vazhakkad",
      mapsUrl: "https://maps.app.goo.gl/gJUmJ8dxfAQ1oAQGA",
    },
  ] as WeddingEvent[],
  gallery: [
    { src: moment1, alt: "The couple walking hand in hand through a garden at sunset" },
    { src: moment2, alt: "Candlelit reception table with blush peonies" },
    { src: moment3, alt: "Two gold rings resting on peony petals" },
  ],
  contacts: [] as { name: string; role: string; phone: string }[],
  closing: {
    message: "Your gracious presence and prayers will be a blessing for the couple",
    signoff: "With love",
    names: "Areekkatt, Family & Friends",
    share: "Share invitation",
  },
  features: { gallery: false, rsvp: false, music: true, video: false },
  media: {
    music: "/audio/wedding-instrumental.mp3",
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
    title: "Fawaz & Femina — Wedding Invitation",
    description: "Celebrate the wedding of Fawaz & Femina on Saturday, 19 December 2026, from 4:00 pm to 9:00 pm at Palace.ry Resorts, Vazhakkad.",
    url: "https://fawazfemina.vercel.app/",
    shareImage: "/wedding-card.png",
  },
};

export type Wedding = typeof wedding;

export const coupleName = `${personName(wedding.groom)} & ${personName(wedding.bride)}`;
