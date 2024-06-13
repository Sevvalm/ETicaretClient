import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { User } from '../../../entities/User/user';
import { Observable, firstValueFrom } from 'rxjs';
import { Create_User } from '../../../contracts/users/create-user';
import { Token } from '../../../contracts/Token/token';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../ui/custom-toastr.service';
import { TokenResponse } from '../../../contracts/Token/token-response';
@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpClientService: HttpClientService, private toasterService: CustomToastrService) { }

  async create(user: User): Promise<Create_User> {
    const observable: Observable<Create_User | User> = this.httpClientService.post<Create_User | User>({
      controller: "users"
    }, user);
    return await firstValueFrom(observable) as Create_User;
  }

  async login(userNameOrEmail: string, password: string, callBackFunction?: () => void): Promise<any> {
    const observable: Observable<any | TokenResponse> = this.httpClientService.post<any | TokenResponse>({
      controller: "users",
      action: "login"
    }, { userNameOrEmail, password })

   const tokenResponse: TokenResponse = await firstValueFrom(observable);
if(tokenResponse){
  localStorage.setItem("accessToken", tokenResponse.token.accessToken);
  this.toasterService.message("Kullanıcı Girişi Başarıyla Sağlanmıştır.","Giriş başarılı.",{
    messageType:ToastrMessageType.Success,
    position : ToastrPosition.TopRight
  })
}

    callBackFunction();

  }
}