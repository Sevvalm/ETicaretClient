import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Create_Product } from '../../../contracts/create_product';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClientService: HttpClientService) { }

  create(product: Create_Product, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void) {
    this.httpClientService.post({
      controller: 'products',
      action: 'CreateProduct'
    }, product).subscribe(result => {
      console.log(result);
      if (successCallBack) {
        successCallBack();
      }
    }, (errorResponse: HttpErrorResponse) => {
      const _error: Array<{ key: string, value: Array<string> }> = errorResponse.error;
      let message = '';
      _error.forEach((v) => {
        v.value.forEach((_v) => {
          message += `${_v}<br>`;
        });
      });
      if (errorCallBack) {
        errorCallBack(message);
      }
    });
  }
}
