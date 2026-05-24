import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FolderMgmt } from './folder-mgmt';

describe('FolderMgmt', () => {
  let component: FolderMgmt;
  let fixture: ComponentFixture<FolderMgmt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FolderMgmt],
    }).compileComponents();

    fixture = TestBed.createComponent(FolderMgmt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
