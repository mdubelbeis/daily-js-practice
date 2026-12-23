// See README.md for challenge requirements.

export function findAccount(accounts, accountId) {
  return accounts.find((account) => account.id == accountId) ?? null;
}
