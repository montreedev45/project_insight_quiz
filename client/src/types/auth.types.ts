export type BackendRole = "TEACHER" | "STUDENT";
export type Role = "TEACHER" | "STUDENT";

export interface AuthUser {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar: string | null;
    role: Role;
    institution: {
        id: string
        name: string;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

export type LoginApiResponse = ApiResponse<{
    user: {
        id: string;
        email: string;
        first_name: string;
        last_name: string;
        avatar: string | null;
        role: Role;
        institution: {
            id: string
            name: string;
        };
    };
    token: string;
}>

export type RegisterApiResponse = ApiResponse<{
    user: {
        id: string,
        email: string,
        first_name: string,
        last_name: string,
        avatar: string,
        role: Role;
        institution: {
            id: string;
            name: string;
        };
    };
    token: string;
}>

export interface AuthSession {
    token: string;
    user: AuthUser;
}

export interface RequireRoleProps {
    allowedRoles: Role[];
}

export interface CheckAuthResponse {
    success: boolean;
    data: {
        user: {
            id: string;
            email: string;
            first_name: string;
            last_name: string;
            avatar: string | null;
            role: Role;
            institution: {
                id: string;
                name: string;
            };
        };
        token: string;
    };
}