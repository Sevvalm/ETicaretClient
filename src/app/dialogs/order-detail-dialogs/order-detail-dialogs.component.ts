import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { CustomToastrService } from '../../services/ui/custom-toastr.service';
import { BaseDialog } from '../base/base-dialog';
import { DialogService } from '../../services/common/dialog.service';
import { ProductService } from '../../services/common/models/product.service';
import { OrderService } from '../../services/common/models/order.service';
import { SingleOrder } from '../../contracts/Order/single-order';

@Component({
  selector: 'app-order-detail-dialogs',
  templateUrl: './order-detail-dialogs.component.html',
  styleUrl: './order-detail-dialogs.component.scss'
})
export class OrderDetailDialogsComponent extends BaseDialog<OrderDetailDialogsComponent>{
  constructor(dialogRef: MatDialogRef<OrderDetailDialogsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: OrderDetailDialogsComponent | string, 
    private orderService: OrderService){
    super(dialogRef)
  }
  singleOrder: SingleOrder;

  displayedColumns: string[] = ['name', 'price', 'quantity', 'totalPrice'];
  dataSource = [];
  clickedRows = new Set<any>();
  totalPrice: number;

  async ngOnInit(): Promise<void>{
await this.orderService.getOrderById(this.data as string);
this.dataSource = this.singleOrder.basketItems;
this.totalPrice = this.singleOrder.basketItems.map((basketItem, index) => basketItem.price * basketItem.quantity)
    .reduce((price, current) => price + current);
  }
}
export enum OrderDetailDataState{
  Close,
  OrderComplete
}

//OrderDetailDialogsComponent