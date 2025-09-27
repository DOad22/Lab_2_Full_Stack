import { useState } from "react";
import employeesJson from "../../data/employees.json";

interface EmployeeDepartment {
  department: string;
  employees: string[];
}

export function EmployeeList() {
  const [search, setSearch] = useState("");

  // Build departments + employees
  const departmentsEmployees: EmployeeDepartment[] = [];

  for (const department of Object.keys(employeesJson.departments)) {
    const departmentEmployee: EmployeeDepartment = {
      department,
      employees: (employeesJson.departments as any)[department],
    };
    departmentsEmployees.push(departmentEmployee);
  }

  // Filter by department OR employee name
  const filteredDepartments = departmentsEmployees
    .map((dept) => {
      const matchesDepartment = dept.department
        .toLowerCase()
        .includes(search.toLowerCase());

      const filteredEmployees = dept.employees.filter((emp) =>
        emp.toLowerCase().includes(search.toLowerCase())
      );

      return {
        ...dept,
        employees: matchesDepartment ? dept.employees : filteredEmployees,
      };
    })
    .filter((dept) => dept.employees.length > 0); 

  return (
    <main>
      <h2>Employee Directory</h2>

      <input
        type="text"
        placeholder="Search by name or department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem", width: "50%" }}
      />

      <div id="employee-list">
        {filteredDepartments.length > 0 ? (
          filteredDepartments.map((dept, i) => (
            <div key={i}>
              <h2>{dept.department}</h2>
              <ul>
                {dept.employees.map((emp, j) => (
                  <li className="employee" key={j}>
                    {emp}
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p>No matching results.</p>
        )}
      </div>
    </main>
  );
}
