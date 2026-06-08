import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetCofirmComponent } from './get-cofirm.component';

describe('GetCofirmComponent', () => {
  let component: GetCofirmComponent;
  let fixture: ComponentFixture<GetCofirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetCofirmComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetCofirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
