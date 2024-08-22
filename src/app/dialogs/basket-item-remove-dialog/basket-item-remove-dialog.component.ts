import { Component, Inject, OnDestroy } from '@angular/core';
import { BaseDialog } from '../base/base-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

declare var $: any

@Component({
  selector: 'app-basket-item-remove-dialog',
  templateUrl: './basket-item-remove-dialog.component.html',
  styleUrl: './basket-item-remove-dialog.component.scss'
})
export class BasketItemRemoveDialogComponent extends BaseDialog<BasketItemRemoveDialogComponent> implements OnDestroy{
 
constructor(dialogRef : MatDialogRef<BasketItemRemoveDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public data : BasketItemDeleteState){
  super(dialogRef)
}
  ngOnDestroy(): void {
    $("#BasketModal").modal("show");
    //dialog penceresinde iptal ya da evete basıldıgında destroy edildiginde tekrardan sepeti gostermesi için
    }
}

export enum BasketItemDeleteState{
  yes,
  no
}
//angular.json da boostrap jquery e bagımlı oldugu için once jquery sonra boostrap eklenir
//dialog penceresinin kullanımı için düzeltildi