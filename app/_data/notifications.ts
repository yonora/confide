export type NotificationType = "reaction" | "comment";

export type AppNotification = {
  id: string;
  type: NotificationType;
  postId: string;
  postTitle: string;
  text: string;
  createdAt: string;
  read: boolean;
};

// Placeholder data — replace with real notifications later
// const notifications: AppNotification[] = [
//   {
//     id: "n1",
//     type: "reaction",
//     postId: "1",
//     postTitle: "Why I write things down",
//     text: "Someone sent a heart to your note",
//     createdAt: "2027-01-01",
//     read: false,
//   },
//   {
//     id: "n2",
//     type: "comment",
//     postId: "1",
//     postTitle: "Why I write things down",
//     text: 'New comment: "Needed this today."',
//     createdAt: "2026-12-29",
//     read: false,
//   },
//   {
//     id: "n3",
//     type: "reaction",
//     postId: "2",
//     postTitle: "Untitled worry at 3am",
//     text: "Someone sent a hug to your note",
//     createdAt: "2026-12-30",
//     read: true,
//   },
// ];

let notifications: AppNotification[] = [];

export const getNotifications = () => notifications;

const MUTE_KEY = "confide-muted-notifications";

export const getMutedTypes = (): NotificationType[] => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(MUTE_KEY) ?? "[]");
  } catch {
    return [];
  }
};

export const setMutedTypes = (types: NotificationType[]) =>
  localStorage.setItem(MUTE_KEY, JSON.stringify(types));
