// See README.md for challenge requirements.

export function remainingBudget(startingBudget, expenses) {
  return expenses.reduce((acc, curr) => acc - curr, startingBudget);
}
