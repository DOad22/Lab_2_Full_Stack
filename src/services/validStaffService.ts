import { roleRepository } from "../repositories/roleRepository";

export function validStaffService(formData: any) {
  const messages: Record<string, string> = {};
  let isValid = true;

  // If the user is adding an employee
  if (formData.name || formData.department) {
    if (!formData.name || formData.name.trim().length < 3) {
      messages.name = "Name must be at least 3 characters.";
      isValid = false;
    }

    if (!formData.department) {
      messages.department = "Department is required.";
      isValid = false;
    }
  }

  // If the user is adding a role
  if (formData.role) {
    if (formData.role.trim().length < 3) {
      messages.role = "Role must be at least 3 characters.";
      isValid = false;
    }

    if (roleRepository.isRoleFilled(formData.role)) {
      messages.role = "This role is already filled.";
      isValid = false;
    }
  }

  return { isValid, messages };
}
