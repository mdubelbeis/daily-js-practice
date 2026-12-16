/**
 * Return the names of active users who possess
 * the specified role.
 *
 * Requirements:
 * - Exclude inactive users.
 * - Include only users with the specified role.
 * - Return an array of names.
 * - Sort names alphabetically.
 * - Do not mutate the original data.
 *
 * @param {Object[]} users
 * @param {string} role
 * @returns {string[]}
 */

export function getActiveUsersByRole(users, role) {
  return (
    users
      .filter((user) => user.active && user.roles.includes(role))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((user) => user.name) || []
  );
}
