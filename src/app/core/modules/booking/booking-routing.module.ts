import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { HasUserGuard } from './../user/guards/has-user.guard';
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
      pathMatch: 'full',
      canActivate: [HasUserGuard]
    },
    {
      path: '**',
      redirectTo: 'home',
      pathMatch: 'full'
    }
  ];
}
