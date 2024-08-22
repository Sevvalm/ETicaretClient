import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Create_Order } from '../../../contracts/Order/create-order';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private httpClientService : HttpClientService) { }

  async createOrder(order: Create_Order): Promise<void>{
    const observable : Observable<any> = await this.httpClientService.post({
      controller:"orders",
      action: "CreateOrder"
    },order)
    await firstValueFrom(observable);  
    }
}
