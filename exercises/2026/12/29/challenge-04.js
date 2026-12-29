// See README.md for challenge requirements.

export function extractContactDetails(employee) {
  const {
    contact: { email, phone },
  } = employee;

  return {
    email,
    phone,
  };
}
