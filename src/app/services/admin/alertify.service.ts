import { Injectable } from '@angular/core';
declare var alertify: any;

@Injectable({
  providedIn: 'root'
})
export class AlertifyService {

  constructor() { }

  message(message: string, messageType: MessageType, positon: Position, delay: number=3,dismissOthers:
    boolean=false){
    alertify.set('notifier','delay',delay)
    alertify.set('notifier','position', positon);
  alertify[messageType](message);
  }
}
export enum MessageType{
Error="error",
Message="message",
Notify="notify",
Success="success",
warning="warning"
}
export enum Position{
  TopCenter="top-center",
  TopRight="top-right",
  TopLeft="top-left",
  bottomCenter="bottom-center",
  bottonLeft="bottom-left",
  bottonRight="bottom-right"
}