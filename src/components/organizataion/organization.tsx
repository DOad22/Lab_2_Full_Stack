import { useState } from "react";
import organizationData from "../../data/organization.json";
import { useEntryForm } from "../../hooks/useEntryForm";
import { roleRepository } from "../../repositories/roleRepository";

export function Organization() {
  const [expandedRoles, setExpandedRoles] = useState<string[]>([]);
  const [roles, setRoles] = useState<string[]>(roleRepository.getAll());

  const { formData, error, handleChange, handleSubmit } = useEntryForm((data) => {
    roleRepository.add(data.role);
    setRoles(roleRepository.getAll()); 
    alert("New role added!");
  });

  const toggleRole = (role: string) => {
    setExpandedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  return (
    <main>
      <h2>Organization Roles</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="role"
          placeholder="Enter new role"
          value={formData.role}
          onChange={handleChange}
        />
        <button type="submit">Add Role</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      <section>
        <h3>Available Roles</h3>
        <ul>
          {roles.length > 0 ? (
            roles.map((r, i) => <li key={i}>{r}</li>)
          ) : (
            <li>No roles added yet.</li>
          )}
        </ul>
      </section>

      <ul>
        {organizationData.roles.map((r, i) => (
          <li key={i}>
            <div
              style={{ cursor: "pointer", fontWeight: "bold" }}
              onClick={() => toggleRole(r.role)}
            >
              {r.role}
            </div>
            {expandedRoles.includes(r.role) && <p>{r.description}</p>}
          </li>
        ))}
      </ul>
    </main>
  );
}