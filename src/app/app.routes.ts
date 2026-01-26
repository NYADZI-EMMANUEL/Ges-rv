import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { DemandeRv } from './features/demande-rv/demande-rv';
import { Patient } from './features/patient/patient';
import { Rv } from './features/rv/rv';
import { ListDemande } from './features/demande-rv/list-demande/list-demande';
import { FormDemande } from './features/demande-rv/form-demande/form-demande';
import { DossierPatient } from './features/patient/dossier-patient/dossier-patient';
import { Connexion } from './features/patient/connexion/connexion';
import { Inscription } from './features/patient/inscription/inscription';

export const routes: Routes = [

    {
        path:'Dashboard',
        component: Dashboard,
    },
    {
        path:'DossierPatient',
        component: DossierPatient
    },
    {
        path:'Rv',
        component: Rv
    },

    {
        path:'ListDemande',
        component: ListDemande
    },
    {
        path:'FormDemande',
        component: FormDemande
    },
    {
        path:'Connexion',
        component: Connexion
    },
    {
        path:'Inscription',
        component: Inscription
    },
    {
        path:'',
        redirectTo: 'Dashboard',
        pathMatch: 'full'
    }

   
];
