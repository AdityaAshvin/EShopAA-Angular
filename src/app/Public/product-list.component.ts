import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { product } from 'src/app/Shared/Models/product';
import { ProductService } from 'src/app/Core/Services/product.service';
import { CartService } from 'src/app/Core/Services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products$!: Observable<product[]>;

  constructor(private productService: ProductService, private cart: CartService) {}

  ngOnInit(): void {
    this.products$ = this.productService.getProducts();
  }

  trackByProductId = (_: number, p: product) => p.id;
  addToCart(p: product) { this.cart.add(p, 1); }
}
