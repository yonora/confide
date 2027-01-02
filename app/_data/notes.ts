export type Reaction = {
  type: string;
  count: number;
};

export type Comment = {
  id: string;
  parentId: string | null; // replies point at their parent comment
  author: string | null;
  body: string;
  hearts: number;
  createdAt: string;
};

export type Note = {
  id: string;
  title: string;
  body: string; // HTML from the editor
  mood: string | null; // emoji picked in the editor
  coverImage: string | null; // optional header image
  author: string | null; // null = pinned anonymously
  userId: string; // owner ref — always set, even when anonymous
  pinned: boolean;
  archived: boolean;
  createdAt: string;
  commentsEnabled: boolean;
  hearted: boolean;
  reactions: Reaction[];
  comments: Comment[];
};

// Placeholder data — replace with real persistence later
// const notes: Note[] = [
//   {
//     id: "1",
//     userId: "DELL",
//     title: "Why I write things down",
//     mood: "happy",
//     body: "<p>Thoughts are cheap until they are written. This is a placeholder note body with <strong>formatting</strong> and a <a href='https://example.com'>link</a>.</p><p>Second paragraph, because real notes have more than one.</p>",
//     coverImage: "https://picsum.photos/seed/note1/800/300",
//     author: "DELL",
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-28",
//     commentsEnabled: true,
//     hearted: true,
//     reactions: [
//       { type: "heart", count: 12 },
//       { type: "hug", count: 3 },
//     ],
//     comments: [
//       {
//         id: "c1",
//         parentId: null,
//         author: null,
//         body: "Needed this today.",
//         hearts: 4,
//         createdAt: "2026-12-29",
//       },
//       {
//         id: "c1r1",
//         parentId: "c1",
//         author: "DELL",
//         body: "Same here, stranger.",
//         hearts: 1,
//         createdAt: "2026-12-29",
//       },
//     ],
//   },
//   {
//     id: "2",
//     userId: "DELL",
//     title: "Untitled worry at 3am",
//     mood: "sad",
//     body: "<p>Some things you only admit to a notes app.</p>",
//     coverImage: null,
//     author: null,
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-30",
//     commentsEnabled: false,
//     hearted: false,
//     reactions: [{ type: "heart", count: 7 }],
//     comments: [],
//   },
//   {
//     id: "3",
//     userId: "DELL",
//     title: "App ideas I will never build",
//     mood: null,
//     body: "<p>1. A notes app. Wait.</p><ul><li>private first</li><li>pin optionally</li></ul>",
//     coverImage: null,
//     author: "DELL",
//     pinned: false,
//     archived: true,
//     createdAt: "2027-01-01",
//     commentsEnabled: false,
//     hearted: false,
//     reactions: [],
//     comments: [],
//   },
//   {
//     id: "4",
//     userId: "u-2",
//     title: "Forty people did not need to know about your lunch",
//     body: "<p>Reply all was a mistake.</p>",
//     mood: "angry",
//     coverImage: null,
//     author: null,
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-27",
//     commentsEnabled: true,
//     hearted: false,
//     reactions: [{ type: "heart", count: 3 }],
//     comments: [{ id: "c2", parentId: null, author: "Anonymous", body: "It happens to everyone.", hearts: 2, createdAt: "2026-12-27" }],
//   },
//   {
//     id: "5",
//     userId: "u-3",
//     title: "I miss who I was before this year",
//     body: "<p>She had more energy and fewer opinions about ceiling fans.</p>",
//     mood: "sad",
//     coverImage: null,
//     author: null,
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-26",
//     commentsEnabled: false,
//     hearted: false,
//     reactions: [{ type: "heart", count: 18 }],
//     comments: [],
//   },
//   {
//     id: "6",
//     userId: "DELL",
//     title: "Stop scheduling meetings at 5 PM",
//     body: "<p>That's not a meeting, that's a hostage situation with an agenda.</p>",
//     mood: null,
//     coverImage: null,
//     author: "DELL",
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-25",
//     commentsEnabled: true,
//     hearted: false,
//     reactions: [{ type: "heart", count: 30 }],
//     comments: [],
//   },
//   {
//     id: "7",
//     userId: "u-4",
//     title: "Same sky, better day",
//     body: "<p>Looked up on the way home.</p>",
//     mood: "bright",
//     coverImage: "https://picsum.photos/seed/note7/800/300",
//     author: null,
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-24",
//     commentsEnabled: true,
//     hearted: false,
//     reactions: [{ type: "heart", count: 9 }],
//     comments: [],
//   },
//   {
//     id: "8",
//     userId: "u-5",
//     title: "Nobody knows I'm proud of myself today",
//     body: "<p>Small win, told no one, posting it here instead.</p>",
//     mood: "happy",
//     coverImage: null,
//     author: null,
//     pinned: true,
//     archived: false,
//     createdAt: "2026-12-23",
//     commentsEnabled: true,
//     hearted: false,
//     reactions: [{ type: "heart", count: 15 }],
//     comments: [],
//   },
// ];

let notes: Note[] = [];

export const getNotes = () => notes.filter((n) => !n.archived);
export const getAllNotes = () => notes;
export const getArchivedNotes = () => notes.filter((n) => n.archived);
export const getPinnedNotes = () =>
  notes.filter((n) => n.pinned && !n.archived);
export const getNote = (id: string) => notes.find((n) => n.id === id);
