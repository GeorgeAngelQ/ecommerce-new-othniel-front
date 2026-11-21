import { Component, inject } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { EcommerceStore } from '../../../ecommerce-store';
import { ViewPanel } from "../../../directives/view-panel";

@Component({
  selector: 'app-tease-wishlist',
  imports: [MatIcon, ViewPanel],
  templateUrl: './tease-wishlist.html',
  styles: ``,
})
export class TeaseWishlist {

  store = inject(EcommerceStore);
}
