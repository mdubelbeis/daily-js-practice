// See README.md for challenge requirements.

export function countCategories(categories) {
  const result = {};
  categories.forEach((category) =>
    result[category] ? (result[category] += 1) : (result[category] = 1),
  );
  return result || {};
}
