export function FormatDate(dateInput: string | number | Date) {
  const date = new Date(dateInput);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  const isSameDay = date.toDateString() === now.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  // within 12 hours → mins / hours
  if (diffHours < 12) {
    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    return `${diffHours} hr${diffHours > 1 ? "s" : ""} ago`;
  }

  if (isSameDay) return "Today";
  if (isYesterday) return "Yesterday";

  // fallback: normal date
  return date.toLocaleDateString();
}
