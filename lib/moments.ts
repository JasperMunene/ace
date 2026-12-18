export type Tone = "sky" | "sunny" | "blush" | "outline";

export type Moment = { slug: string; label: string; tone: Tone; cardTone: Tone };

export const moments: Moment[] = [
  { slug: "mealtimes", label: "Mealtimes", tone: "sky", cardTone: "sky" },
  { slug: "bedtime", label: "Bedtime", tone: "outline", cardTone: "sky" },
  { slug: "messy-play", label: "Messy play", tone: "blush", cardTone: "blush" },
  { slug: "little-firsts", label: "Little firsts", tone: "sky", cardTone: "blush" },
  { slug: "outings", label: "Outings", tone: "outline", cardTone: "sky" },
  { slug: "rainy-days", label: "Rainy days", tone: "sky", cardTone: "sunny" },
];

export const getMoment = (slug: string) => moments.find((m) => m.slug === slug);

export type Art = "socks" | "puddle" | "rainbow" | "kid";
export const arts: Art[] = ["socks", "puddle", "rainbow", "kid"];
