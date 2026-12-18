// See README.md for challenge requirements.

export function findEmployee(employees, employeeId) {
  return (
    employees.find(
      (emp) => Object.hasOwn(emp, "id") && emp.id === employeeId,
    ) ?? null
  );
}
