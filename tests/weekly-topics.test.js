import assert from "node:assert/strict";
import { test } from "node:test";
import { getWeeklyTopics } from "../scripts/weekly-topics.js";
import rotation from "../config/weekly-topics.json" with { type: "json" };

test("rotation changes on Monday and repeats after four weeks", () => {
  for (const [date, week] of [
    ["2026-12-27", 4],
    ["2026-12-28", 1],
    ["2027-01-03", 1],
    ["2027-01-04", 2],
    ["2027-01-11", 3],
    ["2027-01-18", 4],
    ["2027-01-24", 4],
    ["2027-01-25", 1],
  ]) {
    const result = getWeeklyTopics(date);
    assert.equal(result.week, week, date);
    assert.equal(result.focus, rotation.weeks[week - 1].focus);
    assert.deepEqual(result.topics, rotation.weeks[week - 1].topics);
    assert.ok(rotation.weeks.some(group => group.topics.includes(result.reviewTopic)));
    assert.ok(!result.topics.includes(result.reviewTopic));
  }
});

test("Chicago daylight saving changes do not shift the rotation", () => {
  for (const [sunday, monday] of [
    ["2027-03-14", "2027-03-15"],
    ["2027-11-07", "2027-11-08"],
  ]) {
    assert.equal(getWeeklyTopics(monday).week, getWeeklyTopics(sunday).week % 4 + 1);
  }
});
