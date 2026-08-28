import type { Notification } from "@/app/notifications/types/notification";

const daysFromNow = (days: number): Date => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

/** Banyak data — untuk menguji render list panjang. */
export const notificationsSeed: Notification[] = [
  // ---- Reminder: Follow Up ----
  {
    id: "n1",
    type: "reminder",
    initials: "FT",
    user: "Fernandez Thoriq",
    detail: "Enroll to Primary School, for Year 1 • No Payment Yet",
    date: daysFromNow(-1),
    filter: ["follow-up"],
    read: false,
  },
  {
    id: "n2",
    type: "reminder",
    initials: "FT",
    user: "Fernandez Thoriq",
    detail: "Enroll to Primary School, for Year 1 • Payment Incomplete",
    date: daysFromNow(0), // hari ini
    filter: ["follow-up"],
    read: false,
  },
  {
    id: "n3",
    type: "reminder",
    initials: "FT",
    user: "Fernandez Thoriq",
    detail: "Enroll to Primary School, for Year 1 • Awaiting Document",
    date: daysFromNow(1), // besok
    filter: ["follow-up"],
    read: false,
  },
  {
    id: "n4",
    type: "reminder",
    initials: "YD",
    user: "Yandi",
    detail: "Enroll to Secondary School, for Year 1 • Withdrawal Requested",
    date: daysFromNow(2),
    filter: ["follow-up", "withdrawal"],
    read: false,
  },
  {
    id: "n5",
    type: "reminder",
    initials: "RP",
    user: "Rendy Pratama",
    detail: "Enroll to Primary School, for Year 1 • Document IN",
    date: daysFromNow(3),
    filter: ["document-in"],
    read: false,
  },
  {
    id: "n6",
    type: "reminder",
    initials: "SA",
    user: "Salsabila Aulia",
    detail: "Enroll to Nursery, for Year 1 • No Payment Yet",
    date: daysFromNow(0),
    filter: ["follow-up"],
    read: true,
  },
  {
    id: "n7",
    type: "reminder",
    initials: "BR",
    user: "Budi Rahman",
    detail: "Enroll to Primary School, for Year 1 • No Payment Yet",
    date: daysFromNow(-2),
    filter: ["follow-up"],
    read: false,
  },

  // ---- Reminder: Withdrawal ----
  {
    id: "n8",
    type: "reminder",
    initials: "MJ",
    user: "Mawar Jamilah",
    detail: "Withdrawal Requested • Secondary School Year 1",
    date: daysFromNow(4),
    filter: ["withdrawal"],
    read: false,
  },

  // ---- Reminder: Document IN ----
  {
    id: "n9",
    type: "reminder",
    initials: "HJ",
    user: "Hakim Junaidi",
    detail: "Document IN • Primary School Year 1",
    date: daysFromNow(5),
    filter: ["document-in"],
    read: false,
  },

  // ---- Update (bukan reminder) ----
  {
    id: "n10",
    type: "update",
    initials: "FT",
    user: "Fernandez Thoriq",
    detail: "Payment of Rp 500.000 received for enrollment.",
    date: daysFromNow(0),
    filter: [],
    read: false,
  },
  {
    id: "n11",
    type: "update",
    initials: "YD",
    user: "Yandi",
    detail: "Uploaded supporting documents for verification.",
    date: daysFromNow(-1),
    filter: [],
    read: false,
  },
  {
    id: "n12",
    type: "update",
    initials: "SY",
    user: "System",
    detail: "New update available — App version 2.4.0 released.",
    date: daysFromNow(-3),
    filter: [],
    read: true,
  },
  {
    id: "n13",
    type: "update",
    initials: "RP",
    user: "Rendy Pratama",
    detail: "Confirmed enrollment for Primary School Year 1.",
    date: daysFromNow(-2),
    filter: [],
    read: false,
  },
];