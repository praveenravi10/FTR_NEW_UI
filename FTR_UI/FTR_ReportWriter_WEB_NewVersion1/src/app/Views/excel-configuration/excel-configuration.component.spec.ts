import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcelConfigurationComponent } from './excel-configuration.component';

describe('ExcelConfigurationComponent', () => {
  let component: ExcelConfigurationComponent;
  let fixture: ComponentFixture<ExcelConfigurationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ExcelConfigurationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExcelConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
