import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { UserService } from '../../../services/common/models/user.service';
import { AuthService, _isAuthenticated } from '../../../services/common/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SocialAuthService, SocialUser ,GoogleSigninButtonModule, FacebookLoginProvider} from '@abacritt/angularx-social-login';
import { UserAuthService } from '../../../services/common/models/user-auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'] 
}) 

export class LoginComponent extends BaseComponent implements OnInit {
  constructor(private userAuthService: UserAuthService,
     spinner: NgxSpinnerService, 
     private authService: AuthService, 
     private activatedRoute: ActivatedRoute,
     private router: Router,
     private socialAuthService: SocialAuthService)
      {
    super(spinner)
    this.socialAuthService.authState.subscribe(async(user: SocialUser) => {
      console.log(user)
      this.showSpinner(SpinnerType.BallAtom);
      switch (user.provider) {
        case "GOOGLE":
          await userAuthService.googleLogin(user, () => {
            this.authService.identityCheck();
            this.hideSpinner(SpinnerType.BallAtom);
          })
          break;
        case "FACEBOOK":
          //await userService.facebookLogin(user, () => { 
            // this.authService.identityCheck();
            // this.hideSpinner(SpinnerType.BallAtom);   
          //})
          break;
      }
    });
    
  }
  ngOnInit(): void {
  }
  async login(UsernameOrEmail: string, Password: string) {
    this.showSpinner(SpinnerType.BallAtom);
    await this.userAuthService.login(UsernameOrEmail, Password, () => {
      this.authService.identityCheck();
      this.activatedRoute.queryParams.subscribe(params=>{
        const returnUrl : string = params["returnUrl"];
        if(returnUrl){
          this.router.navigate([returnUrl])
        }
      });
      this.hideSpinner(SpinnerType.BallAtom);
  });
  }
  // facebookLogin(){
  //   this.socialAuthService.signIn(FacebookLoginProvider.PROVIDER_ID)
  // }
}