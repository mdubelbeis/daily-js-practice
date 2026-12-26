import { randomInt } from "node:crypto";
import rotation from "../config/weekly-topics.json" with { type: "json" };

const { firstMonday, weeks } = rotation;
const start = new Date(firstMonday);
const weekMs = 7 * 24 * 60 * 60 * 1000;

if (start.getUTCDay() !== 1 || weeks.length !== 4) {
  throw new Error("Expected a Monday start and four topic groups.");
}

export function getWeeklyTopics(date) {
  // The caller supplies a validated Chicago calendar date. UTC date-only
  // arithmetic keeps every week seven days long across daylight saving changes.
  const elapsed = Math.floor((Date.parse(date) - start.getTime()) / weekMs);
  const index = ((elapsed % weeks.length) + weeks.length) % weeks.length;
  const otherTopics = weeks.flatMap((week, i) => i === index ? [] : week.topics);

  return {
    week: index + 1,
    ...weeks[index],
    reviewTopic: otherTopics[randomInt(otherTopics.length)],
  };
}
