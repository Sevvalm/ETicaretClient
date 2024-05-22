import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from './services/ui/custom-toastr.service';
declare var $: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ETicaretClient';

constructor(){
  //constructor(private ToastrService:CustomToastrService)
  //{
  // ToastrService.message("Merhaba","Giriş",{
  //   messageType:ToastrMessageType.Error,
  //   position: ToastrPosition.BottomRight
  // });  
}
  ngOnInit() {
  
}
}
