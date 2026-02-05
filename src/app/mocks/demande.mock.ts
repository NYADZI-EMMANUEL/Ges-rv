
import { DemandeListRvModel,RvModel } from "../features/private/models/demande.models";

export const DEMANDES_MOCK: DemandeListRvModel[] = [
    {
        id: 1,
        dateDemande: '2024-07-01',
        heure: '10:00',
        statut: 'En attente',
        specialite: 'Cardiologie'
    },
    {
        id: 2,
        dateDemande: '2024-07-05',
        heure: '14:00',
        statut: 'Acceptée',
        specialite: 'Dermatologie'
    },
    {
        id: 3,
        dateDemande: '2024-07-10',
        heure: '09:30',
        statut: 'En attente',
        specialite: 'Pédiatrie'
    },
    {   
        id: 4,
        dateDemande: '2024-07-15',
        heure: '11:15',
        statut: 'Refusée',
        specialite: 'Neurologie'
    },
    {
        id: 5,
        dateDemande: '2024-07-20',
        heure: '13:00',
        statut: 'Acceptée',
        specialite: 'Orthopédie'
    },
    {
        id: 6,
        dateDemande: '2024-07-22',
        heure: '15:30',
        statut: 'En attente',
        specialite: 'Cardiologie'
    },
    {
        id: 7,
        dateDemande: '2024-07-25',
        heure: '10:45',
        statut: 'Refusée',
        specialite: 'Dermatologie'
    },  
    {
        id: 8,
        dateDemande: '2024-07-28',
        heure: '09:15',
        statut: 'Acceptée',
        specialite: 'Pédiatrie'
    },
    {
        id: 9,
        dateDemande: '2024-07-30',
        heure: '14:30',
        statut: 'En attente',
        specialite: 'Neurologie'
    },
    {   
        id: 10,
        dateDemande: '2024-08-01',
        heure: '11:00',
        statut: 'Refusée',
        specialite: 'Orthopédie'
    },
    {
        id: 11,
        dateDemande: '2024-08-03',
        heure: '12:30',
        statut: 'Acceptée',
        specialite: 'Cardiologie'
    }


];

export const RV_MOCK: RvModel[] = [
     {
      id: 1,
      dateRv: "2025-01-28",
      heure: "09:00",
      specialite: "Dermatologie",
      medecin: "Dr. Dupont",
      motif: "Contrôle annuel"
    },
    {
      id: 2,
      dateRv: "2025-02-10",
      heure: "11:30",
      specialite: "Cardiologie",
      medecin: "Dr. Martin",
      motif: "Douleurs thoraciques"
    },
    {
      id: 3,  
      dateRv: "2025-03-05",
      heure: "14:00",
      specialite: "Neurologie",
      medecin: "Dr. Bernard",
      motif: "Maux de tête fréquents"
    },
    {
      id: 4,
      dateRv: "2025-03-20",
      heure: "10:15",
      specialite: "Pédiatrie",
      medecin: "Dr. Petit",
      motif: "Vaccination"
    }
];