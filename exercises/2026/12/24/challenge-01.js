// See README.md for challenge requirements.

export function listPendingRequests(requests) {
  return requests.filter((req) => req.status === "pending");
}
