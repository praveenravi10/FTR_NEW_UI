import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FTRResetPasswordComponent } from './ftrreset-password.component';

describe('FTRResetPasswordComponent', () => {
  let component: FTRResetPasswordComponent;
  let fixture: ComponentFixture<FTRResetPasswordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FTRResetPasswordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FTRResetPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
