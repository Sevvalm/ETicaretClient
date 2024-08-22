import { Component, ViewChild } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { ListComponent } from './list/list.component';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent extends BaseComponent {

 constructor( spinner: NgxSpinnerService){
 super(spinner);

 //this.showSpinner(SpinnerType.BallAtom)
 }

}

