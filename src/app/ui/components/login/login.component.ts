import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { UserService } from '../../../services/common/models/user.service';
import { AuthService, _isAuthenticated } from '../../../services/common/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SocialAuthService, SocialUser ,GoogleSigninButtonModule} from '@abacritt/angularx-social-login';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'] 
}) 

export class LoginComponent extends BaseComponent implements OnInit {
  constructor(private userService: UserService,
     spinner: NgxSpinnerService, 
     private authService: AuthService, 
     private activatedRoute: ActivatedRoute,
     private router: Router,
     private socialAuthService: SocialAuthService) {
    super(spinner)
    this.socialAuthService.authState.subscribe(async(user: SocialUser) => {
   
      console.log(user)
      this.showSpinner(SpinnerType.BallAtom);
      await userService.googleLogin(user,()=>{
        this.authService.identityCheck();
        this.hideSpinner(SpinnerType.BallAtom);
      });
      
    });
  }
  ngOnInit(): void {
  }
  async login(UsernameOrEmail: string, Password: string) {
    this.showSpinner(SpinnerType.BallAtom);
    await this.userService.login(UsernameOrEmail, Password, () => {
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
}