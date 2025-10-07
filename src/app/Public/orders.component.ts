import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription, switchMap } from 'rxjs';
import { AuthService } from 'src/app/Core/Services/auth.service';
import { OrderService } from 'src/app/Core/Services/order.service';
import { Order, OrderStatus } from 'src/app/Shared/Models/order';
import { User } from 'src/app/Shared/Models/user';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit, OnDestroy {
  user?: User;
  orders: Order[] = [];
  loading = true;
  sub?: Subscription;

  constructor(private auth: AuthService, private ordersSvc: OrderService) {}

  ngOnInit(): void {
    this.sub = this.auth.currentUser$
      .pipe(
        switchMap(u => {
          this.user = u;
          this.loading = true;
          return u.role === 'admin'
            ? this.ordersSvc.getAll()
            : this.ordersSvc.getByCustomer(u.id);
        })
      )
      .subscribe(list => {
        this.orders = list;
        this.loading = false;
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  isAdmin(): boolean {
    return this.user?.role === 'admin';
  }

  orderTotal(o: Order): number {
    return o.items.reduce((s, it) => s + it.price * it.qty, 0);
  }

  markCompleted(o: Order) {
    if (o.status === OrderStatus.Completed) return;
    this.ordersSvc.updateStatus(o.id, OrderStatus.Completed).subscribe(() => {
      // You could show a toast here
      alert('Order #${o.id} marked Completed. Confirmation email sent (mock).');
    });
  }
}
