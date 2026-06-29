import { ProductCard } from './../../components/product-card/product-card';
import { Component, computed, inject, input, signal } from '@angular/core';
import { MatSidenav, MatSidenavContainer,MatSidenavContent } from '@angular/material/sidenav';
import { MatListModule, MatListItem } from '@angular/material/list';
import { RouterLink } from "@angular/router";
import { EcommerceStore } from '../../ecommerce-store';
import { ToogleWishlistButton } from "../../components/toogle-wishlist-button/toogle-wishlist-button";

@Component({
  selector: 'app-products-grid',
  imports: [ProductCard, MatSidenav, MatSidenavContainer, MatSidenavContent, MatListModule, MatListItem, RouterLink, ToogleWishlistButton],
  templateUrl: './products-grid.html',
  styles: ``,
  standalone: true
})
export class ProductsGrid {

  category = input<string>('all');

  store = inject(EcommerceStore)

  categories = signal<string[]>(['Todos','Laptops','Smartphones','Audio','Wearables',
                                  'Redes','Oficina','Gaming','Seguridad','Tablets','Accesorios']);

  constructor() {
    this.store.setCategory(this.category);
  }
}
