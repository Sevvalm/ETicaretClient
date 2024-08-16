import { Injectable, Type, ViewContainerRef } from '@angular/core';
import { BasketsComponent } from '../../ui/components/baskets/baskets.component';

@Injectable({
  providedIn: 'root'
})
export class DynamicComponentLoadingService {

  constructor() { }
//ViewContainerRef: Dinamik olarak yüklenecek componenti içerisinde barındıran container'dır. 
//Her dinamik yükleme sürecinde önceki view'leri clear etmemiz gerekmektedir(viewContainerRef.clear())

  async loadComponent(component:ComponentName, viewContainerRef: ViewContainerRef ){
    let _component : any = null;

    switch(component){
      case ComponentName.BasketsComponent:
        _component= (await import("../../ui/components/baskets/baskets.component")).BasketsComponent;
    }
    viewContainerRef.clear();
   return viewContainerRef.createComponent(_component as Type<any>)  
  }
}

export enum ComponentName {
  BasketsComponent
}