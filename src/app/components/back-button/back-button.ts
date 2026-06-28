import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { Component, input } from '@angular/core';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-back-button',
  imports: [MatButton, MatIcon, RouterLink],
  templateUrl: './back-button.html',
  styles: `:host{display:block}`,
})
export class BackButton {

  navigateTo = input<string>();
  
}
