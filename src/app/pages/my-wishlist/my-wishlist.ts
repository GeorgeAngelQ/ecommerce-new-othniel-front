import { MatIcon } from '@angular/material/icon';
import { MatIconButton, MatButtonModule } from '@angular/material/button';
import { Component, inject } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { EcommerceStore } from '../../ecommerce-store';
import { ProductCard } from '../../components/product-card/product-card';
import { EmptyWishlist } from "./empty-wishlist/empty-wishlist";

@Component({
  selector: 'app-my-wishlist',
  imports: [BackButton, MatIconButton, MatIcon, MatButtonModule, ProductCard, EmptyWishlist],
  templateUrl: './my-wishlist.html',
  styles: ``,
})
export class MyWishlist {

  store = inject(EcommerceStore)

}
