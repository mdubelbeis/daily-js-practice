import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import testCases from './data.json' with { type: 'json' };
import { countEmployeesInDepartment as solve } from './challenge-02.js';

describe("countEmployeesInDepartment", () => {
  for (const testCase of testCases[1]) {
    it(testCase.description, async () => {
      const args = structuredClone(testCase.args);
      const original = structuredClone(args);

      const result = await solve(...args);

      assert.deepEqual(result, testCase.expected);
      assert.deepEqual(args, original);
    });
  }
});
