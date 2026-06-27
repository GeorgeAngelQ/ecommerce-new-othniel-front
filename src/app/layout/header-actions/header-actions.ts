import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-header-actions',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './header-actions.html',
  styles: ``,
})
export class HeaderActions {}
