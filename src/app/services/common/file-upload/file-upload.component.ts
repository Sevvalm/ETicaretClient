import { Component, Input } from '@angular/core';
import { NgxFileDropEntry } from 'ngx-file-drop';
import { HttpClientService } from '../http-client.service';
import { AlertifyService, MessageType, Position } from '../../admin/alertify.service';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../ui/custom-toastr.service';
import { HttpHeaders } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { FileUploadDialogState, FileUploadDialogsComponent } from '../../../dialogs/file-upload-dialogs/file-upload-dialogs.component';
import { DialogService } from '../dialog.service';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent {
  public files: NgxFileDropEntry[];

  @Input() options: Partial<FileUploadOptions>;

  constructor(
    private httpClientService: HttpClientService,
    private alertifyService: AlertifyService,
    private customToasterService: CustomToastrService,
    private dialogService: DialogService
  ) {}

  public selectedFiles(files: NgxFileDropEntry[]) {
    this.files = files;
    const fileData: FormData = new FormData();

    for (const file of files) {
      (file.fileEntry as FileSystemFileEntry).file((_file: File) => {
        fileData.append(_file.name, _file, file.relativePath);
      });

      this.dialogService.openDialog({
        componentType: FileUploadDialogsComponent,
        data: { state: FileUploadDialogState.Yes },
        afterClosed: () => {
          this.httpClientService.post({
            controller: this.options.controller,
            action: this.options.action,
            queryString: this.options.queryString,
            headers: new HttpHeaders({ "responseType": "blob" })
          }, fileData).subscribe(data => {
            const message: string = "Dosyalar başarıyla yüklenmiştir.";
            if (this.options.isAdminPage) {
              this.alertifyService.message(message, {
                dismissOthers: true,
                position: Position.TopRight,
                messageType: MessageType.Success,
                delay: 0
              });
            } else {
              this.customToasterService.message(message, "Başarılı", {
                messageType: ToastrMessageType.Success,
                position: ToastrPosition.TopRight
              });
            }
          });
        }
      });
    }
  }
}

export class FileUploadOptions {
  controller?: string;
  action?: string;
  queryString?: string;
  explanation?: string;
  accept?: string;
  isAdminPage?: boolean = false;
}
