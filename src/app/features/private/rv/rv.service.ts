import { Injectable } from '@angular/core';
import { RV_MOCK } from '../../../mocks/demande.mock';

@Injectable({
  providedIn: 'root',
})
export class RvService {
  constructor() { }
  public getRvs() {
    let rvs = RV_MOCK;
    return rvs;
  }
  
}
