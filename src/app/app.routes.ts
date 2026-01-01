import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { UserInitialLandingPageComponent } from './user-initial-landing-page/user-initial-landing-page.component';
import { UserInteractionPageComponent } from './user-interaction-page/user-interaction-page.component';

export const routes: Routes = [
{ path: 'index', component: HomeComponent },
{ path: 'home', component: UserInitialLandingPageComponent },
{ path: 'userInteraction',component: UserInteractionPageComponent},
{path: '', redirectTo: '/index', pathMatch: 'full'  } 
];
