
export enum StatutDemande {
    EN_ATTENTE = 'En attente',
    ACCEPTEE = 'Acceptée',
    REFUSEE = 'Refusée'
}
export enum SpecialiteModel {
    CARDIOLOGIE = 'Cardiologie',
    DERMATOLOGIE = 'Dermatologie',
    NEUROLOGIE = 'Neurologie',
    PEDIATRIE = 'Pédiatrie',
    ORTHOPEDIE = 'Orthopédie'
}
export interface DemandeListRvModel {
    id: number;
    dateDemande: string;
    heure: string;
    statut: StatutDemande;
    specialite: SpecialiteModel;
}

export interface RvModel {
    id: number;
    dateRv: string;
    heure: string;
    specialite: SpecialiteModel;
    medecin: string;
    motif: string;
}

