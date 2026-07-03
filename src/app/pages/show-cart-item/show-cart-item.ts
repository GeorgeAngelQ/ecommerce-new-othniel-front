import { Component, computed, inject, input } from '@angular/core';
import { CartItem } from '../../models/cart';
import { QtySelector } from "../../components/qty-selector/qty-selector";
import { MatIcon } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { EcommerceStore } from '../../ecommerce-store';

@Component({
  selector: 'app-show-cart-item',
  imports: [QtySelector, MatIcon, MatButtonModule],
  templateUrl: './show-cart-item.html',
  styles: ``,
})
export class ShowCartItem {

  item = input.required<CartItem>();

  store = inject(EcommerceStore);
  total = computed(()=> (
    this.item().product.price * this.item().quantity
  ).toFixed(2))
}
