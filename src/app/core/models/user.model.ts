export enum UserRole {
    CLIENT = 'CLIENT',
    ASSISTANT = 'ASSISTANT',
    PROFESSIONNEL = 'PROFESSIONNEL'
}

export interface User {
    id: number;
    nom: string;
    email: string;
    role: UserRole;
    motDePasse?: string; // Optional for frontend display
}
