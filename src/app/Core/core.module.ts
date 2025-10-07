import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './Layout/header.component';
import { FooterComponent } from './Layout/footer.component';
import { AccountRoutingModule } from "src/app/Account/account-routing.module";
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    RouterModule
],
  exports: [
    HeaderComponent,
    FooterComponent
  ]
})
export class CoreModule { }
