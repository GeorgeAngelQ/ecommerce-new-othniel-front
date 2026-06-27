import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-header-actions',
  imports: [MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './header-actions.html',
  styles: ``,
})
export class HeaderActions {}
