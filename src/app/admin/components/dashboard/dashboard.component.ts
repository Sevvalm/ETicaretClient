import { Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { SignalRService } from '../../../services/common/signalr.service';
import { ReceiveFunction } from '../../../constants/receive-function';
import { HubUrl } from '../../../constants/hub-url';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../../services/ui/custom-toastr.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent extends BaseComponent implements OnInit {

constructor(spinner:NgxSpinnerService , private toasterService: CustomToastrService,private singalRService: SignalRService){
  super(spinner);
}
ngOnInit(): void {
  this.singalRService.on(HubUrl.productHub,ReceiveFunction.ProductAddedMessageReceiveFunction, message=>{
    this.toasterService.message(message,"Ürün Oluşturuldu.",{
      messageType: ToastrMessageType.Info,
      position: ToastrPosition.TopRight
    })
  });
  this.singalRService.on(HubUrl.orderHub,ReceiveFunction.OrderAddedMessageReceiveFunction, message => {
    this.toasterService.message(message,"Yeni Sipariş Oluşturuldu.",{
      messageType: ToastrMessageType.Info,
      position: ToastrPosition.TopRight
    })
  });
}
}
