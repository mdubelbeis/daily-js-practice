import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { users } from './data.js';
import { getActiveUsersByRole } from './challenge-01.js';

describe('getActiveUsersByRole', () => {
  it('returns active administrators alphabetically', () => {
    assert.deepEqual(
      getActiveUsersByRole(users, 'admin'),
      ['David', 'John']
    );
  });

  it('returns active editors alphabetically', () => {
    assert.deepEqual(
      getActiveUsersByRole(users, 'editor'),
      ['Emily', 'John']
    );
  });

  it('returns active viewers', () => {
    assert.deepEqual(
      getActiveUsersByRole(users, 'viewer'),
      ['Mike']
    );
  });

  it('returns an empty array for an unknown role', () => {
    assert.deepEqual(
      getActiveUsersByRole(users, 'manager'),
      []
    );
  });

  it('handles an empty array', () => {
    assert.deepEqual(
      getActiveUsersByRole([], 'admin'),
      []
    );
  });

  it('does not mutate the original data', () => {
    const input = structuredClone(users);
    const original = structuredClone(input);

    getActiveUsersByRole(input, 'admin');

    assert.deepEqual(input, original);
  });
});