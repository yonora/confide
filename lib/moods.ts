export type Mood = {
  key: string;
  label: string;
  card: string; // tailwind bg class used for sticky-note tint
};

export const MOODS: Mood[] = [
  { key: "happy", label: "Happy", card: "bg-[#fbeec2]" },
  { key: "sad", label: "Sad", card: "bg-[#dcebf5]" },
  { key: "angry", label: "Angry", card: "bg-[#f6ddd4]" },
  { key: "tired", label: "Tired", card: "bg-[#e8e3f0]" },
  { key: "overwhelmed", label: "Overwhelmed", card: "bg-[#f8e0c8]" },
  { key: "tender", label: "Tender", card: "bg-[#e4ecd8]" },
  { key: "bright", label: "Bright", card: "bg-[#fdf3c9]" },
];

export const moodCard = (key: string | null | undefined) =>
  MOODS.find((m) => m.key === key)?.card;

export const moodLabel = (key: string | null | undefined) =>
  MOODS.find((m) => m.key === key)?.label;
