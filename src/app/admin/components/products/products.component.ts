import { Component, DebugElement } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpClientService } from '../../../services/common/http-client.service';
import { subscribe } from 'diagnostics_channel';
import { Product } from '../../../contracts/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})

export class ProductsComponent extends BaseComponent{
constructor(spinner:NgxSpinnerService, private httpClientService:HttpClientService){
super(spinner);

httpClientService.get<Product[]>({
  controller: "products",
 
}).subscribe(data => console.log(data));

//  httpClientService.post({
//   controller: "products"
// }, {
//   Name: "kalem",
//   Stock: "100",
//   Price: "15"
// }).subscribe(data => console.log(data));
// httpClientService.put({
//   controller: "products"
// },{
//   id: "BF57E9E1-1873-4D6D-66F9-08DC797F57A8",
//   name : "kalem",
//   price: "100",
//   stock: "10"
// }).subscribe();

// this.httpClientService.delete({
//   controller: "products"
// },"BF57E9E1-1873-4D6D-66F9-08DC797F57A8").subscribe();
// httpClientService.get({
//   fullEndPoint: "https://jsonplaceholder.typicode.com/posts"
// }).subscribe(data=> console.log(data));
this.showSpinner(SpinnerType.BallAtom)
}
}