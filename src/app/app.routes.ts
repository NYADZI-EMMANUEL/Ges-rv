import { Routes } from '@angular/router';
import { Dashboard } from './features/private/dashboard/dashboard';
import { Private } from './features/private/private';
import { Rv } from './features/private/rv/rv';
import { DemandeRv } from './features/private/demande-rv/demande-rv';
import { DossierPatient } from './features/private/dossier-patient/dossier-patient';
import { Public } from './features/public/public';
import { Connexion } from './features/public/connexion/connexion';
import { Inscription } from './features/public/inscription/inscription';
import { ListDemande } from './features/private/demande-rv/list-demande/list-demande';
import { FormDemande } from './features/private/demande-rv/form-demande/form-demande';
import { isConnectGuard } from './core/guards/is-connect-guard';

export const routes: Routes = [

   {
        path: 'Private',
        component:Private,
        canActivate: [isConnectGuard],
        canActivateChild: [isConnectGuard],
        children: [
            {
                path: '',
                redirectTo: 'Dashboard',
                pathMatch: 'full'
            },
            {
                path: 'Dashboard',
                component: Dashboard
            },
            {
                path: 'Rv',
                component:Rv
            },
            {
                path:'DemandeRv',
                component:DemandeRv,
                children:[
                    {
                        path:'ListDemande',
                        component: ListDemande
                    },
                    {
                        path:'FormDemande',
                        component: FormDemande
                    }
                ]
            },
            {
                path:'DossierPatient',
                component:DossierPatient
            },
        ]

    },
    {
        path:'Public',
        component:Public,
        children:[
            {
                path:'',
                redirectTo:'Connexion',
                pathMatch:'full'
            },
            {
                path:'Connexion',
                component:Connexion
            },
            {
                path:'Inscription',
                component:Inscription
            },

        ]
    },
    {path:'', redirectTo:'Public', pathMatch:'full'},
    {path:'**', redirectTo:'/Public/Connexion'},
];
