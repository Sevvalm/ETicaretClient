import { Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
//import { AlertifyService, MessageType, Position } from '../../services/admin/alertify.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent extends BaseComponent implements OnInit {

constructor(spinner:NgxSpinnerService){
  super(spinner);
  //this.showSpinner(SpinnerType.Pacman)
}

ngOnInit(): void {
}

// n(){
//   this.Alertify.message("Merhaba",MessageType.Success, Position.bottomCenter,5,true)
// }

// m(){
// this.Alertify.dismiss();
// }
}
