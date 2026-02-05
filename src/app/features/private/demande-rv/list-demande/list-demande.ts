import { Component, OnInit } from '@angular/core';
import { DEMANDES_MOCK } from '../../../../mocks/demande.mock';
import { DemandeListResponse, DemandeListRvModel, DemandeRvFilter } from '../../models/demande.models';
import { Demande } from '../services/demande';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-demande',
  imports: [ FormsModule],
  templateUrl: './list-demande.html',
  styleUrls: ['./list-demande.css'],
})
export class ListDemande implements OnInit {
  demandeResponse?: DemandeListResponse;
  filter: DemandeRvFilter = {
    specialite: '',
    statut: '',
  };
  constructor(private demandeService: Demande) {

  }
  ngOnInit(): void {
    this.demandeResponse = this.demandeService.getDemandes( this.filter );
  }
  onFilterStatusChange() {
    this.demandeResponse = this.demandeService.getDemandes( this.filter );  
  }
}

