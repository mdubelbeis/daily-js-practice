# Daily JavaScript Practice — 2026-12-17

## Challenge 01 — Primary: Review Expense Claims

**Required**

Difficulty: intermediate
Estimated time: 18 minutes

Review fictional employee expense claims and assign each one a status and reason.

### Requirements

- Each claim has a unique string id, a string category, a numeric amountCents, and a boolean receiptProvided.
- Return an array in the same order. Each result must contain id, amountCents, status, and reason.
- Valid categories are travel, meals, and supplies. An invalid category produces status "rejected" and reason "invalid_category".
- The amount must be a positive integer. An invalid amount produces status "rejected" and reason "invalid_amount". If both category and amount are invalid, use "invalid_category".
- Travel always requires a receipt. Meals require a receipt only when amountCents is greater than 5000. Supplies never require a receipt.
- A valid claim missing a required receipt has status "needs_receipt" and reason "receipt_required". All other valid claims have status "approved" and reason null.
- Do not mutate the input.

Starter file: `challenge-01.js`

## Challenge 02 — Bonus: Summarize Expense Reviews

**Optional**

Difficulty: intermediate
Estimated time: 7 minutes

Create a compact summary for a finance team from reviewed expense claims.

### Requirements

- The input uses the result format produced by reviewExpenseClaims. Assume every review has one of the three specified statuses.
- Return an object with approvedCount, approvedAmountCents, needsReceiptCount, needsReceiptAmountCents, and rejectedCount.
- Sum amounts only for the corresponding approved and needs_receipt statuses. Do not include rejected amounts in either sum.
- Use zero for every count or sum with no matching reviews.
- Do not mutate the input.

Starter file: `challenge-02.js`

## Run tests

```bash
npm run test:daily -- 2026-12-17
```
