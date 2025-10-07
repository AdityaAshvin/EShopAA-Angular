import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from 'src/app/Shared/Models/cart';
import { product } from 'src/app/Shared/Models/product';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];
  private cart$ = new BehaviorSubject<CartItem[]>([]);
  private count$ = new BehaviorSubject<number>(0);

  cartItems$ = this.cart$.asObservable();
  cartCount$ = this.count$.asObservable();

 add(product: product, qty: number = 1) {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({ product, quantity: qty });
    }
    this.sync();
  }

  increment(id: number) {
    const item = this.items.find(i => i.product.id === id);
    if (item) item.quantity++;
    this.sync();
  }

  decrement(id: number) {
    const item = this.items.find(i => i.product.id === id);
    if (item) {
      item.quantity--;
      if (item.quantity <= 0) this.remove(id);
      else this.sync();
    }
  }

  remove(id: number) {
    this.items = this.items.filter(i => i.product.id !== id);
    this.sync();
  }

  clear() {
    this.items = [];
    this.sync();
  }

  private sync() {
    this.cart$.next([...this.items]);
  }
}
