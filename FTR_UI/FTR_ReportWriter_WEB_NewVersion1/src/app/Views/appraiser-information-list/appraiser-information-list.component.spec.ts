import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppraiserInformationListComponent } from './appraiser-information-list.component';

describe('AppraiserInformationListComponent', () => {
  let component: AppraiserInformationListComponent;
  let fixture: ComponentFixture<AppraiserInformationListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppraiserInformationListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppraiserInformationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
