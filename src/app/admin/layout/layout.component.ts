import { Component } from '@angular/core';
import { AlertifyService, MessageType, Position } from '../../services/admin/alertify.service';
import { delay } from 'rxjs';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {

  constructor(private Alertify:AlertifyService){}
  ngOnInit(): void {
    this.Alertify.message("Merhaba",MessageType.Success, Position.bottomCenter,5,true)
  }
}