export type Mood = {
  key: string;
  label: string;
  card: string; // tailwind bg class used for sticky-note tint
};

export const DEFAULT_CARD = "bg-[#e4ecd8]"; // default green when no mood is set

export const MOODS: Mood[] = [
  { key: "happy", label: "Happy", card: "bg-[#fbeec2]" },
  { key: "sad", label: "Sad", card: "bg-[#dcebf5]" },
  { key: "angry", label: "Angry", card: "bg-[#f3cfc4]" },
  { key: "tired", label: "Tired", card: "bg-[#e4e2dd]" },
  { key: "anxious", label: "Anxious", card: "bg-[#f8e0c8]" },
  { key: "excited", label: "Excited", card: "bg-[#e8e3f0]" },
];

export const moodCard = (key: string | null | undefined) =>
  MOODS.find((m) => m.key === key)?.card;

export const moodLabel = (key: string | null | undefined) =>
  MOODS.find((m) => m.key === key)?.label;
