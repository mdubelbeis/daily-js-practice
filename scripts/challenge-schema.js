const testCase = {
  type: "object",
  additionalProperties: false,
  properties: {
    description: { type: "string" },
    argsJson: { type: "string" },
    expectedJson: { type: "string" },
  },
  required: ["description", "argsJson", "expectedJson"],
};

const challenge = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: { type: "string" },
    difficulty: {
      type: "string",
      enum: ["easy", "intermediate", "advanced"],
    },
    estimatedMinutes: { type: "integer" },
    description: { type: "string" },
    functionName: { type: "string" },
    asynchronous: { type: "boolean" },
    parameters: {
      type: "array",
      items: { type: "string" },
    },
    requirements: {
      type: "array",
      items: { type: "string" },
    },
    testCases: {
      type: "array",
      items: testCase,
    },
  },
  required: [
    "title",
    "difficulty",
    "estimatedMinutes",
    "description",
    "functionName",
    "asynchronous",
    "parameters",
    "requirements",
    "testCases",
  ],
};

export const challengeSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    challenges: {
      type: "array",
      items: challenge,
    },
  },
  required: ["challenges"],
};
