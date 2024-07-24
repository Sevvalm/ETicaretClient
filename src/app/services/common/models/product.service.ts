import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Create_Product } from '../../../contracts/create_product';
import { HttpErrorResponse } from '@angular/common/http';
import { List_Product } from '../../../contracts/list-product';
import { Observable, firstValueFrom } from 'rxjs';
import { AlertifyService } from '../../admin/alertify.service';
import { ListProductImages } from '../../../contracts/list-product-images';
import { HtmlParser } from '@angular/compiler';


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

  
// Data is undefined at alertify hata düzeltmesi 
  async read(page: number = 0, size: number = 5, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void) {
    try {
      const promiseData: { totalProductCount: number, products: List_Product[] } = await firstValueFrom(
        this.httpClientService.get<{ totalProductCount: number, products: List_Product[] }>({
          controller: "products",
          action: "getall",
          queryString: `page=${page}&size=${size}`
        })
      );
      
      if (promiseData) {
        successCallBack?.();
        return promiseData;
      } else {
        throw new Error("Data is undefined");
      }
    } catch (errorResponse) {
      if (errorResponse instanceof HttpErrorResponse) {
        errorCallBack?.(errorResponse.message);
      } else {
        errorCallBack?.(errorResponse.toString());
      }
      throw errorResponse;
    }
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

async changeShowCaseImage(imageId: string, productId: string, successCallBack?: () => void): Promise<void> {
  const changeShowcaseImageObservable = this.httpClientService.get({
    controller: "products",
    action: "ChangeShowcaseImage",
    queryString: `imageId=${imageId}&productId=${productId}`
  });
  await firstValueFrom(changeShowcaseImageObservable);
  successCallBack();
}
}