// See README.md for challenge requirements.

export function totalRefunds(amounts) {
  return amounts.reduce(function (acc, curr) {
    return curr < 0 ? acc + Math.abs(curr) : acc;
  }, 0);
}
