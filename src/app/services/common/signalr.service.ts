import { Inject, Injectable } from '@angular/core';
import { tick } from '@angular/core/testing';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { error } from 'console';
import { retry } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
constructor(@Inject("baseSingalRUrl") private baseSingalRUrl: string){}


  start(hubUrl: string){
    hubUrl = this.baseSingalRUrl + hubUrl ;
   
      const builder : HubConnectionBuilder = new HubConnectionBuilder();

      const hubConnection : HubConnection = builder.withUrl(hubUrl)
      .withAutomaticReconnect().build();
      
      hubConnection.start().then(()=> console.log("Connected"))
      .catch(error => setTimeout(() => this.start(hubUrl),2000))

      hubConnection.onreconnected(connectionId => console.log("Reconnected"));
      hubConnection.onreconnecting(error => console.log("Reconnecting"));
      hubConnection.onclose(error => console.log("Close reconnection"))
    return hubConnection;
    }

    invoke(hubUrl:string,procedureName: string, message: any, successCallBack?: (value) => void , errorCallBack?: (error)=> void)
    {
      this.start(hubUrl).invoke(procedureName,message)
      .then(successCallBack)
      .catch(errorCallBack);
    }
  
    on(hubUrl:string,procedureName: string, callBack? : (...message : any) => void){
      this.start(hubUrl).on(procedureName,callBack);
    }
  }

  

//-->start() fonks. başlatılmış bir hub dönecek

//-->invoke() fonks. signalR üzerinden herhangi bir client'ın 
//diğer client'lara mesaj gönderme ihtiyacı olursa invoke kullanılabilir 

//--> on() fonks. serverdan gelecek olan anlık mesajları 
//runtime'da anlık olarak yakalamamızı sağlayacak olan temel alıcı fonks. tanımlamamızı sağlayan bir fonksiyondur

//(...message) ...-> c#'ta params'a karşılık geliyor yani bu yapıyı bir dizi olarak twanımlanmasını sağlıyor