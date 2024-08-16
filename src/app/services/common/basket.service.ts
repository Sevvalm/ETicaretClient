// import { Injectable } from '@angular/core';
// import { HttpClientService } from './http-client.service';
// import { firstValueFrom, Observable } from 'rxjs';
// import { List_Basket_Item } from '../../contracts/Basket/list-basket-item';
// import { Add_Basket_Item } from '../../contracts/Basket/add-basket-item';
// import { Update_Item_Quantity } from '../../contracts/Basket/update-item-quantity';

// @Injectable({
//   providedIn: 'root'
//   //providedIn parametresi sayesinde bu servislerin disaridan cagirilabilir inject edilebilir oludugu bildirilir
// })
// export class BasketService {

//   constructor(private httpClientService : HttpClientService) { }

//   async getBasketItem(): Promise<List_Basket_Item[]> {
//       const observable: Observable<List_Basket_Item[]> = this.httpClientService.get({
//         controller: "Baskets"
//       });
//       return await firstValueFrom(observable);   
//   }

//   async addBasketItem(basketItem: Add_Basket_Item): Promise<void>{
//     const observable : Observable<any> = this.httpClientService.post({
//       controller: "baskets",
//       action: "AddItemToBasket"
//     },basketItem)
//     await firstValueFrom(observable);
//   }

//   async updateQuantity(basketItem: Update_Item_Quantity): Promise<void>{
//     const observable : Observable<any> = this.httpClientService.put({
//       controller: "baskets",
//       action:"UpdateQuantity"
//     },basketItem)
//     await firstValueFrom(observable);
//   }

//   async deleteItem (basketItemId: string){
//     const observable : Observable<any>= this.httpClientService.delete({
//       controller: "baskets",
//       action:"RemoveBasketItem"
//     },basketItemId)
//     await firstValueFrom(observable);

//   }
// }
import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { firstValueFrom, Observable, of } from 'rxjs';
import { List_Basket_Item } from '../../contracts/Basket/list-basket-item';
import { Add_Basket_Item } from '../../contracts/Basket/add-basket-item';
import { Update_Item_Quantity } from '../../contracts/Basket/update-item-quantity';
import { catchError, defaultIfEmpty } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BasketService {

  constructor(private httpClientService : HttpClientService) { }

  async getBasketItem(): Promise<List_Basket_Item[]> {
      const observable: Observable<List_Basket_Item[]> = this.httpClientService.get<List_Basket_Item[]>({
        controller: "Baskets"
      }).pipe(
        defaultIfEmpty([] as List_Basket_Item[]), // Tipi burada belirtiyoruz.
        catchError(() => of([] as List_Basket_Item[])) // Hata durumunda boş array döner.
      );
      return await firstValueFrom(observable);   
  }

  async addBasketItem(basketItem: Add_Basket_Item): Promise<void>{
    const observable : Observable<any> = this.httpClientService.post({
      controller: "baskets",
      action: "AddItemToBasket"
    },basketItem).pipe(
      catchError(err => {
        console.error(err); 
        return of(null); // Hata durumunda null döneriz.
      })
    );
    await firstValueFrom(observable);
  }

  async updateQuantity(basketItem: Update_Item_Quantity): Promise<void>{
    const observable : Observable<any> = this.httpClientService.put({
      controller: "baskets",
      action:"UpdateQuantity"
    },basketItem).pipe(
      catchError(err => {
        console.error(err);
        return of(null); // Hata durumunda null döneriz.
      })
    );
    await firstValueFrom(observable);
  }

  async deleteItem (basketItemId: string){
    const observable : Observable<any> = this.httpClientService.delete({
      controller: "baskets",
      action:"RemoveBasketItem"
    },basketItemId).pipe(
      catchError(err => {
        console.error(err);
        return of(null); // Hata durumunda null döneriz.
      })
    );
    await firstValueFrom(observable);
  }
}
