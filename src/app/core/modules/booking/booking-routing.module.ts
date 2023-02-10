import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { HasUserGuard } from './../user/guards/has-user.guard';
import { SettingsComponent } from './pages/settings/settings.component';
import { DirectComponent } from './pages/direct/direct.component';
@NgModule({
  imports: [RouterModule.forChild(BookingRoutingModule.routes)],
  exports: [RouterModule]
})
export class BookingRoutingModule {
  public static routes: Routes = [
    {
      path: '',
      redirectTo: 'home',
      pathMatch: 'full'
    },
    {
      path: 'home',
      component: HomeComponent,
      pathMatch: 'full'
    },
    {
      path: 'settings',
      component: SettingsComponent,
      pathMatch: 'full'
    },
    {
      path: 'direct',
      component: DirectComponent,
      pathMatch: 'full'
    },
    {
      path: '**',
      redirectTo: 'home',
      pathMatch: 'full'
    }
  ];
}
