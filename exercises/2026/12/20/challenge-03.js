// See README.md for challenge requirements.

export function getFormResponse(responses, fieldName) {
  return Object.hasOwn(responses, fieldName) ? responses[fieldName] : null;
}
