import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";

import { join, dirname } from "node:path";
import { Script } from "node:vm";
import { challengeSchema } from "./challenge-schema.js";
import { getWeeklyTopics } from "./weekly-topics.js";

const TIME_ZONE = "America/Chicago";
const MODEL = process.env.OPENAI_MODEL ?? "gpt-5-mini";
const EXERCISES_DIR = "exercises";

function getToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function validateDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Expected date format: YYYY-MM-DD");
  }

  const parsed = new Date(date);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    throw new Error("Invalid calendar date.");
  }
}

function readHistory(file) {
  const challenges = [];
  let current;
  let inRequirements = false;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const heading = line.match(/^## Challenge \d+ [—–-] (.+)$/);
    if (heading) {
      current = { title: heading[1], requirements: [] };
      challenges.push(current);
      inRequirements = false;
    } else if (line.startsWith("## ")) {
      current = undefined;
    } else if (current && line.startsWith("### ")) {
      inRequirements = line === "### Requirements";
    } else if (current && inRequirements && line.startsWith("- ")) {
      current.requirements.push(line.slice(2));
    } else if (line.trim()) {
      inRequirements = false;
    }
  }
  return challenges;
}

function getRecentChallenges(date) {
  if (!existsSync(EXERCISES_DIR)) {
    return [];
  }

  const before = date.replaceAll("-", "/");
  return readdirSync(EXERCISES_DIR, {
    recursive: true,
  })
    .filter((file) => /^\d{4}\/\d{2}\/\d{2}\/README\.md$/.test(file))
    .filter((file) => file < before)
    .sort()
    .slice(-14)
    .flatMap((file) => readHistory(join(EXERCISES_DIR, file)));
}

async function requestChallenges(date) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const prompt = readFileSync("config/challenge-prompt.md", "utf8");

  const recentChallenges = getRecentChallenges(date);

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(180_000),
    body: JSON.stringify({
      model: MODEL,
      instructions: prompt,
      reasoning: {
        effort: "medium",
      },
      input: JSON.stringify({
        date,
        weeklyTopics: getWeeklyTopics(date),
        recentChallenges,
      }),
      store: false,
      max_output_tokens: 12000,
      text: {
        format: {
          type: "json_schema",
          name: "daily_challenges",
          strict: true,
          schema: challengeSchema,
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API request failed: ${response.status}`);
  }

  const result = await response.json();

  if (result.status !== "completed") {
    throw new Error("OpenAI response was incomplete.");
  }

  const text = result.output
    ?.filter((item) => item.type === "message")
    .flatMap((item) => item.content)
    .filter((item) => item.type === "output_text")
    .map((item) => item.text)
    .join("");

  if (!text) {
    throw new Error("No challenge data received.");
  }

  return JSON.parse(text);
}

function validateChallenge(challenge) {
  if (challenge.difficulty !== "easy") {
    throw new Error("Expected easy difficulty for every challenge.");
  }

  const identifiers = [challenge.functionName, ...challenge.parameters];

  for (const identifier of identifiers) {
    if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(identifier)) {
      throw new Error(`Invalid identifier: ${identifier}`);
    }
  }

  const parameters = challenge.parameters.join(", ");

  // Parse the signature without executing any code.
  new Script(
    `"use strict"; (function ${challenge.functionName}(${parameters}) {})`,
  );

  if (challenge.testCases.length < 3 || challenge.testCases.length > 8) {
    throw new Error("Expected 3–8 tests per challenge.");
  }

  return challenge.testCases.map((testCase) => {
    const args = JSON.parse(testCase.argsJson);
    const expected = JSON.parse(testCase.expectedJson);

    if (!Array.isArray(args) || args.length !== challenge.parameters.length) {
      throw new Error("Invalid test case arguments.");
    }

    return {
      description: testCase.description,
      args,
      expected,
    };
  });
}

function createStarterFile(challenge) {
  const parameters = challenge.parameters.join(", ");
  const asyncKeyword = challenge.asynchronous ? "async " : "";

  return `// See README.md for challenge requirements.

export ${asyncKeyword}function ${challenge.functionName}(${parameters}) {
  // TODO: Implement solution.
  throw new Error('Not implemented');
}
`;
}

function createTestFile(challenge, number, index) {
  return `import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import testCases from './data.json' with { type: 'json' };
import { ${challenge.functionName} as solve } from './challenge-${number}.js';

describe(${JSON.stringify(challenge.functionName)}, () => {
  for (const testCase of testCases[${index}]) {
    it(testCase.description, async () => {
      const args = structuredClone(testCase.args);
      const original = structuredClone(args);

      const result = await solve(...args);

      assert.deepEqual(result, testCase.expected);
      assert.deepEqual(args, original);
    });
  }
});
`;
}

function createReadme(date, challenges) {
  const sections = challenges.map((challenge, index) => {
    const number = String(index + 1).padStart(2, "0");

    return [
      `## Challenge ${number} — ${challenge.title}`,
      "",
      index < 3 ? "**Required**" : "**Optional**",
      "",
      `Difficulty: ${challenge.difficulty}`,
      `Estimated time: ${challenge.estimatedMinutes} minutes`,
      "",
      challenge.description,
      "",
      "### Requirements",
      "",
      ...challenge.requirements.map((item) => `- ${item}`),
      "",
      `Starter file: \`challenge-${number}.js\``,
      "",
    ].join("\n");
  });

  return [
    `# Daily JavaScript Practice — ${date}`,
    "",
    ...sections,
    "## Run tests",
    "",
    "```bash",
    `npm run test:daily -- ${date}`,
    "```",
    "",
  ].join("\n");
}

function writeChallenges(directory, date, challenges) {
  if (challenges.length < 3 || challenges.length > 5) {
    throw new Error("Expected 3-5 challenges.");
  }

  // Validate all challenges before creating files.
  const testCases = challenges.map(validateChallenge);

  const files = {
    "README.md": createReadme(date, challenges),
    "data.json": JSON.stringify(testCases, null, 2) + "\n",
  };

  challenges.forEach((challenge, index) => {
    const number = String(index + 1).padStart(2, "0");

    files[`challenge-${number}.js`] = createStarterFile(challenge);

    files[`challenge-${number}.test.js`] = createTestFile(
      challenge,
      number,
      index,
    );
  });

  mkdirSync(dirname(directory), { recursive: true });

  // Fails if the daily directory already exists.
  mkdirSync(directory);

  for (const [filename, content] of Object.entries(files)) {
    writeFileSync(join(directory, filename), content, {
      flag: "wx",
    });
  }
}

async function main() {
  const date = process.argv[2] ?? getToday();

  validateDate(date);

  const directory = join(EXERCISES_DIR, ...date.split("-"));

  if (existsSync(directory)) {
    console.log(`Challenges already exist for ${date}.`);
    return;
  }

  console.log(`Generating challenges for ${date}...`);

  const { challenges } = await requestChallenges(date);

  writeChallenges(directory, date, challenges);

  console.log(`Created ${challenges.length} challenges.`);
  console.log(`Location: ${directory}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
