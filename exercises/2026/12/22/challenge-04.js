// See README.md for challenge requirements.

export function countSubmissionStatuses(submissions) {
  const result = {};

  submissions.forEach((submission) =>
    result[submission.status]
      ? (result[submission.status] += 1)
      : (result[submission.status] = 1),
  );
  return result || {};
}
