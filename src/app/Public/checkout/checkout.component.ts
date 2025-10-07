import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CartService } from 'src/app/Core/Services/cart.service';
import { CartItem } from 'src/app/Shared/Models/cart';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  items: CartItem[] = [];
  total = 0;
  sub?: Subscription;
  submitted = false;

  // Simple checkout form
  checkoutForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    address: ['', [Validators.required, Validators.minLength(6)]],
    city: ['', [Validators.required]],
    zip: ['', [Validators.required, Validators.pattern(/^[0-9]{5}(-[0-9]{4})?$/)]],
    cardNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{16}$/)]],
    expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]], // MM/YY
    cvv: ['', [Validators.required, Validators.pattern(/^[0-9]{3}$/)]]
  });

  constructor(private fb: FormBuilder, private cart: CartService) {}

  ngOnInit(): void {
    this.sub = this.cart.cartItems$.subscribe(items => {
      this.items = items;
      this.total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  get f() { return this.checkoutForm.controls; }

  placeOrder() {
    this.submitted = true;
    if (this.checkoutForm.invalid || this.items.length === 0) return;

    // Simulate placing order
    console.log('Order payload:', {
      customer: this.checkoutForm.value,
      items: this.items,
      total: this.total
    });

    // Clear the cart and show a confirmation
    this.cart.clear();
    alert('Order placed successfully!');

    // Optionally reset the form
    this.checkoutForm.reset();
    this.submitted = false;
  }
}
