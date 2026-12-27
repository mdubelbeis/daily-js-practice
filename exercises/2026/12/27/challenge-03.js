// See README.md for challenge requirements.

export function allPackagesWithinLimit(weights, limit) {
  return !weights.filter((weight) => weight > limit).length > 0;
}
