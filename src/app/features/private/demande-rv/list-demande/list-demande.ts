import { Component } from '@angular/core';
import { DemandeListRvModel, StatutDemande, SpecialiteModel} from '../../models/demande.models';

@Component({
  selector: 'app-list-demande',
  imports: [],
  templateUrl: './list-demande.html',
  styleUrl: './list-demande.css',
})
export class ListDemande {
  demandes: DemandeListRvModel[] = [
    
    { id: 1, dateDemande: '2024-07-01', heure: '10:00', statut: StatutDemande.ACCEPTEE , specialite: SpecialiteModel.CARDIOLOGIE},
    { id: 2, dateDemande: '2024-07-05', heure: '14:00', statut: StatutDemande.EN_ATTENTE, specialite: SpecialiteModel.DERMATOLOGIE },
    { id: 3, dateDemande: '2024-07-10', heure: '09:30', statut: StatutDemande.EN_ATTENTE, specialite: SpecialiteModel.PEDIATRIE },
    { id: 4, dateDemande: '2024-07-15', heure: '11:15', statut: StatutDemande.REFUSEE, specialite: SpecialiteModel.NEUROLOGIE },
  ];

}
