# Daily JavaScript Practice — 2026-12-28

## Challenge 01 — Create an Employee Summary

**Required**

Difficulty: easy
Estimated time: 4 minutes

Create a summary object from an employee's name and department.

### Requirements

- Both arguments are strings. Return a new object with name and department properties containing the supplied values.

Starter file: `challenge-01.js`

## Challenge 02 — Check for a Form Field

**Required**

Difficulty: easy
Estimated time: 4 minutes

Check whether a form response contains a requested field.

### Requirements

- Return true if response has its own property named by the fieldName string; otherwise return false.
- A field counts as present even if its value is null. Do not modify response.

Starter file: `challenge-02.js`

## Challenge 03 — Find a Low-Stock Product

**Required**

Difficulty: easy
Estimated time: 4 minutes

Find the name of the first product with stock below a given limit.

### Requirements

- Each product has a string name and numeric quantity. Return the name of the first product whose quantity is less than the numeric limit.
- Return null if no product qualifies. Do not modify the input.

Starter file: `challenge-03.js`

## Challenge 04 — Update a Delivery City

**Optional**

Difficulty: easy
Estimated time: 4 minutes

Return a delivery record with an updated city in its nested address.

### Requirements

- The delivery object always has an address object with a city property. Return a new delivery object with city set to the newCity string.
- Preserve all other delivery and address properties. Do not modify the input.

Starter file: `challenge-04.js`

## Run tests

```bash
npm run test:daily -- 2026-12-28
```
