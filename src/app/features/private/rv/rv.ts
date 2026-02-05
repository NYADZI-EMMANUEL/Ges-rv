import { Component } from '@angular/core';
import { RvModel, SpecialiteModel } from '../models/demande.models';

@Component({
  selector: 'app-rv',
  imports: [],
  templateUrl: './rv.html',
  styleUrl: './rv.css',
})
export class Rv {
  rvs: RvModel[] = [
    {
      id: 1,
      dateRv: "2025-01-28",
      heure: "09:00",
      specialite: SpecialiteModel.DERMATOLOGIE,
      medecin: "Dr. Dupont",
      motif: "Contrôle annuel"
    },
    {
      id: 2,
      dateRv: "2025-02-10",
      heure: "11:30",
      specialite: SpecialiteModel.CARDIOLOGIE,
      medecin: "Dr. Martin",
      motif: "Douleurs thoraciques"
    },
    {
      id: 3,  
      dateRv: "2025-03-05",
      heure: "14:00",
      specialite: SpecialiteModel.NEUROLOGIE,
      medecin: "Dr. Bernard",
      motif: "Maux de tête fréquents"
    },
    {
      id: 4,
      dateRv: "2025-03-20",
      heure: "10:15",
      specialite: SpecialiteModel.PEDIATRIE,
      medecin: "Dr. Petit",
      motif: "Vaccination"
    }

  ];

}