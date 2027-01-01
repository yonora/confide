export type Reaction = {
  type: string;
  count: number;
};

export type Comment = {
  id: string;
  author: string | null;
  body: string;
  createdAt: string;
};

export type Note = {
  id: string;
  title: string;
  body: string; // HTML from the editor
  mood: string | null; // emoji picked in the editor
  coverImage: string | null; // optional header image
  author: string | null; // null = published anonymously
  published: boolean;
  archived: boolean;
  createdAt: string;
  commentsEnabled: boolean;
  bookmarked: boolean;
  reactions: Reaction[];
  comments: Comment[];
};

// Placeholder data — replace with real persistence later
const notes: Note[] = [
  {
    id: "1",
    title: "Why I write things down",
    mood: "🙂",
    body: "<p>Thoughts are cheap until they are written. This is a placeholder note body with <strong>formatting</strong> and a <a href='https://example.com'>link</a>.</p><p>Second paragraph, because real notes have more than one.</p>",
    coverImage: "https://picsum.photos/seed/note1/800/300",
    author: "DELL",
    published: true,
    archived: false,
    createdAt: "2026-12-28",
    commentsEnabled: true,
    bookmarked: true,
    reactions: [
      { type: "heart", count: 12 },
      { type: "hug", count: 3 },
    ],
    comments: [
      {
        id: "c1",
        author: null,
        body: "Needed this today.",
        createdAt: "2026-12-29",
      },
    ],
  },
  {
    id: "2",
    title: "Untitled worry at 3am",
    mood: "😢",
    body: "<p>Some things you only admit to a notes app.</p>",
    coverImage: null,
    author: null,
    published: true,
    archived: false,
    createdAt: "2026-12-30",
    commentsEnabled: false,
    bookmarked: false,
    reactions: [{ type: "heart", count: 7 }],
    comments: [],
  },
  {
    id: "3",
    title: "App ideas I will never build",
    mood: null,
    body: "<p>1. A notes app. Wait.</p><ul><li>private first</li><li>publish optionally</li></ul>",
    coverImage: null,
    author: "DELL",
    published: false,
    archived: true,
    createdAt: "2027-01-01",
    commentsEnabled: false,
    bookmarked: false,
    reactions: [],
    comments: [],
  },
];

export const getNotes = () => notes.filter((n) => !n.archived);
export const getArchivedNotes = () => notes.filter((n) => n.archived);
export const getPublishedNotes = () =>
  notes.filter((n) => n.published && !n.archived);
export const getNote = (id: string) => notes.find((n) => n.id === id);
export const getBookmarkedNotes = () =>
  notes.filter((n) => n.bookmarked && n.published && !n.archived);
