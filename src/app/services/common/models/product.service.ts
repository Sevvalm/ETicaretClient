import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Create_Product } from '../../../contracts/create_product';
import { HttpErrorResponse } from '@angular/common/http';
import { List_Product } from '../../../contracts/list-product';
import { Observable, firstValueFrom } from 'rxjs';
import { AlertifyService } from '../../admin/alertify.service';
import { ListProductImages } from '../../../contracts/list-product-images';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private alertify:AlertifyService,private httpClientService: HttpClientService) { }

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

  async read(page: number = 0, size: number = 5,successCallBack?: () => void, errorCallBack?: 
  (errorMessage: string) => void) {
    const promiseData: Promise<{totalCount:number, products:List_Product[]}> = this.httpClientService.
    get<{totalCount:number, products:List_Product[]}>({
      controller: "products",
      action:"getall",
      queryString: `page=${page}&size=${size}`
    }).toPromise()
      .then(d => {
        if (d) 
        {successCallBack?.();
          return d;
        } 
        else 
        {
          throw new Error("Data is undefined");
        }
      })
      .catch((errorResponse: HttpErrorResponse) => {errorCallBack?.(errorResponse.message);
        throw errorResponse;
      }); 
    return await promiseData;
  }

async delete(id){
const deleteObservable:Observable<any> =this.httpClientService.delete<any>({
  controller:"products",
  action : "DeleteProduct"
},id)

await firstValueFrom(deleteObservable);
}
// ListProductImages

async readImages(id: string, successCallBack?: () => void): Promise<ListProductImages[]> {
  const getObservable: Observable<ListProductImages[]> = this.httpClientService.get<ListProductImages[]>({
    action: "getproductimages",
    controller: "products"
  }, id);

  const images: ListProductImages[] = await firstValueFrom(getObservable);
  successCallBack();
  return images;
}

async deleteImage(id: string, imageId: string, successCallBack?: () => void) {
  const deleteObservable = this.httpClientService.delete({
    action: "DeleteProductImages",
    controller: "products",
    queryString: `imageId=${imageId}`
  }, id)
  await firstValueFrom(deleteObservable);
  successCallBack();
}
}
