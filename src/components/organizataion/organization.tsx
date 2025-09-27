import { useState } from "react";
import organizationData from "../../data/organization.json";

export function Organization() {
  const [expandedRoles, setExpandedRoles] = useState<string[]>([]);

  const toggleRole = (role: string) => {
    setExpandedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  return (
    <main>
      <h2>Organization Roles</h2>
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
