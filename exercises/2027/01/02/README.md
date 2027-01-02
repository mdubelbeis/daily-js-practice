# Daily JavaScript Practice — 2027-01-02

## Challenge 01 — 01: Create an Inventory Record

**Required**

Difficulty: easy
Estimated time: 4 minutes

Create an inventory record from a two-item array.

### Requirements

- details contains a product code string followed by a quantity number.
- Return a new object with code and quantity properties containing those values. Do not modify details.

Starter file: `challenge-01.js`

## Challenge 02 — 02: Mark an Imported Record

**Required**

Difficulty: easy
Estimated time: 4 minutes

Add a source property to an imported application record.

### Requirements

- record is an object that does not have a source property.
- Return a new object containing all of record's properties and a source property set to "import". Do not modify record.

Starter file: `challenge-02.js`

## Challenge 03 — 03: Remove Duplicate Tags

**Required**

Difficulty: easy
Estimated time: 5 minutes

Remove duplicate tags without treating differences in letter case as distinct.

### Requirements

- tags is an array of strings containing only English letters. Treat tags as duplicates when they differ only in letter case.
- Return a new array containing the first spelling of each distinct tag, in its original order. Do not modify tags.

Starter file: `challenge-03.js`

## Challenge 04 — 04: Optional — Check a Selected Metric

**Optional**

Difficulty: easy
Estimated time: 4 minutes

Check whether a selected reporting metric reaches a target.

### Requirements

- metrics is an object with numeric values, and metricName names an existing property.
- Return true if the selected value is greater than or equal to the numeric target; otherwise return false. Do not modify metrics.

Starter file: `challenge-04.js`

## Run tests

```bash
npm run test:daily -- 2027-01-02
```
