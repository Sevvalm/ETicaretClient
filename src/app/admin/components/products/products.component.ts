import { Component, DebugElement, ViewChild } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpClientService } from '../../../services/common/http-client.service';
import { subscribe } from 'diagnostics_channel';
import { Create_Product } from '../../../contracts/create_product';
import { ListComponent } from './list/list.component';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})

export class ProductsComponent extends BaseComponent{
constructor(spinner:NgxSpinnerService, private httpClientService:HttpClientService){
super(spinner);
//this.showSpinner(SpinnerType.BallAtom)
}
@ViewChild(ListComponent) listComponents:ListComponent
createdProduct(createdproduct: Create_Product){
this.listComponents.getProducts();
}
}