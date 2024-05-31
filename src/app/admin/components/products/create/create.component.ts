import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ProductService } from '../../../../services/common/models/product.service';
import { Create_Product } from '../../../../contracts/create_product';
import { parse } from 'path';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from '../../../../base/base.component';
import { AlertifyService, MessageType, Position } from '../../../../services/admin/alertify.service';
import { List_Product } from '../../../../contracts/list-product';
import { FileUploadOptions } from '../../../../services/common/file-upload/file-upload.component';
@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent extends BaseComponent implements OnInit{

constructor(spinner:NgxSpinnerService, private productService: ProductService, private alertify: AlertifyService){
  super(spinner);
}
ngOnInit(): void {
}

@Output() createdProduct : EventEmitter<Create_Product> = new EventEmitter();
//selecterla bunu refarans eden product componentte prod.comp'un html'inde yakalanması gerek
@Output() fileUploadOptions : Partial<FileUploadOptions> = {
  action: "upload",
  controller: "products",
  explanation: "Resimleri sürükleyin veya seçin",
  isAdminPage: true,
  accept: ".png , .jpg , .jpeg "
}

create(name:HTMLInputElement, stock:HTMLInputElement, price:HTMLInputElement){
  this.showSpinner(SpinnerType.BallAtom);
  const createProduct:Create_Product = new Create_Product();
  createProduct.name= name.value;
  createProduct.stock= parseInt(stock.value);
  createProduct.price = parseFloat(price.value);

  this.productService.create(createProduct, ()=> {
    this.hideSpinner(SpinnerType.BallAtom)
    this.alertify.message("ürün başarıyla eklenmiştir!",{
      dismissOthers: true,
      messageType: MessageType.Success,
      position: Position.TopRight,
      delay: 0
    });
    this.createdProduct.emit(createProduct);
  },errorMessage =>{
     this.alertify.message(errorMessage,
      {
      dismissOthers:true,
      messageType: MessageType.Error,
      position: Position.TopRight,
      delay:0
     });
  });
}
}
