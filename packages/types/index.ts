
export enum UserRole {
    CUSTOMER = "CUSTOMER",
    RESTURANT_OWNER = "RESTURANT_OWNER",
    DRIVER = "DRIVER"
}

export interface User {
    id: string;
    email: string;
    firstName: string;
    role: UserRole;
    createdAt: Date;
}

export interface HealthCheckResponse {
    status: string;
    timestamp: Date;
}