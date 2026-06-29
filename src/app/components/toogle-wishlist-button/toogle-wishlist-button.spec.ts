import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToogleWishlistButton } from './toogle-wishlist-button';

describe('ToogleWishlistButton', () => {
  let component: ToogleWishlistButton;
  let fixture: ComponentFixture<ToogleWishlistButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToogleWishlistButton],
    }).compileComponents();

    fixture = TestBed.createComponent(ToogleWishlistButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
