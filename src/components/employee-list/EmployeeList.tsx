import { useState } from "react";
import employeesJson from "../../data/employees.json";
import { useEntryForm } from "../../hooks/useEntryForm";
import { employeeRepository } from "../../repositories/employeeRepository";

interface EmployeeDepartment {
  department: string;
  employees: string[];
}

export function EmployeeList() {
  const [search, setSearch] = useState("");
  const [departmentsEmployees, setDepartmentsEmployees] = useState<EmployeeDepartment[]>(() => {
    const result: EmployeeDepartment[] = [];
    for (const department of Object.keys(employeesJson.departments)) {
      result.push({
        department,
        employees: (employeesJson.departments as any)[department],
      });
    }
    return result;
  });

  const { formData, error, handleChange, handleSubmit } = useEntryForm((data) => {
    employeeRepository.add(data);

    setDepartmentsEmployees((prev) => {
      const existingDept = prev.find((d) => d.department === data.department);
      if (existingDept) {
        return prev.map((d) =>
          d.department === data.department
            ? { ...d, employees: [...d.employees, data.name] }
            : d
        );
      } else {
        return [...prev, { department: data.department, employees: [data.name] }];
      }
    });

    alert("Employee added successfully!");
  });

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
      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="department"
          placeholder="Enter department"
          value={formData.department}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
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