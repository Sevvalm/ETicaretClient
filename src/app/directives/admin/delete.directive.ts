import { Directive, ElementRef, EventEmitter, HostListener, Input, Output, Renderer2 } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent, DeleteState } from '../../dialogs/delete-dialog/delete-dialog.component';
import { HttpClientService } from '../../services/common/http-client.service';
import { AlertifyService, MessageType, Position } from '../../services/admin/alertify.service';
import { HttpErrorResponse } from '@angular/common/http';


declare var $:any

@Directive({
  selector: '[appDelete]'
})
export class DeleteDirective {
//selector ı ilgili html e ekledik delete butonuna/img e tıklandığında burası tetiklenecek

//elementRef ile yakalamak istediğimiz html elementini bu parametre sayesinde alıyoruz
//yakalanan bu nesneye müdahale/render edebilmek için Renderer2 kullanacağız
//ilgili id ile istenen controller ı tetikleyip silme işlemini yapmak için HttpClientService i dahil ediyoruz
  constructor(
    private element: ElementRef,
    private _renderer:Renderer2,
    private httpClientService: HttpClientService,
    public dialog: MatDialog,
    private alertifyService: AlertifyService) 
    {
      const img = _renderer.createElement("img");
      img.setAttribute("src","../../../../../assets/delete.png");
      img.setAttribute("style","cursor:pointer;")
      img.width=25;
      img.heigth=25;
      _renderer.appendChild(element.nativeElement,img)
     }

@Input() id :string
@Input() controller: string
@Output() callback: EventEmitter<any> = new EventEmitter();

@HostListener("click")  
     async onclick(){
       this.openDialog(async()=>{
        const td: HTMLTableCellElement=this.element.nativeElement;
        this.httpClientService.delete({
          controller:this.controller
        },this.id).subscribe(data=>{
          $(td.parentElement).animate({
            opacity:0,
            left:"+=50",
            height:"toogle"
           }, 700, () => {
            this.callback.emit();
            this.alertifyService.message("Ürün başarıyla silinmiştir.",{
              dismissOthers:true,
              position:Position.TopRight,
              messageType:MessageType.Success,
              delay:0
            })
          });
        },(error:HttpErrorResponse)=>{
          this.alertifyService.message("Ürün silinirken bir hata oluştu.",{
            dismissOthers:true,
            position:Position.TopRight,
            messageType:MessageType.Error,
            delay:0
          })
        });
      });
         
     }

     openDialog(afterClosed:any): void {
      const dialogRef = this.dialog.open(DeleteDialogComponent, {
        width:'250px',
        data: DeleteState.yes,
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if(result==DeleteState.yes)
            afterClosed();
      });
    }
}