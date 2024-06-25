 
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login.component'; // LoginComponent'i doğru şekilde import ettiğimizden emin olalım

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule, // CommonModule'ü dahil edelim
    RouterModule.forChild([
      { path: "", component: LoginComponent }
    ])
  ]
})
export class LoginModule { }
