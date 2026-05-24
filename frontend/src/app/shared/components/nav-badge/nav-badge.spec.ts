import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavBadge } from './nav-badge';

describe('NavBadge', () => {
  let component: NavBadge;
  let fixture: ComponentFixture<NavBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(NavBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
