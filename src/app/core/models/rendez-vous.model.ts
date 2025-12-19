export enum RendezVousStatut {
    VALIDE = 'VALIDE',
    ANNULE = 'ANNULE',
    EN_ATTENTE = 'EN_ATTENTE'
}

export interface RendezVous {
    id: number;
    date: string; // ISO date string YYYY-MM-DD
    heureDebut: string; // HH:mm
    heureFin: string; // HH:mm
    statut: RendezVousStatut;
    clientId: number;
    professionnelId: number;
    clientName?: string; // For display convenience
}
