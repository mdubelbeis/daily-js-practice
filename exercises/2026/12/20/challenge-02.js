// See README.md for challenge requirements.

export function totalTransactionAmounts(transactions) {
  return transactions.reduce((acc, curr) => acc + curr.amount, 0);
}
