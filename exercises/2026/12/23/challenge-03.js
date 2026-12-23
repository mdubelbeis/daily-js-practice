// See README.md for challenge requirements.

export function totalPackageWeight(packages) {
  return packages.reduce((acc, curr) => acc + curr.weight, 0);
}
