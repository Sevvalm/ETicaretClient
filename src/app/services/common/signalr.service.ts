import { Inject, Injectable } from '@angular/core';
import { tick } from '@angular/core/testing';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { error } from 'console';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
constructor(@Inject("baseSingalRUrl") private baseSingalRUrl: string){}

  private _connection: HubConnection;
  get connection(): HubConnection{
    return this._connection;
  }

  start(hubUrl: string){
    hubUrl = this.baseSingalRUrl + hubUrl ;
    
    if(!this.connection || this._connection.state==HubConnectionState.Disconnected){
      //hubConnection nesnesi oluşturma
      const builder : HubConnectionBuilder = new HubConnectionBuilder();

      const hubConnection : HubConnection = builder.withUrl(hubUrl)
      .withAutomaticReconnect().build();
      
      hubConnection.start().then(()=> console.log("Connected"))
      .catch(error => setTimeout(() => this.start(hubUrl),2000))

      this._connection = hubConnection;

      }
      this._connection.onreconnected(connectionId => console.log("Reconnected"));
      this._connection.onreconnecting(error => console.log("Reconnecting"));
      this._connection.onclose(error => console.log("Close reconnection"))
    }

    invoke(procedureName: string, message: any, successCallBack?: (value) => void , errorCallBack?: (error)=> void)
    {
      this.connection.invoke(procedureName,message)
      .then(successCallBack)
      .catch(errorCallBack);
    }
  
    on(procedureName: string, callBack? : (...message : any) => void){
      this.connection.on(procedureName,callBack);
    }
  }

  

//-->start() fonks. başlatılmış bir hub dönecek

//-->invoke() fonks. signalR üzerinden herhangi bir client'ın 
//diğer client'lara mesaj gönderme ihtiyacı olursa invoke kullanılabilir 

//--> on() fonks. serverdan gelecek olan anlık mesajları 
//runtime'da anlık olarak yakalamamızı sağlayacak olan temel alıcı fonks. tanımlamamızı sağlayan bir fonksiyondur

//(...message) ...-> c#'ta params'a karşılık geliyor yani bu yapıyı bir dizi olarak twanımlanmasını sağlıyor