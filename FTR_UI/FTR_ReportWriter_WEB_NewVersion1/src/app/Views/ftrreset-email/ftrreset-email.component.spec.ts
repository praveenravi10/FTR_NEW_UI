import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FTRResetEmailComponent } from './ftrreset-email.component';

describe('FTRResetEmailComponent', () => {
  let component: FTRResetEmailComponent;
  let fixture: ComponentFixture<FTRResetEmailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FTRResetEmailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FTRResetEmailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
