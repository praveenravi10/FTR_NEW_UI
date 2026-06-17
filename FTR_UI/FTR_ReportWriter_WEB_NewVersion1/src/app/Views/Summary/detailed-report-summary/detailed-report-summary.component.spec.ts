import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailedReportSummaryComponent } from './detailed-report-summary.component';

describe('DetailedReportSummaryComponent', () => {
  let component: DetailedReportSummaryComponent;
  let fixture: ComponentFixture<DetailedReportSummaryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetailedReportSummaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailedReportSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
