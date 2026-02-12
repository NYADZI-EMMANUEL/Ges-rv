import { User } from "../core/models/user.model";

export const USERS_MOCK : User[] = [
  {
    id: 1,
    email: 'admin@hospital.com',
    password: 'admin123',
    fullName: 'Admin Hospital',
    role: 'admin'
  },
  {
    id: 2,
    email: 'patient@hospital.com',
    password: 'patient123',
    fullName: 'Patient Hospital',
    role: 'patient'
  },
  {
    id: 3,
    email: 'medecin@hospital.com',
    password: 'medecin123',
    fullName: 'Médecin Hospital',
    role: 'medecin'
  },
  {
    id: 4,
    email: 'secretaire@hospital.com',
    password: 'secretaire123',
    fullName: 'Secrétaire Hospital',
    role: 'secretaire'
  }
];