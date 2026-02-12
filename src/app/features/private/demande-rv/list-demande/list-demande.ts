import { Component, OnDestroy, OnInit } from '@angular/core';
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
export class ListDemande implements OnInit, OnDestroy {
  demandeResponse?: DemandeListResponse;
  filter: DemandeRvFilter = {
    specialite: '',
    statut: '',
  };
  constructor(private demandeService: Demande) {

  }
  ngOnDestroy(): void {
    alert('ListDemande component is being destroyed');
  }
  private loadDemandes() {
    this.demandeResponse = this.demandeService.getDemandes( this.filter );
  }
  ngOnInit(): void {
    this.loadDemandes();
  }
  onFilterStatusChange() {
    this.loadDemandes();
  }

  OnPaginate(page: number) {
    this.filter.pages = page;
    this.loadDemandes();

  }
  get activePrecedentePage(): boolean {
    return (this.filter.pages !== undefined && this.filter.pages > 1);
  }
  get activeSuivantePage(): boolean {
    return (this.filter.pages !== undefined && this.demandeResponse !== undefined && this.filter.pages < this.demandeResponse.totalPages);
  }

}

