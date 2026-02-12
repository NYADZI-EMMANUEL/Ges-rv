export interface User{
    id: number;
    email: string;
    password: string;
    fullName?: string;
    role: UserRole;
}

type UserRole = 'admin' | 'patient' | 'medecin'| 'secretaire';

export interface UserLoginRequest{
    email: string;
    password: string;
}

export interface UserLoginResponse{
    token?: string;
    user: User;
}