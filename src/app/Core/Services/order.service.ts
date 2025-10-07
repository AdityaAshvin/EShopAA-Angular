import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Order, OrderStatus } from 'src/app/Shared/Models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private _orders: Order[] = [
    {
      id: 101, customerId: 'u1001', customerName: 'Aditya',
      status: OrderStatus.Pending, totalAmount: 119.98,
      createdAt: new Date().toISOString(),
      items: [
        { productId: 1, productName: 'Wireless Headphones', price: 79.99, qty: 1 },
        { productId: 2, productName: 'Gaming Mouse',       price: 39.99, qty: 1 }
      ]
    },
    {
      id: 102, customerId: 'u2002', customerName: 'Jess',
      status: OrderStatus.Processing, totalAmount: 299.00,
      createdAt: new Date().toISOString(),
      items: [
        { productId: 4, productName: '4K Monitor', price: 299.00, qty: 1 }
      ]
    }
  ];

  private _orders$ = new BehaviorSubject<Order[]>([...this._orders]);
  orders$ = this._orders$.asObservable();

  getAll(): Observable<Order[]> {
    return this.orders$.pipe(delay(150));
  }

  getByCustomer(customerId: string): Observable<Order[]> {
    return this.getAll().pipe(map(list => list.filter(o => o.customerId === customerId)));
  }

  updateStatus(orderId: number, status: OrderStatus): Observable<Order | undefined> {
    const idx = this._orders.findIndex(o => o.id === orderId);
    if (idx >= 0) {
      this._orders[idx] = { ...this._orders[idx], status };
      this._orders$.next([...this._orders]);
      // Mock “send email + invoice” side-effect
      console.log('Confirmation email sent for order #${orderId} (status=${status}).');
      console.log('Invoice PDF attached for order #${orderId} (mock).');
      return of(this._orders[idx]).pipe(delay(200));
    }
    return of(undefined);
  }
}
