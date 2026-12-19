// See README.md for challenge requirements.

export function listVerifiedEmails(users) {
  return users.filter((user) => user.verified).map((vUser) => vUser.email);
}
