import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { product } from 'src/app/Shared/Models/product';
import { delay, map } from 'rxjs/operators';
import { MOCK_PRODUCTS } from 'src/app/Shared/Models/mock-products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  getProducts(): Observable<product[]> {
    return of(MOCK_PRODUCTS).pipe(delay(300));
}

  getProductById(id: number): Observable<product | undefined> {
    return of(MOCK_PRODUCTS).pipe(
      map(list => list.find(p => p.id === id)),
      delay(150)
    );
}
}
