# Daily JavaScript Practice — 2026-12-16

## Challenge 01 — Primary: Normalize Restock Requests

**Required**

Difficulty: easy
Estimated time: 15 minutes

Prepare fictional warehouse restock requests for processing.

### Requirements

- Each request has a string sku and an integer quantity.
- Trim whitespace from each SKU and convert it to uppercase.
- Ignore requests whose normalized SKU is empty or whose quantity is not positive.
- Combine quantities for matching normalized SKUs.
- Return an array of objects with sku and quantity properties, ordered by each valid SKU's first appearance.
- Do not mutate the input.

Starter file: `challenge-01.js`

## Challenge 02 — Bonus: Plan Restock Fulfillment

**Optional**

Difficulty: intermediate
Estimated time: 10 minutes

Compare normalized restock requests with fictional warehouse inventory.

### Requirements

- Each request has a unique normalized sku and a positive integer quantity.
- Each inventory item has a unique normalized sku and a nonnegative integer available quantity. Match SKUs exactly.
- For each request, allocate the smaller of the requested quantity and available inventory. Treat a missing inventory item as having zero available.
- Return one object per request, in request order, with sku, requested, allocated, and backordered properties. Backordered is the requested quantity minus the allocated quantity.
- Ignore inventory items that have no corresponding request.
- Do not mutate either input.

Starter file: `challenge-02.js`

## Run tests

```bash
npm run test:daily -- 2026-12-16
```
