
export type StatutDemande = 
| 'En attente' 
| 'Acceptée'
| 'Refusée';


export type SpecialiteModel = 
| 'Cardiologie' 
| 'Dermatologie' 
| 'Neurologie' 
| 'Pédiatrie' 
| 'Orthopédie';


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

export interface DemandeRvFilter {
  specialite?: SpecialiteModel| '';
  statut?: StatutDemande| '';
  pages?: number;
  size?: number;
}

export interface DemandeListResponse {
    data: DemandeListRvModel[];
    totalPages: number;
    currentPage: number;
    totalItems: number;
    size?: number;
    pages: number[];
}