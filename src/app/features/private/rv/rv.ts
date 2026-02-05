import { Component,OnInit } from '@angular/core';
import { RvModel} from '../models/demande.models';
import { RV_MOCK } from '../../../mocks/demande.mock';
import { RvService } from './rv.service';

@Component({
  selector: 'app-rv',
  imports: [],
  templateUrl: './rv.html',
  styleUrl: './rv.css',
})
export class Rv implements OnInit {
  rvs: RvModel[] = [];
  constructor(private rvService: RvService) {

  } 
  ngOnInit(): void {
    this.rvs = this.rvService.getRvs();
  }

  

}