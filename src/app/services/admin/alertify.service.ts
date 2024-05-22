import { Injectable } from '@angular/core';
declare var alertify: any;

@Injectable({
  providedIn: 'root'
})
export class AlertifyService {

  constructor() { }

  // message(message: string, messageType: MessageType, positon: Position, delay: number=3,dismissOthers:
  //   boolean=false)
  // message(message: string,options: Partial<AlertifyOptions>={}){
  //   alertify.set('notifier','delay',options.delay);
  //   alertify.set('notifier','position', options.position);
  //   const msj=alertify[options.messageType](message);
  //   if(options.dismisOthers){
  //     msj.dismissOthers();
  //   }
  // }
//   message(message: string, options: Partial<AlertifyOptions> = {}): void {
//     alertify.set('notifier', 'delay', options.delay);
//     alertify.set('notifier', 'position', options.position);

//     const messageType = options.messageType || MessageType.Message; // Varsayılan olarak MessageType.Message kullanılıyor
//     const msj = alertify[messageType](message);

//     if (options.dismisOthers) {
//       msj.dismissOthers();
//     }
//   }
//   dismiss(): void{
//     alertify.dismiss();
//   }
// }
// export class AlertifyOptions{
//   messageType:MessageType=MessageType.Message;
//   position:Position=Position.TopLeft;
//   delay:number=3;
//   dismisOthers:boolean=false;
// }
// export enum MessageType{
// Error="error",
// Message="message",
// Notify="notify",
// Success="success",
// warning="warning"
// }
// export enum Position{
//   TopCenter="top-center",
//   TopRight="top-right",
//   TopLeft="top-left",
//   bottomCenter="bottom-center",
//   bottonLeft="bottom-left",
//   bottonRight="bottom-right"
// }

message(message: string, options:AlertifyOptions) {
  alertify.set('notifier', 'delay', options.delay);
  alertify.set('notifier', 'position', options.position);
  const msj = alertify[options.messageType](message);
  if (options.dismissOthers)
    msj.dismissOthers();
}
dismiss() {
  alertify.dismissAll();
}
}

export class AlertifyOptions {
messageType: MessageType = MessageType.Message;
position: Position = Position.BottomLeft;
delay: number = 3;
dismissOthers: boolean = false;
}

export enum MessageType {
Error = "error",
Message = "message",
Notify = "notify",
Success = "success",
Warning = "warning"
}

export enum Position {
TopCenter = "top-center",
TopRight = "top-right",
TopLeft = "top-left",
BottomRight = "bottom-right",
BottomCenter = "bottom-center",
BottomLeft = "bottom-left"
}
