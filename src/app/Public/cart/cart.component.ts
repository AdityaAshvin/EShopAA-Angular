import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/Core/Services/cart.service';
import { CartItem } from 'src/app/Shared/Models/cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;

  constructor(private cart: CartService) {}

  ngOnInit(): void {
    this.cart.cartItems$.subscribe(items => {
      this.items = items;
      this.updateTotal();
    });
  }

  updateTotal() {
    this.total = this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  increment(id: number) { this.cart.increment(id); }
  decrement(id: number) { this.cart.decrement(id); }
  remove(id: number) { this.cart.remove(id); }
  clearCart() { this.cart.clear(); }
}
