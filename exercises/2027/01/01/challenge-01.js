// See README.md for challenge requirements.

export function setDefaultStatus(record) {
  return record.hasOwnProperty("status")
    ? record
    : { ...record, status: "draft" };
}
