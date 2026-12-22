// See README.md for challenge requirements.

export function countEmployeesInDepartment(employees, department) {
  return employees.filter((emp) => emp.department === department).length;
}
