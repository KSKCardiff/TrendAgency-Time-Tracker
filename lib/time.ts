export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const parts: string[] = [];
  if (hours) parts.push(hours + "h");
  if (minutes || !hours) parts.push(minutes + "m");

  return parts.join(" ");
}
