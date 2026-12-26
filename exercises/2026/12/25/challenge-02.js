// See README.md for challenge requirements.

export function sumWorkHours(entries) {
  return entries.reduce((acc, curr) => acc + curr.hours, 0);
}
