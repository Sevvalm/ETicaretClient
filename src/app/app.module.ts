import { NgModule } from '@angular/core';
import { BrowserModule} from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminModule } from './admin/admin.module';
import { UiModule } from './ui/ui.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { ToastrModule } from 'ngx-toastr';

import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { JwtModule } from '@auth0/angular-jwt';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FacebookLoginProvider, GoogleLoginProvider, GoogleSigninButtonModule, SocialAuthServiceConfig } from '@abacritt/angularx-social-login';
import { LoginComponent } from './ui/components/login/login.component';
import { LoginModule } from './ui/components/login/login.module';
import { HttpErrorHandlerInterceptorService } from './services/common/http-error-handler-interceptor.service';
import { DynamicLoadComponentDirective } from './directives/common/dynamic-load-component.directive';

// tokenGetter fonksiyonunu tanımla
//localStorage is not defined at JwtInterceptor.tokenGetter hata düzeltmesi
export function tokenGetter() {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    return localStorage.getItem("accessToken");
  }
  return null;
}


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DynamicLoadComponentDirective
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    AdminModule,
    UiModule,
    ToastrModule.forRoot(),
    NgxSpinnerModule,
    GoogleSigninButtonModule,
    HttpClientModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: tokenGetter, // tokenGetter fonksiyonunu kullan
        allowedDomains: ["localhost:7139"]
      }
    })
  ],
  providers: [
    provideHttpClient(withFetch()), //hata düzeltmesi
    {'provide': "baseUrl", useValue:"https://localhost:7139/api",multi:true},
    {'provide': "baseSinaglRUrl", useValue:"https://localhost:7139/", multi:true},
    {
      provide: "SocialAuthServiceConfig",
      useValue: {
        autoLogin: false,
        providers: [
          {
            id: GoogleLoginProvider.PROVIDER_ID,
            provider: new GoogleLoginProvider("427966830025-vlvi2r7lp3h8jbbka0udo1g5etc37tim.apps.googleusercontent.com")
          }//,
          // {
          //   id: FacebookLoginProvider.PROVIDER_ID,
          //   provider: new FacebookLoginProvider("id")
          // }
        ],
        onError: err => console.log(err)
      } as SocialAuthServiceConfig    
  },
  { provide: HTTP_INTERCEPTORS, useClass: HttpErrorHandlerInterceptorService, multi: true }
  
  ],
  bootstrap: [AppComponent] 
})
export class AppModule { }
