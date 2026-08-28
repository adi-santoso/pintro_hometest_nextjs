export type NotificationType = "reminder" | "update";
export type NotificationFilter = "follow-up" | "withdrawal" | "document-in";

export interface Notification {
  id: string;
  type: NotificationType;
  initials: string;
  user: string;
  detail: string;
  /** Tanggal notifikasi. Label "Follow Up on ..." dihitung dari value ini. */
  date: Date;
  /** Kategori reminder. Update pakai array kosong. */
  filter: NotificationFilter[];
  read: boolean;
}