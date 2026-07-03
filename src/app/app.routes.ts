import { Routes } from '@angular/router';
import { ProductsGrid } from './pages/products-grid/products-grid';
import { MyWishlist } from './pages/my-wishlist/my-wishlist';
import { ViewCart } from './pages/view-cart/view-cart';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products/all',
  },
  {
    path: 'products/:category',
    component: ProductsGrid
  },
  {
    path: 'wishlist',
    component: MyWishlist
  },
  {
    path: 'cart',
    component: ViewCart
  },
];
