// See README.md for challenge requirements.

export function firstMissingField(response, firstField, secondField) {
  if (!Object.hasOwn(response, firstField)) return firstField;
  if (!Object.hasOwn(response, secondField)) return secondField;

  return null;
}
