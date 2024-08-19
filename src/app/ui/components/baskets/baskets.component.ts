import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { List_Basket_Item } from '../../../contracts/Basket/list-basket-item';
import { BasketService } from '../../../services/common/basket.service';
import { Update_Item_Quantity } from '../../../contracts/Basket/update-item-quantity';

declare var $:any;

@Component({
  selector: 'app-baskets',
  templateUrl: './baskets.component.html',
  styleUrl: './baskets.component.scss'
})
export class BasketsComponent extends BaseComponent implements OnInit{
  constructor(spinner: NgxSpinnerService,
    private basketService: BasketService,
  private cdr : ChangeDetectorRef){
         super(spinner);
  }
basketItems: List_Basket_Item[];
async ngOnInit(): Promise<void> {
    this.showSpinner(SpinnerType.BallAtom);
    this.basketItems = await this.basketService.getBasketItem();  
    console.log(this.basketItems);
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
}