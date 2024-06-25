import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { User } from '../../../entities/User/user';
import { Observable, firstValueFrom } from 'rxjs';
import { Create_User } from '../../../contracts/users/create-user';
import { Token } from '../../../contracts/Token/token';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../ui/custom-toastr.service';
import { TokenResponse } from '../../../contracts/Token/token-response';
import { SocialUser } from '@abacritt/angularx-social-login';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(
    private httpClientService: HttpClientService, 
    private toasterService: CustomToastrService
  ) { }

  async create(user: User): Promise<Create_User> {
    try {
      const observable: Observable<Create_User | User> = this.httpClientService.post<Create_User | User>({
        controller: "users"
      }, user);
      return await firstValueFrom(observable) as Create_User;
    } catch (error) {
      console.error('Create user failed:', error);
      throw error;  
    }
  }

  async login(userNameOrEmail: string, password: string, callBackFunction?: () => void): Promise<any> {
    try {
      const observable: Observable<any | TokenResponse> = this.httpClientService.post<any | TokenResponse>({
        controller: "users",
        action: "login"
      }, { userNameOrEmail, password });
      const tokenResponse: TokenResponse = await firstValueFrom(observable);
      if (tokenResponse) {
        localStorage.setItem("accessToken", tokenResponse.token.accessToken);
        this.toasterService.message("Kullanıcı Girişi Başarıyla Sağlanmıştır.", "Giriş başarılı.", {
          messageType: ToastrMessageType.Success,
          position: ToastrPosition.TopRight
        });
      }
      if (callBackFunction) {
        callBackFunction();
      }
    } catch (error) {
      console.error('Login failed:', error);
      this.toasterService.message("Giriş başarısız.", "Hata", {
        messageType: ToastrMessageType.Error,
        position: ToastrPosition.TopRight
      });
      throw error; // Hatanın nerede oluştuğunu anlamak için hata fırlatılır.
    }
  }
 async googleLogin(user: SocialUser,callBackFunction?: () => void): Promise<any>{
  try{ 
    debugger;
    var observable : Observable<SocialUser| TokenResponse> = this.httpClientService.post<SocialUser| TokenResponse>({
    
    action: "googlelogin",
    controller: "users",
    
  },user)
   const tokenResponse : TokenResponse = await firstValueFrom(observable) as TokenResponse;
  if(tokenResponse){
    localStorage.setItem("accessToken", tokenResponse.token.accessToken);
    this.toasterService.message("Google üzerinden giriş başarılı.","Griş Başarılı",{
      messageType: ToastrMessageType.Success,
      position: ToastrPosition.TopRight
    });
  }
    if (callBackFunction) {
      callBackFunction();
  }
    } catch(error) {
      console.error('Login failed:', error);
      this.toasterService.message("Giriş başarısız.", "Hata", {
        messageType: ToastrMessageType.Error,
        position: ToastrPosition.TopRight
      });
      throw error; 
  }
}
}