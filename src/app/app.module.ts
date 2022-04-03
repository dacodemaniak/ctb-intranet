import { HttpInterceptorService } from './shared/services/http-interceptor.service';
import { UserModule } from './core/modules/user/user.module';
import { BenevoleModule } from './core/modules/benevole/benevole.module';
import { AppInitService } from './shared/services/app-init.service';
import { MaterialModule } from './shared/ui/material/material.module';
import { SharedModule } from './shared/shared.module';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule, APP_INITIALIZER } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { AssociationModule } from './core/modules/association/association.module';
import { PosteModule } from './core/modules/poste/poste.module';
import { ParamModule } from './core/modules/param/param.module';
import { OrientationModule } from './core/modules/orientation/orientation.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { RequiredFieldDirective } from './shared/directives/required-field.directive';

import { MomentModule } from 'ngx-moment';
import { BackButtonDisableModule } from 'angular-disable-browser-back-button';
import { BackButtonDirective } from './shared/directives/back-button.directive';
import { rememberMeProvider } from './core/modules/user/services/user.service';

export function initializeApp(appInitService: AppInitService): any {
  return (): Promise<void> => {
    return appInitService.init();
  };
}

@NgModule({
  declarations: [
    AppComponent,
    BackButtonDirective,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    SharedModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production }),
    AssociationModule,
    PosteModule,
    OrientationModule,
    BenevoleModule,
    ParamModule,
    UserModule,
    HttpClientModule,
    ReactiveFormsModule,
    MomentModule.forRoot(),
    BackButtonDisableModule.forRoot(),
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [
        AppInitService
      ],
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorService,
      multi: true
    },
    rememberMeProvider
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
