import type { Role } from '../../types';

export type Permission =
  | 'workflow.view'
  | 'workflow.create'
  | 'workflow.edit'
  | 'workflow.delete'
  | 'deployment.request'
  | 'deployment.approve'
  | 'deployment.rollback'
  | 'run.view'
  | 'run.trigger'
  | 'run.cancel'
  | 'eval.view'
  | 'eval.run'
  | 'audit.view'
  | 'settings.manage'
  | 'users.manage';

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  viewer: ['workflow.view', 'run.view', 'eval.view'],
  developer: ['workflow.view', 'workflow.create', 'workflow.edit', 'run.view', 'run.trigger', 'eval.view', 'eval.run', 'deployment.request'],
  approver: ['workflow.view', 'workflow.create', 'workflow.edit', 'run.view', 'run.trigger', 'run.cancel', 'eval.view', 'eval.run', 'deployment.request', 'deployment.approve', 'deployment.rollback', 'audit.view'],
  admin: ['workflow.view', 'workflow.create', 'workflow.edit', 'workflow.delete', 'run.view', 'run.trigger', 'run.cancel', 'eval.view', 'eval.run', 'deployment.request', 'deployment.approve', 'deployment.rollback', 'audit.view', 'settings.manage', 'users.manage'],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function getPermissions(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}
