import type { Tone } from "./moments";

export type Photo = {
  src: string;
  alt: string;
  tone: Tone;
  tilt: number;
};

export const photos: Photo[] = [
  {
    src: "/images/giraffe-centre.jpeg",
    alt: "Ace pulling a face at the giraffe centre, wearing his palm-tree polo shirt",
    tone: "sky",
    tilt: -1.5,
  },
  {
    src: "/images/kitchen-grin.jpeg",
    alt: "Ace hiding a flour-covered grin behind his hand in the kitchen",
    tone: "sunny",
    tilt: 1.5,
  },
  {
    src: "/images/dad-and-me.jpeg",
    alt: "Uncle and Ace squishing cheeks for a selfie, peace sign up",
    tone: "blush",
    tilt: -1,
  },
  {
    src: "/images/cornfield-walk.jpeg",
    alt: "Ace in his black cap inspecting the cornfield, arms folded",
    tone: "sky",
    tilt: 2,
  },
  {
    src: "/images/forest-adventure.jpeg",
    alt: "Ace crouching on the forest trail mid-adventure, wellies on",
    tone: "sunny",
    tilt: -2,
  },
];
