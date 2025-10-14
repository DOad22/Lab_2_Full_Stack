const employees: any[] = [];

export const employeeRepository = {
  getAll: () => employees,
  add: (employee: any) => employees.push(employee),
  remove: (name: string) => {
    const index = employees.findIndex(e => e.name === name);
    if (index >= 0) employees.splice(index, 1);
  },
};
