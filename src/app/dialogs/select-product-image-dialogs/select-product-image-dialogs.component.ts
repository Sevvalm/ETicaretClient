import { Component, Inject, OnInit, Output } from '@angular/core';
import { BaseDialog } from '../base/base-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FileUploadComponent, FileUploadOptions } from '../../services/common/file-upload/file-upload.component';
import { ProductService } from '../../services/common/models/product.service';
import { ListProductImages } from '../../contracts/list-product-images';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from '../../base/base.component';
import { DeleteDialogComponent, DeleteState } from '../delete-dialog/delete-dialog.component';
import { DialogService } from '../../services/common/dialog.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../services/ui/custom-toastr.service';

declare var $:any

@Component({
  selector: 'app-select-product-image-dialogs',
  templateUrl: './select-product-image-dialogs.component.html',
  styleUrl: './select-product-image-dialogs.component.scss'
})
export class SelectProductImageDialogComponent extends BaseDialog<SelectProductImageDialogComponent> implements OnInit{
constructor(dialogRef: MatDialogRef<SelectProductImageDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public data: SelectProductImageState | string, 
  private productService : ProductService,
  private dialogService: DialogService,
  private spinner : NgxSpinnerService,
private customToastrService : CustomToastrService){
  super(dialogRef)
}
  
@Output() options: Partial<FileUploadOptions> = {
  accept: ".png , .jpg , .jpeg , .gif",
  controller: "products",
  action: "upload",
  explanation: "Ürün resimlerini seçin veya sürükleyin.",
  isAdminPage: true,
  queryString : `id=${this.data}`
};
images: ListProductImages[];
  async ngOnInit() {
    this.spinner.show(SpinnerType.BallAtom);
    this.images = await this.productService.readImages(this.data as string, () => this.spinner.hide(SpinnerType.BallAtom));
  }

  async deleteImage(imageId: string, event: any) {
    this.dialogService.openDialog({
      componentType: DeleteDialogComponent,
      data: DeleteState.yes,
      afterClosed: async () => {
        this.spinner.show(SpinnerType.BallAtom)
        await this.productService.deleteImage(this.data as string, imageId, () => {
          this.spinner.hide(SpinnerType.BallAtom);
          var card = $(event.srcElement).parent().parent();
          debugger;
          card.fadeOut(500);
        });
      }
    });
  }
  showCase(imageId: string) {
    this.spinner.show(SpinnerType.BallAtom);
    this.productService.changeShowCaseImage(imageId, this.data as string, () => {
      this.spinner.hide(SpinnerType.BallAtom);
    });
  }
}

export enum SelectProductImageState {
  Close
}