# Daily JavaScript Practice — 2027-01-01

## Challenge 01 — 01: Set a Default Status

**Required**

Difficulty: easy
Estimated time: 4 minutes

Add a default status to an application record when it does not already have one.

### Requirements

- Return a new object with all the record's properties. If it has no own status property, add status with the value "draft".
- Keep an existing status unchanged, even if it is null. Do not modify record.

Starter file: `challenge-01.js`

## Challenge 02 — 02: Compare Two Values

**Required**

Difficulty: easy
Estimated time: 4 minutes

Determine whether two values are strictly equal.

### Requirements

- Return true if first and second are strictly equal; otherwise return false. Objects are equal only when they are the same reference.
- Do not modify the arguments.

Starter file: `challenge-02.js`

## Challenge 03 — 03: Total Refunds

**Required**

Difficulty: easy
Estimated time: 5 minutes

Calculate the total refunded from a list of signed transaction amounts.

### Requirements

- Amounts is an array of numbers. Negative amounts represent refunds; return their total as a positive number, ignoring zero and positive amounts.
- Return 0 when there are no refunds. Do not modify amounts.

Starter file: `challenge-03.js`

## Challenge 04 — 04: Optional — Compare Selected Records

**Optional**

Difficulty: easy
Estimated time: 4 minutes

Check whether two positions in an application record list refer to the same object.

### Requirements

- Records is an array of objects, and both indices are valid. Return true if the selected objects are the same reference; otherwise return false.
- Do not modify records.

Starter file: `challenge-04.js`

## Run tests

```bash
npm run test:daily -- 2027-01-01
```
