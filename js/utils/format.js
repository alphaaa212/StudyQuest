// 秒数を HH:MM:SS 形式に変換
export function formatTime(seconds) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const hh = String(Math.floor(seconds / 3600)).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}
