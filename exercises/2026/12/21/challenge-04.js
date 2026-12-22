// See README.md for challenge requirements.

export function listDepartmentEmployeeNames(employees, department) {
  return employees
    .filter((emp) => emp.department === department)
    .map((emp) => emp.name);
}
