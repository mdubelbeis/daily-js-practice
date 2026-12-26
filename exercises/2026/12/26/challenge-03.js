// See README.md for challenge requirements.

export function isDocumentVisible(document) {
  return !document.archived && document.published;
}
