import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { ProductListComponent } from './Public/product-list.component';
import { ProductDetailsComponent } from './Public/product-details.component';
import { OrdersComponent } from './Public/orders.component';

import { HeaderComponent } from './Core/Layout/header.component';
import { FooterComponent } from './Core/Layout/footer.component';
import { CartComponent } from './Public/cart/cart.component';
import { CheckoutComponent } from './Public/checkout/checkout.component';
import { UsersComponent } from './Admin/users/users.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductListComponent,
    ProductDetailsComponent,
    OrdersComponent,
    HeaderComponent,
    FooterComponent,
    CartComponent,
    CheckoutComponent,
    UsersComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
