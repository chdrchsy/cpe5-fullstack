import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocuMgmt } from './docu-mgmt';

describe('DocuMgmt', () => {
  let component: DocuMgmt;
  let fixture: ComponentFixture<DocuMgmt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocuMgmt],
    }).compileComponents();

    fixture = TestBed.createComponent(DocuMgmt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
