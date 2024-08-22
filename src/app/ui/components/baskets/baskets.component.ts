import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { List_Basket_Item } from '../../../contracts/Basket/list-basket-item';
import { BasketService } from '../../../services/common/basket.service';
import { Update_Item_Quantity } from '../../../contracts/Basket/update-item-quantity';
import { OrderService } from '../../../services/common/models/order.service';
import { Create_Order } from '../../../contracts/Order/create-order';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../../services/ui/custom-toastr.service';
import { Router } from '@angular/router';

declare var $:any;

@Component({
  selector: 'app-baskets',
  templateUrl: './baskets.component.html',
  styleUrl: './baskets.component.scss'
})
export class BasketsComponent extends BaseComponent implements OnInit{
constructor(spinner: NgxSpinnerService,
  private basketService: BasketService,
  private cdr : ChangeDetectorRef,
  private orderService : OrderService,
  private toasterService : CustomToastrService,
  private router : Router
  ){
super(spinner);
  }
basketItems: List_Basket_Item[];
async ngOnInit(): Promise<void> {
    this.showSpinner(SpinnerType.BallAtom);
    this.basketItems = await this.basketService.getBasketItem();  
    this.cdr.markForCheck();
    this.hideSpinner(SpinnerType.BallAtom);
   
  }

  async changeQuantity(object: any) {
    this.showSpinner(SpinnerType.BallAtom)
    const basketItemId: string = object.target.attributes["id"].value;
    const quantity: number = object.target.value;

    const basketItem: Update_Item_Quantity = new Update_Item_Quantity();
    basketItem.BasketItemId = basketItemId;
    basketItem.Quantity = quantity;
    await this.basketService.updateQuantity(basketItem);
    this.hideSpinner(SpinnerType.BallAtom)
  }

async removeBasketItem(BasketItemId: string){
  this.showSpinner(SpinnerType.BallAtom);
  await this.basketService.deleteItem(BasketItemId);
  $("."+ BasketItemId).fadeOut(500, ()=>this.hideSpinner(SpinnerType.BallAtom));
  }

  shoppingComplete(){
this.showSpinner(SpinnerType.BallAtom);
const order : Create_Order = new Create_Order();
order.Address ="deneme",
order.Description= "bos"
this.orderService.createOrder(order);
this.hideSpinner(SpinnerType.BallAtom);
this.toasterService.message("Sipariş Oluşturuldu!","Sipariş Alınmıştır!",{
messageType : ToastrMessageType.Info,
position: ToastrPosition.TopRight,
});
this.router.navigate(["/"]);  //ana sayfaya yönlendirir
  }
}