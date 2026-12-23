// See README.md for challenge requirements.

export function findInventoryBin(bins, code) {
  return bins.find((bin) => bin.code === code) ?? null;
}
