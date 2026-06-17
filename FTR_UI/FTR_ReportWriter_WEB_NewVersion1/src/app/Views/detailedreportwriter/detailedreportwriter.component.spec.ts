import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailedreportwriterComponent } from './detailedreportwriter.component';

describe('DetailedreportwriterComponent', () => {
  let component: DetailedreportwriterComponent;
  let fixture: ComponentFixture<DetailedreportwriterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetailedreportwriterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailedreportwriterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
