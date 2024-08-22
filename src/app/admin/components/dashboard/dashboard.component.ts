import { Component, OnInit } from '@angular/core';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { SignalRService } from '../../../services/common/signalr.service';
import { ReceiveFunction } from '../../../constants/receive-function';
import { HubUrl } from '../../../constants/hub-url';
import { AlertifyService } from '../../../services/admin/alertify.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../../services/ui/custom-toastr.service';
//import { AlertifyService, MessageType, Position } from '../../services/admin/alertify.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent extends BaseComponent implements OnInit {

constructor(spinner:NgxSpinnerService , private toasterService: CustomToastrService,private singalRService: SignalRService){
  super(spinner);
  singalRService.start(HubUrl.productHub);
  singalRService.start(HubUrl.orderHub);
  
}

ngOnInit(): void {
  this.singalRService.on(ReceiveFunction.ProductAddedMessageReceiveFunction, message=>{
    this.toasterService.message(message,"Ürün Oluşturuldu.",{
      messageType: ToastrMessageType.Info,
      position: ToastrPosition.TopRight
    })
  });
  this.singalRService.on(ReceiveFunction.OrderAddedMessageReceiveFunction, message => {
    this.toasterService.message(message,"Yeni Sipariş Oluşturuldu.",{
      messageType: ToastrMessageType.Info,
      position: ToastrPosition.TopRight
    })
  });

}

}
