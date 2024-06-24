import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../services/ui/custom-toastr.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from '../../base/base.component';
import { _isAuthenticated } from '../../services/common/auth.service';

export const authGuard: CanActivateFn = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> => 
  {
  //const jwtHelper = inject(JwtHelperService);
  const router = inject(Router);
  const toastrService = inject(CustomToastrService);
  const spinner = inject(NgxSpinnerService);

  spinner.show(SpinnerType.BallAtom);
  // const token: string = localStorage.getItem("accessToken");

  // let expired: boolean;
  // try {
  //   expired = jwtHelper.isTokenExpired(token);
  // } catch {
  //   expired = true;
  // }

  if (!_isAuthenticated) {
    await router.navigate(["login"], { queryParams: { returnUrl: state.url } });
    toastrService.message("Oturum açmanız gerekiyor!", "Yetkisiz Erişim!", {
      messageType: ToastrMessageType.Warning,
      position: ToastrPosition.TopRight
    });
    spinner.hide(SpinnerType.BallAtom);
    return false;
  }
  spinner.hide(SpinnerType.BallAtom);
  return true;
};
