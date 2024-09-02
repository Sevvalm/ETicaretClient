import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Create_Order } from '../../../contracts/Order/create-order';
import { firstValueFrom, Observable } from 'rxjs';
import { List_Order } from '../../../contracts/Order/list-order';
import { SingleOrder } from '../../../contracts/Order/single-order';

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

    async getAllOrders(page: number = 0, size: number = 5, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void): Promise<{ totalOrderCount: number, orders: List_Order[] }>{
      const observable : Observable<{ totalOrderCount: number, orders: List_Order[] }> = await this.httpClientService.get({
        controller: "orders",
        action : "GetAllOrders",
        queryString: `page=${page}&size=${size}`
      })
      const promiseData =firstValueFrom(observable);
      promiseData.then(value => successCallBack())
            .catch(error => errorCallBack(error));
      return await promiseData;
    }

    async getOrderById(id: string, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void){
      const observable: Observable<SingleOrder> = this.httpClientService.get<SingleOrder>({
        controller: "orders"
      },id)
      try {
        const promiseData = await firstValueFrom(observable);
        successCallBack?.();
        return promiseData;
      } catch (error) {
        errorCallBack?.(error.message);  
      }
    }
}
