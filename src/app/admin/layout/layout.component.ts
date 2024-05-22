import { Component } from '@angular/core';
import { AlertifyOptions, AlertifyService, MessageType, Position } from '../../services/admin/alertify.service';
import { delay } from 'rxjs';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {

  constructor(private Alertify:AlertifyService){}
  ngOnInit(): void {
    
    const options: AlertifyOptions =  {
      messageType: MessageType.Success,
      position: Position.BottomCenter,
      delay: 5,
     dismissOthers : true
    }

     this.Alertify.message("Merhaba",options);
  }
}