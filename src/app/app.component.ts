import { Component, ViewChild } from '@angular/core';
import { AuthService } from './services/common/auth.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from './services/ui/custom-toastr.service';
import { Router } from '@angular/router';
import { ComponentName, DynamicComponentLoadingService } from './services/common/dynamic-component-loading.service';
import { DynamicLoadComponentDirective } from './directives/common/dynamic-load-component.directive';
declare var $: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'] // 'styleUrl' yerine 'styleUrls' olmalı
})
export class AppComponent {
  title = 'ETicaretClient';

  @ViewChild(DynamicLoadComponentDirective, {static:true})
  dynamicLoadComponentDirevtive: DynamicLoadComponentDirective;

  // html de erişebilmek için public olmalı
  constructor(public authService: AuthService, 
    private toasterService: CustomToastrService, 
    private router: Router // Router burada enjekte edilmelidir
    , private dynamicComponentLoadingService: DynamicComponentLoadingService
  ) {
    authService.identityCheck();
  }
  signOut() {
    localStorage.removeItem("accessToken");
    this.authService.identityCheck();
    this.router.navigate([""]);
    this.toasterService.message("Oturum kapatılmıştır!", "Oturum Kapatıldı", {
      messageType: ToastrMessageType.Warning,
      position: ToastrPosition.TopRight
    });
  }

  loadComponent(){
    this.dynamicComponentLoadingService.loadComponent(ComponentName.BasketsComponent,
      this.dynamicLoadComponentDirevtive.viewContainerRef)
  }
}
