import { Component, computed, inject, input, output } from '@angular/core';
import { Product } from '../../models/product';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';

@Component({
  selector: 'app-product-card',
  imports: [MatButtonModule, MatIcon],
  templateUrl: './product-card.html',
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();

  addToCartClicked = output<Product>();

  store = inject(EcommerceStore);

  isInWishList = computed(() => this.store.wishListItems().find(p => p.id === this.product().id))
  toggleWishList(product: Product) {
    if (this.isInWishList()){
      this.store.removeFromWishList(product);
    }
    else {
      this.store.addToWishList(product);
    }
  }
}
