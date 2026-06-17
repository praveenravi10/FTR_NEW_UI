import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppraiserInformationComponent } from './appraiser-information.component';

describe('AppraiserInformationComponent', () => {
  let component: AppraiserInformationComponent;
  let fixture: ComponentFixture<AppraiserInformationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppraiserInformationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppraiserInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
