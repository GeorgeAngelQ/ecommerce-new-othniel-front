import { Component, inject } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { EcommerceStore } from '../../../ecommerce-store';
import { ViewPanel } from "../../../directives/view-panel";
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tease-wishlist',
  imports: [MatIconModule, MatButtonModule, RouterLink, ViewPanel],
  templateUrl: './tease-wishlist.html',
  styles: ``,
})
export class TeaseWishlist {

  store = inject(EcommerceStore);
}
