import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import testCases from './data.json' with { type: 'json' };
import { setProfileField as solve } from './challenge-03.js';

describe("setProfileField", () => {
  for (const testCase of testCases[2]) {
    it(testCase.description, async () => {
      const args = structuredClone(testCase.args);
      const original = structuredClone(args);

      const result = await solve(...args);

      assert.deepEqual(result, testCase.expected);
      assert.deepEqual(args, original);
    });
  }
});
