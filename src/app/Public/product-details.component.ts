import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { product } from 'src/app/Shared/Models/product';
import { ProductService } from 'src/app/Core/Services/product.service';
import { CartService } from 'src/app/Core/Services/cart.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product?: product;
  qty = 1;

constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => this.productService.getProductById(Number(params.get('id'))))
    ).subscribe(p => this.product = p);
  }

  increment() { 
    this.qty++; 
  }

  decrement() { 
    if (this.qty > 1) this.qty--; 
  }

  addToCart() {
    if (this.product) {
      this.cartService.add(this.product, this.qty);
      alert(`${this.product.name} added to cart!`);
    }
  }
}
