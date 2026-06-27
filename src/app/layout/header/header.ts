import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { HeaderActions } from "../header-actions/header-actions";
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule, HeaderActions],
  templateUrl: './header.html',
  styles: ``,
})
export class Header {}
