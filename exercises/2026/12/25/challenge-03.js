// See README.md for challenge requirements.

export function setProfileField(profile, fieldName, value) {
  return { ...profile, [fieldName]: value };
}
