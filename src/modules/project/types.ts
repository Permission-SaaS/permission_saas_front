export interface Project {
  id: string;
  clientId: string;
  name: string;
  description: string | null;
  maxRoles: number;
  active: boolean;
  createdAt: string;
  updatedAt: string | null;
  roles: Role[];
  routes: Route[];
}

// Uma concessão: o cargo pode chamar a rota enquanto ela estiver ativa (revokedAt nulo).
export interface RolePermission {
  id: string;
  roleId: string;
  routeId: string;
  active: boolean;
  grantedAt: string;
  revokedAt: string | null;
}

export interface Role {
  id: string;
  projectId: string;
  name: string;
  description: string | null;
  active: boolean;
  permissions: RolePermission[];
  createdAt: string;
  updatedAt: string | null;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface Route {
  id: string;
  projectId: string;
  name: string;
  httpMethod: HttpMethod;
  path: string;
  description: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string | null;
}

export interface ProjectFilters {
  name?: string;
  onlyActive?: boolean;
}

export interface CreateProjectRequest {
  clientId: string;
  name: string;
  description?: string;
  maxRoles: number;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
  maxRoles?: number;
}
