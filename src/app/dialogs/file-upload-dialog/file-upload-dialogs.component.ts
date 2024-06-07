import { Component, Inject } from '@angular/core';
import { BaseDialog } from '../base/base-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-file-upload-dialogs',
  templateUrl: './file-upload-dialogs.component.html',
  styleUrl: './file-upload-dialogs.component.scss'
})
export class FileUploadDialogsComponent extends BaseDialog<FileUploadDialogsComponent> {
constructor(
  dialogRef: MatDialogRef<FileUploadDialogsComponent>,
  @Inject(MAT_DIALOG_DATA) public data: FileUploadDialogState){
super(dialogRef)
  }
}
export enum FileUploadDialogState{
  Yes,
  No
}