const roles: string[] = [];

export const roleRepository = {
  add: (role: string) => roles.push(role),
  getAll: () => roles,
  isRoleFilled: (role: string) => roles.includes(role),
};