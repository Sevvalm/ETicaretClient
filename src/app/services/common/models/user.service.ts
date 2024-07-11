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
}