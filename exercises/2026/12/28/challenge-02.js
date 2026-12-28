// See README.md for challenge requirements.

export function hasFormField(response, fieldName) {
  return Object.hasOwn(response, fieldName);
}
