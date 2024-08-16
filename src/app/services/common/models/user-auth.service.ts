import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../ui/custom-toastr.service';
import { defaultIfEmpty, firstValueFrom, Observable } from 'rxjs';
import { TokenResponse } from '../../../contracts/Token/token-response';
import { SocialUser } from '@abacritt/angularx-social-login';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {

  constructor(
    private httpClientService: HttpClientService, 
    private toasterService: CustomToastrService
  ) { }
  async login(userNameOrEmail: string, password: string, callBackFunction?: () => void): Promise<any> {
    try {
      const observable: Observable<any | TokenResponse> = this.httpClientService.post<any | TokenResponse>({
        controller: "auth",
        action: "login"
      }, { userNameOrEmail, password });
      const tokenResponse: TokenResponse = await firstValueFrom(observable.pipe(
        defaultIfEmpty(null) //Observable boşsa null döndür
      ));
      if (tokenResponse) {
        localStorage.setItem("accessToken", tokenResponse.token.accessToken);
        localStorage.setItem("refreshToken",tokenResponse.token.refreshToken);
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

  async refreshTokenLogin(refreshToken: string, callBackFunction?: (state) => void): Promise<any> {
    const observable: Observable<any | TokenResponse> = this.httpClientService.post({
  action:"refreshTokenLogin",
  controller: "auth"
},{refreshToken: refreshToken});
try {
  const tokenResponse: TokenResponse = await firstValueFrom(observable) as TokenResponse;
  if (tokenResponse) {
    localStorage.setItem("accessToken", tokenResponse.token.accessToken);
    localStorage.setItem("refreshToken", tokenResponse.token.refreshToken);
  }
  callBackFunction(tokenResponse ? true : false);
} catch {
  callBackFunction(false);
}}


 async googleLogin(user: SocialUser,callBackFunction?: () => void): Promise<any>{
  try{ 
    var observable : Observable<SocialUser| TokenResponse> = this.httpClientService.post<SocialUser| TokenResponse>({    
    controller: "auth",
    action: "googlelogin"    
  },user)
   const tokenResponse : TokenResponse = await firstValueFrom(observable) as TokenResponse;
  if(tokenResponse){
    localStorage.setItem("accessToken", tokenResponse.token.accessToken);
    localStorage.setItem("refreshToken",tokenResponse.token.refreshToken);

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
