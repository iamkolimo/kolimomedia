// Everything the site shows of the work: the reel, stills pulled from it, and
// the selected projects. Colours are matched by eye to the shot they sit with,
// and kept light enough that ink text on top always passes contrast.

export const REEL_PLAYBACK_ID =
  "00QItCw01SzTNB9SIDfJB3A4RihSIg6mgrN5W5ZdbvS5Q";

export const MARIGOLD = "#ffb021";

// Ground colour for the shot starting at `t` seconds. If the reel is re-cut,
// re-time these.
export const REEL_CUES = [
  { t: 0, color: MARIGOLD },
  { t: 4.1, color: "#ff7d66" }, // club, red light
  { t: 6.9, color: "#94cc86" }, // cyclist under trees
  { t: 8.1, color: "#ffb0c4" }, // friends, pink hoodie
  { t: 11.2, color: "#a8caeb" }, // tuxedo and library
  { t: 13.8, color: "#e8c27a" }, // sofa, lamplight
  { t: 18.1, color: "#5cc6b2" }, // podium
  { t: 20.1, color: "#f0935e" }, // village, clay
  { t: 22.1, color: "#ff8a2b" }, // orange bottle
  { t: 24.1, color: "#7cbdf0" }, // conference hall
  { t: 26.1, color: "#6fcdbb" }, // classroom
  { t: 28.1, color: "#c6a0ff" }, // violet event light
  { t: 29.7, color: "#b9df45" }, // stage
  { t: 31.6, color: MARIGOLD }, // end card
] as const;

export function groundAt(time: number): string {
  let color: string = REEL_CUES[0].color;
  for (const cue of REEL_CUES) {
    if (time < cue.t) break;
    color = cue.color;
  }
  return color;
}

export type Still = { src: string; alt: string };

export const stills = {
  pour: { src: "/reel/pour.jpg", alt: "Iced coffee splashing out of a glass on a wooden table." },
  cyclist: { src: "/reel/cyclist.jpg", alt: "A young rider cycling down a tree-lined road." },
  friends: { src: "/reel/friends.jpg", alt: "A group of friends laughing into the camera." },
  tuxedo: { src: "/reel/tuxedo.jpg", alt: "A man in a tuxedo raising a glass at a bar." },
  student: { src: "/reel/student.jpg", alt: "A student in uniform using a phone at a library desk." },
  couple: { src: "/reel/couple.jpg", alt: "A couple embracing on a sofa in lamplight." },
  podium: { src: "/reel/podium.jpg", alt: "A speaker at the podium during the RenewHER event." },
  village: { src: "/reel/village.jpg", alt: "Thatched homes among trees, seen from the air." },
  portrait: { src: "/reel/portrait.jpg", alt: "Portrait of a woman with blonde braids in a burnt orange dress." },
  bottle: { src: "/reel/bottle.jpg", alt: "Hands twisting open a bottle of Fanta." },
  classroom: { src: "/reel/classroom.jpg", alt: "A schoolboy looking up from his desk in class." },
  guest: { src: "/reel/guest.jpg", alt: "A laughing guest filming on her phone in violet light." },
  stage: { src: "/reel/stage.jpg", alt: "A performer on stage in green light above a crowd of phones." },
} satisfies Record<string, Still>;

export const serviceVisuals: Record<string, { still: Still; color: string }> = {
  production: { still: stills.pour, color: MARIGOLD },
  "digital-marketing": { still: stills.guest, color: "#c6a0ff" },
  "creative-direction": { still: stills.portrait, color: "#f0935e" },
  "web-app-solutions": { still: stills.student, color: "#a8caeb" },
};

export type Project = {
  title: string;
  kind: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const projects = {
  truckCentre: {
    title: "Moniepoint",
    kind: "Brand film",
    src: "/portfolio/photo-01.jpg",
    alt: "Founder mapping truck-centre logistics on a whiteboard, from a Moniepoint brand film.",
    width: 3840,
    height: 2160,
  },
  chefStone: {
    title: "Moniepoint at Chef Stone",
    kind: "Brand film",
    src: "/portfolio/photo-02.jpg",
    alt: "Restaurateur watching the open kitchen at Chef Stone, from a Moniepoint brand film.",
    width: 3840,
    height: 2160,
  },
  devfest: {
    title: "DevFest Lagos",
    kind: "Event coverage",
    src: "/portfolio/photo-03.jpg",
    alt: "Keynote on stage at DevFest Lagos in front of a full hall.",
    width: 3840,
    height: 2160,
  },
  lagos: {
    title: "Lagos from the air",
    kind: "Aerial",
    src: "/portfolio/photo-04.jpg",
    alt: "Aerial view of the Lagos waterfront and skyline.",
    width: 3840,
    height: 2160,
  },
  marksCocktail: {
    title: "Marks at the Park",
    kind: "Hospitality campaign",
    src: "/portfolio/photo-05.jpg",
    alt: "Signature cocktail on a dark table at Marks at the Park.",
    width: 2000,
    height: 3000,
  },
  marksToast: {
    title: "Marks at the Park",
    kind: "Hospitality campaign",
    src: "/portfolio/photo-06.jpg",
    alt: "Guests toasting over dinner at Marks at the Park.",
    width: 2000,
    height: 3000,
  },
} satisfies Record<string, Project>;
