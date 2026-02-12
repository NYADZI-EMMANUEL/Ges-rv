import { Injectable } from '@angular/core';
import { DEMANDES_MOCK } from '@mocks';
import { DemandeRvFilter,DemandeListRvModel , DemandeListResponse } from '../../models/demande.models';
import { environment } from '../../../../../environments/environment.development';


@Injectable({
  providedIn: 'root',
})
export class Demande {

  constructor() { }

  public getDemandes(filter: DemandeRvFilter): DemandeListResponse {
    let demandes = [...DEMANDES_MOCK];

    setTimeout(() => {
      console.log('appel backend---', demandes);
    }, 5000);
    if (filter.statut) {
      demandes = demandes.filter(d => d.statut === filter.statut);
    }
    if (filter.specialite) {
      demandes = demandes.filter(d => d.specialite === filter.specialite);
    }
    
    const pages =filter.pages || 1;
    const size = filter.size || environment.limit || 5;
    const startIndex = (pages - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);
    const demandesByPage = demandes.slice(startIndex, endIndex);
    const pagesArray = Array.from({length: totalPages}, (_, i) => i + 1);
    return {
      data: demandesByPage,
      totalPages: totalPages,
      currentPage: pages,
      totalItems: demandes.length,
      pages: pagesArray
    };
  }
      
  
}
