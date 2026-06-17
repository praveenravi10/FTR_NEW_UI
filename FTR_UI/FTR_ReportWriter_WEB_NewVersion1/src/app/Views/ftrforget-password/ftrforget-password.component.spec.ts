import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FTRForgetPasswordComponent } from './ftrforget-password.component';

describe('FTRForgetPasswordComponent', () => {
  let component: FTRForgetPasswordComponent;
  let fixture: ComponentFixture<FTRForgetPasswordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FTRForgetPasswordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FTRForgetPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
