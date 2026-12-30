# Daily JavaScript Practice — 2026-12-30

## Challenge 01 — Create a User Contact Record

**Required**

Difficulty: easy
Estimated time: 4 minutes

Create a user record with a nested contact object.

### Requirements

- Both arguments are strings. Return a new object with a name property and a contact property.
- The contact property must be an object containing the supplied email as its email property.

Starter file: `challenge-01.js`

## Challenge 02 — Find the First Missing Form Field

**Required**

Difficulty: easy
Estimated time: 4 minutes

Check whether a form response contains two required fields.

### Requirements

- The field names are strings. Return the first field name that is not an own property of response, checking firstField before secondField.
- Return null if both fields are present. A field with a null value is present. Do not modify response.

Starter file: `challenge-02.js`

## Challenge 03 — Calculate Remaining Budget

**Required**

Difficulty: easy
Estimated time: 4 minutes

Calculate the balance remaining after a list of expenses.

### Requirements

- startingBudget is a number and expenses is an array of nonnegative numbers. Return the starting budget minus all expenses.
- For an empty expenses array, return the starting budget. Do not modify expenses.

Starter file: `challenge-03.js`

## Challenge 04 — Optional: Compare Account IDs

**Optional**

Difficulty: easy
Estimated time: 4 minutes

Determine whether two account records have the same ID.

### Requirements

- Each account has a string id property and may have other properties. Return true if the IDs match exactly; otherwise return false.
- Do not modify either account.

Starter file: `challenge-04.js`

## Run tests

```bash
npm run test:daily -- 2026-12-30
```
